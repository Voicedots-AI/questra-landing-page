import type {CSSProperties} from "react";
import {AbsoluteFill, Html5Audio, Img, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {ease, focusShot} from "../motion";
import {DraftCard} from "./QuestionIntelligence";
import "./academic-validation.css";

const checks = [
  {name: "Total marks", result: "60 / 60", at: 4.45},
  {name: "Question count", result: "8 required responses", at: 5.97},
  {name: "Internal choices", result: "2 choice pairs", at: 7.56},
  {name: "Duplicate questions", result: "None found", at: 9.05},
  {name: "Syllabus coverage", result: "5 / 5 units", at: 10.85},
  {name: "Topic distribution", result: "Within range", at: 12.05},
  {name: "CO and PO mapping", result: "Mapped", at: 14.15},
  {name: "Bloom’s levels", result: "K4 gap", at: 15.6, flag: true},
  {name: "Difficulty balance", result: "Within range", at: 16.9},
  {name: "Blueprint compliance", result: "Same K4 gap", at: 18.45, flag: true},
];

const captions = [
  {at: 0.35, text: "Before a question paper advances, Questra checks total marks,"},
  {at: 5.0, text: "question counts, internal choices, duplicate questions,"},
  {at: 9.85, text: "syllabus coverage, topic distribution, CO and PO mapping,"},
  {at: 14.55, text: "Bloom's levels, difficulty balance and blueprint compliance."},
  {at: 20.05, text: "Every discrepancy becomes visible before finalisation."},
] as const;

export function FacultyReviewHandoff({style}: {style: CSSProperties}) {
  return (
    <div className="av-handoff" style={style}>
      <p className="mono">NEXT / REVIEW &amp; APPROVAL</p>
      <h2>Paper sent for review</h2>
      <p>CS 204 · End-semester examination</p>
      <div><strong>Faculty review</strong><span>1 validation discrepancy</span></div>
    </div>
  );
}

export function AcademicValidation({showCaptions, playNarration}: {showCaptions: boolean; playNarration: boolean}) {
  const {fps} = useVideoConfig();
  const time = useCurrentFrame() / fps;
  const open = ease(time, 0.5, 2.65);
  const gap = ease(time, 18.55, 20);
  const handoff = ease(time, 22, 24.3);
  const checklist = focusShot(time, 8.5, 12.3);
  const exception = focusShot(time, 17.8, 21.25);
  const resolved = checks.filter(({at}) => time >= at).length;
  const caption = captions.findLast(({at}) => at <= time);

  return (
    <AbsoluteFill className="film wizard-scene">
      {playNarration && <Html5Audio src={staticFile("audio/scene-05-ravi.mp3")} />}
      <AbsoluteFill className="qi-light" />
      <div className="wizard-folio mono qi-folio" style={{opacity: 1 - exception}}>
        <span>{time < 1 ? "QUESTRA / QUESTION INTELLIGENCE" : "QUESTRA / ACADEMIC VALIDATION"}</span>
        <span>{time < 1 ? "04 / 09" : "05 / 09"}</span>
      </div>
      <DraftCard style={{opacity: 1 - open, translate: `${-295 * open}px 0`, scale: 1 - 0.2 * open}} />
      <h1 className="av-headline" style={{opacity: open * (1 - handoff) * (1 - exception)}}>Nothing Escapes Intelligent Validation.</h1>
      <div className="av-window" style={{
        opacity: open * (1 - handoff),
        translate: `${-42 * checklist - 79 * exception}px ${34 * (1 - open) - 24 * handoff - 70 * exception}px`,
        scale: 0.97 + 0.03 * open + 0.04 * handoff + 0.15 * checklist + 0.24 * exception,
        transformOrigin: "79% 22%",
      }}>
        <header className="qi-chrome">
          <Img src={staticFile("brand/questra-logo.png")} alt="Questra" />
          <span>Academic validation</span><span className="qi-demo">Illustrative data</span>
        </header>
        <div className="av-body">
          <section className="av-paper">
            <p className="mono">DRAFT PREVIEW / CS 204</p>
            <h2>Exam paper</h2>
            <p>End-semester examination</p>
            <div className="av-paper-meta"><span>3 hours</span><strong>60 marks</strong></div>
            <div className="av-section"><strong>A · Short answers</strong><span>4 × 5 = 20</span></div>
            <p className="av-question">Explain how a stack differs from a queue.</p>
            <div className="av-section"><strong>B · Applied questions</strong><span>4 × 10 = 40</span></div>
            <p className="av-question">Implement a circular queue using an array.</p>
            <div className="av-paper-footer">Draft · Excerpt</div>
          </section>
          <section className="av-checklist">
            <header>
              <div><h2>Validation checks</h2><p>Compared against the configured exam blueprint</p></div>
              <span className="qi-chip">{resolved} / {checks.length} checked</span>
            </header>
            <div className="av-progress" aria-hidden="true"><i style={{scale: `${ease(time, 3.75, 18.45)} 1`}} /></div>
            <div className="av-grid">
              {checks.map(({name, result, at, flag}) => {
                const checked = time >= at;
                const settle = ease(time, at, at + 0.46);
                return (
                  <div className={checked && flag ? "av-check flagged" : "av-check"} key={name}>
                    <span className={checked ? "av-check-icon checked" : "av-check-icon"}>{checked ? flag ? "!" : "✓" : "·"}</span>
                    <div><strong>{name}</strong><span style={{opacity: checked ? 0.55 + 0.45 * settle : 0.75}}>{checked ? result : "Pending"}</span></div>
                  </div>
                );
              })}
            </div>
            <div className="av-gap" style={{opacity: gap, translate: `0 ${12 * (1 - gap)}px`}}>
              <div><strong>1 discrepancy · Bloom’s K4 Analyze</strong><p>The blueprint requires 3 questions. This draft has 2.</p></div>
              <div className="av-gap-count" aria-label="Two of three required questions">
                <i /><i /><i />
              </div>
            </div>
          </section>
        </div>
      </div>
      <FacultyReviewHandoff style={{opacity: handoff, scale: 0.94 + 0.06 * handoff}} />
      {showCaptions && caption && time < 23.6 && <div className="film-captions">{caption.text}</div>}
    </AbsoluteFill>
  );
}
