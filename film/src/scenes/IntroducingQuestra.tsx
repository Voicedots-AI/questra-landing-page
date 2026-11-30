import {AbsoluteFill, Html5Audio, Img, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {ease} from "../motion";
import "./introducing-questra.css";

const nodes = [
  {name: "Curriculum", detail: "Academic configuration", at: 4.6, side: "left", y: 314},
  {name: "Question Bank", detail: "Curriculum-aware questions", at: 6.2, side: "left", y: 504},
  {name: "Exam Blueprint", detail: "Assessment structure", at: 7.8, side: "left", y: 694},
  {name: "Validation", detail: "Academic checks", at: 9.5, side: "right", y: 314},
  {name: "Faculty Review", detail: "Human oversight", at: 11.3, side: "right", y: 504},
  {name: "Approval", detail: "Institutional sign-off", at: 14.9, side: "right", y: 694},
] as const;

const captions = [
  {at: 0.36, text: "Introducing Questra."},
  {at: 2.6, text: "A fully autonomous,"},
  {at: 4.7, text: "AI-powered question paper generation and examination governance platform,"},
  {at: 10.35, text: "engineered for higher educational institutions."},
  {at: 13.75, text: "From academic configuration to final approval,"},
  {at: 17.35, text: "intelligence drives every stage."},
] as const;

export function IntroducingQuestra({showCaptions, playNarration}: {
  showCaptions: boolean;
  playNarration: boolean;
}) {
  const {fps} = useVideoConfig();
  const time = useCurrentFrame() / fps;
  const intro = ease(time, 0.85, 3.0);
  const handoff = ease(time, 18.2, 19.85);
  const caption = captions.findLast(({at}) => time >= at);

  return (
    <AbsoluteFill className="film brand-introduction">
      {playNarration && (
        <Html5Audio src={staticFile("audio/scene-02-ravi.mp3")} />
      )}
      <AbsoluteFill className="brand-field" />
      <div className="brand-folio mono">
        <span>QUESTRA</span><span>02 / 09</span>
      </div>
      <AbsoluteFill className="brand-diagram" style={{
        translate: `${670 * handoff}px ${170 * handoff}px`,
        scale: 1 + 0.16 * handoff,
      }}>
        <div className="brand-orbit" style={{opacity: 0.32 + 0.68 * intro}} />
        <svg className="brand-wires" viewBox="0 0 1920 1080" aria-hidden="true">
          {nodes.map((node) => {
            const left = node.side === "left";
            const start = left ? 650 : 1270;
            const end = left ? 450 : 1470;
            const bend = left ? -105 : 105;
            const reveal = ease(time, node.at, node.at + 1.25);
            const emphasis = node.name === "Curriculum" ? 1 : 1 - handoff;

            return (
              <path
                key={node.name}
                d={`M ${start} 504 C ${start + bend} 504, ${end - bend} ${node.y}, ${end} ${node.y}`}
                pathLength={1}
                fill="none"
                stroke={node.name === "Approval" ? "#55d6b9" : "#81b5ff"}
                strokeWidth={2}
                opacity={0.8 * reveal * emphasis}
                strokeDasharray={1}
                strokeDashoffset={1 - reveal}
              />
            );
          })}
        </svg>
        <div className="brand-lockup" style={{opacity: 1 - handoff}}>
          <div className="brand-logo-plate">
            <Img src={staticFile("brand/questra-logo.png")} alt="Questra. Intelligence behind every Question" />
          </div>
          <div className="brand-title" style={{opacity: intro, translate: `0 ${14 * (1 - intro)}px`}}>
            <p className="mono">MEET QUESTRA</p>
            <h1>AI-Powered Question Paper Generation<br />&amp; Examination Governance</h1>
          </div>
        </div>
        {nodes.map((node, index) => {
          const enter = ease(time, node.at + 0.32, node.at + 1.32);
          const left = node.side === "left";
          const curriculum = node.name === "Curriculum";

          return (
            <div
              className="brand-node"
              key={node.name}
              style={{
                left: left ? 130 : 1470,
                top: node.y - 56,
                opacity: enter * (curriculum ? 1 : 1 - handoff),
                translate: `${(left ? 28 : -28) * (1 - enter)}px 0`,
              }}
            >
              <span className="brand-node-index mono">{String(index + 1).padStart(2, "0")}</span>
              <div><strong>{node.name}</strong><p>{node.detail}</p></div>
            </div>
          );
        })}
        <div className="brand-wizard mono" style={{opacity: ease(time, 18.85, 19.65)}}>
          NEXT / THE INTELLIGENT MASTER WIZARD
        </div>
      </AbsoluteFill>
      {showCaptions && caption && time < 19.94 && <div className="film-captions">{caption.text}</div>}
    </AbsoluteFill>
  );
}
