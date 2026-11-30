---
id: 20261103003726
type: question
status: active
created: 2026-11-03
---

# arch-syntax-semantics

## Relations

- **Related:**
	- [abbott-2026-weaves-wires](../../../literature/abbott-2026-weaves-wires.md)
- **Subquestion of:**
	- [prior-architecture-relations](../../priors/questions/prior-architecture-relations.md)

## Question
What is the distinction between architectural syntax and architectural semantics? Given a structural prior, what architectural syntax admits a sound and perhaps complete interpretation into the class of realizable models? This ties to Abbotts work, and one question is what a proper "category of architectural syntax" or "category of network diagrams" would be.

## Updates and answers
  - **2026-11-03:** 

## Exploration
There are multiple levels of abstraction:
1. **Algorithmic/Executation syntax:** how operations and parametric layers can be implemented and executed.
2. **Architectural syntax:** how a parameterized computation is constructed.
3. **Architectural semantics:** the parameterized computation that the construction denotes.
4. **Prior semantics:** the structural conditions that this computation satisfies.

I am currently, in this question, exploring the connection between 3 and 4.

What I focused on in [structural_priors_v0](../../../field-notes/structural_priors_v0.pdf) is the first layer of a theory of priors, where I develop $\mathbf{Real}_{\mathcal{C}}(\Pi)$ and a functor $\text{Real}_{\mathcal{C}}:\mathbf{Prior}_{\mathcal{C}}^{\text{op}}\rightarrow{}\mathbf{Cat}$. This describes how parametric morphisms, or "realizations", transform under relationships between priors. However, it does not explicitly describe the internal composition, broadcasting, indexing, wiring, or computational structure of these realizations. In this sense, it provides an architectural semantics*, but not necessarily an *architectural syntax*.

[abbott-2026-weaves-wires](../../../literature/abbott-2026-weaves-wires.md) provides a potential language for connections between 2 and 3. They establish a formalism for representing architectural operations, broadcasting, array indexing, remapping and composition. 

The first point is one i haven't explored. It touches on hardware optimization, and interesting questions like:

> Can we construct a syntactic language in which the equivariance prior is enforced by construction, and then systematically explore implementations that preserve equivariance while minimizing computational cost?

The language in Abbott's work is designed to capture the mathematical and computational structure of architectures. It is less directly concerned with the relationship between inductive bias, generalization, sample complexity, emergence, or optimization dynamics. This is completely fine, and is almost a separate direction for future research. I reflect on the distinction in [2026-11-23](../../../journal/2026-11-23.md).

For now, let $\mathbf{Arch}$ denote some category of architectural syntax and let $\mathcal{C}$ be our base category. $\mathcal{C}$ expresses another form of "semantics", namely "deployed model semantics", in the sense of fixing the parameters of a model. An interpretation takes the form of a monoidal functor


```math
J:\mathbf{Arch}\longrightarrow{}\mathcal{C}
```


Some candidates for $\mathbf{Arch}$ might be $[\mathcal{C};\mathcal{A}]$ or simply a free symmetric monoidal category. In the case where $\mathbf{Arch}=[\mathcal{C};\mathcal{A}]$, a useful definition of $J$ would be one that forgets syntax:


```math
J([X;P])=\prod_{p \in{}|\text{El}(P)|}X
```


A morphism $d:[X;P]\rightarrow{}[Y;Q]$ might describe a particular sequence of tensor operations, while $J(d):\prod_{p \in{}|\text{El}(P)|}X\rightarrow{}\prod_{q \in{}|\text{El}(Q)|}Y$ is the mathematical function computed by those operations. Specifically, given a finite function $\eta:I\rightarrow{}K$, it induces a reindexing


```math
[X;\eta]:[X;K]\rightarrow{}[A;I].
```


Its action on morphisms then is precisely


```math
J([X;\eta])(x)_{i}=x_{\eta(i)}.
```



We can then construct a functor


```math
\mathbf{Para}(J):\mathbf{Para}(\mathbf{Arch})\longrightarrow{}\mathbf{Para}(\mathcal{C}),
```


sending parametric syntax to architectural semantics. In the case of $[\mathcal{C};\mathcal{A}]$, $J$ would forget all array-structure.

Then, fixing a prior $\Pi=(\mathcal{S},X,Y)$, we would, as part of implementation, make a choice of $X_{s},Y_{s}\in{}\mathbf{Arch}$, for every $s \in{}\text{Ob}(\mathcal{S})$, together with isomorphisms


