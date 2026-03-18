import { useState, useEffect } from "react";
import "./03-showDataFromInput.css";
const RenderDataFromInput = () => {
  const [inputData, setInputData] = useState("");
  const [renderData, setRenderData] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(inputData);
    setRenderData(inputData);
  };
  const handleChange = (e) => {
    setInputData(e.target.value);
    if (inputData.length < 20) {
      setError("The minimum  character required is 20.");
    }
  };

  return (
    <div className="input-container">
      <label htmlFor="input">Enter your input :</label>
      <input id="input" type="text" value={inputData} onChange={handleChange} />
      {inputData.length < 20 ? (
        <span className="error"> {error}</span>
      ) : (
        <span>The Enter Data is:{inputData}</span>
      )}

      <div className="button-container">
        <button type="submit" onClick={handleSubmit}>
          Submit Data
        </button>
        <span>The Submitted Data is:{renderData}</span>
      </div>
    </div>
  );
};
export default RenderDataFromInput;
