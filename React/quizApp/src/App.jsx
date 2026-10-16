import React from 'react'
import { useState,useEffect } from 'react';
import'./App.css'

const App = () => {

    let question=[
  {
    id: 1,
    q: "What is the full form of HTML?",
    opstion: ["Hyper Text Markup Language", "Markup Language", "Hyper Markup Language", "None of this"],
    ans: 0
  },
  {
    id: 2,
    q: "Which tag is used to create a paragraph in HTML?",
    opstion: ["<h1>", "<p>", "<div>", "<br>"],
    ans: 1
  },
  {
    id: 3,
    q: "Which tag is used to create a hyperlink?",
    opstion: ["<link>", "<a>", "<href>", "<url>"],
    ans: 1
  },
  {
    id: 4,
    q: "Which tag is used to add an image in HTML?",
    opstion: ["<image>", "<img>", "<picture>", "<src>"],
    ans: 1
  },
  {
    id: 5,
    q: "Which attribute specifies the image path?",
    opstion: ["href", "alt", "src", "link"],
    ans: 2
  },
  {
    id: 6,
    q: "Which tag is used to create an unordered list?",
    opstion: ["<ol>", "<li>", "<ul>", "<list>"],
    ans: 2
  },
  {
    id: 7,
    q: "Which tag is used to create a table row?",
    opstion: ["<td>", "<tr>", "<th>", "<table>"],
    ans: 1
  },
  {
    id: 8,
    q: "Which tag creates the largest heading?",
    opstion: ["<h6>", "<head>", "<h1>", "<heading>"],
    ans: 2
  },
  {
    id: 9,
    q: "Which attribute opens a link in a new tab?",
    opstion: ["target='_blank'", "href='_new'", "open='new'", "tab='new'"],
    ans: 0
  },
  {
    id: 10,
    q: "Which tag is used to create a form?",
    opstion: ["<input>", "<form>", "<label>", "<fieldset>"],
    ans: 1
  },
  {
    id: 11,
    q: "What is the full form of CSS?",
    opstion: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Colorful Style Sheets"],
    ans: 1
  },
  {
    id: 12,
    q: "Which CSS property changes text color?",
    opstion: ["font-color", "text-color", "color", "background-color"],
    ans: 2
  },
  {
    id: 13,
    q: "Which CSS property changes background color?",
    opstion: ["color", "background-color", "bgcolor", "background"],
    ans: 1
  },
  {
    id: 14,
    q: "Which symbol selects a class in CSS?",
    opstion: ["#", ".", "*", "&"],
    ans: 1
  },
  {
    id: 15,
    q: "Which symbol selects an ID in CSS?",
    opstion: [".", "#", "@", "$"],
    ans: 1
  },
  {
    id: 16,
    q: "Which CSS property changes font size?",
    opstion: ["text-size", "font-style", "font-size", "text-font"],
    ans: 2
  },
  {
    id: 17,
    q: "Which CSS property adds space inside an element's border?",
    opstion: ["margin", "padding", "border", "outline"],
    ans: 1
  },
  {
    id: 18,
    q: "Which CSS property adds space outside an element's border?",
    opstion: ["padding", "border", "margin", "width"],
    ans: 2
  },
  {
    id: 19,
    q: "Which CSS declaration creates a Flexbox container?",
    opstion: ["position: flex", "display: flex", "flex: display", "layout: flex"],
    ans: 1
  },
  {
    id: 20,
    q: "Which CSS rule applies styles based on screen size?",
    opstion: ["@keyframes", "@font-face", "@media", "@import"],
    ans: 2
  }
];
const[index ,setIndex]=useState(0)
const [selected ,setSelected]=useState({})
const [time ,setTime]=useState(60)
const[ submitted ,setSubmitted]=useState(false)

useEffect(()=>{
if(submitted)return;


if(time==0){
    nextQuestion()
    setTime(60)
//setSubmitted(true)
return;
}
if(index===question.length){
    setSubmitted(true)
    return;
}
const timer =setTimeout(()=>{
setTime((t)=>t-1)
},1000)
 return ()=>clearTimeout(timer)
},[time,submitted])

 const nextQuestion =()=>{
    if(index==question.length-1){
       setSubmitted(true)
     
    }else{
        setIndex(index+1)
        setTime(60)
    }
}
const score= question.filter((q,i)=>selected[i]===q.ans).length

function restartQuiz(){
    setSubmitted(false)
    setIndex(0)
    setTime(20)
    setSelected({})
}
    
  return (
    <>
    <div className="container">
        <h1>Quiz App</h1>
        {
            !submitted ? (
                <>
                <div className="top">
                    <span>Question {index+1}/{question.length}</span>
                    <span>Time : {time}s</span>
                </div>
                <div className="progress">
                    <div
                    //style={{width:`${(time/60)*100}%`}
                    ></div>
                </div>

                <h2>{question[index].q}</h2>
                {
                    question[index]?.opstion?.map((opstion,i)=>(
                        <label key={opstion} className='opstion'>
                            <input type="radio" 
                            name={`question-${index}`}
                            checked={selected[index]===i}
                            onChange= {()=>setSelected({...selected,[index]:i})}
                            />
                            <span>{opstion}</span>
                        </label>
                    ))
                }
                 <div className="button">
                   <button
                   disabled={index===0} onClick={()=>setIndex(index-1)}
                   >Previos</button>
                   <button
                   onClick={nextQuestion}
                   >{index===question.length-1 ? "Submit Quiz":"Next"}</button>
                 </div>

                </>
            ):(
                <div className="result">
            <h2>Quiz Complete</h2>
            <h1>{score}/{question.length}</h1>
            <p>{}Correct Answer : {score}</p>
            <button onClick={restartQuiz}>Try Again</button>
                </div>
            
            )
        }
    </div>
      
    </>
  )
}

export default App

