import {AbsoluteFill, Html5Audio, Img, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {ease} from "../motion";
import {ApprovedPaperCard} from "./InstitutionalIntelligence";
import "./questra-promise.css";

const pillars = [
  {
    name: "Autonomous Intelligence", detail: "Curriculum guides question generation.",
    path: "M4 7h7l3 4h14M4 16h24M4 25h7l3-4h14",
    at: 5.7, color: "#084db5",
  },
  {
    name: "Academic Precision", detail: "Validation checks the paper against its blueprint.",
    path: "M7 4h18v24H7z M11 16l4 4 7-8",
    at: 6.65, color: "#147d69",
  },
  {
    name: "Institutional Governance", detail: "Authorized people review and approve the paper.",
    path: "M16 4l10 4v7c0 6-4 10-10 13C10 25 6 21 6 15V8z M11 15l4 4 6-7",
    at: 7.6, color: "#276cb5",
  },
] as const;

const captions = [
  {at: 0.42, text: "Questra brings together autonomous intelligence,"},
  {at: 3.55, text: "academic precision and institutional governance"},
  {at: 7.25, text: "— transforming complex examination preparation"},
  {at: 10.5, text: "into a controlled, transparent and efficient process."},
] as const;

export function QuestraPromise({showCaptions, playNarration}: {showCaptions: boolean; playNarration: boolean}) {
  const {fps} = useVideoConfig();
  const time = useCurrentFrame() / fps;
  const split = ease(time, 0.55, 1.55);
  const tamil = ease(time, 0.8, 1.8);
  const resolve = ease(time, 4.85, 6.15);
  const brand = ease(time, 5.3, 6.6);
  const align = ease(time, 8.75, 10.4);
  const caption = captions.findLast(({at}) => at <= time);

  return (
    <AbsoluteFill className="film wizard-scene">
      {playNarration && <Html5Audio src={staticFile("audio/scene-08-ravi.mp3")} />}
      <AbsoluteFill className="qi-light" />
      <div className="wizard-folio mono qi-folio">
        <span>{time < 1 ? "QUESTRA / INSTITUTIONAL INTELLIGENCE" : "QUESTRA / THE PROMISE"}</span>
        <span>{time < 1 ? "07 / 09" : "08 / 09"}</span>
      </div>
      <ApprovedPaperCard style={{
        opacity: 1 - resolve,
        translate: `${-429 * split}px ${-42 * resolve}px`,
        scale: 1 - 0.17 * split - 0.07 * resolve,
      }} />
      <div className="qp-records" style={{
        opacity: split * (1 - resolve),
        translate: `${-429 * split}px ${15 * (1 - split)}px`,
      }}>
        <span>✓ Blueprint validated</span><span>✓ Final approval recorded</span>
      </div>
      <section className="qp-tamil-paper" style={{
        opacity: tamil * (1 - resolve),
        translate: `${70 * (1 - tamil)}px ${-42 * resolve}px`,
      }}>
        <p className="mono">ILLUSTRATIVE QUESTION PAPER / TAMIL LITERATURE</p>
        <div lang="ta">
          <h2>தமிழ் இலக்கியம்</h2>
          <p className="qp-tamil-meta">பருவ இறுதித் தேர்வு <strong>10 மதிப்பெண்கள்</strong></p>
          <p className="qp-tamil-question">திருக்குறளில் கல்வியின் சிறப்பு எவ்வாறு விளக்கப்படுகிறது? ஓர் எடுத்துக்காட்டுடன் விளக்குக.</p>
        </div>
      </section>
      <h1 className="qp-headline" style={{opacity: brand}}>
        Curriculum-Aware. Faculty-Controlled. Institution-Governed.
      </h1>
      <div className="qp-lockup" style={{
        opacity: brand,
        translate: `0 ${20 * (1 - brand)}px`,
      }}>
        <Img src={staticFile("brand/questra-logo.png")} alt="Questra. Intelligence behind every Question" />
      </div>
      <svg className="qp-connectors" viewBox="0 0 1920 1080" aria-hidden="true">
        <path d="M960 392v76H458v89 M960 468v89 M960 468h502v89"
          pathLength={1} stroke="#6393c9" strokeWidth={2} fill="none"
          strokeDasharray={1} strokeDashoffset={1 - align} opacity={0.7 * align} />
      </svg>
      <div className="qp-pillars">
        {pillars.map((pillar, index) => {
          const reveal = ease(time, pillar.at, pillar.at + 1.1);
          return (
            <section key={pillar.name} className="qp-pillar" style={{
              opacity: reveal,
              translate: `${(index - 1) * 31 * (1 - align)}px ${40 * (1 - reveal) + (1 - align) * index * 17}px`,
            }}>
              <svg className="qp-icon" viewBox="0 0 32 32" aria-hidden="true">
                <path d={pillar.path} fill="none" stroke={pillar.color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <h2>{pillar.name}</h2>
              <p>{pillar.detail}</p>
            </section>
          );
        })}
      </div>
      {showCaptions && caption && time < 14.1 && <div className="film-captions">{caption.text}</div>}
    </AbsoluteFill>
  );
}
