import { useState } from "react";
import "./App.css";

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function App() {
  const flashcards = [
    { question: "Which piece can jump over other pieces?", answer: "The knight" },
    { question: "What is castling?", answer: "A special move involving the king and rook to improve king safety" },
    { question: "What happens when a pawn reaches the opposite end of the board?", answer: "It can be promoted to a queen, rook, bishop, or knight" },
    { question: "What is a fork in chess?", answer: "A tactic where one piece attacks two or more pieces at the same time" },
    { question: "Who became World Chess Champion in 1972 after defeating Boris Spassky?", answer: "Bobby Fischer" },
    { question: "Which chess computer defeated Garry Kasparov in 1997?", answer: "Deep Blue" },
  ];

  // shuffle ONCE per refresh
  const [deck] = useState(() => shuffle(flashcards));

  const [currentCard, setCurrentCard] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const handleFlip = () => {
    setFlipped(!flipped);
  };

  const handleNext = () => {
    setCurrentCard((prev) => (prev + 1) % deck.length);
    setFlipped(false);
  };

  return (
    <div className="App">
      <h1>Chess Trivia Flashcards</h1>
      <p>Test your knowledge of chess!</p>

      <h3>Total Cards: {deck.length}</h3>

      <div className="card-container" onClick={handleFlip}>
        <div className={`card ${flipped ? "flipped" : ""}`}>
          <div className="card-front">
            {deck[currentCard].question}
          </div>

          <div className="card-back">
            {deck[currentCard].answer}
          </div>
        </div>
      </div>

      <button onClick={handleNext}>Next Card</button>
    </div>
  );
}

export default App;