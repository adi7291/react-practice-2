import { useState } from "react";

const Inputfield = () => {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [data, setData] = useState("");

  return (
    <div className="input-container">
      <label htmlFor="inputField">Enter your Name.</label>
      <input
        type="text"
        id="inputField"
        name="inputField"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          setError("Name is too short.");
        }}
      />
      <button
        onClick={(e) => {
          e.preventDefault;
          setData(name);
        }}
      >
        Submit
      </button>
      {name.length < 5 ? (
        <span className="error">{error}</span>
      ) : (
        <span>Name of the User is: {data}</span>
      )}
    </div>
  );
};
export default Inputfield;
