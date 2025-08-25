import React from "react";
import { hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

const props = window.__SSR_PROPS__ || {};

hydrateRoot(
  document.getElementById("root"),
  <BrowserRouter>
    <App {...props} />
  </BrowserRouter>
);