import { useState } from 'react';
import { evaluate } from 'mathjs';
import Display from './components/Display';
import ButtonPanel from './components/ButtonPanel';
import './styles/App.scss';

export default function App() {

  const [input, setInput] = useState("0");
  const [formula, setFormula] = useState("");
  const [evaluated, setEvaluated] = useState(false);

  const isOperator = (char) => /[+\-*/]/.test(char);

  const formatResult = (res) => {
    try {
      const n = typeof res === "number" ? res : parseFloat(res.toString());
      if (!isFinite(n)) return "Error";
      return parseFloat(n.toFixed(10)).toString();
    }
    catch {
      return "Error"
    }
  };

  const handleButtonClick = (value) => {

    // Clear
    if (value === "C") {
      setInput("0");
      setFormula("");
      setEvaluated(false);
      return;
    }


    // Handle Operator is "Equals"

    if (value === "=") {

      if (!formula) return;

       let expression = formula.includes('=') ? input : formula;
       
       while (expression && isOperator(expression.slice(-1))) {
        expression = expression.slice(0, -1);
       }

       if (!expression) return;

      try {
       
        const raw = evaluate(expression);
        const result = formatResult(raw);
        setInput(result);
        setFormula(expression + "=" + result);
        setEvaluated(true);
      } catch {
        setInput("Error");
        setEvaluated(true);
      }
      return;
    }

    // Handle Operators

    if (isOperator(value)) {

      if (evaluated) {
        setFormula(input + value);
        setInput(value);
        setEvaluated(false);
        return;
      }

      if (!formula) {
        if (value === "-") {
          setFormula("-");
          setInput("-");
        }
        return;
      }

      const lastChar = formula.slice(-1);
      let newFormula = formula;

      if (value === "-" && isOperator(lastChar) && isOperator(lastChar) !== "-") {
        newFormula += value;
      } else {
        newFormula = newFormula.replace(/[+\-*/]+$/, "") + value;
      }

      setFormula(newFormula);
      setInput(value);
      setEvaluated(false);
      return;
  };

  // Decimal Handling

  if (value === ".") {
    if (evaluated) {
      setInput("0.");
      setFormula("0.");
      setEvaluated(false);
      return;
    };

    const lastNumber = formula.split(/[+\-*/]/).pop();
    if (lastNumber.includes(".")) return;

    if (lastNumber === '') {
      setInput('0.');
      setFormula(formula + '0.');
    } else {
      setInput((prev) => (isOperator(prev) ? '0' : prev + '.'));
      setFormula((f) => f + '.');
    }
    return;
  }

  // Handle Numbers

  if (/\d/.test(value)) {
    if (evaluated) {
      setInput(value);
      setFormula(value);
      setEvaluated(false);
      return;
    }

    if (input === "0" && value === "0") return;

    const inputIsSingleOperator = isOperator(input) && input.length === 1;
    if (inputIsSingleOperator) {
      setInput(value);
      setFormula((f) => f + value);
      return;
    }

    if (input === "0") {
      setInput(value);
      setFormula((f) => (f === '' ? value : f + value));
      return;
    };

    if (input === "-") {
      setInput('-' + value);
      setFormula((f) => f + value);
      return;
    }

    setInput((prev) => prev + value);
    setFormula((f) => f + value);
    return;
   }
}


  return (
    <div id='app-container' className='wrapper'>
      <div className="container">
      <Display formula={formula} value={input} />
      <ButtonPanel onClick={handleButtonClick} />
      </div>
    </div>
  );
}
