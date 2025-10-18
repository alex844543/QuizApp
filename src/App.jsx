import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const quiz = [
    {
      question: "What is 2 + 2?",
      options: ["3", "4", "5", "22"],
      correct: "4",
    },
    {
      question: "Which planet is known as the Red Planet?",
      options: ["Earth", "Mars", "Jupiter", "Venus"],
      correct: "Mars",
    },
    {
      question: "What color is the sky?",
      options: ["Green", "Blue", "Red", "Yellow"],
      correct: "Blue",
    },
  ];

  const [index, setIndex] = useState(0); // current question
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [correct, setCorrect] = useState(null);

 const checkAnswer =(option)=>{
  setSelected(option);
  if(option === quiz[index].correct){
  setScore(score +1)
  setCorrect(true)
  }else{
    setCorrect(false)

  }
 }

 const nextQuestion =()=>{
   if(index + 1 < quiz.length){
    setIndex(index + 1);
    setSelected('')
    setCorrect(null)
   }else{
    setShowScore(true)
   }
 }

useEffect(()=>{
  if(correct === true){
    document.body.style.background = 'green'
    document.body.style.color = 'black'
  }else if(correct === false){
    document.body.style.background = 'red'
    document.body.style.color = 'black'

  }else{
    document.body.style.background = 'white'
    document.body.style.color = 'black'

  }
},[correct])

const btn = (option) => {
  if (selected === "") return "white"; // not selected yet
  if (selected === option) {
    return option === quiz[index].correct ? "green" : "red";
  }
  return "white"; // other buttons
};

 

 const reStart = ()=>{
  setIndex(0);
  setSelected('');
  setScore(0);
  setShowScore(false);
  setCorrect(null);
 }

 if(showScore){
  return(
    <div>
      <h1>Quiz Over</h1>
      <h2>Your Total score is : {score}/{quiz.length}</h2>
      <button onClick={reStart}>Restart</button>
    </div>
  )
 }

  return (
    <>
      <div>
        <h1>Small Quiz App</h1>
        <h2>{quiz[index].question}</h2>
        {quiz[index].options.map((option,i)=>(
          <button
          key={i}
          onClick={() => checkAnswer(option)}
          disabled={selected !== ""}
          style={{
            margin: "5px",
            backgroundColor:btn(option),
            padding: "10px 20px",
            cursor: selected === "" ? "pointer" : "not-allowed",
            transition: '0.3s'
          }}
        >
          {option}
        </button>
        ))}
{selected && (
  <p>
    {selected === quiz[index].correct ? "✅ Correct!" : "❌ Wrong!"}
  </p>
)}


{selected &&(
  <button onClick={nextQuestion}>
    Next Question
  </button>
)}



      </div>
    </>
  )
}

export default App
