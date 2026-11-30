import type {CSSProperties} from "react";
import {AbsoluteFill, Html5Audio, Img, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {ease, focusShot} from "../motion";
import {FacultyReviewHandoff} from "./AcademicValidation";
import "./faculty-governance.css";

const roles = ["Faculty Creator", "Reviewer Level 1", "Reviewer Level 2", "Final Approver", "Controller of Examinations"];

const beats = [
  {at: 0, role: 0, heading: "Submit draft for faculty review", status: "K4 gap flagged", detail: "Bloom’s K4 Analyze", text: "The blueprint requires 3 Analyze questions. Draft v1.0 has 2.", event: "Submitted draft v1.0", amber: true},
  {at: 4.9, role: 1, heading: "Faculty reviewer requests an edit", status: "Changes requested", detail: "Faculty reviewer’s remark", text: "Revise Q6 to compare two queue implementations and justify the choice.", event: "Requested changes to Q6", amber: true},
  {at: 8.8, role: 0, heading: "Faculty creator revises Q6", status: "Resubmitted · v1.1", detail: "Q6 · K4 Analyze · 10 marks", text: "Compare the time and space trade-offs of array and linked-list queues. Justify your choice for a fixed-memory system.", event: "Revised Q6 and resubmitted"},
  {at: 12.1, role: 2, heading: "Moderator confirms the correction", status: "K4 target met", detail: "Moderator’s remark", text: "Q6 now tests analysis. K4 coverage is 3 of 3 and the paper remains at 60 marks.", event: "Verified revision v1.1"},
  {at: 16.4, role: 3, heading: "Final approver signs off", status: "Approved · v1.1", detail: "Final decision", text: "The authorized approver signs off on the revised exam paper.", event: "Approved paper v1.1"},
  {at: 20.15, role: 4, heading: "Controller sees the final status", status: "Approval recorded", detail: "Institutional oversight", text: "The Controller of Examinations can see the approved paper and its review history.", event: "Approval visible to Controller"},
];

const captions = [
  {at: 0.4, text: "Automation never replaces academic authority."},
  {at: 4.75, text: "Questra empowers faculties through configurable multilevel review,"},
  {at: 9.0, text: "editing, remarks and approvals."},
  {at: 12.8, text: "Every request follows a transparent hierarchy,"},
  {at: 16.05, text: "with role-based access, stage visibility and accountability"},
  {at: 20.15, text: "across the examination lifecycle."},
] as const;

export function InstitutionalHandoff({style}: {style: CSSProperties}) {
  return (
    <div className="fg-handoff" style={style}>
      <p className="mono">NEXT / INSTITUTIONAL INTELLIGENCE</p>
      <h2>From paper to institution</h2>
      <p>CS 204 · Approval recorded</p>
    </div>
  );
}

export function FacultyGovernance({showCaptions, playNarration}: {showCaptions: boolean; playNarration: boolean}) {
  const {fps} = useVideoConfig();
  const time = useCurrentFrame() / fps;
  const open = ease(time, 0.45, 2.55);
  const close = ease(time, 22.65, 24.55);
  const revision = focusShot(time, 9.1, 11.6);
  const audit = focusShot(time, 17.8, 21.2);
  const active = beats.findLastIndex(({at}) => at <= time);
  const beat = beats[active];
  const caption = captions.findLast(({at}) => at <= time);

  return (
    <AbsoluteFill className="film wizard-scene">
      {playNarration && <Html5Audio src={staticFile("audio/scene-06-ravi.mp3")} />}
      <AbsoluteFill className="qi-light" />
      <div className="wizard-folio mono qi-folio">
        <span>{time < 1 ? "QUESTRA / ACADEMIC VALIDATION" : "QUESTRA / FACULTY GOVERNANCE"}</span>
        <span>{time < 1 ? "05 / 09" : "06 / 09"}</span>
      </div>
      <FacultyReviewHandoff style={{opacity: 1 - open, scale: 1 + 0.25 * open}} />
      <h1 className="fg-headline" style={{opacity: open * (1 - close) * (1 - ease(revision + audit, 0, 0.5))}}>
        Autonomous Intelligence. Human Accountability.
      </h1>
      <div className="fg-window" style={{
        opacity: open * (1 - close),
        translate: `${73 * revision - 65 * audit}px ${45 * (1 - open) - 38 * close - 16 * revision}px`,
        scale: 0.9 + 0.1 * open - 0.1 * close + 0.21 * revision + 0.17 * audit,
        transformOrigin: "60% 25%",
      }}>
        <header className="qi-chrome">
          <Img src={staticFile("brand/questra-logo.png")} alt="Questra" />
          <span>Review &amp; Approval</span><span className="qi-demo">Illustrative data</span>
        </header>
        <div className="fg-body">
          <div className="fg-title"><h2>Paper review</h2><span>CS 204 · End-semester examination · 60 marks</span></div>
          <ol className="fg-roles">
            {roles.map((role, index) => {
              const show = ease(time, 0.8 + index * 0.14, 1.85 + index * 0.14);
              return (
                <li key={role} className={beat.role === index ? "active" : undefined} style={{
                  opacity: show,
                  translate: `0 ${15 * (1 - show)}px`,
                }}>
                  <span className="mono">0{index + 1}</span>{role}
                </li>
              );
            })}
          </ol>
          <div className="fg-panels">
            <div className="fg-deck">
              {beats.map((item, index) => {
                const enter = index === 0 ? open : ease(time, item.at, item.at + 0.72);
                const next = beats[index + 1]?.at ?? 25;
                const leave = ease(time, next, next + 0.62);
                return (
                  <section className="fg-card" key={item.heading} style={{
                    opacity: enter * (1 - leave),
                    translate: `${75 * (1 - enter) - 58 * leave}px 0`,
                    scale: 0.98 + 0.02 * enter,
                  }}>
                    <p className="mono">{roles[item.role]}</p>
                    <h3>{item.heading}</h3>
                    <div className={item.amber ? "fg-detail warning" : "fg-detail"}>
                      <div><strong>{item.detail}</strong><span>{item.status}</span></div>
                      <p>{item.text}</p>
                    </div>
                  </section>
                );
              })}
            </div>
            <section className="fg-audit">
              <h3>Review history</h3>
              <ol>
                {beats.slice(0, active + 1).map((entry, index) => {
                  const reveal = ease(time, entry.at + 0.22, entry.at + 0.8);
                  return (
                    <li key={entry.event} className={index === active ? "current" : undefined} style={{
                      opacity: reveal,
                      translate: `0 ${9 * (1 - reveal)}px`,
                    }}><i />{entry.event}</li>
                  );
                })}
              </ol>
            </section>
          </div>
        </div>
      </div>
      <InstitutionalHandoff style={{opacity: close, scale: 0.94 + 0.06 * close}} />
      {showCaptions && caption && time < 22.55 && <div className="film-captions">{caption.text}</div>}
    </AbsoluteFill>
  );
}
