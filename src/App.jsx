import { useState } from 'react';
import './App.css';

const questions = [
  {
    question: 'What is the capital of France?',
    options: ['Berlin', 'Madrid', 'Paris', 'London'],
    answer: 'Paris'
  },
  {
    question: 'Which language runs in a web browser?',
    options: ['Java', 'C', 'Python', 'JavaScript'],
    answer: 'JavaScript'
  },
  {
    question: 'What does CSS stand for?',
    options: [
      'Central Style Sheets',
      'Cascading Style Sheets',
      'Cascading Simple Sheets',
      'Cars SUVs Sailboats'
    ],
    answer: 'Cascading Style Sheets'
  }
];

export default function App() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

    function handleAnswer(option) {
    if (option === questions[current].answer) {
      setScore(score + 1);
    }
    const next = current + 1;
    if (next < questions.length) {
      setCurrent(next);
    } else {
      setShowResult(true);
    }
  }

  return (
    <div>
      <h2>Simple Quiz App</h2>

      {showResult ? (
        <div>
          <h3>Quiz Completed!</h3>
          <p>Your Score: {score} / {questions.length}</p>
        </div>
      ) : (
        <div>
          <h3>Question {current + 1}</h3>
          <p>{questions[current].question}</p>

          {questions[current].options.map((option, index) => (
            <div key={index}>
              <button onClick={() => handleAnswer(option)}>
                {option}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
