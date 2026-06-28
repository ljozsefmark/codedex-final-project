import { useState } from "react";
import Question from "./Question";
import Results from "./Results";
import { questions } from "../data/questions";
import { emptyScores, addAnswer, computeResult } from "../data/scoring";

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState(emptyScores);

  function handleAnswer(answer) {
    setScores((prev) => addAnswer(prev, answer));
    setCurrentQuestion((prev) => prev + 1);
  }

  if (currentQuestion < questions.length) {
    const q = questions[currentQuestion];
    return (
      <Question
        question={q.question}
        options={q.options}
        onAnswer={handleAnswer}
      />
    );
  }
  const { element, artwork } = computeResult(scores);
  return <Results element={element} artwork={artwork} />;
}
