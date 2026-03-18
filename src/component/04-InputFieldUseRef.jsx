import { useRef } from "react";

const InputUseRef = () => {
  const inputData = useRef(null);

  return (
    <div className="container-ref">
      <label htmlFor="inputRef">Enter Your Name:</label>
      <input id="inputRef" type="text" ref={inputData} />
      <button
        type="submit"
        onClick={(e) => {
          e.preventDefault;
          console.log(inputData.current.value);
        }}
      >
        Submit REF
      </button>
    </div>
  );
};
export default InputUseRef;
