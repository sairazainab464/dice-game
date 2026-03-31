import React from 'react'
import styled from 'styled-components'

const Totalscore = ({ score }) => {
  return (
    <ScoreContainer>
      <h1>{score}</h1>
      <p>Total Score</p>
    </ScoreContainer>
  )
}

export default Totalscore

const ScoreContainer = styled.div`
  max-width: 200px;
  text-align: center;
  
  h1 {
    font-size: 88px;
    line-height: 100px;
    margin: 0;
    
    @media (max-width: 768px) {
      font-size: 64px;
      line-height: 80px;
    }
    
    @media (max-width: 480px) {
      font-size: 48px;
      line-height: 60px;
    }
  }
  
  p {
    font-size: 24px;
    font-weight: 500;
    
    @media (max-width: 768px) {
      font-size: 20px;
    }
    
    @media (max-width: 480px) {
      font-size: 16px;
    }
  }
`