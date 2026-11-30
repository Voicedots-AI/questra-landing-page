import {AbsoluteFill, Freeze, Html5Audio, Img, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {ease} from "../motion";
import {QuestraPromise} from "./QuestraPromise";
import "./closing.css";

const captions = [
  {at: 0.45, text: "The future of examination intelligence is here."},
  {at: 3.8, text: "Questra."},
  {at: 4.9, text: "Request your 30-minute live demonstration today."},
] as const;

export function Closing({showCaptions, playNarration}: {showCaptions: boolean; playNarration: boolean}) {
  const {fps} = useVideoConfig();
  const time = useCurrentFrame() / fps;
  const transition = ease(time, 0.05, 1.1);
  const invite = ease(time, 3.8, 4.8);
  const caption = captions.findLast(({at}) => at <= time);

  return (
    <AbsoluteFill className="film">
      {playNarration && <Html5Audio src={staticFile("audio/scene-09-ravi.mp3")} />}
      {transition < 1 && (
        <Freeze frame={15 * fps - 1}>
          <QuestraPromise showCaptions={false} playNarration={false} />
        </Freeze>
      )}
      <AbsoluteFill className="closing-stage" style={{opacity: transition}}>
        <div className="closing-logo" style={{translate: `0 ${15 * (1 - transition)}px`}}>
          <Img src={staticFile("brand/questra-logo.png")} alt="Questra. Intelligence behind every Question" />
        </div>
        <h1>Your Curriculum. Our Intelligence.<br />Every Paper, Under Control.</h1>
        <div className="closing-invitation" style={{opacity: invite, translate: `0 ${14 * (1 - invite)}px`}}>
          <strong>Request a 30-minute live demo</strong>
          <p>www.questra.si</p>
        </div>
      </AbsoluteFill>
      {showCaptions && caption && time < 8.35 && <div className="film-captions">{caption.text}</div>}
    </AbsoluteFill>
  );
}
