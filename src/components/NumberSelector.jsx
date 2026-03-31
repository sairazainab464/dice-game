import React from "react";
import styled from "styled-components";

const NumberSelector = ({ selectedNumber, setSelectedNumber, error }) => {
    const arrnum = [1,2,3,4,5,6];

    return (
        <SelectorContainer>
            <Container>
                {arrnum.map((value, i) => (
                    <Box 
                        isselected={value === selectedNumber}
                        key={i} 
                        onClick={() => setSelectedNumber(value)}
                    >
                        {value}
                    </Box>
                ))}
            </Container>
            <Para>Select Number</Para>
            {error && <ErrorText>{error}</ErrorText>}
        </SelectorContainer>
    );
};

export default NumberSelector;

const SelectorContainer = styled.div`
  text-align: center;
`;

const Box = styled.div`
  height: 72px;
  width: 72px;
  border: 1px solid black;
  display: grid;
  place-items: center;
  font-size: 24px;
  font-weight: 700;
  background-color: ${(props) => (props.isselected ? "black" : "white")};
  color: ${(props) => (props.isselected ? "white" : "black")};
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    transform: scale(1.05);
  }
  
  @media (max-width: 768px) {
    height: 60px;
    width: 60px;
    font-size: 20px;
  }
  
  @media (max-width: 480px) {
    height: 45px;
    width: 45px;
    font-size: 18px;
  }
`

const Container = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  
  @media (max-width: 480px) {
    gap: 8px;
  }
`

const Para = styled.p`
  font-weight: 600;
  margin-top: 10px;
  text-align: center;
  
  @media (max-width: 768px) {
    font-size: 14px;
  }
  
  @media (max-width: 480px) {
    font-size: 12px;
  }
`

const ErrorText = styled.p`
  color: red;
  font-size: 14px;
  margin-top: 10px;
  text-align: center;
  
  @media (max-width: 480px) {
    font-size: 12px;
  }
`