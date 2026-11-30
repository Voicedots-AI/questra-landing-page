import {Composition, registerRoot} from "remotion";
import "./film.css";
import {FullFilm} from "./FullFilm";
import {LaunchCompositions} from "./LaunchFilm";
import {Closing} from "./scenes/Closing";
import {ExaminationChallenge} from "./scenes/ExaminationChallenge";
import {IntroducingQuestra} from "./scenes/IntroducingQuestra";
import {MasterWizard} from "./scenes/MasterWizard";
import {QuestionIntelligence} from "./scenes/QuestionIntelligence";
import {AcademicValidation} from "./scenes/AcademicValidation";
import {FacultyGovernance} from "./scenes/FacultyGovernance";
import {InstitutionalIntelligence} from "./scenes/InstitutionalIntelligence";
import {QuestraPromise} from "./scenes/QuestraPromise";

function Film() {
  return (
    <>
      <LaunchCompositions />
      <Composition
        id="Questra-FullFilm"
        component={FullFilm}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={5400}
        defaultProps={{showCaptions: false, playNarration: true, playMusic: true}}
      />
      <Composition
        id="Scene01-ExaminationChallenge"
        component={ExaminationChallenge}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={600}
        defaultProps={{showCaptions: false}}
      />
      <Composition
        id="Scene02-IntroducingQuestra"
        component={IntroducingQuestra}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={600}
        defaultProps={{showCaptions: false, playNarration: true}}
      />
      <Composition
        id="Scene03-MasterWizard"
        component={MasterWizard}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={600}
        defaultProps={{showCaptions: false, playNarration: true}}
      />
      <Composition
        id="Scene04-QuestionIntelligence"
        component={QuestionIntelligence}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={750}
        defaultProps={{showCaptions: false, playNarration: false}}
      />
      <Composition
        id="Scene05-AcademicValidation"
        component={AcademicValidation}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={750}
        defaultProps={{showCaptions: false, playNarration: false}}
      />
      <Composition
        id="Scene06-FacultyGovernance"
        component={FacultyGovernance}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={750}
        defaultProps={{showCaptions: false, playNarration: false}}
      />
      <Composition
        id="Scene07-InstitutionalIntelligence"
        component={InstitutionalIntelligence}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={600}
        defaultProps={{showCaptions: false, playNarration: false}}
      />
      <Composition
        id="Scene08-QuestraPromise"
        component={QuestraPromise}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={450}
        defaultProps={{showCaptions: false, playNarration: false}}
      />
      <Composition
        id="Scene09-Closing"
        component={Closing}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={300}
        defaultProps={{showCaptions: false, playNarration: false}}
      />
    </>
  );
}

registerRoot(Film);
