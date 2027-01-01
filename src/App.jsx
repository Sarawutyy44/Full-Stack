
import { useState } from "react";
import CalculatorHistory from "./components/CalculatorHistory";
import "./App.css";

function App() {
  const [num1, setNum1] = useState("");
  const [operator, setOperator] = useState("+");
  const [num2, setNum2] = useState("");
  const [history, setHistory] = useState([]);

  const calculate = () => {
    if (num1 === "" || num2 === "") {
      alert("กรุณากรอกตัวเลขให้ครบ");
      return;
    }

    const a = Number(num1);
    const b = Number(num2);
    let result;

    switch (operator) {
      case "+":
        result = a + b;
        break;
      case "-":
        result = a - b;
        break;
      case "*":
        result = a * b;
        break;
      case "/":
        if (b === 0) {
          alert("ไม่สามารถหารด้วย 0 ได้");
          return;
        }
        result = a / b;
        break;
      default:
        alert("กรุณาเลือก Operator ให้ถูกต้อง");
        return;
    }

    const newItem = `${a} ${operator} ${b} = ${result}`;

    setHistory((prev) => [...prev, newItem]);
  };

  return (
    <div className="container">
      <h1>เครื่องคิดเลข</h1>

      <div className="calculator">
        <input
          type="number"
          placeholder="ตัวเลขที่ 1"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />

        <select
          value={operator}
          onChange={(e) => setOperator(e.target.value)}
        >
          <option value="+">+</option>
          <option value="-">-</option>
          <option value="*">*</option>
          <option value="/">/</option>
        </select>

        <input
          type="number"
          placeholder="ตัวเลขที่ 2"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />

        <button onClick={calculate}>คำนวณ</button>
      </div>

      <CalculatorHistory history={history} />
    </div>
  );
}

export default App;
