import { useState, useEffect } from "react";

function About() {

  const [count, setCount] = useState(0);
  const [text, setText] = useState("Hello");
  const [word, setWord] = useState(2);
  const [text1, setText1] = useState("hello")

  useEffect(() => {
    setCount(100);
  }, []);

  const changeText = () => {
    setText("New text");
  }

  const numberChange = () => {
    setWord(word + 2);
  }

  return (
    <div className="d-flex flex-column justify-content-center align-items-center mt-5 mb-5 p-5">
      <p>The count is {count}</p>
      <button onClick={() => setCount(count + 1)} >click</button>
      <br />
      <p>{text}</p>
      <button onClick={(changeText)}>Click</button>
      <br />
      <p>The Number {word}</p>
      <button onClick={(numberChange)}>Click the Button </button>
      <br />
      <p>{text1}</p>
      <button on onClick={() => setText1("welcome to react")}>Click</button>
    </div>
  )
}
export default About;