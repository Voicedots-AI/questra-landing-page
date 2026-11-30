# Questra corporate sales film

The user brief governs production. The corporate sales DOCX supplies the storyboard, on-screen copy and narration. Its suggestions to capture the real interface are reference direction. Product shots will use editable, animated UI reconstructions and illustrative data.

## Architecture

This is a standalone React and TypeScript package. Each approved scene gets an independent 1920 × 1080, 30 fps Remotion composition. The master will place those same components on explicit frame boundaries. Each scene owns its camera, transitions and visual layers. Shared typography, color and easing live in the film stylesheet and motion module. Reuse UI fragments once a second scene actually needs them.

Use deep navy for the stage, white for documents and UI, Questra blue for emphasis and teal for verified states. Keep amber for review exceptions. Give the viewer one focal point per beat. Favor slow camera travel and transitions motivated by the object on screen.

## Implementation plan

| Time | Scene | Production treatment |
| --- | --- | --- |
| 00:00–00:20 | The Examination Challenge | Exam paper and surrounding evidence gather into a single digital draft. Review the opening's visual direction and pacing before building the remaining scenes. |
| 00:20–00:40 | Introducing Questra | Approved brand lockup and restrained curriculum-to-approval node animation. |
| 00:40–01:00 | One Intelligent Master Wizard | Legible setup stepper anchored to confirmed stages and master data and syllabus references. |
| 01:00–01:25 | AI-Powered Question Intelligence | Animate a syllabus topic into question cards with marks, difficulty, outcomes and Bloom tags. |
| 01:25–01:50 | Autonomous Academic Validation | Pair a draft with coverage and validation panels. Show an exception and its context. |
| 01:50–02:15 | Faculty Accountability and Governance | Follow a draft through review, remarks and authorized approval with confirmed role labels. |
| 02:15–02:35 | Complete Institutional Intelligence | Show authorized views for roles confirmed to exist in the product. |
| 02:35–02:50 | The Questra Promise | Resolve to the approved paper and the three pillars. |
| 02:50–03:00 | Powerful Closing and Call to Action | Hold the logo, demo invitation and approved URL for reading. |

The storyboard's narration and timings stay fixed. Match the motion to a read-through, then record the approved read, align subtitles to the recording, and mix the narration with music and effects cleared for the intended release. Review every scene independently before assembling the 1080p master. Use FFmpeg for delivery checks and any required transcoding.

## Reference status

- The DOCX contains the full nine-scene storyboard and no embedded dashboard images or YouTube links.
- The supplied set contains ten unique dashboard views, one repeated Question Papers screenshot and the Questra logo. The supplied logo matches `template-solar-main/public/brand/questra-logo.png` byte for byte. The end card uses the storyboard’s `www.questra.si` address.
- YouTube links are pending. Use them for visual treatment and pacing when supplied.
- Scene 01 uses the selected editable motion-graphics treatment for the desk sequence, with illustrative exam materials.

### Dashboard references by scene

| Scenes | Reference views | Animated elements |
| --- | --- | --- |
| 03 | Master Data Intelligence, Subject Management, Syllabus Library & PDF Viewer | Academic hierarchy and subject selection, verified syllabus, and extracted units. These views anchor the design of the setup steps. |
| 04 | Syllabus Library & PDF Viewer, Question Bank | Follow the selected syllabus unit into the question repository. Attach marks, difficulty, course outcome and Bloom tags to the new question cards. |
| 05 | Coverage Explorer, Bloom’s Analytics, Outcome Mapping, Question Papers | Animate coverage and distribution checks beside the draft. Focus on a single gap with the relevant unit or outcome highlighted. |
| 06 | Review & Approval, Question Papers | Follow a versioned paper from faculty review through moderation to final approval. Use the review checklist, a sample remark and an audit entry to show the handoff. |
| 07 | Reports & Intelligence, Master Data Intelligence | Use the trend line, readiness bars and action items to show institutional visibility. Verify which role-specific views are available before depicting them. |
| 08 | Question Papers, Review & Approval | Resolve the draft preview into an approved paper and its final review record. |

Use the Questra palette and brand across reconstructed views, including those pictured under VoiceDots AI or Academic Portal branding. Keep one illustrative Data Structures exam consistent across scenes. The screenshots inform layout and terminology. Confirm release capabilities separately before locking the product demonstrations.

## Local preview

From this folder, run `npm ci` and `npm run studio`. Select **Scene01-ExaminationChallenge**, **Scene02-IntroducingQuestra**, or **Scene03-MasterWizard**. Run `npm run check` for TypeScript. Use `npm run render:scene01`, `npm run render:scene02`, or `npm run render:scene03` to export an individual review clip to `out/`.

