import { test } from "node:test";
import assert from "node:assert/strict";
import { taskXmlContent } from "../src/scheduler.mjs";

test("Windows task runs node under headless conhost so no window opens", () => {
  const xml = taskXmlContent("C:\\Program Files\\nodejs\\node.exe", "C:\\a & b\\cli.mjs", 4);
  assert.match(xml, /<Command>[^<]*conhost\.exe<\/Command>/);
  assert.ok(xml.includes(
    '<Arguments>--headless "C:\\Program Files\\nodejs\\node.exe" "C:\\a &amp; b\\cli.mjs" run --quiet</Arguments>',
  ));
});
