import { useMousePosition } from "../hooks/useMousePosition";
import { usePosition } from "../hooks/usePosition";

// SVGs are inlined so the pen doesn't depend on any external asset hosting
const svg = (markup) => `data:image/svg+xml;utf8,${encodeURIComponent(markup)}`;

const SVGS = {
  head: `<svg width="144" height="162" viewBox="0 0 144 162" xmlns="http://www.w3.org/2000/svg"><rect x="15" y="31" fill="#EFCAA0" width="110" height="76"/><rect x="43" y="63" width="11" height="22"/><rect x="86" y="63" width="11" height="22"/><rect x="65" fill="#8C6239" width="79" height="47"/><rect x="1" y="7" fill="#8C6239" width="59" height="36"/><rect x="125" y="74" fill="#EFCAA0" width="15" height="22"/><rect x="118" y="31" fill="#8C6239" width="13" height="51"/><path fill="#8C6239" d="M125,107c0,30-24.6,55-55,55s-55-25-55-55c0,0,24.6,0,55,0S125,107,125,107z"/><rect x="54" y="118" fill="#EFCAA0" width="32" height="11"/><rect y="74" fill="#EFCAA0" width="19" height="22"/><rect x="9" y="36" fill="#8C6239" width="14" height="46"/></svg>`,
  hand: `<svg width="48" height="43" viewBox="0 0 48 43" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24.694" cy="30" r="13" fill="#EFCAA0"/><rect y="27.6642" width="8" height="24" rx="4" transform="rotate(-56.5027 0 27.6642)" fill="#EFCAA0"/><rect x="15.694" y="2.31513" width="8" height="24" rx="4" transform="rotate(-16.8215 15.694 2.31513)" fill="#EFCAA0"/><rect x="1.69397" y="12.6208" width="8" height="24" rx="4" transform="rotate(-44.6362 1.69397 12.6208)" fill="#EFCAA0"/><rect x="40.694" y="13" width="8" height="24" rx="4" transform="rotate(30 40.694 13)" fill="#EFCAA0"/></svg>`,
  "hand-waiting": `<svg width="37" height="41" viewBox="0 0 37 41" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="23.694" cy="28" r="13" fill="#EFCAA0"/><rect x="28.8353" y="13" width="8" height="24" rx="4" transform="rotate(4.3857 28.8353 13)" fill="#EFCAA0"/><path d="M22.0815 6.24521C24.9538 10.2173 28.3814 19.4427 19.1131 24.567" stroke="#EFCAA0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.84553 19.7457C12.7451 19.8945 22.1449 22.8095 20.5479 33.279" stroke="#EFCAA0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.7668 11.4789C16.7851 14.2863 23.0543 21.8726 15.9851 29.7584" stroke="#EFCAA0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  "hand-with-cursor": `<svg width="46" height="47" viewBox="0 0 46 47" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><circle cx="23.5438" cy="29.861" r="13" transform="rotate(13.1704 23.5438 29.861)" fill="#EFCAA0"/><rect x="21.2209" y="6.01976" width="8" height="24" rx="4" transform="rotate(-3.65108 21.2209 6.01976)" fill="#EFCAA0"/><rect x="8.16215" y="13.548" width="8" height="24" rx="4" transform="rotate(-31.4658 8.16215 13.548)" fill="#EFCAA0"/><rect x="14.5392" y="8.24062" width="29" height="29" transform="rotate(13.1704 14.5392 8.24062)" fill="url(#pattern0)"/><rect x="24.1074" y="25.2551" width="8" height="14.9196" rx="4" transform="rotate(-41.8009 24.1074 25.2551)" fill="#EFCAA0"/><rect x="7.18845" y="13.3202" width="8" height="18.729" rx="4" transform="rotate(-31.4658 7.18845 13.3202)" fill="#EFCAA0"/><rect x="21.2209" y="6.01976" width="8" height="15.3269" rx="4" transform="rotate(-3.65108 21.2209 6.01976)" fill="#EFCAA0"/><rect x="3.46907" y="24.8259" width="8" height="15.031" rx="4" transform="rotate(-43.3323 3.46907 24.8259)" fill="#EFCAA0"/><defs><pattern id="pattern0" patternContentUnits="objectBoundingBox" width="1" height="1"><use xlink:href="#image0" transform="scale(0.015625)"/></pattern><image id="image0" width="64" height="64" xlink:href="data:image/png;base64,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"/></defs></svg>`,
  "hand-surfs-up": `<svg width="59" height="53" viewBox="0 0 59 53" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="30.8066" cy="34.6684" rx="10.4143" ry="9.80828" transform="rotate(30.7061 30.8066 34.6684)" fill="#EFCAA0"/><rect x="9.00304" y="14.6946" width="8" height="30.1292" rx="4" transform="rotate(-27.092 9.00304 14.6946)" fill="#EFCAA0"/><rect x="29.3306" y="21.1993" width="8" height="21.0715" rx="4" transform="rotate(-27.092 29.3306 21.1993)" fill="#EFCAA0"/><rect x="51.616" y="21.1228" width="8" height="27.9427" rx="4" transform="rotate(50.2129 51.616 21.1228)" fill="#EFCAA0"/><rect x="22.6371" y="23.7986" width="8" height="20.3984" rx="4" transform="rotate(-27.092 22.6371 23.7986)" fill="#EFCAA0"/></svg>`,
};

const ASSETS = {
  head: svg(SVGS["head"]),
  waiting: svg(SVGS["hand"]),
  stalking: svg(SVGS["hand-waiting"]),
  grabbing: svg(SVGS["hand"]),
  grabbed: svg(SVGS["hand-with-cursor"]),
  shaka: svg(SVGS["hand-surfs-up"]),
};

// Preload images
Object.keys(ASSETS).forEach((key) => {
  const img = new Image();
  img.src = ASSETS[key];
});

export default function Grabber({
  state,
  gameOver,
  extended,
  onCursorGrabbed,
}) {
  const mousePos = useMousePosition();
  const [ref, position] = usePosition();

  const hasPosition =
    Number.isFinite(position.left) && Number.isFinite(position.width);
  const x = hasPosition ? position.left + position.width * 0.5 : 0;
  const y = hasPosition ? position.top + position.height * 0.5 : 0;
  const angle =
    gameOver || !hasPosition
      ? 0
      : Math.atan2(mousePos.x - x, -(mousePos.y - y)) * (180 / Math.PI);

  const rotation = Number.isFinite(angle)
    ? Math.min(Math.max(parseInt(angle, 10), -79), 79)
    : 0;

  const grabberClass = `grabber grabber--${state}${
    extended ? " grabber--extended" : ""
  }`;
  const wrapperStyle = { transform: `rotate(${rotation}deg)` };

  const handImageSrc = ASSETS[state];

  return (
    <div className={grabberClass}>
      <div className="grabber__body"></div>
      <img className="grabber__face" src={ASSETS.head} alt="Grabber face" />
      <div className="grabber__arm-wrapper" ref={ref} style={wrapperStyle}>
        <div className="grabber__arm">
          <img
            className="grabber__hand"
            src={handImageSrc}
            alt="Grabber hand"
            onMouseEnter={onCursorGrabbed}
          />
        </div>
      </div>
    </div>
  );
}
