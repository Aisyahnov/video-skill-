import { Composition, Folder } from "remotion";
import { SqliVideo, SqlShot } from "./sqli/SqliVideo";

export const RemotionRoot = () => (
  <>
    <Composition
      id="SqlInjectionPemula"
      component={SqliVideo}
      durationInFrames={2357}
      fps={30}
      width={1080}
      height={1920}
    />
    <Folder name="Adegan">
      <Composition
        id="SqlShot"
        component={SqlShot}
        durationInFrames={349}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          kind: "parameter",
          title: "Pisahkan struktur\ndan nilai.",
          chapter: "06",
          source: "sqli/06-parameter.mp3",
          captions: [
  {
    "text": "Solusinya,",
    "startMs": 100.0,
    "endMs": 1162.5,
    "timestampMs": null,
    "confidence": null
  },
  {
    "text": " gunakan",
    "startMs": 1512.5,
    "endMs": 2100.0,
    "timestampMs": null,
    "confidence": null
  },
  {
    "text": " query",
    "startMs": 2100.0,
    "endMs": 2600.0,
    "timestampMs": null,
    "confidence": null
  },
  {
    "text": " berparameter.",
    "startMs": 2600.0,
    "endMs": 3750.0,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": true
  },
  {
    "text": " Tulis",
    "startMs": 4587.5,
    "endMs": 4962.5,
    "timestampMs": null,
    "confidence": null
  },
  {
    "text": " struktur",
    "startMs": 4962.5,
    "endMs": 5387.5,
    "timestampMs": null,
    "confidence": null
  },
  {
    "text": " perintah",
    "startMs": 5387.5,
    "endMs": 5850.0,
    "timestampMs": null,
    "confidence": null
  },
  {
    "text": " secara",
    "startMs": 5850.0,
    "endMs": 6250.0,
    "timestampMs": null,
    "confidence": null
  },
  {
    "text": " terpisah,",
    "startMs": 6250.0,
    "endMs": 6975.0,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": true
  },
  {
    "text": " lalu",
    "startMs": 7337.5,
    "endMs": 7637.5,
    "timestampMs": null,
    "confidence": null
  },
  {
    "text": " ikat",
    "startMs": 7637.5,
    "endMs": 7950.0,
    "timestampMs": null,
    "confidence": null
  },
  {
    "text": " input",
    "startMs": 7950.0,
    "endMs": 8425.0,
    "timestampMs": null,
    "confidence": null
  },
  {
    "text": " sebagai",
    "startMs": 8425.0,
    "endMs": 8875.0,
    "timestampMs": null,
    "confidence": null
  },
  {
    "text": " nilai",
    "startMs": 8875.0,
    "endMs": 9300.0,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": true
  },
  {
    "text": " parameter.",
    "startMs": 9300.0,
    "endMs": 10175.0,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": true
  }
],
        }}
      />
    </Folder>
  </>
);
