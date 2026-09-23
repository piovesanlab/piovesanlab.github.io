import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { normalizeWorks, syncPublications } from "./sync-publications.mjs";

const work = (overrides = {}) => ({
  "put-code": 1,
  title: { title: { value: "A publication" } },
  "publication-date": { year: { value: "2025" } },
  "display-index": "0",
  type: "journal-article",
  ...overrides,
});
const record = (...works) => ({
  group: works.map((w) => ({ "work-summary": [w] })),
});
test("selects the preferred summary, deduplicates DOI variants and sorts newest first", () => {
  const ids = (value) => ({
    "external-id": [
      {
        "external-id-type": "doi",
        "external-id-value": value,
        "external-id-relationship": "self",
      },
    ],
  });
  const data = record(
    work({ "external-ids": ids("https://doi.org/10.1234/ABC") }),
    work({ "put-code": 2, "external-ids": ids("10.1234/abc") }),
  );
  data.group.push({
    "work-summary": [
      work(),
      work({
        "put-code": 3,
        "display-index": "1",
        title: { title: { value: "Preferred" } },
        "publication-date": { year: { value: "2026" } },
      }),
    ],
  });
  const result = normalizeWorks(data);
  assert.equal(result.length, 2);
  assert.equal(result[0].title, "Preferred");
  assert.equal(result[1].url, "https://doi.org/10.1234/abc");
});
test("handles missing dates and unsafe URLs; rejects empty or malformed records", () => {
  const [result] = normalizeWorks(
    record(
      work({ "publication-date": null, url: { value: "javascript:alert(1)" } }),
    ),
  );
  assert.equal(result.year, null);
  assert.match(result.url, /^https:\/\/orcid.org\//);
  assert.throws(() => normalizeWorks({ group: [] }));
  assert.throws(() => normalizeWorks(record(work({ title: null }))));
});
test("unchanged sync preserves file bytes; failed responses preserve the last good snapshot", async () => {
  const dir = await mkdtemp(join(tmpdir(), "orcid-test-"));
  const output = pathToFileURL(join(dir, "publications.json"));
  const fetcher = async () => ({ ok: true, json: async () => record(work()) });
  try {
    assert.equal(await syncPublications({ fetcher, output }), true);
    const original = await readFile(output, "utf8");
    assert.equal(await syncPublications({ fetcher, output }), false);
    for (const failed of [
      async () => ({ ok: false, status: 503 }),
      async () => ({ ok: true, json: async () => ({ group: [] }) }),
      async () => {
        throw new Error("offline");
      },
    ]) {
      await assert.rejects(syncPublications({ fetcher: failed, output }));
      assert.equal(await readFile(output, "utf8"), original);
    }
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
