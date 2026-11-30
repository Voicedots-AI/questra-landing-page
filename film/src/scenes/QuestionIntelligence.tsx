import type {CSSProperties} from "react";
import {AbsoluteFill, Html5Audio, Img, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {ease, focusShot} from "../motion";
import {SyllabusPreview} from "./MasterWizard";
import "./question-intelligence.css";

const questions = [
  {text: "Explain how a stack differs from a queue.", marks: 5, difficulty: "Easy", outcome: "CO1", bloom: "K2 Understand"},
  {text: "Implement a circular queue using an array.", marks: 10, difficulty: "Medium", outcome: "CO2", bloom: "K3 Apply"},
  {text: "Compare array and linked-list implementations of a stack.", marks: 10, difficulty: "Hard", outcome: "CO2", bloom: "K4 Analyze"},
];

const captions = [
  {at: 0.5, text: "Generate curriculum-aware questions from individual topics, units or entire syllabi."},
  {at: 7.6, text: "Import existing questions from supported digital formats."},
  {at: 12.2, text: "Create multiple examination patterns with configurable marks, difficulty,"},
  {at: 17.1, text: "course outcomes and Bloom's Taxonomy levels"},
  {at: 20.65, text: "— for mid-term and end-semester examinations."},
] as const;

export function DraftCard({style}: {style: CSSProperties}) {
  return (
    <div className="qi-draft" style={style}>
      <p className="mono">QUESTION PAPER / CS 204</p>
      <h2>End-semester draft</h2>
      <p>End-semester examination · 60 marks · 3 hours</p>
      <div><strong>Draft paper</strong><span className="qi-chip">Ready for validation</span></div>
    </div>
  );
}

export function QuestionIntelligence({showCaptions, playNarration}: {showCaptions: boolean; playNarration: boolean}) {
  const {fps} = useVideoConfig();
  const time = useCurrentFrame() / fps;
  const open = ease(time, 0.45, 2.55);
  const importRoll = ease(time, 7.25, 8.55);
  const blueprintRoll = ease(time, 11.9, 13.2);
  const draft = ease(time, 21.8, 24.35);
  const metadata = focusShot(time, 3.7, 6.35);
  const patterns = focusShot(time, 13.4, 17.5);
  const roll = focusShot(time, 7.25, 7.8) + focusShot(time, 11.9, 12.45);
  const caption = captions.findLast(({at}) => at <= time);
  const received = time >= 9.55;
  const endSemester = time >= 20.2;
  const marks = endSemester ? 60 : 30;

  return (
    <AbsoluteFill className="film wizard-scene qi-scene">
      {playNarration && <Html5Audio src={staticFile("audio/scene-04-ravi.mp3")} />}
      <AbsoluteFill className="qi-light" style={{opacity: open}} />
      <div className={time < 1 ? "wizard-folio mono" : "wizard-folio mono qi-folio"}>
        <span>{time < 1 ? "QUESTRA / MASTER WIZARD" : "QUESTRA / QUESTION INTELLIGENCE"}</span>
        <span>{time < 1 ? "03 / 09" : "04 / 09"}</span>
      </div>
      <div className="wizard-handoff" style={{opacity: 1 - open, translate: `${-170 * open}px 0`, scale: 1 - 0.1 * open}}>
        <SyllabusPreview />
      </div>
      <h1 className="qi-headline" style={{opacity: open * (1 - draft) * (1 - ease(metadata + patterns, 0, 0.65))}}>
        Every Topic. Every Outcome. Every Cognitive Level.
      </h1>
      <div className="qi-window" style={{
        opacity: open * (1 - draft),
        translate: `${-60 * metadata - 22 * patterns}px ${55 * (1 - open) - 28 * draft + 23 * roll}px`,
        scale: 0.96 + 0.04 * open + 0.045 * draft + 0.21 * metadata + 0.17 * patterns - 0.055 * roll,
        rotate: `${-1.25 * roll}deg`,
        transformOrigin: "74% 22%",
      }}>
        <header className="qi-chrome">
          <Img src={staticFile("brand/questra-logo.png")} alt="Questra" />
          <span>Examination workspace</span><span className="qi-demo">Illustrative data</span>
        </header>
        <aside className="qi-nav">
          <p className="mono">WORKSPACE</p>
          <span>Overview</span><b>Question Bank</b><span>Coverage Explorer</span><span>Question Papers</span><span>Review &amp; Approval</span>
        </aside>
        <div className="qi-body">
          <header className="qi-toolbar">
            <div><h2>Question Bank</h2><p>Computer Science · Semester IV · CS 204</p></div>
            <span>Unit I · Stacks and Queues</span>
          </header>
          <div className="qi-viewport">
            <div className="qi-reel" style={{translate: `0 ${-552 * (importRoll + blueprintRoll)}px`}}>
              <section className="qi-sheet">
                <header><div><p className="mono">01 / GENERATE</p><h3>From syllabus to questions</h3></div><span className="qi-chip">Syllabus linked</span></header>
                <div className="qi-table-label"><span>Question repository</span><span>Marks · Difficulty · Outcome · Bloom</span></div>
                {questions.map((question, index) => {
                  const row = ease(time, 2.55 + index * 0.7, 3.4 + index * 0.7);
                  const tags = ease(time, 3.1 + index * 0.7, 4.15 + index * 0.7);
                  return (
                    <div className="qi-row" key={question.text} style={{opacity: row, translate: `0 ${18 * (1 - row)}px`}}>
                      <span className="qi-row-id mono">Q0{index + 1}</span><strong>{question.text}</strong>
                      <div className="qi-tags" style={{opacity: tags}}>
                        <span>{question.marks} marks</span><span className="qi-difficulty">{question.difficulty}</span>
                        <span className="qi-outcome">{question.outcome}</span><span>{question.bloom}</span>
                      </div>
                    </div>
                  );
                })}
              </section>
              <section className="qi-sheet qi-import">
                <header><div><p className="mono">02 / IMPORT</p><h3>Bring existing questions into the bank</h3></div><span className="qi-chip">Source &amp; version tracking</span></header>
                <div className="qi-import-card">
                  <div className="qi-import-icon" aria-hidden="true">↑</div>
                  <div><h4>Faculty question set</h4><p>Source · Faculty contributions</p></div>
                  <span className="qi-chip">{received ? "✓ Added to question bank" : "Importing questions…"}</span>
                  <div className="qi-progress"><i style={{scale: `${ease(time, 8.48, 9.55)} 1`}} /></div>
                </div>
                <p className="qi-import-note">Imported questions stay linked to their source for review.</p>
              </section>
              <section className="qi-sheet">
                <header><div><p className="mono">03 / CONFIGURE</p><h3>Shape the examination pattern</h3></div><span className="qi-chip">Blueprint</span></header>
                <div className="qi-patterns">
                  <span className={endSemester ? undefined : "selected"}>Mid-term</span>
                  <span className={endSemester ? "selected" : undefined}>End-semester</span>
                </div>
                <div className="qi-balance">
                  <div><p>Marks allocation</p><strong>{marks} marks</strong></div>
                  <div className="qi-bars">
                    <span style={{scale: `${ease(time, 13.35, 14.7)} 1`}}>A · {marks / 3}</span>
                    <span style={{scale: `${ease(time, 14, 15.35)} 1`}}>B · {marks * 2 / 3}</span>
                  </div>
                </div>
                <div className="qi-tags qi-pattern-tags">
                  <span>Difficulty balance</span><span className="qi-outcome">Course outcomes</span><span>Bloom’s levels</span>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
      <DraftCard style={{opacity: draft, scale: 0.9 + 0.1 * draft}} />
      {showCaptions && caption && time < 23.65 && <div className="film-captions">{caption.text}</div>}
    </AbsoluteFill>
  );
}
