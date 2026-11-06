import { useEffect, useRef, useState } from "react";

import GrabZone from "./components/GrabZone";

const isDevelopment = import.meta.env.DEV;
const question = import.meta.env.VITE_QUESTION;
const yesMessage = import.meta.env.VITE_YES_MESSAGE;

export default function App() {
  const [debug, setDebug] = useState(false);
  const [cursorGrabbed, setCursorGrabbed] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const grabTimer = useRef(null);
  const gameTimer = useRef(null);

  useEffect(() => {
    return () => {
      clearTimeout(grabTimer.current);
      clearTimeout(gameTimer.current);
    };
  }, []);

  const handleToggleDebug = () => {
    setDebug((value) => !value);
  };

  const handleCursorGrabbed = () => {
    setCursorGrabbed(true);
    clearTimeout(grabTimer.current);
    grabTimer.current = setTimeout(() => {
      setCursorGrabbed(false);
    }, 2000);
  };

  const handleButtonClicked = () => {
    setGameOver(true);
    clearTimeout(gameTimer.current);
    gameTimer.current = setTimeout(() => {
      setGameOver(false);
    }, 4000);
  };

  const onYesButtonClicked = () => {
    const phone = import.meta.env.VITE_PHONE_NUMBER;
    if (!phone) return;

    const url = `https://api.whatsapp.com/send?phone=${encodeURIComponent(phone)}&text=${encodeURIComponent(yesMessage)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const screenStyle = cursorGrabbed ? { cursor: "none" } : {};
  const appClass = debug ? "app app--debug" : "app";

  return (
    <div className={appClass} style={screenStyle}>
      <section className="container">
        <h1>Hi there!</h1>
        <p>{question}</p>

        {isDevelopment ? (
          <button className="debug-button" onClick={handleToggleDebug}>
            Debug
          </button>
        ) : null}
      </section>

      <div className="choice-buttons">
        <button
          type="button"
          className="trap-button yes-button"
          onClick={onYesButtonClicked}
        >
          Yes
        </button>
        <button
          type="button"
          className="trap-button"
          onClick={handleButtonClicked}
        >
          {gameOver ? "Sad" : cursorGrabbed ? "Gotcha!" : "No"}
        </button>
      </div>

      <div className="grab-zone-wrapper">
        <GrabZone
          onCursorGrabbed={handleCursorGrabbed}
          cursorGrabbed={cursorGrabbed}
          gameOver={gameOver}
        />
      </div>
    </div>
  );
}
