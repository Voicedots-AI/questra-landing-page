import type {CSSProperties, ReactNode} from "react";
import {AbsoluteFill, Html5Audio, Img, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {ease, focusShot} from "../motion";
import {InstitutionalHandoff} from "./FacultyGovernance";
import "./institutional-intelligence.css";

const captions = [
  {at: 0.35, text: "Purpose-built portals connect faculty, students,"},
  {at: 4.1, text: "Controllers of Examinations and institutional management."},
  {at: 8.2, text: "Dynamic dashboards, intelligent alerts and governed access"},
  {at: 12.65, text: "bring operational visibility, academic insights"},
  {at: 15.65, text: "and stronger control to every authorised stakeholder."},
] as const;

function Portal({time, at, focus, close, side, title, scope, children}: {
  time: number;
  at: number;
  focus: number;
  close: number;
  side: -1 | 1;
  title: string;
  scope: string;
  children: ReactNode;
}) {
  const enter = ease(time, at, at + 1.02);
  const highlight = ease(time, focus, focus + 0.55) * (1 - ease(time, focus + 1.45, focus + 2.2));

  return (
    <section className="ii-portal" style={{
      opacity: enter,
      translate: `${side * (96 * (1 - enter) - 31 * close)}px ${37 * (1 - enter) - 11 * close}px`,
      scale: 0.95 + 0.05 * enter,
      rotate: `${side * 2 * (1 - enter)}deg`,
      borderColor: `rgb(8 77 181 / ${0.16 + 0.35 * highlight})`,
      boxShadow: `0 8px 24px rgb(21 93 163 / ${0.04 + 0.13 * highlight})`,
    }}>
      <header><h3>{title}</h3><span>{scope}</span></header>
      {children}
    </section>
  );
}

export function ApprovedPaperCard({style}: {style: CSSProperties}) {
  return (
    <div className="ii-paper" style={style}>
      <p className="mono">APPROVED QUESTION PAPER / CS 204</p>
      <h2>Approved exam paper</h2>
      <p>End-semester examination · 60 marks · 3 hours</p>
      <div><strong>Version 1.1</strong><span className="qi-chip">Approval recorded</span></div>
    </div>
  );
}

export function InstitutionalIntelligence({showCaptions, playNarration}: {showCaptions: boolean; playNarration: boolean}) {
  const {fps} = useVideoConfig();
  const time = useCurrentFrame() / fps;
  const open = ease(time, 0.45, 2.3);
  const close = ease(time, 17.55, 19.4);
  const alert = ease(time, 10.25, 11.2);
  const controller = focusShot(time, 9.45, 11.65);
  const readiness = focusShot(time, 12.55, 15.35);
  const caption = captions.findLast(({at}) => at <= time);

  return (
    <AbsoluteFill className="film wizard-scene">
      {playNarration && <Html5Audio src={staticFile("audio/scene-07-ravi.mp3")} />}
      <AbsoluteFill className="qi-light" />
      <div className="wizard-folio mono qi-folio">
        <span>{time < 1 ? "QUESTRA / FACULTY GOVERNANCE" : "QUESTRA / INSTITUTIONAL INTELLIGENCE"}</span>
        <span>{time < 1 ? "06 / 09" : "07 / 09"}</span>
      </div>
      <InstitutionalHandoff style={{opacity: 1 - open, scale: 1 + 0.18 * open}} />
      <h1 className="ii-headline" style={{opacity: open * (1 - close) * (1 - controller - readiness)}}>
        One Platform. Every Stakeholder. Complete Visibility.
      </h1>
      <div className="ii-window" style={{
        opacity: open * (1 - close),
        translate: `${99 * controller - 101 * readiness}px ${42 * (1 - open) - 56 * (controller + readiness)}px`,
        scale: 0.93 + 0.07 * open - 0.13 * close + 0.19 * (controller + readiness),
        transformOrigin: "50% 27%",
      }}>
        <header className="qi-chrome">
          <Img src={staticFile("brand/questra-logo.png")} alt="Questra" />
          <span>Institutional overview</span><span className="qi-demo">Illustrative data</span>
        </header>
        <div className="ii-grid">
          <Portal time={time} at={1.45} focus={8.2} close={close} side={-1} title="Faculty" scope="Assigned subjects">
            <div className="ii-row"><div><strong>Engineering Mathematics</strong><p>Faculty review queue</p></div><b>2 pending</b></div>
            <div className="ii-row"><div><strong>End-semester paper</strong><p>CS 204 · v1.1</p></div><b className="ii-good">Approved</b></div>
          </Portal>
          <Portal time={time} at={3.05} focus={15.15} close={close} side={1} title="Students" scope="Published content">
            <div className="ii-row"><div><strong>Digital Electronics practice</strong><p>Logic gates and truth tables</p></div><b className="ii-good">Published</b></div>
            <div className="ii-row"><div><strong>Semester IV</strong><p>Resources released by the institution</p></div></div>
          </Portal>
          <Portal time={time} at={4.6} focus={10.3} close={close} side={-1} title="Controller of Examinations" scope="Approval oversight">
            <div className="ii-row"><div><strong>CS 204 · End-semester paper</strong><p>Approval recorded · 60 marks</p></div><b className="ii-good">Approved</b></div>
            <div className="ii-row" style={{opacity: 0.65 + 0.35 * alert}}>
              <div><strong>Examination readiness</strong><p>Across the current exam cycle</p></div><b className="ii-alert">2 pending approvals</b>
            </div>
          </Portal>
          <Portal time={time} at={6.2} focus={12.9} close={close} side={1} title="Institutional Management" scope="Department overview">
            <div className="ii-readiness">
              {[
                {name: "Computer Science", value: 92},
                {name: "Information Technology", value: 84},
                {name: "Electronics", value: 76},
              ].map(({name, value}, index) => (
                <div key={name}>
                  <span>{name}</span><div><i style={{scale: `${ease(time, 6.85 + index * 0.2, 8.3 + index * 0.2, 0, value / 100)} 1`}} /></div><strong>{value}%</strong>
                </div>
              ))}
            </div>
          </Portal>
        </div>
      </div>
      <ApprovedPaperCard style={{opacity: close, scale: 0.91 + 0.09 * close}} />
      {showCaptions && caption && time < 18.85 && <div className="film-captions">{caption.text}</div>}
    </AbsoluteFill>
  );
}
