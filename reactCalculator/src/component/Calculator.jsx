import React, { useState } from 'react'
import { evaluate } from 'mathjs'

const Calculator = () => {

  const [input, setInput] = useState("");

  const display = (value) => {
    setInput(input + value);
  }

  const calculate = () => {
    const result = evaluate(input);
    setInput(result);
  }

  const clear = () => {
    setInput("");
  }
  return (
    <form className="calculator" name="calc">
      <input type="text" placeholder="0" className="value" value={input} />
      <span onClick={clear} className="clear">c</span>
      <span onClick={() => display("/")}>/</span>
      <span onClick={() => display("*")}>*</span>
      <span onClick={() => display("7")}>7</span>
      <span onClick={() => display("8")}>8</span>
      <span onClick={() => display("9")}>9</span>
      <span onClick={() => display("-")}>-</span>
      <span onClick={() => display("4")}>4</span>
      <span onClick={() => display("5")}>5</span>
      <span onClick={() => display("6")}>6</span>
      <span onClick={() => display("+")} className="plus">+</span>
      <span onClick={() => display("1")}>1</span>
      <span onClick={() => display("2")}>2</span>
      <span onClick={() => display("3")}>3</span>
      <span onClick={() => display("0")}>0</span>
      <span onClick={() => display("00")}>00</span>
      <span onClick={() => display(".")}>.</span>
      <span onClick={calculate} className="num equal">=</span>
    </form>
  )
}

export default Calculator
