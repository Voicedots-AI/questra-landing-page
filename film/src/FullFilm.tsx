import {AbsoluteFill, Html5Audio, Series, staticFile, useVideoConfig} from "remotion";
import {AcademicValidation} from "./scenes/AcademicValidation";
import {Closing} from "./scenes/Closing";
import {ExaminationChallenge} from "./scenes/ExaminationChallenge";
import {FacultyGovernance} from "./scenes/FacultyGovernance";
import {InstitutionalIntelligence} from "./scenes/InstitutionalIntelligence";
import {IntroducingQuestra} from "./scenes/IntroducingQuestra";
import {MasterWizard} from "./scenes/MasterWizard";
import {QuestraPromise} from "./scenes/QuestraPromise";
import {QuestionIntelligence} from "./scenes/QuestionIntelligence";

type FullFilmProps = {showCaptions: boolean; playNarration: boolean; playMusic: boolean};

export function FullFilm({showCaptions, playNarration, playMusic}: FullFilmProps) {
  const {fps} = useVideoConfig();
  const sceneProps = {showCaptions, playNarration};

  return (
    <AbsoluteFill>
      {playMusic && <Html5Audio src={staticFile("audio/questra-motion-score.mp3")} volume={0.28} />}
      <Series>
        <Series.Sequence name="01 · Examination Challenge" durationInFrames={20 * fps} premountFor={fps}>
          <ExaminationChallenge {...sceneProps} />
        </Series.Sequence>
        <Series.Sequence name="02 · Introducing Questra" durationInFrames={20 * fps} premountFor={fps}>
          <IntroducingQuestra {...sceneProps} />
        </Series.Sequence>
        <Series.Sequence name="03 · Master Wizard" durationInFrames={20 * fps} premountFor={fps}>
          <MasterWizard {...sceneProps} />
        </Series.Sequence>
        <Series.Sequence name="04 · Question Intelligence" durationInFrames={25 * fps} premountFor={fps}>
          <QuestionIntelligence {...sceneProps} />
        </Series.Sequence>
        <Series.Sequence name="05 · Academic Validation" durationInFrames={25 * fps} premountFor={fps}>
          <AcademicValidation {...sceneProps} />
        </Series.Sequence>
        <Series.Sequence name="06 · Faculty Governance" durationInFrames={25 * fps} premountFor={fps}>
          <FacultyGovernance {...sceneProps} />
        </Series.Sequence>
        <Series.Sequence name="07 · Institutional Intelligence" durationInFrames={20 * fps} premountFor={fps}>
          <InstitutionalIntelligence {...sceneProps} />
        </Series.Sequence>
        <Series.Sequence name="08 · The Questra Promise" durationInFrames={15 * fps} premountFor={fps}>
          <QuestraPromise {...sceneProps} />
        </Series.Sequence>
        <Series.Sequence name="09 · Closing" durationInFrames={10 * fps} premountFor={fps}>
          <Closing {...sceneProps} />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
}
