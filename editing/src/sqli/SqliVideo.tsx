import type { CSSProperties, ReactNode } from "react";
import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import { TransitionSeries } from "@remotion/transitions";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { captions01, captions02, captions03, captions04, captions05, captions06, captions07 } from "./narration-data";

type Kind = "hook" | "normal" | "unsafe" | "injection" | "result" | "parameter" | "takeaway";
type ShotProps = {
  kind: Kind;
  title: string;
  chapter: string;
  source: string;
  captions: Caption[];
};

// The rounded windows are illustrations of the fictional SQLite example,
// not screenshots of a real store or a live security assessment.
const Window = ({ children, label, style }: { children: ReactNode; label: string; style?: CSSProperties }) => (
  <div style={{ background: "#fffefa", border: "2px solid #d9ddd9", borderRadius: 30, overflow: "hidden", boxShadow: "0 22px 70px #1524290c", ...style }}>
    <div style={{ height: 76, borderBottom: "2px solid #e6e8e4", display: "flex", alignItems: "center", padding: "0 30px", gap: 10 }}>
      <span style={{ width: 12, height: 12, borderRadius: 6, background: "#c9ceca" }} />
      <span style={{ width: 12, height: 12, borderRadius: 6, background: "#dce0da" }} />
      <span style={{ width: 12, height: 12, borderRadius: 6, background: "#e4e7e0" }} />
      <span style={{ marginLeft: 18, fontSize: 25, letterSpacing: 2.4, color: "#596764", fontWeight: 700 }}>{label}</span>
    </div>
    {children}
  </div>
);

const SearchIcon = () => <svg width="38" height="38" viewBox="0 0 40 40" fill="none"><circle cx="17" cy="17" r="11" stroke="currentColor" strokeWidth="3" /><path d="m25 25 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>;

const ProductIcon = ({ variant }: { variant: "coffee" | "tea" | "milk" }) => (
  <svg width="72" height="72" viewBox="0 0 80 80" fill="none">
    {variant === "milk" ? <><path d="M27 12h25l9 15v40H20V27l7-15Z" fill="#e2e8f4" stroke="#7487ab" strokeWidth="2.5" /><path d="M20 28h41M28 12l8 16h25M36 28v39" stroke="#7487ab" strokeWidth="2.5" /><path d="M42 38h12v17H42z" fill="#7487ab" /></> : <><path d="M17 28h38v23c0 12-8 19-19 19s-19-7-19-19V28Z" fill={variant === "coffee" ? "#d7b28b" : "#b9c7a8"} stroke={variant === "coffee" ? "#90683f" : "#657c4c"} strokeWidth="2.5" /><path d="M55 33h6c14 0 14 22 0 22h-6" stroke={variant === "coffee" ? "#90683f" : "#657c4c"} strokeWidth="3" /><path d="M28 19c-7-8 8-8 1-16M42 19c-7-8 8-8 1-16" stroke="#94a19a" strokeWidth="2.5" strokeLinecap="round" /></>}
  </svg>
);

