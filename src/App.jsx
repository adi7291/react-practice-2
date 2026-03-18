import { useState } from "react";

import "./App.css";
import FetchApi from "./component/01-FetchApi";
import ShowHidePassword from "./component/02-ShowHidePassword";
import RenderDataFromInput from "./component/03-ShowDataFromInput";
import Inputfield from "./component/04-InputField";
import InputUseRef from "./component/04-InputFieldUseRef";

function App() {
  return (
    <>
      <h1>Hii..</h1>
      <InputUseRef />
      <Inputfield />
      <RenderDataFromInput />

      <ShowHidePassword />

      <FetchApi />
    </>
  );
}

export default App;
