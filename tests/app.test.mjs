import assert from "node:assert/strict";
import test from "node:test";
import worker from "../worker/index.js";

test("serves the complete money tracker", async () => {
  const response = await worker.fetch(new Request("https://app.local/"));
  assert.equal(response.status, 200);
  const html = await response.text();
  for (const feature of [
    "Debit opening balance",
    "Credit-card opening available",
    "Cash-in",
    "Recurring mandatory payments",
    "Export Excel CSV",
    "Start fresh month",
  ]) {
    assert.match(html, new RegExp(feature));
  }
});

test("serves installable app assets", async () => {
  const manifestResponse = await worker.fetch(
    new Request("https://app.local/manifest.webmanifest"),
  );
  assert.equal(manifestResponse.headers.get("content-type"), "application/manifest+json");
  const manifest = await manifestResponse.json();
  assert.equal(manifest.name, "Pocket Balance");

  const serviceWorker = await worker.fetch(new Request("https://app.local/sw.js"));
  assert.match(await serviceWorker.text(), /pocket-balance-v3/);
});