const ProductRow = ({ name, variant, delay = 0, normal = false }: { name: string; variant: "coffee" | "tea" | "milk"; delay?: number; normal?: boolean }) => {
  const frame = useCurrentFrame();
  return <div style={{ display: "flex", alignItems: "center", gap: 26, padding: "20px 28px", border: `2px solid ${normal ? "#ced7f6" : "#e2e5df"}`, borderRadius: 18, background: normal ? "#f3f5ff" : "#fbfcf8", opacity: interpolate(frame, [delay, delay + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), translate: interpolate(frame, [delay, delay + 15], ["0px 20px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }) }}>
    <ProductIcon variant={variant} /><span style={{ fontSize: 47, fontWeight: 700 }}>{name}</span>
    <span style={{ marginLeft: "auto", fontSize: 28, color: "#6d7871" }}>produk</span>
  </div>;
};

const Query = ({ mode = "normal" }: { mode?: "normal" | "unsafe" | "injection" | "parameter" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <div style={{ padding: "36px 32px 38px", borderRadius: 24, background: "#18272b", color: "#f4f6ed", fontFamily: "Consolas, monospace", fontSize: 46, lineHeight: 1.55, boxShadow: "0 18px 50px #1725290c" }}>
    <div><span style={{ color: "#a9baff" }}>SELECT</span> name</div>
    <div><span style={{ color: "#a9baff" }}>FROM</span> products</div>
    <div><span style={{ color: "#a9baff" }}>WHERE</span> name = {mode === "parameter" ? <span style={{ background: "#a9e9cf", color: "#143f35", padding: "2px 12px", borderRadius: 8 }}>?</span> : <><span style={{ color: "#e0b582" }}>{"'"}</span><span style={{ color: mode === "unsafe" ? "#ffb1a2" : "#e0b582", background: mode === "unsafe" ? "#653b36" : "transparent", padding: "2px 3px", borderRadius: 5 }}>Kopi</span><span style={{ color: mode === "injection" ? "#ffb1a2" : "#e0b582", background: mode === "injection" && frame > 2.5 * fps ? "#713c38" : "transparent", borderRadius: 5 }}>{"'"}</span>{mode === "injection" ? null : ";"}</>}</div>
    {mode === "injection" ? <div style={{ marginTop: 7 }}><span style={{ color: "#ffbeb1", background: frame > 6.4 * fps ? "#713c38" : "transparent", padding: "3px 9px", borderRadius: 7 }}>OR 1=1</span><span style={{ color: "#aab7af" }}>{" --';"}</span></div> : null}
  </div>;
};

const SearchField = ({ injection = false }: { injection?: boolean }) => (
  <div style={{ border: `3px solid ${injection ? "#c74a3b" : "#3150d9"}`, background: "#fffefa", borderRadius: 18, padding: "26px 25px", display: "flex", gap: 20, alignItems: "center", color: injection ? "#a93229" : "#3150d9" }}>
    <SearchIcon /><div style={{ fontSize: injection ? 41 : 50, color: "#152429", fontFamily: injection ? "Consolas, monospace" : "Arial, sans-serif", whiteSpace: "nowrap" }}>Kopi{injection ? <span style={{ color: "#bd3932" }}>{"' OR 1=1 --"}</span> : null}</div>
  </div>
);

const Hook = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <><Window label="TOKO DEMO · DATA FIKTIF"><div style={{ padding: 32 }}>
    <SearchField injection={frame >= 1.7 * fps} />
    <div style={{ fontSize: 28, color: "#758179", margin: "25px 0 18px" }}>HASIL PENCARIAN</div>
    <div style={{ display: "grid", gap: 14 }}>
      <ProductRow name="Kopi" variant="coffee" delay={2.5 * fps} />
      <ProductRow name="Teh" variant="tea" delay={2.9 * fps} />
      <ProductRow name="Susu" variant="milk" delay={3.3 * fps} />
    </div>
  </div></Window>
    <div style={{ marginTop: 26, fontSize: 48, color: "#b03d31", fontFamily: "Georgia, serif", fontStyle: "italic", opacity: interpolate(frame, [8 * fps, 8.5 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>SQL injection</div>
  </>;
};

const Normal = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <div style={{ display: "grid", gap: 24 }}>
    <SearchField />
    <div style={{ fontSize: 30, letterSpacing: 2, color: "#64746b", marginTop: 8 }}>QUERY = PERMINTAAN DATA</div>
    <Query />
    <div style={{ fontSize: 29, color: "#506259", marginTop: 3, opacity: interpolate(frame, [4 * fps, 4.4 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>↓ 1 produk yang namanya cocok</div>
    <ProductRow name="Kopi" variant="coffee" delay={4.5 * fps} normal />
  </div>;
};

const Unsafe = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <div>
    <div style={{ fontSize: 30, letterSpacing: 2, color: "#64746b", marginBottom: 18 }}>INPUT PENGGUNA</div>
    <div style={{ width: 270, textAlign: "center", color: "#a93229", background: "#f8e4dc", border: "2px solid #dba99a", borderRadius: 18, padding: 24, fontSize: 54, fontWeight: 700, marginBottom: 25, translate: interpolate(frame, [0.6 * fps, 1.6 * fps], ["0px 0px", "250px 35px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.65, 0, 0.35, 1) }) }}>Kopi</div>
    <div style={{ textAlign: "center", fontSize: 54, color: "#be4b3d", height: 80 }}>↓</div>
    <Query mode="unsafe" />
    <div style={{ marginTop: 30, borderLeft: "6px solid #bd3932", padding: "10px 0 10px 24px", fontSize: 43, lineHeight: 1.2, color: "#a93229" }}>Nilai input ikut menjadi<br />bagian teks perintah.</div>
  </div>;
};

const Injection = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <div>
    <div style={{ fontSize: 30, letterSpacing: 2, color: "#64746b", marginBottom: 20 }}>INPUT YANG DISISIPKAN</div>
    <SearchField injection />
    <div style={{ height: 38 }} />
    <Query mode="injection" />
    <div style={{ display: "flex", gap: 22, alignItems: "center", marginTop: 30, opacity: interpolate(frame, [6.5 * fps, 7 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
      <div style={{ fontSize: 62, fontFamily: "Consolas, monospace", fontWeight: 700, color: "#a93229" }}>1 = 1</div><div style={{ fontSize: 45 }}>→ selalu benar</div>
    </div>
    <div style={{ marginTop: 18, fontSize: 30, color: "#68776e" }}>-- mengomentari sisa query pada contoh ini</div>
  </div>;
};

const Result = () => (
  <div>
    <Window label="HASIL QUERY · 3 BARIS"><div style={{ padding: 28, display: "grid", gap: 15 }}>
      <ProductRow name="Kopi" variant="coffee" delay={0} />
      <ProductRow name="Teh" variant="tea" delay={9} />
      <ProductRow name="Susu" variant="milk" delay={18} />
    </div></Window>
    <div style={{ padding: "34px 0 0", fontSize: 49, lineHeight: 1.2 }}>Input mengubah<br /><span style={{ color: "#bd3932", fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: 64 }}>logika query.</span></div>
  </div>
);

const Parameter = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <div>
    <div style={{ fontSize: 29, letterSpacing: 2.2, color: "#396e5c", marginBottom: 19 }}>1. STRUKTUR QUERY</div>
    <Query mode="parameter" />
    <div style={{ fontSize: 29, letterSpacing: 2.2, color: "#396e5c", margin: "37px 0 19px", opacity: interpolate(frame, [3.8 * fps, 4.2 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>2. NILAI PARAMETER</div>
    <div style={{ border: "2px solid #88b9a2", borderRadius: 20, padding: "26px 28px", background: "#e4efe5", opacity: interpolate(frame, [3.8 * fps, 4.2 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), translate: interpolate(frame, [3.8 * fps, 4.6 * fps], ["0px 25px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }) }}>
      <div style={{ fontFamily: "Consolas, monospace", fontSize: 44, color: "#205c47" }}>{"Kopi' OR 1=1 --"}</div>
      <div style={{ fontSize: 30, marginTop: 15, color: "#466b58" }}>Satu nilai utuh, lewat parameter binding.</div>
    </div>
    <div style={{ fontSize: 36, lineHeight: 1.25, color: "#426354", marginTop: 30 }}>Struktur ditulis terpisah.<br />Nilai diikat melalui driver database.</div>
  </div>;
};

const Takeaway = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <div>
    <div style={{ opacity: interpolate(frame, [5.3 * fps, 5.7 * fps], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
      <div style={{ border: "2px solid #8bb29b", borderRadius: 22, padding: 30, background: "#e5efe5", fontFamily: "Consolas, monospace", fontSize: 46, color: "#255d44" }}>{"Kopi' OR 1=1 --"}</div>
      <div style={{ textAlign: "center", margin: "34px 0 22px", fontSize: 42, color: "#577463" }}>Dicari sebagai satu nama utuh</div>
      <div style={{ textAlign: "center", padding: 30, borderRadius: 26, background: "#fffefa", border: "2px solid #d4ded3" }}>
        <div style={{ fontSize: 150, color: "#1b7050", fontWeight: 700, letterSpacing: -8 }}>0</div>
        <div style={{ fontSize: 45, color: "#244e3c" }}>produk cocok</div>
        <div style={{ fontSize: 29, color: "#6c7d70", marginTop: 12 }}>Tidak ada nama yang sama di data demo.</div>
      </div>
    </div>
    <div style={{ position: "absolute", top: 70, left: 0, width: "100%", opacity: interpolate(frame, [5.5 * fps, 6.1 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), translate: interpolate(frame, [5.5 * fps, 6.3 * fps], ["0px 30px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }) }}>
      <div style={{ fontSize: 30, letterSpacing: 4, color: "#4c7660", marginBottom: 25 }}>SATU HAL YANG PERLU DIINGAT</div>
      <div style={{ fontSize: 90, lineHeight: 1.08, letterSpacing: -4, fontWeight: 700 }}>Struktur tetap.<br /><span style={{ fontFamily: "Georgia, serif", fontStyle: "italic", color: "#19734f", fontWeight: 400 }}>Nilai terpisah.</span></div>
      <div style={{ marginTop: 48, borderTop: "2px solid #b9cdbb", paddingTop: 30, fontSize: 37, lineHeight: 1.3 }}>Gunakan query berparameter<br />untuk nilai input pengguna.</div>
    </div>
  </div>;
};

// Caption pages use the generated voice's measured word boundaries.
// Five words per page keep the subtitle to about two lines on a phone.
const Subtitles = ({ captions, green }: { captions: Caption[]; green: boolean }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const now = frame / fps * 1000;
  const pages: Caption[][] = [];
  let current: Caption[] = [];
  for (const word of captions) {
    current.push(word);
    if (word.pageBreakAfter) { pages.push(current); current = []; }
  }
  if (current.length) pages.push(current);
  const page = pages.find((words) => now >= words[0].startMs - 60 && now < words[words.length - 1].endMs + 180);
  if (!page) return null;
  return <div style={{ position: "absolute", left: 94, top: 1422, width: 758, textAlign: "center", fontFamily: "Arial, sans-serif", fontWeight: 700, fontSize: 49, lineHeight: 1.24, color: "#24332a" }}>
    {page.map((word, i) => <span key={word.startMs} style={{ color: now >= word.startMs && now < word.endMs ? (green ? "#1b754f" : "#3150d9") : "#24332a" }}>{i === 0 ? word.text.trimStart() : word.text}</span>)}
  </div>;
};

const ShotInner = ({ kind, title, chapter, source, captions }: ShotProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const green = kind === "parameter" || kind === "takeaway";
  return <>
    <Audio name="Narasi AI Indonesia" src={staticFile(source)} />
    <AbsoluteFill style={{ backgroundColor: green ? "#f0f2e9" : "#f3f2ec", fontFamily: "Arial, sans-serif", color: "#152429" }}>
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(#74877a33 1px, transparent 1px)", backgroundSize: "30px 30px", opacity: 0.24 }} />
      <div style={{ position: "absolute", left: 80, top: 156, width: 836 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, color: green ? "#28744e" : "#3150d9", fontWeight: 700, fontSize: 28, letterSpacing: 2 }}>
          <span style={{ width: 30, height: 3, background: "currentColor" }} /> SQL UNTUK PEMULA
          <span style={{ marginLeft: "auto", letterSpacing: 0, color: "#6d7a6d" }}>{chapter} / 07</span>
        </div>
        <Interactive.Div name="Judul adegan" style={{ fontSize: 86, lineHeight: 1.05, fontWeight: 700, letterSpacing: -3.6, marginTop: 58, whiteSpace: "pre-line", opacity: interpolate(frame, [0, 0.3 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), translate: interpolate(frame, [0, 0.65 * fps], ["0px 25px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }) }}>{title}</Interactive.Div>
      </div>
      <Interactive.Div name="Bukti visual dan query" style={{ position: "absolute", left: 80, top: 554, width: 836, opacity: interpolate(frame, [0, 0.4 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), translate: interpolate(frame, [0, 0.65 * fps], ["0px 38px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }) }}>
        {kind === "hook" ? <Hook /> : kind === "normal" ? <Normal /> : kind === "unsafe" ? <Unsafe /> : kind === "injection" ? <Injection /> : kind === "result" ? <Result /> : kind === "parameter" ? <Parameter /> : <Takeaway />}
      </Interactive.Div>
      <Subtitles captions={captions} green={green} />
      <div style={{ position: "absolute", left: 80, top: 1580, width: 836, height: 2, background: "#d5ddd1" }} />
      <div style={{ position: "absolute", left: 80, top: 1610, fontSize: 24, color: "#7b877a", letterSpacing: 1.3 }}>ILUSTRASI · SQLITE · DATA FIKTIF</div>
    </AbsoluteFill>
  </>;
};

export const SqlShot = Interactive.create({
  Component: ShotInner,
  layout: "absolute-fill",
  schema: {
    title: { type: "string", default: "SQL meminta data.", description: "Judul adegan" },
    chapter: { type: "string", default: "01", description: "Nomor adegan" },
    source: { type: "string", default: "sqli/01-hook.mp3", description: "Aset narasi relatif public" },
  },
});

export const SqliVideo = () => (
  <TransitionSeries name="Alur SQL injection">
    <TransitionSeries.Sequence name="01 Hook" durationInFrames={353}>
      <SqlShot name="Cari kopi" kind="hook" title={"Cari kopi.\nKok semua muncul?"} chapter="01" source="sqli/01-hook.mp3" captions={captions01} />
    </TransitionSeries.Sequence>
    <TransitionSeries.Sequence name="02 SQL normal" durationInFrames={365}>
      <SqlShot name="Permintaan data normal" kind="normal" title={"SQL meminta\ndata."} chapter="02" source="sqli/02-normal.mp3" captions={captions02} />
    </TransitionSeries.Sequence>
    <TransitionSeries.Sequence name="03 String concatenation" durationInFrames={201}>
      <SqlShot name="Input disambung" kind="unsafe" title={"Celahnya ada\ndi sambungan."} chapter="03" source="sqli/03-unsafe.mp3" captions={captions03} />
    </TransitionSeries.Sequence>
    <TransitionSeries.Sequence name="04 Logika berubah" durationInFrames={391}>
      <SqlShot name="Input menjadi perintah" kind="injection" title={"Data berubah\njadi perintah."} chapter="04" source="sqli/04-injection.mp3" captions={captions04} />
    </TransitionSeries.Sequence>
    <TransitionSeries.Sequence name="05 Hasil query" durationInFrames={313}>
      <SqlShot name="Tiga baris hasil" kind="result" title={"Syarat benar.\nSemua ikut."} chapter="05" source="sqli/05-result.mp3" captions={captions05} />
    </TransitionSeries.Sequence>
    <TransitionSeries.Sequence name="06 Query berparameter" durationInFrames={349}>
      <SqlShot name="Struktur dan nilai terpisah" kind="parameter" title={"Pisahkan struktur\ndan nilai."} chapter="06" source="sqli/06-parameter.mp3" captions={captions06} />
    </TransitionSeries.Sequence>
    <TransitionSeries.Sequence name="07 Pesan akhir" durationInFrames={385}>
      <SqlShot name="Input tetap data" kind="takeaway" title={"Input tetap\nmenjadi data."} chapter="07" source="sqli/07-takeaway.mp3" captions={captions07} />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);
