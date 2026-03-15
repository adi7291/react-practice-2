import { useState } from "react";

import "./App.css";
import FetchApi from "./component/01-FetchApi";
import ShowHidePassword from "./component/02-ShowHidePassword";

function App() {
  return (
    <>
      <h1>Hii..</h1>
      <ShowHidePassword />

      <FetchApi />
    </>
  );
}

export default App;
