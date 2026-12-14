import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { useSession } from "next-auth/react";
import SyncProvider from "@/components/SyncProvider";

function Status() {
  return useSession().status;
}

test("guest deployments resolve immediately while configured accounts wait for Auth.js", () => {
  const render = (enabled: boolean) => renderToStaticMarkup(
    createElement(SyncProvider, { enabled }, createElement(Status)),
  );
  assert.equal(render(false), "unauthenticated");
  assert.equal(render(true), "loading");
});
