import { useState } from "react";

import { FaEye, FaEyeSlash } from "react-icons/fa";
import "./02-showHidePassword.css";
const ShowHidePassword = () => {
  const [inputData, setInputData] = useState("");
  const [togglePassword, setTogglePassword] = useState(true);

  return (
    <div className="content">
      <label htmlFor="password">Enter Password</label>

      <div className="input-wrapper">
        <input
          id="password"
          type={togglePassword ? "password" : "text"}
          onChange={(e) => setInputData(e.target.value)}
          value={inputData}
        />
        <span
          className="eye"
          onClick={() => {
            setTogglePassword((prev) => !prev);
          }}
        >
          {togglePassword ? <FaEyeSlash /> : <FaEye />}
        </span>
      </div>
    </div>
  );
};
export default ShowHidePassword;
