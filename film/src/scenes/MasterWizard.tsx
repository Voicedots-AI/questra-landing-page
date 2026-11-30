import {AbsoluteFill, Html5Audio, Img, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {ease, focusShot} from "../motion";
import "./master-wizard.css";

const steps = [
  {
    name: "Academic Setup", at: 0, heading: "Set your academic structure",
    description: "Define the academic context for the examination.",
    rows: [["Degree", "B.E."], ["Department", "Computer Science"], ["Semester", "IV"], ["Subject", "Data Structures"]],
    panel: "Subject register", detail: "CS 204", badge: "Core subject",
    note: "Computer Science / Semester IV",
  },
  {
    name: "Syllabus", at: 7.35, heading: "Import and verify the syllabus",
    description: "Use the verified document as the curriculum source.",
    rows: [["Document", "CS 204 syllabus"], ["Version", "v2.1"], ["Review status", "Verified"]],
    panel: "Syllabus PDF", detail: "", badge: "", note: "",
  },
  {
    name: "Question Bank", at: 8.72, heading: "Establish the question bank",
    description: "Connect the repository to the selected subject.",
    rows: [["Repository", "Subject question bank"], ["Scope", "Semester IV"], ["Question metadata", "Marks · Difficulty · CO · Bloom"]],
    panel: "Question preview", detail: "Explain how a stack differs from a queue.", badge: "Short answer",
    note: "Unit I / Stacks and Queues",
  },
  {
    name: "Blueprint", at: 10.8, heading: "Define the exam blueprint",
    description: "Set the structure used to build and validate the paper.",
    rows: [["Exam pattern", "End-semester examination"], ["Total marks", "60"], ["Duration", "3 hours"]],
    panel: "Paper structure", detail: "60 marks", badge: "2 sections",
    note: "A · Short answers / B · Applied questions",
  },
  {
    name: "Approval Hierarchy", at: 13.08, heading: "Set the approval hierarchy",
    description: "Assign review stages before final sign-off.",
    rows: [["01 · Faculty review", "Review the draft"], ["02 · Moderator review", "Resolve remarks"], ["03 · Final approval", "Authorize the paper"]],
    panel: "Review route", detail: "Faculty → Moderator → Final approver", badge: "Multilevel review",
    note: "Academic approval stays with authorized reviewers.",
  },
  {
    name: "Activation", at: 16.9, heading: "Activate the examination workflow",
    description: "Bring the configured stages together.",
    rows: [["Academic setup and syllabus", "✓ Verified"], ["Question bank and blueprint", "✓ Linked"], ["Approval hierarchy", "✓ Configured"]],
    panel: "Workflow status", detail: "Exam workflow", badge: "Ready to activate",
    note: "End-semester examination / CS 204",
  },
] as const;

const captions = [
  {at: 0.45, text: "Questra's intelligent Master Wizard simplifies institutional onboarding."},
  {at: 5.05, text: "Configure academic structures,"},
  {at: 7.35, text: "import syllabi,"},
  {at: 8.72, text: "establish question banks,"},
  {at: 10.8, text: "define examination blueprints"},
  {at: 13.08, text: "and activate multilevel faculty approval hierarchies"},
  {at: 16.9, text: "— all through one guided experience."},
] as const;

export function SyllabusPreview() {
  return (
    <div className="wizard-pdf">
      <p className="mono">CS 204 / SYLLABUS V2.1</p>
      <h3>CS 204 Syllabus</h3>
      <div><b>Unit I</b><strong>Stacks and Queues</strong></div>
      <p>Stack operations · Queue implementations</p>
    </div>
  );
}

export function MasterWizard({showCaptions, playNarration}: {showCaptions: boolean; playNarration: boolean}) {
  const {fps} = useVideoConfig();
  const time = useCurrentFrame() / fps;
  const index = steps.findLastIndex(({at}) => at <= time);
  const step = steps[index];
  const enter = ease(time, 0, 1.7);
  const reveal = ease(time, step.at, step.at + 0.52);
  const activated = time >= 17.5;
  const handoff = ease(time, 18.38, 19.92);
  const detail = focusShot(time, 6.7, 9.35);
  const review = focusShot(time, 12.55, 15.7);
  const caption = captions.findLast(({at}) => at <= time);

  return (
    <AbsoluteFill className="film wizard-scene">
      {playNarration && <Html5Audio src={staticFile("audio/scene-03-ravi.mp3")} />}
      <div className="wizard-folio mono">
        <span>QUESTRA / MASTER WIZARD</span><span>03 / 09</span>
      </div>
      <h2 className="wizard-headline" style={{opacity: enter * (1 - handoff)}}>
        Configure Once. Automate the Entire Journey.
      </h2>
      <div className="wizard-intro-card" style={{opacity: 1 - enter, scale: 1 + 0.08 * enter}}>
        <span className="mono">01</span><div><b>Curriculum</b><p>Academic configuration</p></div>
      </div>
      <div className="wizard-window" style={{
        opacity: enter * (1 - handoff),
        scale: 0.94 + 0.06 * enter + 0.13 * handoff + 0.19 * detail + 0.17 * review,
        translate: `${-33 * detail + 23 * review}px ${(1 - enter) * 35 + 12 * detail}px`,
        transformOrigin: "72% 22%",
      }}>
        <div className="wizard-chrome">
          <Img src={staticFile("brand/questra-logo.png")} alt="Questra" />
          <span>Academic configuration</span>
          <span className="wizard-sample">Illustrative data</span>
        </div>
        <aside className="wizard-rail">
          <p className="mono">GUIDED SETUP</p>
          <h2>Master Wizard</h2>
          <div className="wizard-progress" aria-hidden="true"><i style={{
            scale: `${ease(time, step.at, step.at + 0.6, index / steps.length, (index + 1) / steps.length)} 1`,
          }} /></div>
          <ol>
            {steps.map(({name}, stepIndex) => (
              <li key={name} className={stepIndex === index ? "active" : undefined}>
                <span className={stepIndex < index || activated ? "done" : undefined}>
                  {stepIndex < index || activated ? "✓" : String(stepIndex + 1).padStart(2, "0")}
                </span>{name}
              </li>
            ))}
          </ol>
        </aside>
        <main className="wizard-content">
          <p className="wizard-step-label mono">STEP {String(index + 1).padStart(2, "0")} / 06</p>
          <div className="wizard-beat" style={{opacity: 0.3 + 0.7 * reveal, translate: `0 ${16 * (1 - reveal)}px`}}>
            <h1>{step.heading}</h1>
            <p className="wizard-description">{step.description}</p>
            <div className="wizard-panels">
              <dl>{step.rows.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}</dl>
              <section className="wizard-detail">
                <p className="mono">{step.panel}</p>
                {step.name === "Syllabus" ? <SyllabusPreview /> : (
                  <>
                    <h3>{step.detail}</h3>
                    <p>{step.note}</p>
                    <span className="wizard-pill">{activated ? "✓ Workflow active" : step.badge}</span>
                  </>
                )}
              </section>
            </div>
          </div>
          <footer className="wizard-actions">
            <span>Computer Science / Semester IV</span>
            <b>{activated ? "✓ Setup complete" : step.name === "Activation" ? "Activate workflow" : "Continue →"}</b>
          </footer>
        </main>
      </div>
      <div className="wizard-handoff" style={{opacity: handoff, scale: 0.78 + 0.22 * handoff}}>
        <SyllabusPreview />
      </div>
      {showCaptions && caption && time < 19.08 && <div className="film-captions">{caption.text}</div>}
    </AbsoluteFill>
  );
}
