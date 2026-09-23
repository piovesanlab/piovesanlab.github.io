import { readFile, writeFile, rename } from "node:fs/promises";
import { pathToFileURL } from "node:url";

export const orcid = "0000-0001-8210-2390";
const destination = new URL(
  "../src/data/orcid-publications.json",
  import.meta.url,
);

function safeUrl(value) {
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

export function normalizeWorks(record) {
  if (!Array.isArray(record.group) || !record.group.length) {
    throw new Error("ORCID returned no works; preserving the saved list.");
  }
  const publications = new Map();
  for (const group of record.group) {
    const summaries = group["work-summary"];
    if (!Array.isArray(summaries) || !summaries.length)
      throw new Error("Invalid ORCID work group.");
    const work = [...summaries].sort(
      (a, b) =>
        Number(b["display-index"] ?? 0) - Number(a["display-index"] ?? 0) ||
        a["put-code"] - b["put-code"],
    )[0];
    const title = work.title?.title?.value?.trim();
    if (!title || !Number.isInteger(work["put-code"]))
      throw new Error("Invalid ORCID work.");
    const identifiers = [
      ...(work["external-ids"]?.["external-id"] ?? []),
      ...(group["external-ids"]?.["external-id"] ?? []),
    ];
    const doiId = identifiers.find(
      (id) =>
        id["external-id-type"] === "doi" &&
        id["external-id-relationship"] === "self",
    );
    const doi =
      doiId?.["external-id-value"]
        ?.trim()
        .replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, "")
        .toLowerCase() || null;
    const yearValue = work["publication-date"]?.year?.value;
    const year = /^\d{4}$/.test(yearValue ?? "") ? Number(yearValue) : null;
    const publication = {
      title,
      year,
      journal: work["journal-title"]?.value?.trim() || null,
      type: work.type || "other",
      doi,
      url: doi
        ? `https://doi.org/${doi}`
        : safeUrl(work.url?.value) ||
          `https://orcid.org/${orcid}/work/${work["put-code"]}`,
    };
    const key = doi || `orcid:${work["put-code"]}`;
    if (!publications.has(key)) publications.set(key, publication);
  }
  return [...publications.values()].sort(
    (a, b) =>
      (b.year ?? 0) - (a.year ?? 0) ||
      a.title.localeCompare(b.title, "en") ||
      a.url.localeCompare(b.url, "en"),
  );
}

export async function syncPublications({
  fetcher = fetch,
  output = destination,
} = {}) {
  const response = await fetcher(`https://pub.orcid.org/v3.0/${orcid}/works`, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok)
    throw new Error(`ORCID request failed: HTTP ${response.status}`);
  const publications = normalizeWorks(await response.json());
  let previous;
  try {
    previous = JSON.parse(await readFile(output, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  if (
    previous?.orcid === orcid &&
    JSON.stringify(previous.publications) === JSON.stringify(publications)
  ) {
    console.log(`ORCID: ${publications.length} works, unchanged.`);
    return false;
  }
  const data = { orcid, updatedAt: new Date().toISOString(), publications };
  const temporary = new URL(`${output.href}.tmp`);
  await writeFile(temporary, JSON.stringify(data, null, 2) + "\n");
  await rename(temporary, output);
  console.log(`ORCID: saved ${publications.length} works.`);
  return true;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  syncPublications().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