```math
\alpha_{s}:J(X_{s})\cong{}X(s),\quad \beta_{s}:J(Y_{s})\cong{}Y(s).
```


First, these *syntactic representation* objects need not exist for every prior. The interpretation functor $J$ might not be sufficiently expressive. Second, they need not be unique. Different tensor types or data representations may have isomorphic semantic interpretations. To be clear here, this is a *objectwise representations*; nothing has been said about representing morphisms in $\mathcal{S}$. However, in the cases where such a representation exist, we can define *functorial representations* $\widehat{X},\widehat{Y}:\mathcal{S}\rightarrow{}\mathbf{Arch}$ such that there exist isomorphisms


```math
\alpha:J\circ{}\widehat{X}\cong{}X,\quad \beta:J\circ{}\widehat{Y}\cong{}Y.
```



 These are different choices of what information we wish architectural expressions to retain. There might also be more useful categories of architectures than "one single $\mathbf{Arch}$". For example, there's a difference between a potential category describing architectural composition and one comparing architectures themselves. The former might have objects of data types and morphisms of operations and whole architectures, while the later have objects of architecture expressions and morphisms of rewrites, reparameterizations, or other transformations.

Removing the naturality condition that defines a realization, we are left with a family of parameterized maps sharing a parameter object, without any requirement of structural compatibility. Let $I$ be a small indexing set, and let $A,B:I\rightarrow{}\text{Ob}(\mathbf{Arch})$ be an assignment of objects to indices. We will leverage a *category of parameterized families* $\mathbf{Fam}_{\mathbf{Arch}}(A,B)$, defined as follows:
- **Objects:** Pairs $(P,d)$, where $P\in{}\text{Ob}(\mathbf{Arch})$ and $d=(d_{i})_{i\in{}I}$, $d_{i}:P\otimes A_{i}\rightarrow{}B_{i}$.
- **Morphisms:** A morphism $r:(Q,e)\rightarrow{}(P,d)$ is a morphism $r:Q\rightarrow{}P$ in $\mathbf{Arch}$ such that the following diagram commutes:

  ```math
  e_{i}=d_{i}\circ{}(r\otimes \text{id}_{A}),
  ```

  for every $i\in{}I$.
- **Composition and identities:** Those of $\mathbf{Arch}$.

To see that composition is well-defined, suppose


```math
(R,f)\xrightarrow{q}(Q,e) \xrightarrow{r}(P,d).
```


Then


```math
\begin{aligned} f_i &=e_i\circ(q\otimes\operatorname{id})\\ &=d_i\circ(r\otimes\operatorname{id}) \circ(q\otimes\operatorname{id})\\ &=d_i\circ((r\circ q)\otimes\operatorname{id}). \end{aligned}
```

The last equality follows from bifunctoriality of the monoidal product. Associativity and identity laws are inherited directly from $\mathbf{Arch}$. The category enables us to talk about entire families of computations and their shared parameterizations, rather than reasoning about every input size separately. This is of course not an unfamiliar or exotic construction, since if we set $1=\{*\}$, we have that:


```math
\mathbf{Fam}_{\mathbf{Arch}}(A,B)\cong{}\mathbf{Para}(\mathbf{Arch})(A_{*},B_{*}).
```


When $I$ has multiple elements, we have a family of such parameterized morphisms, with the additional requirement that they share their parameter object and reparameterizations. Intuitively, it is a category of computations before imposing a prior.

Now, we need an interpretation of parameterized families. Assume we have chosen an objectwise interpretation


```math
J(X_{s})=X(s),\quad J(Y_{s})=Y(s),
```


and consider an object of $\mathbf{Fam}\mathbf{Arch}(\widehat{X},\widehat{Y})$, consisting of a parameter object $\widehat{P}$ and expressions


```math
d_{s}:\widehat{P}\otimes\widehat{X}_{s}\longrightarrow{}\widehat{Y}_{s}.
```


Since $J$ is strong monoidal, we have coherent isomorphisms


```math
\mu_{\widehat{A},\widehat{B}}:J(\widehat{A})\times J(\widehat{B})\cong{}J(\widehat{A}\otimes\widehat{B}).
```


Thus, we obtain an interpreted family of architectures, denoted $J_{*}d_{s}:J(\widehat{P})\times X(s)\rightarrow{}Y(s)$, given by:


