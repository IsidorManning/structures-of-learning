<%*
const created = tp.date.now("YYYY-MM-DD");
const currentFile = app.workspace.getActiveFile();

if (!currentFile) {
  new Notice("No active file.");
  return;
}

if (!currentFile.parent || currentFile.parent.name !== "literature") {
  new Notice("Create this note directly inside the 'literature' folder.");
  return;
}

// -----------------------------------------------------------------------------
// BibTeX parsing
// -----------------------------------------------------------------------------

function cleanBibValue(value) {
  return value
    .replace(/[{}]/g, "")
    .replace(/\\&/g, "&")
    .replace(/\\_/g, "_")
    .replace(/\\%/g, "%")
    .replace(/\\['"`^~=.Hckbdruv]\s*([A-Za-z])/g, "$1")
    .replace(/\\['"`^~=.Hckbdruv]\s*\{([A-Za-z])\}/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function readBibValue(input, start) {
  let i = start;

  if (input[i] === "{") {
    let depth = 1;
    const valueStart = ++i;

    while (i < input.length && depth > 0) {
      if (input[i] === "{" && input[i - 1] !== "\\") {
        depth++;
      } else if (input[i] === "}" && input[i - 1] !== "\\") {
        depth--;
      }

      i++;
    }

    if (depth !== 0) {
      throw new Error("Unbalanced braces in BibTeX value.");
    }

    return {
      value: input.slice(valueStart, i - 1),
      next: i
    };
  }

  if (input[i] === '"') {
    const valueStart = ++i;

    while (i < input.length) {
      if (input[i] === '"' && input[i - 1] !== "\\") {
        return {
          value: input.slice(valueStart, i),
          next: i + 1
        };
      }

      i++;
    }

    throw new Error("Unterminated quoted BibTeX value.");
  }

  const valueStart = i;

  while (
    i < input.length &&
    input[i] !== "," &&
    input[i] !== "}" &&
    input[i] !== ")"
  ) {
    i++;
  }

  return {
    value: input.slice(valueStart, i),
    next: i
  };
}

function parseBibTeX(input) {
  const header = input.match(
    /^\s*@([A-Za-z]+)\s*([\{\(])/
  );

  if (!header) {
    throw new Error("Could not find a BibTeX entry.");
  }

  const entryType = header[1].toLowerCase();
  const openingCharacter = header[2];

  let i = input.indexOf(
    openingCharacter,
    header.index
  ) + 1;

  const keyStart = i;

  while (i < input.length && input[i] !== ",") {
    i++;
  }

  if (i >= input.length) {
    throw new Error("Could not find the BibTeX citation key.");
  }

  const originalKey = input
    .slice(keyStart, i)
    .trim();

  i++;

  const fields = {};

  while (i < input.length) {
    while (
      i < input.length &&
      /[\s,]/.test(input[i])
    ) {
      i++;
    }

    if (
      i >= input.length ||
      input[i] === "}" ||
      input[i] === ")"
    ) {
      break;
    }

    const fieldStart = i;

    while (
      i < input.length &&
      /[A-Za-z0-9_-]/.test(input[i])
    ) {
      i++;
    }

    const fieldName = input
      .slice(fieldStart, i)
      .toLowerCase();

    while (i < input.length && /\s/.test(input[i])) {
      i++;
    }

    if (input[i] !== "=") {
      throw new Error(
        `Expected '=' after BibTeX field '${fieldName}'.`
      );
    }

    i++;

    while (i < input.length && /\s/.test(input[i])) {
      i++;
    }

    const parsedValue = readBibValue(input, i);

    fields[fieldName] = cleanBibValue(
      parsedValue.value
    );

    i = parsedValue.next;
  }

  return {
    entryType,
    originalKey,
    fields
  };
}

// -----------------------------------------------------------------------------
// Names, citekeys and filenames
// -----------------------------------------------------------------------------

function splitAuthors(authorField) {
  if (!authorField) {
    return [];
  }

  return authorField
    .split(/\s+and\s+/i)
    .map(author => cleanBibValue(author))
    .filter(Boolean);
}

function surnameOf(author) {
  if (!author) {
    return "Unknown";
  }

  if (author.includes(",")) {
    return author.split(",")[0].trim();
  }

  const parts = author.trim().split(/\s+/);

  return parts[parts.length - 1];
}

function asciiIdentifier(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Za-z0-9]/g, "");
}

function slugify(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const titleStopWords = new Set([
  "a",
  "an",
  "and",
  "as",
  "at",
  "be",
  "by",
  "for",
  "from",
  "in",
  "into",
  "is",
  "of",
  "on",
  "the",
  "to",
  "with"
]);

function significantTitleWords(title) {
  return title
    .replace(/[^A-Za-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .filter(
      word => !titleStopWords.has(word.toLowerCase())
    );
}

function capitalize(value) {
  return value.length === 0
    ? value
    : value[0].toUpperCase() + value.slice(1);
}

// -----------------------------------------------------------------------------
// Get BibTeX from clipboard or prompt
// -----------------------------------------------------------------------------

let bibtex = "";

try {
  bibtex = await tp.system.clipboard();
} catch (_) {
  // Clipboard access may be unavailable on some devices.
}

if (!bibtex || !bibtex.trim().startsWith("@")) {
  bibtex = await tp.system.prompt(
    "Paste one BibTeX entry:",
    "",
    false,
    true
  );
}

if (!bibtex) {
  return;
}

let parsed;

try {
  parsed = parseBibTeX(bibtex.trim());
} catch (error) {
  new Notice(`BibTeX error: ${error.message}`, 8000);
  return;
}

const fields = parsed.fields;
const title = fields.title;
const authors = splitAuthors(fields.author);
const year = fields.year || fields.date?.slice(0, 4);

if (!title) {
  new Notice("The BibTeX entry has no title.");
  return;
}

if (authors.length === 0) {
  new Notice("The BibTeX entry has no authors.");
  return;
}

if (!year || !/^\d{4}$/.test(year)) {
  new Notice("The BibTeX entry has no valid four-digit year.");
  return;
}

const surname = asciiIdentifier(
  surnameOf(authors[0])
);

const titleWords = significantTitleWords(title);
const shortTitleWords = titleWords.slice(0, 2);

const suggestedCitekey =
  `${surname}${year}` +
  shortTitleWords.map(capitalize).join("");

const citekeyInput = await tp.system.prompt(
  "Citekey:",
  suggestedCitekey
);

if (!citekeyInput) {
  return;
}

const citekey = asciiIdentifier(
  citekeyInput.trim()
);

if (!citekey) {
  new Notice("The citekey is invalid.");
  return;
}

const suggestedFilename = slugify(
  `${surname}-${year}-${shortTitleWords.join("-")}`
);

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
  new Notice("The filename contains invalid characters.");
  return;
}

// -----------------------------------------------------------------------------
// Check uniqueness
// -----------------------------------------------------------------------------

const destinationPath =
  `${currentFile.parent.path}/${filename}.md`;

const existingFile = app.vault.getAbstractFileByPath(
  destinationPath
);

if (
  existingFile &&
  existingFile.path !== currentFile.path
) {
  new Notice(`A note already exists at '${destinationPath}'.`);
  return;
}

const duplicateCitekey = app.vault
  .getMarkdownFiles()
  .find(file => {
    if (file.path === currentFile.path) {
      return false;
    }

    const frontmatter =
      app.metadataCache.getFileCache(file)?.frontmatter;

    return frontmatter?.citekey === citekey;
  });

if (duplicateCitekey) {
  new Notice(
    `Citekey '${citekey}' is already used by '${duplicateCitekey.path}'.`,
    8000
  );

  return;
}

// -----------------------------------------------------------------------------
// Optional bibliographic fields
// -----------------------------------------------------------------------------

const arxiv =
  fields.eprint ||
  fields.arxiv ||
  fields.url?.match(
    /arxiv\.org\/(?:abs|pdf)\/([^?#/]+)/
  )?.[1] ||
  "";

const doi = fields.doi || "";

const venue =
  fields.journal ||
  fields.booktitle ||
  fields.publisher ||
  "";

const sourceUrl = arxiv
  ? `https://arxiv.org/abs/${arxiv}`
  : fields.url ||
    (doi ? `https://doi.org/${doi}` : "");

const yaml = [
  `id: ${JSON.stringify(`L-${citekey}`)}`,
  `type: literature`,
  `citekey: ${JSON.stringify(citekey)}`,
  `created: ${created}`,
  `year: ${year}`,
  `authors:`,
  ...authors.map(
    author => `  - ${JSON.stringify(author)}`
  ),
  arxiv
    ? `arxiv: ${JSON.stringify(arxiv)}`
    : "",
  doi
    ? `doi: ${JSON.stringify(doi)}`
    : "",
  venue
    ? `venue: ${JSON.stringify(venue)}`
    : "",
  sourceUrl
    ? `url: ${JSON.stringify(sourceUrl)}`
    : ""
].filter(Boolean).join("\n");

const externalLinks = [];

if (arxiv) {
  externalLinks.push(
    `[arXiv abstract](https://arxiv.org/abs/${arxiv})`
  );

  externalLinks.push(
    `[PDF](https://arxiv.org/pdf/${arxiv})`
  );
} else if (sourceUrl) {
  externalLinks.push(`[Source](${sourceUrl})`);
}

if (doi) {
  externalLinks.push(
    `[DOI](https://doi.org/${doi})`
  );
}

await tp.file.rename(filename);

tR += `---
${yaml}
---

# ${title}

${externalLinks.join(" · ")}

## Summary
`;
%>