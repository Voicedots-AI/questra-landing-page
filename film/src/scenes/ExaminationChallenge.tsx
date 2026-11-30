import type {CSSProperties, ReactNode} from "react";
import {AbsoluteFill, Html5Audio, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {ease, focusShot} from "../motion";

// Scratch timing for the exact storyboard narration. Align to the final read.
const narration = [
  {at: 0.6, text: "Every examination begins with a responsibility."},
  {at: 4.0, text: "The right questions."},
  {at: 6.5, text: "The right complexity."},
  {at: 9.1, text: "Complete syllabus coverage."},
  {at: 12.0, text: "Accurate academic outcomes."},
  {at: 15.0, text: "And absolute confidence before approval."},
] as const;

function Paper({style}: {style: CSSProperties}) {
  return (
    <article className="exam-paper" style={style}>
      <header>
        <div className="paper-seal" aria-hidden="true">▥</div>
        <div><p className="mono">DEPARTMENT OF COMPUTER SCIENCE</p><p>End-semester examination</p></div>
      </header>
      <div className="paper-rule" />
      <p className="mono paper-code">CS 204 / SEMESTER IV</p>
      <h2>Data<br />Structures</h2>
      <div className="paper-meta mono"><span>TIME &nbsp; 3 HOURS</span><span>MAX. MARKS &nbsp; 60</span></div>
      <section>
        <p className="mono">SECTION A · SHORT ANSWERS</p>
        <p><b>01.</b> Explain how a stack differs from a queue.</p>
        <p><b>02.</b> Compare array and linked-list insertion.</p>
      </section>
      <section>
        <p className="mono">SECTION B · APPLIED QUESTIONS</p>
        <p><b>03.</b> Trace breadth-first search on the graph below.</p>
        <svg viewBox="0 0 230 65" width="230" height="65" aria-label="Sample graph">
          <path d="M18 34 83 14l65 40 65-20M18 34l130 20M83 14l130 20" fill="none" stroke="#64748b" strokeWidth="1.4" />
          <g fill="#fcfaf3" stroke="#084db5" strokeWidth="1.8">
            <circle cx="18" cy="34" r="7" /><circle cx="83" cy="14" r="7" />
            <circle cx="148" cy="54" r="7" /><circle cx="213" cy="34" r="7" />
          </g>
        </svg>
      </section>
      <footer className="mono"><span>FACULTY REVIEW COPY</span><span>01 / 02</span></footer>
    </article>
  );
}

function Evidence({time, at, left, top, angle, title, children}: {
  time: number;
  at: number;
  left: number;
  top: number;
  angle: number;
  title: string;
  children: ReactNode;
}) {
  const enter = ease(time, at, at + 0.9);
  const merge = ease(time, 15.6, 17.35);
  return (
    <aside className="evidence" style={{
      left,
      top,
      opacity: enter * (1 - ease(time, 16.3, 17.4)),
      translate: `${(1280 - left) * merge}px ${42 * (1 - enter) + (490 - top) * merge}px`,
      rotate: `${angle * (1 - merge)}deg`,
      scale: 1 - 0.46 * merge,
    }}>
      <p className="mono">{title}</p>
      {children}
    </aside>
  );
}

export function ExaminationChallenge({showCaptions, playNarration = false}: {showCaptions: boolean; playNarration?: boolean}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const time = frame / fps;
  const focus = ease(time, 0, 3.8);
  const sweep = ease(time, 4, 15.3);
  const resolve = ease(time, 15.55, 18.15);
  const digital = ease(time, 17.0, 18.6);
  const hook = 1 - ease(time, 2.85, 3.7);
  const detail = focusShot(time, 7.9, 10.4);
  const phrase = narration.findLast(({at}) => time >= at);

  return (
    <AbsoluteFill className="film">
      {playNarration && <Html5Audio src={staticFile("audio/scene-01-ravi.mp3")} />}
      <AbsoluteFill className="desk-surface" style={{opacity: 1 - digital}} />
      <AbsoluteFill className="desk-world" style={{
        opacity: 1 - ease(time, 17, 18.2),
        transform: `translate(${140 - 62 * focus - 52 * sweep - 110 * resolve - 42 * detail}px, ${42 - 56 * focus + 25 * sweep - 19 * detail}px) scale(${1.21 - 0.22 * focus + 0.095 * sweep - 0.26 * resolve + 0.11 * detail})`,
      }}>
        <div className="under-paper" />
        <Paper style={{rotate: `${(-12 + 4 * focus - 3 * sweep) * (1 - resolve)}deg`}} />
        <Evidence time={time} at={4.0} left={1518} top={225} angle={6} title="01 / QUESTION CHECK">
          <strong>The right questions.</strong>
          <span>Clarity · relevance · scope</span>
        </Evidence>
        <Evidence time={time} at={6.5} left={950} top={300} angle={-7} title="02 / MARKS DISTRIBUTION">
          <strong>The right complexity.</strong>
          <div className="mark-bar" aria-hidden="true"><i /><i /><i /></div>
          <span>Section A · Section B · Section C</span>
        </Evidence>
        <Evidence time={time} at={9.1} left={1470} top={600} angle={5} title="03 / SYLLABUS REGISTER">
          <strong>Complete syllabus coverage.</strong>
          <div className="evidence-row"><span>Unit I &nbsp; Stacks and queues</span><span>01</span></div>
          <div className="evidence-row"><span>Unit II &nbsp; Trees and graphs</span><span>02</span></div>
        </Evidence>
        <Evidence time={time} at={12.0} left={966} top={700} angle={-5} title="04 / REVIEW CHECKPOINTS">
          <strong>Academic confidence.</strong>
          <div className="evidence-row"><span>Course outcome alignment</span><span>CO</span></div>
          <div className="evidence-row"><span>Faculty approval</span><span className="pending">PENDING</span></div>
        </Evidence>
        <div className="exam-schedule mono" style={{opacity: ease(time, 2.9, 4.1) * (1 - resolve)}}>
          <p>EXAMINATION SCHEDULE</p>
          <span>09:30 / SEMESTER IV / CS 204</span>
        </div>
      </AbsoluteFill>
      <AbsoluteFill className="desk-vignette" style={{opacity: 1 - digital}} />
      <div className="challenge-copy" style={{opacity: hook, translate: `0 ${-20 * (1 - hook)}px`}}>
        <p className="film-kicker mono"><i /> THE EXAMINATION CHALLENGE</p>
        <h1>Is this exam<br /><em>ready to go?</em></h1>
      </div>
      <div className="challenge-copy" style={{
        opacity: (1 - hook) * (1 - ease(time, 15.55, 17.2)),
        translate: `0 ${24 * hook}px`,
      }}>
        <p className="film-kicker mono"><i /> THE EXAMINATION CHALLENGE</p>
        <h1>Examination<br />Excellence<br />Demands More<br />Than <em>Automation.</em></h1>
      </div>
      <div className="film-folio mono" style={{opacity: ease(time, 0.5, 1.7) * (1 - resolve)}}>
        <span>QUESTRA</span><i /><span>01 / 09</span>
      </div>
      <div className="resolve-light" style={{
        opacity: ease(time, 16.0, 17.15) * (1 - ease(time, 17.2, 19.65)),
      }} />
      <div className="digital-draft" style={{
        opacity: digital,
        scale: 0.9 + 0.1 * digital,
        translate: `0 ${32 * (1 - digital)}px`,
      }}>
        <div className="draft-chrome mono"><span>QUESTRA</span><span>EXAMINATION WORKSPACE</span></div>
        <div className="draft-body">
          <p className="mono">QUESTION PAPER · CS 204</p>
          <h2>End-semester draft</h2>
          <div className="draft-rule" />
          <div className="draft-meta"><span>Semester IV</span><span>Illustrative draft</span></div>
          <span className="draft-status mono"><i /> READY FOR REVIEW</span>
        </div>
      </div>
      {showCaptions && phrase && time < 19.3 && <div className="film-captions">{phrase.text}</div>}
    </AbsoluteFill>
  );
}