```math
J_{*}d_{s}:=J(d_{s})\circ{}\mu_{\widehat{P},\widehat{X}_{s}}.
```


Consequently, interpretation induces a functor


```math
J_{*}:\mathbf{Fam}_{\mathbf{Arch}}(\widehat{X},\widehat{Y})\longrightarrow{}\mathbf{Fam}_{\mathcal{C}}(X,Y),
```


given by:


```math
(\widehat{P},d)\mapsto(J(\widehat{P}),J_{*}d),\quad r \mapsto J(r).
```


A proof can be constructed as follows: By definition of $\mathbf{Fam}$, let $e_{s}=d_{s}\circ{}(r\otimes \text{id})$ be a morphism. Applying $J$, we obtain


```math
\begin{aligned} J_{*}e_{s} &=J\big(d_s\circ(r\otimes\operatorname{id})\big)\\ &=J(d_s)\circ J(r\otimes\operatorname{id})\\ &=J(d_s)\circ(J(r)\times\operatorname{id}). \end{aligned}
```


The second equality follows from functoriality, and the third follows from monoidality, under our coherence convention. Thus,


```math
(J_*e)_s = (J_*d)_s\circ(J(r)\times\operatorname{id}),
```


which is precisely the condition for


```math
J(r):J_*(\widehat Q,e)\longrightarrow J_*(\widehat P,d)
```


to be a morphism in $\mathbf{Fam}_{\mathcal C}(X,Y)$. Finally, preservation of identities and composition follows immediately from the functoriality of $J$:


```math
J_*(\operatorname{id})=J(\operatorname{id}) =\operatorname{id},
```

and


```math
\begin{aligned} J_*(r\circ q) &=J(r\circ q)\\ &=J(r)\circ J(q)\\ &=J_*(r)\circ J_*(q). \end{aligned}
```

Hence $J_{*}$ is a well-defined functor.

When we only have isomorphisms rather than equalities of the chosen representations, the component formula becomes


```math
J_*d_s = \beta_s\circ J(d_s)\circ \mu_{\widehat P,\widehat X_s} \circ(\operatorname{id}\times\alpha_s^{-1}).
```



Finally, with the above established, we can define a category of architectural syntax that realizes a prior, in the sense that its interpretation of parameterized families embeds into the relevant category of realizations. Given a prior $\Pi$, an architectural syntax $\mathbf{Arch}$, an interpretation $J$, and a chosen architectural representatives of $X$ and $Y$, we define the *category of syntactic realizations* $\mathbf{Syn}_{\mathbf{Arch}}(\Pi)$ to be the full subcategory of $\mathbf{Fam}_{\mathbf{Arch}}(\widehat{X},\widehat{Y})$ with objects $(\widehat{P},d)$ such that $J_{*}d \in{}\mathcal{R}_{\Pi}(J(\widehat{P}))$. 

Recall that we have the full subcategory


```math
\mathbf{Real}_{\mathcal C}(\Pi) \hookrightarrow \mathbf{Fam}_{\mathcal C}(X,Y),
```

obtained by selecting precisely those parameterized families that satisfy the naturality conditions specified by $\Pi$. 

The interpretation functor $J_*$ also restricts to a functor 

```math
E_\Pi: \mathbf{Syn}_{\mathbf{Arch}}(\Pi) \longrightarrow \mathbf{Real}_{\mathcal C}(\Pi).
```


Explicitly, $E_\Pi$ is defined by


```math
\begin{aligned} E_\Pi(\widehat P,d)&:=(J\widehat P,J_*d),\\ E_\Pi(r)&:=J(r). \end{aligned}
```


A proof: Let


```math
(\widehat P,d)\in\mathbf{Syn}_{\mathbf{Arch}}(\Pi).
```


By the definition of $\mathbf{Syn}_{\mathbf{Arch}}(\Pi)$,


```math
J_*d:\Delta(J\widehat P)\times X\Rightarrow Y
```


is a natural transformation. Consequently,


```math
(J\widehat P,J_*d) \in\mathbf{Real}_{\mathcal C}(\Pi).
```


Let


```math
r:(\widehat Q,e)\longrightarrow(\widehat P,d)
```


be a morphism in $\mathbf{Syn}_{\mathbf{Arch}}(\Pi)$. Since $\mathbf{Syn}_{\mathbf{Arch}}(\Pi)$ is a full subcategory of $\mathbf{Fam}_{\mathbf{Arch}}$, this is also a morphism in the ambient category. By the previous proposition,


