import { StrictMode, createRef } from "react";
import { createRoot } from "react-dom/client";

import {
  Breadcrumbs,
  Footer,
  FooterMenus,
  Header,
  QABot,
  ResourceCatalog,
  SiteMenus,
  TableOfContents,
  UniversalMenus,
} from "./shadow";

// eslint-disable-next-line no-unused-vars
const createRenderer = (Comp) => {
  return (params = {}) =>
    createRoot(params.target).render(
      <StrictMode>
        <Comp {...params} />
      </StrictMode>,
    );
};

export { loginMenuItem, myAccessMenuItem, universalMenuItems } from "./items";

export const breadcrumbs = createRenderer(Breadcrumbs);
export const footer = createRenderer(Footer);
export const footerMenus = createRenderer(FooterMenus);
export const header = createRenderer(Header);
// The bot loads lazily, so ask() waits for it before handing over the question.
const QA_BOT_READY_TIMEOUT_MS = 10000;

/**
 * Mounts the QA bot and returns a controller for it.
 *
 * ask(question) opens the chat and asks the question as the user. It resolves
 * true if the question was sent.
 */
export const qaBot = (params = {}) => {
  const botRef = createRef();
  createRoot(params.target).render(
    <StrictMode>
      <QABot {...params} botRef={botRef} />
    </StrictMode>,
  );
  return {
    ask: async (question) => {
      const deadline = Date.now() + QA_BOT_READY_TIMEOUT_MS;
      while (!botRef.current?.ask && Date.now() < deadline) {
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
      return botRef.current?.ask ? botRef.current.ask(question) : false;
    },
  };
};
export const resourceCatalog = createRenderer(ResourceCatalog);
export const siteMenus = createRenderer(SiteMenus);
export const tableOfContents = createRenderer(TableOfContents);
export const universalMenus = createRenderer(UniversalMenus);
