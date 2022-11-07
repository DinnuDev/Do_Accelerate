import React from "react";
import ReactDOM from "react-dom";
import "./index.css";
import App from "./App";
import "semantic-ui-css/semantic.min.css";
import Loader from "./Utils/Loader";
import { runWithAdal } from "react-adal";
import { authContext } from "./adalConfig";
import AppContextWrapper from "./Pages/AppContextWrapper";
import "react-semantic-toasts/styles/react-semantic-alert.css";

ReactDOM.hydrate(
  <div>
    <AppContextWrapper>
      <Loader />
      <App />
    </AppContextWrapper>
  </div>,

  document.getElementById("root")
);
