# Structures of Learning

A research map for developing mathematical abstractions to understand systems that learn.

My motivation is to contribute to theoretical work that aims to *explain* the behaviour of learning systems through *useful* mathematical abstractions. The goal is for these abstractions to become not only descriptive and prescriptive, but eventually *predictive*: to lead to falsifiable predictions that can either provide new insight into learning systems or force us to refine the mathematics itself, bringing it into closer alignment with the phenomena it is meant to describe.

This repository documents the development of these investigations through questions, mathematical constructions, literature notes, reflections, and experiments. Rather than presenting a finished body of work, it attempts to capture the evolving structure of a research process, including the relationships between questions, ideas, and mathematical developments.

It is intentionally a work in progress. Questions may be incomplete, mathematical arguments and conjectures may be incorrect, and the structure of the map itself will change as my understanding develops. I see it as occupying a space between informal ideas and more consolidated mathematical writing.

For a broader presentation of my research interests and motivations, see my [personal website](https://isidormanning.com).

## Current research directions

Much of my current work concerns the relationship between structural mathematics and the architectures of learning systems. In particular, I am investigating categorical formulations of structural priors, in which priors themselves become objects of mathematical study, independently of the architectures that realize them.

An active direction is understanding how semantic structural constraints give rise to architectural information, including parameter-sharing schemes, computational dependencies, and constructions expressible in languages of architectural syntax.

My broader interest is in understanding what relationships exist between mathematical structure, architectures, and learning behaviour, and whether such relationships can eventually inform a predictive science of learning systems.

## Selected entry points

The following provide possible starting points for exploring the research map. They represent different stages of development, from working manuscripts to exploratory questions and constructions.

- [**A categorical formulation of structural priors**](field-notes/structural_priors_v0.pdf): An initial working manuscript developing a mathematical formulation of structural priors, their relationships, and their realizations.
- [**Structural priors**](threads/priors/README.md): The broader investigation of the specification, comparison, composition, and realization of priors.
- [**Architectural syntax and semantics**](threads/neural-architectures/questions/arch-syntax-semantics.md): An investigation of how mathematical constraints relate to the syntactic and computational structure of architectures.
- **Concrete examples of structural priors**: Explorations of [cyclic equivariance](threads/priors/notes/cyclic-equivariance.md) and [causality](threads/priors/notes/causality-prior.md), and how these constraints induce different forms of architectural information.
- [**Towards a science of learning systems**](threads/meta-philosophical/questions/scientific-theory-of-learning-systems.md): Broader questions concerning mathematical explanation and the scientific study of learning systems.

## Organization of the research map

The repository is organized around several complementary aspects of the research process.

### Threads

[`threads/`](threads/) constitutes the central, conceptually organized research map. Each thread represents a research direction, containing questions, mathematical constructions, notes, and relations to other investigations.

The intention is not necessarily to impose a hierarchy on the research, but to make the relationships between its various parts more explicit. Questions can lead to other questions, mathematical constructions can inform several threads, and connections can emerge between initially independent investigations.

### Journal

[`journal/`](journal/) provides a chronological perspective on the research. It contains reflections on progress, changes in understanding, emerging interests, difficulties, and decisions concerning what to investigate next.

While the threads organize research conceptually, the journal documents its development over time.

### Field notes

[`field-notes/`](field-notes/) contains more consolidated mathematical writing, working manuscripts, and longer-form investigations. These are attempts to bring together developments from the research map into more coherent and self-contained mathematical expressions.

### Literature and related work

[`literature/`](literature/) contains notes on papers, books, and other resources, with an emphasis on their relationships to questions within the research map.

See the [literature index](literature/README.md) for an overview.

[`related-work/`](related-work/) contains more extensive investigations of the relationships between the mathematical developments in this repository and existing theories, frameworks, and research directions.

### Computational investigations

Mathematical questions may also be explored through computational experiments, simulations, and implementations. These serve both as ways of developing intuition and, where possible, as means of testing mathematical claims against empirical observations.

## Publication and maintenance

The research map is primarily written and maintained in Obsidian, with an automated publication process for GitHub.

- [`main`](https://github.com/IsidorManning/structures-of-learning/tree/main) contains the GitHub-friendly representation of the research map.
- [`source`](https://github.com/IsidorManning/structures-of-learning/tree/source) contains the Obsidian source, including its original internal linking conventions.

The publication infrastructure, supporting scripts, and tests are maintained alongside the research content.

For further information, see the [publication documentation](docs/publication.md).
