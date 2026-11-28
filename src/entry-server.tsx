import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { getMeta, renderHeadTags, indexablePaths } from "./seo/meta";

export const render = (url: string) => ({
  html: renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  ),
  head: renderHeadTags(getMeta(url)),
});

export { indexablePaths };