The Scene 01 standalone export is silent. Scenes 02 and 03 use a local Windows voice for the storyboard narration. Turn on `showCaptions` for timed captions or use `playNarration` to toggle the scratch read. Scene 03 follows the supplied dashboard references as an illustrative setup flow.

Select **Scene04-QuestionIntelligence**, **Scene05-AcademicValidation**, or **Scene06-FacultyGovernance** in Studio. Run `npm run render:scene04`, `npm run render:scene05`, or `npm run render:scene06` for the silent 25-second review exports. Enable `playNarration` in Studio for the local scratch read, or `showCaptions` for the timed storyboard text.

Select **Scene07-InstitutionalIntelligence** in Studio or run `npm run render:scene07` for the silent 20-second review export. The four role dashboards use illustrative data. The student view shows institution-published practice content.

Select **Scene08-QuestraPromise** in Studio or run `npm run render:scene08` for the silent 15-second review export.

Select **Scene09-Closing** in Studio or run `npm run render:scene09` for the silent 10-second closing scene. **Questra-FullFilm** assembles all nine editable scenes at their storyboard timecodes with optional captions, scratch narration and original score. The assembled export is `out/questra-corporate-film-1080p.mp4` with selectable English captions. A separate `out/questra-corporate-film.en.srt` is included for players and editors that use a sidecar file.

The revised cut uses feature close-ups, rolling dashboard reveals and an original synthesized score. Its export is `out/questra-corporate-film-motion-1080p.mp4` and uses the same English captions. Run `npm run render:motion` to render the current editable timeline.

The user confirmed the individual or small-team license category. [Remotion license FAQ](https://www.remotion.dev/docs/license/faq)

## Music-led launch cut (70 seconds)

`Questra-Launch-70s` is a separate, voice-free product film inspired by the supplied Sully reference. It uses Questra branding and editable React UI rather than screenshot slides. The original three-minute composition remains available.

- Source: `src/LaunchFilm.tsx`, `src/launch.css`.
- Eight independently renderable compositions: `Launch-Shot-1` through `Launch-Shot-8`.
- Export: `out/questra-launch-70s-1080p.mp4`, 1920×1080, 30fps, 2,100 frames.
- Music: `public/audio/questra-launch-score.mp3`. Original procedural instrumental, 110 BPM, synthesized without third-party samples or melodies. Rebuild with `python scripts/launch-score.py` (NumPy and FFmpeg required).
- No narration and no subtitle track. Product labels and demonstration data are illustrative. English and Tamil questions provide subject variety.
- Type check: `npm run check`. Render: `npm run render:launch`. If Chrome cannot be downloaded, pass `--browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe"`. On Windows sandbox paths containing `!`, set TEMP and TMP to the absolute `out/render-temp` directory for that command.

## Indian English narration

The current editable scenes use locally installed Microsoft Ravi (English, India). Final export: `out/questra-corporate-film-indian-voice-1080p.mp4`. All 47 original narration cues and nine scene boundaries are preserved. `out/ravi/timing.json` records exact text, start, measured duration and SAPI rate for each cue. Regenerate with `powershell -File scripts/generate-ravi.ps1`, then `python scripts/assemble-ravi.py` from the film directory. The assembly reuses the existing motion export video stream and replaces its audio, retaining its subtitle track. Music volume is 0.28; final mix target is -17 LUFS / -2 dBTP. No AI4Bharat audio is used.
`out/questra-launch-70s-preview.mp4` is the reviewed preview, with the corrected Question Bank subject label. It splices corrected frames 524–784 into the full export; the editable source includes the same fix. Re-rendering the composition produces the corrected film directly.

## Continuous motion + jazz revision

The current `Questra-Launch-70s` composition uses a continuous camera push/pull, 0.8-second overlapping handoffs, stronger opening card travel, a smooth question-bank scroll, and staggered UI motion. Headlines fade before the UI close-ups. The 110 BPM track is `public/audio/questra-launch-jazz.mp3`, generated by `scripts/launch-jazz.py` with original piano-like synthesis, walking bass, swung ride and brushed percussion; it uses no third-party samples. Musical four-bar phrase boundaries match the scene boundaries to the nearest video frame.

Revised export: `out/questra-launch-jazz-motion-1080p.mp4`. Earlier preview exports remain available. The music uses synthesized instruments, not recorded acoustic players. No narration or subtitles are included.
Final reviewed jazz revision: `out/questra-launch-jazz-refined-1080p.mp4`. Title fades are separated across the overlap to avoid superimposed headlines.
Latest preview: `out/questra-launch-jazz-continuous-1080p.mp4`, with UI entrances advanced during the overlapping handoffs.
