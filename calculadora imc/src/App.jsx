import { data } from "./data/data";
import { useState } from "react";

import ImcCalc from "../components/ImcCalc";
import "./App.css";
import ImcTable from "../components/ImcTable";

function App() {
  const [imc, setImc] = useState("");
  const [info, setInfo] = useState("");
  const [infoClass, setInfoClass] = useState("");

  const calcImc = (e, height, weight) => {
    e.preventDefault();

    if (!height || !weight) return;

    const newWeigth = +weight.replace(",", ".");
    const newHeigth = +height.replace(",", ".");

    const imcNumber = newWeigth / (newHeigth * newHeigth).toFixed(1);

    setImc(imcNumber);

    data.forEach((item) => {
      if (imcNumber >= item.min && imcNumber <= item.max) {
        setInfo(item.info);
        setInfoClass(item.infoClass);
      }
    });

    if (!info) return;
  };

  const handleBackClick = (e) => {
    e.preventDefault();

    setImc("");
    setInfo("");
    setInfoClass("");
  };

  return (
    <div className="container">
      {!imc ? (
        <ImcCalc calcImc={calcImc} />
      ) : (
        <ImcTable
          data={data}
          imc={imc}
          info={info}
          infoClass={infoClass}
          handleBackClick={handleBackClick}
        />
      )}
    </div>
  );
}

export default App;
