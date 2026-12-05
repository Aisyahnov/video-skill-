const fs = require('node:fs');

function validate(plan) {
  const errors = [];
  const warnings = [];
  const fail = (message) => errors.push(message);
  const finite = (value) => typeof value === 'number' && Number.isFinite(value);
  const object = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
  const profiles = new Set(['talking-head', 'clean-ui-story', 'product-morph', 'editorial-broll', 'showcase-wrapper']);

  if (!object(plan)) return {errors: ['Plan must be a JSON object.'], warnings};
  if (plan.schemaVersion !== 1) fail('schemaVersion must be 1.');
  if (!profiles.has(plan.profile)) fail('profile must match one of the five supported profiles.');
  const format = object(plan.format) ? plan.format : {};
  for (const key of ['width', 'height', 'fps', 'durationSec']) {
    if (!finite(format[key]) || format[key] <= 0) fail('format.' + key + ' must be positive and finite.');
  }
  for (const key of ['width', 'height']) {
    if (finite(format[key]) && !Number.isInteger(format[key])) fail('format.' + key + ' must be an integer.');
  }
  const frameTolerance = finite(format.fps) && format.fps > 0 ? 1 / format.fps : 0;
  if (!Array.isArray(plan.scenes) || plan.scenes.length === 0) {
    fail('scenes must be a non-empty array.');
    return {errors, warnings};
  }
  if (plan.audio?.status === 'not-provided') warnings.push('Audio is not provided; durations and cue sync remain provisional.');

  const ids = new Set();
  let previous = null;
  for (let index = 0; index < plan.scenes.length; index++) {
    const scene = plan.scenes[index];
    const label = 'scenes[' + index + ']';
    if (!object(scene)) {
      fail(label + ' must be an object.');
      continue;
    }
    if (typeof scene.id !== 'string' || !scene.id.trim()) fail(label + '.id must be a non-empty string.');
    else if (ids.has(scene.id)) fail(label + '.id is duplicated: ' + scene.id);
    else ids.add(scene.id);

    const hasTimes = finite(scene.startSec) && finite(scene.endSec);
    if (!hasTimes || scene.startSec < 0 || scene.endSec <= scene.startSec) fail(label + ' has an invalid time interval.');
    if (hasTimes && finite(format.durationSec) && scene.endSec > format.durationSec + 1e-6) fail(label + ' ends beyond the composition.');
    if (scene.transitionOutSec !== undefined && (!finite(scene.transitionOutSec) || scene.transitionOutSec < 0 || (hasTimes && scene.transitionOutSec > scene.endSec - scene.startSec))) {
      fail(label + '.transitionOutSec must fit within the scene duration.');
    }
    if (previous && hasTimes && finite(previous.startSec) && finite(previous.endSec)) {
      const allowedOverlap = finite(previous.transitionOutSec) && previous.transitionOutSec >= 0 ? previous.transitionOutSec : 0;
      if (scene.startSec < previous.startSec) fail(label + ' is out of timeline order.');
      if (scene.startSec < previous.endSec - allowedOverlap - 1e-6) fail(label + ' overlaps the previous scene without sufficient transitionOutSec.');
      if (scene.startSec > previous.endSec + frameTolerance) warnings.push(label + ' starts after a gap; verify the gap is intentional.');
    } else if (index === 0 && hasTimes && scene.startSec > frameTolerance) {
      warnings.push('The composition starts with an uncovered interval.');
    }
    if (typeof scene.message !== 'string' || !scene.message.trim()) fail(label + '.message must explain the scene purpose.');

    if (scene.events !== undefined && !Array.isArray(scene.events)) fail(label + '.events must be an array.');
    for (const [eventIndex, event] of (Array.isArray(scene.events) ? scene.events : []).entries()) {
      const eventLabel = label + '.events[' + eventIndex + ']';
      if (!object(event)) { fail(eventLabel + ' must be an object.'); continue; }
      if (!finite(event.timeSec) || (hasTimes && (event.timeSec < scene.startSec || event.timeSec >= scene.endSec))) fail(eventLabel + '.timeSec must be inside its scene, in absolute timeline seconds.');
      if (typeof event.kind !== 'string' || !event.kind.trim()) fail(eventLabel + '.kind must describe the event.');
      if (event.durationSec !== undefined && (!finite(event.durationSec) || event.durationSec < 0)) fail(eventLabel + '.durationSec must be finite and non-negative.');
      if (finite(event.timeSec) && finite(event.durationSec) && hasTimes && event.timeSec + event.durationSec > scene.endSec + 1e-6 && event.allowSpill !== true) fail(eventLabel + ' extends past its scene; move it, extend the scene, or explicitly set allowSpill.');
      if (event.boundsNormalized !== undefined) {
        const b = event.boundsNormalized;
        if (!object(b) || !['x', 'y', 'width', 'height'].every((key) => finite(b[key]))) fail(eventLabel + '.boundsNormalized must contain finite x, y, width, and height.');
        else if (b.x < 0 || b.y < 0 || b.width <= 0 || b.height <= 0 || b.x + b.width > 1 + 1e-6 || b.y + b.height > 1 + 1e-6) fail(eventLabel + '.boundsNormalized exceeds the canvas.');
      }
    }

    if (scene.clips !== undefined && !Array.isArray(scene.clips)) fail(label + '.clips must be an array.');
    for (const [clipIndex, clip] of (Array.isArray(scene.clips) ? scene.clips : []).entries()) {
      const clipLabel = label + '.clips[' + clipIndex + ']';
      if (!object(clip)) { fail(clipLabel + ' must be an object.'); continue; }
      const values = ['sourceInSec', 'sourceOutSec', 'timelineStartSec'];
      if (!values.every((key) => finite(clip[key])) || clip.sourceInSec < 0 || clip.sourceOutSec <= clip.sourceInSec) {
        fail(clipLabel + ' has invalid source/timeline times.');
        continue;
      }
      const rate = clip.playbackRate === undefined ? 1 : clip.playbackRate;
      if (!finite(rate) || rate <= 0) { fail(clipLabel + '.playbackRate must be positive and finite.'); continue; }
      const clipEnd = clip.timelineStartSec + (clip.sourceOutSec - clip.sourceInSec) / rate;
      if (hasTimes && (clip.timelineStartSec < scene.startSec - frameTolerance || clipEnd > scene.endSec + frameTolerance)) fail(clipLabel + ' does not fit the scene after playback-rate mapping.');
      if (typeof clip.asset !== 'string' || !clip.asset.trim()) fail(clipLabel + '.asset must name its source.');
    }
    previous = scene;
  }
  if (previous && finite(previous.endSec) && finite(format.durationSec) && previous.endSec < format.durationSec - frameTolerance) warnings.push('The composition has a trailing uncovered interval.');
  return {errors, warnings};
}

if (require.main === module) {
  try {
    const input = process.argv[2];
    if (!input) throw new Error('Usage: node validate-shot-plan.cjs <shot-plan.json>');
    const result = validate(JSON.parse(fs.readFileSync(input, 'utf8')));
    for (const warning of result.warnings) console.log('WARN: ' + warning);
    for (const error of result.errors) console.error('ERROR: ' + error);
    if (result.errors.length) process.exitCode = 1;
    else console.log('VALID: shot-plan timing and structural checks passed. Visual/audio review is still required.');
  } catch (error) {
    console.error('ERROR: ' + error.message);
    process.exitCode = 1;
  }
}

module.exports = {validate};
