import React from "react";
import styled from "styled-components";
import Totalscore from "./Totalscore";

const Startgame = ({ toggle }) => {
  return (
    <Container>
      <div class="image">
        <img src="/images/dice.png" />
      </div>

      <div class="content">
        <h1>Dice Game</h1>
        <Button onClick={toggle}>Play Now</Button>
      </div>
    </Container>
  );
};

export default Startgame;

const Container = styled.div`
  max-width: 1180px;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  padding: 20px;
  gap: 30px;

  .content h1 {
    font-size: 96px;
    white-space: nowrap;
    margin: 0;
  }

  .image {
    width: 50%;
  }

  .image img {
    width: 100%;
    height: auto;
  }

  /* Tablet */
  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;

    .content h1 {
      font-size: 60px;
      white-space: normal;
    }

    .image {
      width: 70%;
      margin-right: 0;
    }
  }

  /* Mobile */
  @media (max-width: 480px) {
    .content h1 {
      font-size: 40px;
    }

    .image {
      width: 90%;
    }
  }
`;

const Button = styled.button`
  width: 220px;
  padding: 10px 18px;
  height: 44px;
  min-width: 220px;
  background: #000;
  color: white;
  border: none;
  cursor: pointer;
  font-size: 16px;
  border: 1px solid transparent;
  transition: 0.4s ease-in;

  &:hover {
    background: white;
    border: 1px solid black;
    color: #000;
    transition: 0.3s ease-in;
  }

  @media (max-width: 480px) {
    width: 180px;
    min-width: 180px;
    font-size: 14px;
  }
`;
