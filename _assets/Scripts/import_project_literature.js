/* Templater user script. Run from the personal paper note with tp.user.import_project_literature(tp). */
const BIB_FIELDS = ["year", "authors", "doi", "arxiv", "venue", "url", "pdf_url", "isbn", "issn", "volume", "number", "pages", "publisher", "journal", "booktitle"];

function buildNote(metadata, body, topic, subtopic, created, relevance) {
  if (!["core", "high", "medium", "low"].includes(relevance)) throw new Error("Choose a project relevance score.");
  const scalar = value => typeof value === "string" || typeof value === "number";
  if (typeof metadata.citekey !== "string" || !metadata.citekey.trim()) {
    throw new Error("The personal note needs a citekey in its properties.");
  }
  const title = metadata.title || body.match(/^#\s+(.+)$/m)?.[1];
  if (typeof title !== "string" || !title.trim()) throw new Error("The note needs a title property or a # heading.");
  const data = {
    id: `L-${metadata.citekey}`, type: "literature", citekey: metadata.citekey,
    title: title.trim(), created, topic: topic.trim(), subtopic: subtopic.trim(), relevance
  };
  for (const field of BIB_FIELDS) {
    const value = metadata[field];
    if (value === undefined || value === null || value === "") continue;
    if (field === "authors") {
      if (!(typeof value === "string" || (Array.isArray(value) && value.every(scalar)))) {
        throw new Error("Authors must be text or a list of names.");
      }
    } else if (!scalar(value)) throw new Error(`Invalid bibliographic field: ${field}`);
    data[field] = value;
  }
  // No vault paths, wikilinks, local PDFs, or non-web URLs may enter the copy.
  for (const [key, value] of Object.entries(data)) {
    const values = Array.isArray(value) ? value : [value];
    if (values.some(item => /\[\[|obsidian:|file:|(?:^|\s)[A-Za-z]:[\\/]|(?:^|\s)\.{1,2}[\\/]/i.test(String(item)))) {
      throw new Error(`Remove the local link/path from '${key}' before importing.`);
    }
    if (["url", "pdf_url"].includes(key) && !/^https?:\/\//i.test(String(value))) {
      throw new Error(`'${key}' must be an external HTTP(S) URL.`);
    }
  }
  const yaml = Object.entries(data).map(([key, value]) => `${key}: ${JSON.stringify(value)}`).join("\n");
  const links = [];
  if (data.arxiv) {
    const id = String(data.arxiv).replace(/^arxiv:/i, "").replace(/\.pdf$/i, "");
    links.push(`[arXiv abstract](https://arxiv.org/abs/${encodeURIComponent(id)})`);
    links.push(`[PDF](https://arxiv.org/pdf/${encodeURIComponent(id)})`);
  }
  if (data.doi) links.push(`[DOI](https://doi.org/${String(data.doi).replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, "")})`);
  for (const field of ["url", "pdf_url"]) {
    if (data[field]) links.push(`[${field === "url" ? "Source" : "PDF"}](<${String(data[field]).replace(/>/g, "%3E")}>)`);
  }
  return `---\n${yaml}\n---\n\n# ${data.title}\n\n${links.join(" · ")}\n\n## Relevancy to the project\n\n`;
}

async function importProjectLiterature(tp) {
  const app = tp.app;
  const source = app.workspace.getActiveFile();
  if (!source) throw new Error("Open the personal paper note first.");
  const metadata = app.metadataCache.getFileCache(source)?.frontmatter || {};
  const body = await app.vault.read(source);
  // Desktop-only: the project is deliberately outside the personal vault.
  const fs = require("fs").promises;
  const path = require("path");
  const os = require("os");
  const projectRoot = process.env.STRUCTURES_OF_LEARNING_ROOT || path.join(
    os.homedir(), ...(process.platform === "win32" ? ["Documents"] : []),
    "Life", "Repositories", "structures-of-learning"
  );
  const folder = path.join(projectRoot, "literature");
  if (!(await fs.stat(folder)).isDirectory()) throw new Error(`Missing project literature folder: ${folder}`);
  if (typeof metadata.citekey !== "string" || !metadata.citekey.trim()) throw new Error("The personal note needs a citekey in its properties.");
  const files = [];
  async function collect(dir) {
    for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
      const target = path.join(dir, entry.name);
      if (entry.isDirectory() && !entry.name.startsWith(".")) await collect(target);
      else if (entry.isFile() && entry.name.toLowerCase().endsWith(".md")) files.push(target);
    }
  }
  await collect(folder);
  const matches = [];
  for (const file of files) {
    const text = await fs.readFile(file, "utf8");
    const frontmatter = text.replace(/^\uFEFF/, "").match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
    if (frontmatter && tp.obsidian.parseYaml(frontmatter[1])?.citekey === metadata.citekey) matches.push(file);
  }
  if (matches.length > 1) throw new Error("This project already contains multiple notes with this citekey. Resolve them first.");
  if (matches.length === 1) {
    new tp.obsidian.Notice(`Already imported (unchanged): ${matches[0]}`, 12000);
    return matches[0];
  }
  const topic = await tp.system.prompt("Topic:", "");
  if (topic === null) return;
  const subtopic = await tp.system.prompt("Subtopic (optional):", "");
  if (subtopic === null) return;
  const relevance = await tp.system.suggester(
    ["Core — central to the research program", "High — directly useful", "Medium — potentially useful", "Low — background"],
    ["core", "high", "medium", "low"], false, "Relevance to this project"
  );
  if (!relevance) return;
  const content = buildNote(metadata, body, topic || "Uncategorized", subtopic, tp.date.now("YYYY-MM-DD"), relevance);
  const name = source.basename;
  if (!name || /[\\/:*?"<>|]/.test(name) || name.toLowerCase() === "readme") throw new Error("Choose a valid paper filename other than README before importing.");
  if (/[. ]$/.test(name) || /^(?:CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)/i.test(name)) throw new Error("Choose a cross-platform paper filename.");
  const destination = path.join(folder, `${name}.md`);
  // Exclusive creation protects existing project notes, even if a collision occurs.
  await fs.writeFile(destination, content, { encoding: "utf8", flag: "wx" });
  new tp.obsidian.Notice(`Imported project literature: ${destination}`, 12000);
  return destination;
}

module.exports = importProjectLiterature;
module.exports.buildNote = buildNote;
