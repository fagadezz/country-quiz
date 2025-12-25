import { useEffect, useState } from "react";
import "./App.css";
import Bgimage from "./assets/resources/bg.jpg";

function App() {
  const [questions, setQuestions] = useState([]);
  const [allCountries, setAllCountries] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);

  const [correctQuestions, setCorrectQuestions] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [options, setOptions] = useState([]);
  const [finished, setFinished] = useState(false);

  // 🔹 Récupérer les pays
  useEffect(() => {
    async function fetchData() {
      const res = await fetch(
        "https://restcountries.com/v3.1/all?fields=name,flag"
      );
      const data = await res.json();

      const shuffled = data.sort(() => 0.5 - Math.random()).slice(0, 10);

      setQuestions(shuffled);
      setAllCountries(data);
    }
    fetchData();
  }, []);

  // 🔹 Générer 4 options
  useEffect(() => {
    if (questions.length === 0 || allCountries.length === 0) return;

    const correctName = questions[currentQuestion]?.name.common;
    if (!correctName) return;

    const opts = [correctName];

    while (opts.length < 4) {
      const random =
        allCountries[Math.floor(Math.random() * allCountries.length)];
      const name = random.name.common;

      if (!opts.includes(name)) {
        opts.push(name);
      }
    }

    setOptions(opts.sort(() => Math.random() - 0.5));
  }, [currentQuestion, questions, allCountries]);

  // 🔹 Répondre
  function handleAnswer(answer) {
    const correctAnswer = questions[currentQuestion].name.common;
    setSelectedAnswer(answer);

    if (answer === correctAnswer) {
      setScore((s) => s + 1);
      setCorrectQuestions((prev) => [...prev, currentQuestion]);
    }

    setTimeout(() => {
      if (currentQuestion + 1 === questions.length) {
        setFinished(true);
      } else {
        setCurrentQuestion((q) => q + 1);
      }
      setSelectedAnswer(null);
    }, 1200);
  }

  // 🔹 Rejouer
  function resetGame() {
    const reshuffled = [...allCountries]
      .sort(() => 0.5 - Math.random())
      .slice(0, 10);

    setQuestions(reshuffled);
    setCurrentQuestion(0);
    setScore(0);
    setCorrectQuestions([]);
    setSelectedAnswer(null);
    setFinished(false);
  }

  return (
    <>
      <div className="bg">
        {" "}
        <img src={Bgimage} alt="bg" />{" "}
      </div>
      {/* Header */}
      <div className="content">
        <h1>🌍 Country Quiz</h1>
        <h4>
          Score {score} / {questions.length}
        </h4>
      </div>

      {/* FIN DU QUIZ */}
      {finished ? (
        <div className="finished">
          <h2>🎉 Quiz Terminé !</h2>
          <h3>
            Score : {score} / {questions.length}
          </h3>
          <button onClick={resetGame}>Rejouer</button>
        </div>
      ) : (
        <div className="game">
          {/* Progress */}
          <div className="progress">
            {questions.map((_, index) => (
              <span
                key={index}
                className={
                  correctQuestions.includes(index) ? "step correct" : "step"
                }
              >
                {index + 1}
              </span>
            ))}
          </div>

          {/* Question */}
          <h2>
            {questions.length > 0 &&
              `Quel est ce pays ? ${questions[currentQuestion]?.flag}`}
          </h2>

          {/* Réponses */}
          <div className="buttons">
            {options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                disabled={selectedAnswer !== null}
                className={
                  selectedAnswer
                    ? option === questions[currentQuestion].name.common
                      ? "correct-btn"
                      : option === selectedAnswer
                      ? "wrong-btn"
                      : ""
                    : ""
                }
              >
                {option}
                {selectedAnswer &&
                  option === questions[currentQuestion].name.common && (
                    <span className="mark">✅</span>
                  )}
                {selectedAnswer &&
                  option === selectedAnswer &&
                  option !== questions[currentQuestion].name.common && (
                    <span className="mark">❌</span>
                  )}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

export default App;
