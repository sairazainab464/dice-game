import React from 'react'
import styled from 'styled-components'

const Rolldice = ({ currentDice, rollDice, resetScore, showRules, setShowRules }) => {
    return (
        <DiceContainer>
            <DiceImage 
                src={`/images/${currentDice}.PNG`} 
                alt="Dice" 
                onClick={rollDice}
            />
            <ClickText>Click on Dice to roll</ClickText>
            <Button onClick={resetScore}>Reset Score</Button>
            <Rulebutton onClick={() => setShowRules(!showRules)}>
                {showRules ? "Hide Rules" : "Show Rules"}
            </Rulebutton>
            {showRules && (
                <RulesContainer>
                    <RulesTitle>🎲 How to Play</RulesTitle>
                    <RulesList>
                        <li>Select any number from 1 to 6</li>
                        <li>Click on the dice to roll</li>
                        <li>If selected number matches dice number → <span className="win">You get +{currentDice} points</span></li>
                        <li>If wrong guess → <span className="lose">2 points deducted</span></li>
                        <li>Score will never go below 0</li>
                    </RulesList>
                </RulesContainer>
            )}
        </DiceContainer>
    )
}

export default Rolldice

const DiceContainer = styled.div`
    display: flex;
    align-items: center;
    flex-direction: column;
    gap: 10px;
`

const DiceImage = styled.img`
    height: 30vh;
    width: 30vw;
    object-fit: contain;
    cursor: pointer;
    transition: transform 0.1s;
    
    &:active {
        transform: scale(0.95);
    }
    
    @media (max-width: 768px) {
        height: 25vh;
        width: 35vw;
    }
    
    @media (max-width: 480px) {
        height: 20vh;
        width: 40vw;
    }
`

const ClickText = styled.p`
    font-size: 18px;
    color: #666;
    margin: 0;
    
    @media (max-width: 768px) {
        font-size: 16px;
    }
    
    @media (max-width: 480px) {
        font-size: 14px;
    }
`

const Button = styled.button`
    background-color: white;
    color: black;
    border: 1px solid black;
    font-size: 20px;
    padding: 9px 40px;
    border-radius: 5px;
    font-weight: 600;
    cursor: pointer;
    
    &:hover {
        background-color: #f0f0f0;
    }
    
    @media (max-width: 768px) {
        font-size: 18px;
        padding: 8px 30px;
    }
    
    @media (max-width: 480px) {
        font-size: 16px;
        padding: 6px 20px;
    }
`

const Rulebutton = styled.button`
    background-color: black;
    color: white;
    padding: 9px 40px;
    font-size: 20px;
    font-weight: 600;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    
    &:hover {
        background-color: #333;
    }
    
    @media (max-width: 768px) {
        font-size: 18px;
        padding: 8px 30px;
    }
    
    @media (max-width: 480px) {
        font-size: 16px;
        padding: 6px 20px;
    }
`

const RulesContainer = styled.div`
    margin-top: 20px;
    padding: 20px;
    background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
    border-radius: 10px;
    max-width: 350px;
    width: 100%;
    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
    animation: slideDown 0.3s ease-out;
    
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @media (max-width: 768px) {
        max-width: 300px;
        padding: 15px;
    }
    
    @media (max-width: 480px) {
        max-width: 250px;
        padding: 12px;
    }
`

const RulesTitle = styled.h3`
    margin: 0 0 15px 0;
    color: #333;
    font-size: 20px;
    text-align: center;
    
    @media (max-width: 768px) {
        font-size: 18px;
        margin-bottom: 12px;
    }
    
    @media (max-width: 480px) {
        font-size: 16px;
        margin-bottom: 10px;
    }
`

const RulesList = styled.ul`
    margin: 0;
    padding-left: 20px;
    
    li {
        margin: 10px 0;
        color: #555;
        line-height: 1.5;
        
        .win {
            color: green;
            font-weight: bold;
        }
        
        .lose {
            color: red;
            font-weight: bold;
        }
    }
    
    @media (max-width: 768px) {
        padding-left: 15px;
        
        li {
            font-size: 13px;
            margin: 8px 0;
        }
    }
    
    @media (max-width: 480px) {
        padding-left: 12px;
        
        li {
            font-size: 11px;
            margin: 6px 0;
        }
    }
`