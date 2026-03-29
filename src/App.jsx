import { useState } from "react";

import "./App.css";
import FetchApi from "./component/01-FetchApi";
import ShowHidePassword from "./component/02-ShowHidePassword";
import RenderDataFromInput from "./component/03-ShowDataFromInput";
import Inputfield from "./component/04-InputField";
import InputUseRef from "./component/04-InputFieldUseRef";
import Form1 from "./component/05-Form";
import Form2 from "./component/06-Form";

function App() {
  return (
    <>
      <h1>Hii..</h1>
      <Form2/>
      <Form1 />
      <InputUseRef />
      <Inputfield />
      <RenderDataFromInput />

      <ShowHidePassword />

      <FetchApi />
    </>
  );
}

export default App;
