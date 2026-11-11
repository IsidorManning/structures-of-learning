<%*
const created = tp.date.now("YYYY-MM-DD");
const id = `${tp.date.now("YYYYMMDDHHmmss")}`;

const currentFile = app.workspace.getActiveFile();

if (!currentFile) {
  new Notice("No active file.");
  return;
}

// -----------------------------------------------------------------------------
// Files
// -----------------------------------------------------------------------------

const markdownFiles = app.vault.getMarkdownFiles();

const selectableMarkdownFiles = markdownFiles.filter(
  file => file.path !== currentFile.path
);

const pdfFiles = app.vault
  .getFiles()
  .filter(file => file.extension.toLowerCase() === "pdf");

// -----------------------------------------------------------------------------
// Display names and filenames
// -----------------------------------------------------------------------------

function fileDisplayName(file) {
  return file.path;
}

function fileAlias(file) {
  if (file.extension !== "md") {
    return file.basename;
  }

  const cache = app.metadataCache.getFileCache(file);

  const firstHeading = cache?.headings?.find(
    heading => heading.level === 1
  );

  return firstHeading?.heading || file.basename;
}

function safeAlias(value) {
  return value.replace(/\|/g, "–").trim();
}

function slugify(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// -----------------------------------------------------------------------------
// Relative Obsidian links
// -----------------------------------------------------------------------------

function relativePathTo(targetFile, sourceFile) {
  const sourceParts = sourceFile.parent?.path
    ? sourceFile.parent.path.split("/")
    : [];

  let targetPath = targetFile.path;

  // Obsidian wikilinks do not need the .md extension.
  // Other extensions, such as .pdf, must remain.
  if (targetFile.extension === "md") {
    targetPath = targetPath.replace(/\.md$/i, "");
  }

  const targetParts = targetPath.split("/");

  let sharedLength = 0;

  while (
    sharedLength < sourceParts.length &&
    sharedLength < targetParts.length &&
    sourceParts[sharedLength] === targetParts[sharedLength]
  ) {
    sharedLength++;
  }

  const upwardParts = Array(
    sourceParts.length - sharedLength
  ).fill("..");

  const downwardParts = targetParts.slice(sharedLength);

  return [...upwardParts, ...downwardParts].join("/");
}

function relativeWikiLink(targetFile, sourceFile) {
  const relativePath = relativePathTo(targetFile, sourceFile);
  const alias = safeAlias(fileAlias(targetFile));

  return `[[${relativePath}|${alias}]]`;
}

// -----------------------------------------------------------------------------
// Selection helpers
// -----------------------------------------------------------------------------

async function chooseFiles(promptText) {
  const selected = [];

  while (true) {
    const available = selectableMarkdownFiles.filter(
      file => !selected.includes(file)
    );

    if (available.length === 0) {
      break;
    }

    const choice = await tp.system.suggester(
      available.map(fileDisplayName),
      available,
      false,
      `${promptText} — Esc when done`
    );

    if (!choice) {
      break;
    }

    selected.push(choice);
  }

  return selected;
}

// -----------------------------------------------------------------------------
// Literature and other references
// -----------------------------------------------------------------------------

function frontmatterOf(file) {
  return app.metadataCache.getFileCache(file)?.frontmatter;
}

function isLiteratureNote(file) {
  return frontmatterOf(file)?.type === "literature";
}

function authorSurname(author) {
  if (!author) {
    return "";
  }

  if (author.includes(",")) {
    return author.split(",")[0].trim();
  }

  const parts = author.trim().split(/\s+/);

  return parts[parts.length - 1];
}

function literatureAlias(file) {
  const frontmatter = frontmatterOf(file) || {};
  const authors = Array.isArray(frontmatter.authors)
    ? frontmatter.authors
    : frontmatter.authors
      ? [frontmatter.authors]
      : [];

  const firstSurname = authorSurname(authors[0]);
  const authorLabel =
    authors.length > 1
      ? `${firstSurname} et al.`
      : firstSurname;

  const year = frontmatter.year;
  const title = fileAlias(file);

  if (authorLabel && year) {
    return `${authorLabel} (${year}) — ${title}`;
  }

  return frontmatter.citekey || title;
}

function referenceItemLabel(item) {
  if (item.type === "literature") {
    const frontmatter = frontmatterOf(item.file);
    const citekey = frontmatter?.citekey;

    return citekey
      ? `Literature › ${citekey}`
      : `Literature › ${item.file.path}`;
  }

  if (item.file.extension === "pdf") {
    return `PDF › ${item.file.path}`;
  }

  return item.file.path;
}

function wikiLinkWithAlias(
  targetFile,
  sourceFile,
  alias
) {
  const relativePath = relativePathTo(
    targetFile,
    sourceFile
  );

  return `[[${relativePath}|${safeAlias(alias)}]]`;
}

function referenceToWikiLink(item, sourceFile) {
  if (item.type === "literature") {
    return wikiLinkWithAlias(
      item.file,
      sourceFile,
      literatureAlias(item.file)
    );
  }

  return relativeWikiLink(item.file, sourceFile);
}

async function chooseReferences(promptText) {
  const selected = [];

  const literatureItems = selectableMarkdownFiles
    .filter(isLiteratureNote)
    .map(file => ({
      type: "literature",
      file
    }));

  const noteItems = selectableMarkdownFiles
    .filter(file => !isLiteratureNote(file))
    .map(file => ({
      type: "file",
      file
    }));

  const pdfItems = pdfFiles.map(file => ({
    type: "file",
    file
  }));

  const allItems = [
    ...literatureItems,
    ...noteItems,
    ...pdfItems
  ];

  while (true) {
    const available = allItems.filter(
      item => !selected.includes(item)
    );

    if (available.length === 0) {
      break;
    }

    const choice = await tp.system.suggester(
      available.map(referenceItemLabel),
      available,
      false,
      `${promptText} — Esc when done`
    );

    if (!choice) {
      break;
    }

    selected.push(choice);
  }

  return selected;
}

// -----------------------------------------------------------------------------
// Relation rendering
// -----------------------------------------------------------------------------

function relationGroup(label, links) {
  if (!links || links.length === 0) {
    return "";
  }

  const entries = links
    .map(link => `    - ${link}`)
    .join("\n");

  return `- **${label}:**\n${entries}`;
}

// -----------------------------------------------------------------------------
// Title and filename
// -----------------------------------------------------------------------------

const titleInput = await tp.system.prompt(
  "Question title: Write a clear, human-readable title."
);

if (!titleInput) {
  return;
}

const title = titleInput.trim();
const suggestedFilename = slugify(title);

if (!suggestedFilename) {
  new Notice("Could not construct a valid filename from the title.");
  return;
}

const filenameInput = await tp.system.prompt(
  "Filename:",
  suggestedFilename
);

if (!filenameInput) {
  return;
}

const filename = filenameInput
  .trim()
  .replace(/\.md$/i, "");

if (!filename || /[\\/:*?"<>|]/.test(filename)) {
  new Notice("The filename is empty or contains invalid characters.");
  return;
}

const destinationPath = currentFile.parent?.path
  ? `${currentFile.parent.path}/${filename}.md`
  : `${filename}.md`;

const existingFile = app.vault.getAbstractFileByPath(destinationPath);

if (
  existingFile &&
  existingFile.path !== currentFile.path
) {
  new Notice(`A note already exists at '${destinationPath}'.`);
  return;
}

// -----------------------------------------------------------------------------
// Relation prompts
// -----------------------------------------------------------------------------

const parent = await tp.system.suggester(
  selectableMarkdownFiles.map(fileDisplayName),
  selectableMarkdownFiles,
  false,
  "Subquestion of: Select the one broader question, or press Esc."
);

const dependsOn = await chooseFiles(
  "Depends on: What must be understood before this question can be answered?"
);

const relatedTo = await chooseFiles(
  "Related to: What is strongly connected but not a prerequisite?"
);

const motivatedBy = await chooseReferences(
  "Motivated by: What paper, note, observation, or discussion caused this question to arise?"
);

const investigatedBy = await chooseFiles(
  "Investigated by: What experiment notes investigate this question?"
);

const developedIn = await chooseFiles(
  "Developed in: What notes or constructions develop a possible answer?"
);

// -----------------------------------------------------------------------------
// Construct the Relations section
// -----------------------------------------------------------------------------

const relationBlocks = [
  relationGroup(
    "Subquestion of",
    parent
      ? [relativeWikiLink(parent, currentFile)]
      : []
  ),

  relationGroup(
    "Depends on",
    dependsOn.map(file =>
      relativeWikiLink(file, currentFile)
    )
  ),

  relationGroup(
    "Related to",
    relatedTo.map(file =>
      relativeWikiLink(file, currentFile)
    )
  ),

  relationGroup(
    "Motivated by",
    motivatedBy.map(item =>
      referenceToWikiLink(item, currentFile)
    )
  ),

  relationGroup(
    "Investigated by",
    investigatedBy.map(file =>
      relativeWikiLink(file, currentFile)
    )
  ),

  relationGroup(
    "Developed in",
    developedIn.map(file =>
      relativeWikiLink(file, currentFile)
    )
  )
].filter(Boolean);

const relations = relationBlocks.length > 0
  ? relationBlocks.join("\n")
  : "_No relations recorded yet._";

// Rename only. The file is already in the correct thread/questions folder.

await tp.file.rename(filename);

// -----------------------------------------------------------------------------
// Output
// -----------------------------------------------------------------------------

tR += `---
id: ${id}
type: question
status: active
created: ${created}
---

# ${title}

## Relations

${relations}

## Question

## Updates and answers
  - **${created}:** 

## Exploration

*Created ${created}.*
`;
%>