```math
J(r):(J\widehat Q,J_*e) \longrightarrow(J\widehat P,J_*d)
```


is a morphism in $\mathbf{Fam}_{\mathcal C}(X,Y)$. But both its domain and codomain belong to $\mathbf{Real}_{\mathcal C}(\Pi)$. Since the latter is a full subcategory, $J(r)$ is also a morphism in $\mathbf{Real}_{\mathcal C}(\Pi)$. Since $E_\Pi$ is a restriction of the functor $J_*$, it inherits preservation of identities and composition.

This gives the pullback square in $\mathbf{Cat}$:


```math
\mathbf{Syn}_{\mathbf{Arch}}(\Pi)\cong{}\mathbf{Real}_{\mathcal{C}}(\Pi)\times_{\mathbf{Fam}_{\mathcal{C}}(X,Y)}\mathbf{Fam}_{\mathbf{Arch}}(JX,JY)
```



A proof of the universal property: Let $\mathcal K$ be an arbitrary category equipped with functors


```math
F:\mathcal K\to\mathbf{Fam}_{\mathcal D}, \quad G:\mathcal K\to\mathbf{Real}_{\mathcal C}(\Pi)
```


such that


```math
J_*\circ F=i\circ G.
```


We must show that there exists a unique functor


```math
H:\mathcal K\to\mathbf{Arch}_{\mathcal D}(\Pi)
```


making the entire diagram commute.
For every object $k\in\mathcal K$, we know that


```math
J_*(F(k))=i(G(k)).
```


Since $G(k)$ is a realization of $\Pi$, the interpretation of $F(k)$ respects the prior. Hence


```math
F(k)\in\mathbf{Arch}_{\mathcal D}(\Pi).
```


We can therefore define


```math
H(k):=F(k),
```


now regarded as an object of $\mathbf{Arch}_{\mathcal D}(\Pi)$. Similarly, for every morphism $f:k\to k'$ in $\mathcal K$, define


```math
H(f):=F(f).
```


This is well-defined because $\mathbf{Arch}_{\mathcal D}(\Pi)$ is a full subcategory. Functoriality is inherited from $F$, and by construction,


```math
j\circ H=F, \qquad E_\Pi\circ H=G.
```


Suppose another functor $H'$ satisfies the same equations. In particular,


```math
j\circ H'=F=j\circ H.
```


Since $j$ is an inclusion, it follows that $H'=H$. Therefore, the square satisfies the universal property of a pullback.

It is also important to note that a morphism of architectural semantics supplied by a prior morphisms is not automatically a valid operation in the corresponding syntax. Here's an example of this: Suppose $\Pi=(1,\mathbb{R},\mathbb{R})$, where $\mathbb{R}:1\rightarrow{}\mathbf{Set}$ by $1\mapsto \mathbb{R}$, and say our architectural syntax is restricted to linear functions. A prior morphisms $m=(\text{id},x\mapsto x^{2},\text{id})$ transports families $(p,x)\rightarrow{}px$ to families $(p,x)\rightarrow{}px^{2}$. This is a valid transport, but it cannot be expressed in the chosen syntax. 

Consider again the causality prior over finite sequences. Let $\mathbf{Arch}$ be a freely generated Cartesian category of arithmetic expressions, interpreted over the real numbers. Consider three architectural families, whose components are given by:


```math
\begin{aligned} (d^{(1)}_n(x))_i &=\sum_{j\leq i}x_j,\\[4pt] (d^{(2)}_n(x))_i &=\sum_{j\leq i}x_j+x_n-x_n,\\[4pt] (d^{(3)}_n(x))_i &=\sum_{j=1}^n x_j. \end{aligned}
```


All $d^{(1)},d^{(2)},d^{(3)}\in{}\mathbf{Fam}_{\mathbf{Arch}}$ are distinct syntactically. Here, $d^{(1)},d^{(2)} \in\mathbf{Arch}_{\mathcal D}(\Pi)$, whereas $d^{(3)}\notin\mathbf{Arch}_{\mathcal D}(\Pi)$. Moreover, semantically, $d^{(1)}$ and $d^{(2)}$ are the same:


```math
E_\Pi(d^{(1)})=E_\Pi(d^{(2)}).
```


So a prior may constrain semantic dependencies without directly constraining syntactic dependencies.

*Created 2026-11-03.*
