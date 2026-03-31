import React, { useState } from "react";
import Startgame from "./components/Startgame";
import Gameplay from "./components/Gameplay";

function App() {
  const [isGameStarted, setIsGameStarted] = useState(false);

  const togglePlay = () => {
    setIsGameStarted(prev => !prev);
  };

  return (
    <div>
      {isGameStarted ? <Gameplay /> : <Startgame toggle={togglePlay} />}
    </div>
  );
}

export default App;