This document defines the rules and principles governing how I take and maintain notes in Obsidian. 

# Mathematics

## Types of Notes

I distinguish between the following note types:

1. **Atomic / Structured Objects**
   Canonical mathematical objects (e.g. Group, Lie Group, Topological Space).
   These live in their native field folders.

2. **Bridge / Theory Notes**
   Notes that connect multiple structures across fields (e.g. Lie Group ↔ Lie Algebra).
   These live in theory-level folders (e.g. Lie Theory).

3. **Index Notes**
   Navigation maps for a field or subfield.
   These live at the top of major folders.

4. **Course / Temporary Notes**
   Lecture notes, motivation, or transient explanations.
   These are not considered permanent and may be refactored or deleted.
### GitHub
- No GitHub repos in the main Knowledge vault.
- GitHub repos might exist *as* vaults to make writing inside the repos easier, but those will have their own dedicated Obsidian vaults.
### Folders

Rules:
- Every major theory that studies a foundational object gets a folder, no matter if it is a subfield of a field. 
- All folders have index notes, and the higher up in level, the simpler the index notes should become. 
- The main questions a folder index note should answer is:
	- What is contained within the folder? What structured objects?
	- What bridges exist (are relevant) to other fields and theories?
- Atomic notes (markdown files) do not live at the same level as object folders. It is okay to have other types of folders like folders of images, diagrams, files, etc., at the same level as atomic notes. 
### Structured Objects

Every atomic mathematical object must:

- Represent a single canonical structure
- Live in its most natural mathematical field
- Contain **no pedagogy or motivation**

Each atomic note begins with a structural header:

**Dependencies**
- [[Prerequisite Structure]]
**Specializes**
- [[More General Structure]] (if applicable)
**Connections**
- [[Theory or Bridge Notes]]

Rules:
- No prose explanations in the header
    
- Only structurally necessary dependencies are listed
    
- If unsure, omit rather than overinclude

### Index notes

Index notes are navigation maps, not explanations.

They:
- List and link atomic notes such as important objects, structures, and bridges
- Reflect how the subject is mentally organized
- May evolve over time

Index notes do NOT:
- Contain actual content
- Replace atomic notes
- Contain proofs
### Bridge Notes

Bridge notes exist to explain **unity across structures**.

They:
- Use atomic notes as prerequisites
- Contain theorems, correspondences, or decompositions
- Answer "why these structures fit together"

Bridge notes should not redefine objects already defined elsewhere.

## Linking Philosophy

- Links are declarations, not explanations
- I do not justify links inline
- Dependencies are declared once, structurally, in the header of the atomic note.
- Backlinks are trusted to reveal emergent structure

If a relationship is important, it gets:
- Either a bridge note
- Or inclusion in an index

## Goals

This system optimizes for:

- Long-term scalability
- Structural clarity over pedagogical smoothness
- Cross-field navigation
- Research-level thinking

It does NOT optimize for:
- Beginner teaching
- Linear textbook flow
- Redundancy for comfort