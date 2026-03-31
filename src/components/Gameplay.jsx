import React, { useState } from 'react';
import Totalscore from './Totalscore';
import NumberSelector from './NumberSelector';
import styled from 'styled-components';
import Rolldice from './Rolldice';

const Gameplay = () => {
  const [score, setScore] = useState(0);
  const [selectedNumber, setSelectedNumber] = useState(null);
  const [currentDice, setCurrentDice] = useState(1);
  const [error, setError] = useState("");
  const [showRules, setShowRules] = useState(false);

  // Generate random number for dice
  const generateRandomNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min) + min);
  }

  // Handle dice roll
  const rollDice = () => {
    if (!selectedNumber) {
      setError("Please select a number first!");
      return;
    }
    
    setError("");
    const newNumber = generateRandomNumber(1, 7);
    setCurrentDice(newNumber);
    
    // Check if selected number matches dice roll
    if (selectedNumber === newNumber) {
      setScore(prevScore => prevScore + selectedNumber);
    } else {
      setScore(prevScore => {
        const newScore = prevScore - 2;
        return newScore < 0 ? 0 : newScore;
      });
    }
    
    setSelectedNumber(null);
  }

  // Reset score
  const resetScore = () => {
    setScore(0);
    setSelectedNumber(null);
    setError("");
  }

  return (
    <Main>
      <Top>
        <Totalscore score={score} />
        <NumberSelector 
          selectedNumber={selectedNumber}
          setSelectedNumber={setSelectedNumber}
          error={error}
        />
      </Top>
      <Dice>
        <Rolldice 
          currentDice={currentDice}
          rollDice={rollDice}
          resetScore={resetScore}
          showRules={showRules}
          setShowRules={setShowRules}
        />
      </Dice>
    </Main>
  );
};

export default Gameplay;

// Styled Components - Responsive
const Main = styled.main`
  display: flex;
  flex-direction: column; 
  align-items: center;   
  margin: 20px;
  gap: 40px;             
  width: 100%;
  
  @media (max-width: 768px) {
    margin: 10px;
    gap: 30px;
  }
  
  @media (max-width: 480px) {
    margin: 5px;
    gap: 20px;
  }
`;

const Top = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  max-width: 1200px;
  padding: 0 60px;
  
  @media (max-width: 1024px) {
    padding: 0 40px;
  }
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    gap: 30px;
    padding: 0 20px;
  }
  
  @media (max-width: 480px) {
    padding: 0 10px;
    gap: 20px;
  }
`;

const Dice = styled.div`
  display: flex;
  justify-content: center; 
  width: 100%;
`;