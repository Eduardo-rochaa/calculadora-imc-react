import Button from "./Button";
import { useState } from "react";
import "./ImcCalc.css";

const ImcCalc = (props) => {
  const { calcImc } = props;

  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");

  const validDigits = (text) => {
    return text.replace(/[^0-9,]/g, "");
  };

  const handleHeightChange = (e) => {
    const value = validDigits(e.target.value);

    setHeight(value);
  };

  const handleWeightChange = (e) => {
    const value = validDigits(e.target.value);

    setWeight(value);
  };

  const clearInputs = (e) => {
    e.preventDefault();
    setHeight("");
    setWeight("");
  };
  return (
    <div id="calc-container">
      <h2>Calculadora de IMC</h2>
      <form id="imc-form">
        <div className="form-inputs">
          <div className="form-control">
            <label htmlFor="height">Altura:</label>
            <input
              type="text"
              name="height"
              id="height"
              placeholder="Exemplo 1,75"
              onChange={(e) => handleHeightChange(e)}
              value={height}
            />
          </div>
          <div className="form-control">
            <label htmlFor="weight">Peso:</label>
            <input
              type="text"
              name="weight"
              id="weight"
              placeholder="Exemplo 80,5"
              onChange={(e) => handleWeightChange(e)}
              value={weight}
            />
          </div>
        </div>
        <div className="action-control">
          <Button
            id="calc-btn"
            text="Calcular"
            onClick={(e) => calcImc(e, height, weight)}
          />
          <Button id="clear-btn" text="Limpar" onClick={clearInputs} />
        </div>
      </form>
    </div>
  );
};

export default ImcCalc;
