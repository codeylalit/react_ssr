import React from "react";
import ReactDOMServer from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";

export function render(url, props) {
  return ReactDOMServer.renderToString(
    <StaticRouter location={url}>
      <App {...props} />
    </StaticRouter>
  );
}