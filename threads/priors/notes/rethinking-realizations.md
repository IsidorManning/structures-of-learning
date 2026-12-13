---
id: N-202612040306
type: note
status: active
created: 2026-12-04
---

Below is a bunch of exploratory material I intend to use to fundamentally rewrite the exposition of the theory of priors, making it much easier to parse and connect to deep learning architectures.
# Reviewing the old definition
For a parameter space $P\in \mathcal{C}$ and a prior $\Pi=(\mathcal{S},X,Y)$, the *realization* of $\Pi$ using $P$ is a set of parameterized maps that respect the prior, denoted $\mathcal{R}_\Pi(P)$, defined as:


```math
\mathcal{R}_\Pi(P):=\mathrm{Nat}(\Delta P \times X, Y),
```


where $\Delta P : \mathcal{S \to \mathcal{C}}$ is the constant or diagonal functor on $P$\footnote{This functor is defined by $s\mapsto P$ for all $s\in \mathcal{S}$, and $u \mapsto \text{id}_{P}$ for all morphisms $u:s\to t$ in $\mathcal{S}$.}.

Let $\Phi \in \mathcal{R}_\Pi(P)$ be a realized family under a parameter space $P\in \mathcal{C}$, and let $r:P\to Q$ be a 2-morphism (i.e., reparameterization) in $\mathbf{Para}$. Then, a the *reparameterized family* $\mathcal{R}_\Pi(Q)$ is:


```math
r^*\Phi:=\Phi \circ (\Delta r\times \text{id} _X),
```


whose components are given by


```math
(r^*\Phi)_s=\Phi_s \circ (r\times \text{id}_{X(s)}).
```



Fix a prior $\Pi$. The *category of realizations* $\mathbf{Real}_\mathcal{C}(\Pi)$ consists of:
- **Objects:** Pairs $(P,\Phi)$, where $P\in \mathcal{C}$ is a parameter object, and $\Phi \in \mathcal{R}_\Pi(P)$ is a realized family.
- **Morphisms:**  morphism $r:(Q,\Psi)\to (P,\Phi)$ is an arrow $r:Q\to P$ in $\mathcal{C}$ such that:

  ```math
  \Psi = r^* \Phi.
  ```

  
- **Identity and composition:** Those of the underlying parameter maps in $\mathcal{C}$.

# The isomorphism
We will do two things simultansouely:
- Generalize the definition of realizations by using the general actegorical definition.
- Introduce parameterization through an actegory, apply the Para construction to the relevant functor category, and use "the category of realizations" only as convenient notation for one of its hom-categories.

The goal is to establish and explain the following:


```math
\mathbf{Real}_{\odot}(\mathcal{S},X,Y):=\mathbf{Para}^{\mathcal{M}}_{\odot}([\mathcal{S},\mathcal{C}])(X,Y)\cong{}\int_{P\in{}\mathcal{M}}\text{Nat}(P\odot X,Y).
```


# The general setting
Fix a locally small monoidal category $(\mathcal{M},\otimes,I)$ of parameter types and a locally small category $\mathcal{C}$ of datatypes. An action is a functor $\odot:\mathcal{M}\times \mathcal{C}\rightarrow{}\mathcal{C}$ with coherent natural isomorphisms $\lambda_{A}:I\odot A \cong{}A$ and $\alpha_{Q,P,A}(Q\otimes P)\odot A\cong{}Q\odot(P\odot A)$. This makes $\mathcal{C}$ a left $\mathcal{M}$-actegory. The usual triangle and pentagon laws express compatibility of repeated parameter attachment. This is the standard actegorical setting of [G, Chapter 3] and [CG, Sections 3 and 5]. Consider a prior $(\mathcal{S},X,Y)$. The action lifts pointwise to $[\mathcal{S},\mathcal{C}]$ by $(P\odot X)(s)=P\odot X(s)$, $(P\odot X)(u)=\text{id}_{P}\odot X(u)$, and $(r\odot a)_{s}=r\odot a_{s}$.

The first proposition is that $[\mathcal{S},\mathcal{C}]$ is a left $\mathcal{M}$-actegory. This follows since the action coherence maps are also pointwise and because their laws hold at every component.

# Conventions and defining Para construction for completeness
For any $\mathcal{M}$-actegory $\mathcal{D}$, we write $\mathbf{Para}^{+}_{\odot}(\mathcal{D})$ for the *Para bicategory* with:
- **Objects:** Those of $\mathcal{D}$.
- **1-cells:** $(P,f):A\rightarrow{}B$, where $P\in{}\mathcal{M}$ and $f:P\odot A\rightarrow{}B$.
- **2-cells:** $(Q,g)\Rightarrow{}(P,f)$, where $r:Q\rightarrow{}P$ satisfies

  ```math
  g=f\circ{}(r\odot\text{id}_{A}).
  ```

  
- **Composition:** Given by:

  ```math
  (Q,g)\circ{}(P,f)=(Q\otimes P,g\circ{}(\text{id}_{Q}\odot f)\circ{}\alpha_{Q,P,A}).
  ```

  
- **Identity:** Given by $(I,\lambda_{A})$.
- **Vertical composition:** Composition in $\mathcal{M}$.
- **Horizontal composition:** Uses the tensor product of $\mathcal{M}$.

There is one complication: I actually use the opposite arrow convention than what most literature does. I'll change this soon, but will defer it to another note. But essentially, one where 2-cells has a reversed arrow notation, hence I used a supscript $+$ to just denote this.

Just to get the *ontology* right, an arrow in $[\mathcal{S},\mathcal{C}]$ describes an admissible model, a 1-cell in $\mathbf{Para}_{\mathcal{M}}^{+}([\mathcal{S},\mathcal{C}])$ describes a parameterized admissible model. The objects of its hom-category consist of pairs $(P,\Phi):X\rightarrow{}Y$, now regarded as something to compare with other such parameterized admissible models. An arrow in this hom-category would be a reparameterization that preserves the prior. 

# The identification
Fix again a prior $\Pi=(\mathcal{S},X,Y)$. Then, there exists a presheaf $R_{\Pi}:\mathcal{M}^{\text{op}}\rightarrow{}\mathbf{Set}$ 
defined on objects by


```math
R_\Pi(P):=[\mathcal S,\mathcal C](P\odot X,Y)
```


and on morphisms $r:Q\to P$ by


```math
\begin{aligned} R_\Pi(r):R_\Pi(P)&\longrightarrow R_\Pi(Q),\\ \Phi&\longmapsto\Phi\circ(r\odot\mathrm{id}_X). \end{aligned}
```


Here, $P\in{}\mathcal{M}$, and $(P,\Phi)\in{}\mathbf{Para}^{+}_{\mathcal{M}}([\mathcal{S},\mathcal{C}])(X,Y)$. Then, $R_{\Pi}(r):R_{\Pi}(P)\rightarrow{}R_{\Pi}(Q)$ and we we denote $r^{*}\Phi:=R_{\Pi}(r)(\Phi)$.

As proved in proposition 2.15 of the old draft in [structural_priors_v0](../../../field-notes/structural_priors_v0.pdf), $r^{*}\Phi$ is a natural transformation $Q\odot X\Rightarrow{}Y$. This proposition is not necessary anymore. It follows from composition in $[\mathcal{S},\mathcal{C}]$ and bifunctoriality of its induced action. 

Proof: By bifunctoriality of the action, the composite


```math
r^*\Phi=\Phi\circ(r\odot\mathrm{id}_X)
```


is a morphism in $[\mathcal S,\mathcal C]$. Moreover, for $r:Q\to P$ and $q:T\to Q$, bifunctoriality gives


```math
\begin{aligned} q^*(r^*\Phi) &=\Phi\circ(r\odot\mathrm{id}_X) \circ(q\odot\mathrm{id}_X)\\ &=\Phi\circ((r\circ q)\odot\mathrm{id}_X)\\ &=(r\circ q)^*\Phi, \end{aligned}
```


and similarly $\mathrm{id}_P^*\Phi=\Phi$. Hence $R_\Pi$ is a presheaf.

There is a canonical isomorphism, over $\mathcal{M}$,


```math
\mathbf{Real}_{\mathcal{M}}(\Pi):=\mathbf{Para}_{\mathcal{M}}^{+}([\mathcal{S},\mathcal{C}])(X,Y)\cong{}\int_{\mathcal{M}}R_{\Pi}.
```


Here, an object is $(P,\Phi):X\rightarrow{}Y$, an arrow $(Q,\Psi)\rightarrow{}(P,\Phi)$ is $r:Q\rightarrow{}P$ with $\Psi=r^{*}\Phi$. 

Proof: By definition, both the Para hom-category and the category of elements of $R_\Pi$ have objects


```math
(P,\Phi),\qquad \Phi:P\odot X\Rightarrow Y,
```


and morphisms


```math
r:(Q,\Psi)\longrightarrow(P,\Phi)
```


given by morphisms $r:Q\to P$ in $\mathcal M$ satisfying $\Psi=r^*\Phi$. Their identities and composition are inherited from $\mathcal M$. The resulting isomorphism commutes with the respective projections to $\mathcal M$, which send $(P,\Phi)$ to $P$ and $r$ to $r$. We will denote this by a functor $\pi_{\Pi}:\mathbf{Real}_{\mathcal{M}}(\Pi)\rightarrow{}\mathcal{M}$. This projection forgets the computation and its structural properties while retaining the parameterization data. 

Look into G, Proposition 3.23, p. 43].

# One remark that is clearer with this formulation
There are two distinct ways in which we extend the action $\odot:\mathcal{M}\times \mathcal{C}\rightarrow{}\mathcal{C}$ to functor categories, making $[\mathcal{S},\mathcal{C}]$ a left $\mathcal{M}$-actegory. We have so far only looked at the *external action* $\odot:\mathcal{M}\times[\mathcal{S},\mathcal{C}]\rightarrow{}[\mathcal{S},\mathcal{C}]$, defined by


```math
\begin{aligned} (P\odot X)(s)&=P\odot X(s),\\ (P\odot X)(u)&=\mathrm{id}_P\odot X(u),\end{aligned}
```


for a fixed parameter object $P\in{}\mathcal{M}$. This describes a setting in which one global parameter object $P$ is unaffected by specification morphisms, or the prior in general. This intuitively reflects something in deep learning: equivariance, invariance, causality, and other priors should hold for a model at a *fixed* parameter state. The model behavior may depend on the parameter state, but its satisfaction of the structural prior should not. 

Take a simple example: A linear model $\Phi_{W}(x)=Wx$, under a $G$-equivariance prior. If we allow arbitrary matrices $W$, $\Phi_{W}$ might not respect the prior. However, we can construct a parameter space to consist exclusivity of intertwiners


```math
P=\{W\mid{}\forall{}g\in{}G, W\rho_{X}(g)=\rho_{Y}(g)W\}.
```


Now training can move freely within $P$ without violating the prior. This is what it means to enforce equivariance by construction, rather than learning it through optimization.

We can even introduce a parameter extension functor which makes the theory much cleaner: Define $L_{P}:\mathbf{Prior}(\mathcal{C})\rightarrow{}\mathbf{Prior}(\mathcal{C})$ by


```math
L_{P}(\mathcal{S},X,Y)=(\mathcal{S},P\odot X,Y),\quad L_{P}(F,a,b)=(F,\text{id}_{P}\odot a,b).
```


Applying $L_P$ to their composite gives


```math
\begin{aligned} L_P(n\circ m) =\big(&GF,\\ &\mathrm{id}_P\odot((cF)\circ a),\\ &b\circ(dF)\big). \end{aligned}
```


By functoriality of the action,


```math
\begin{aligned} &\mathrm{id}_P\odot((cF)\circ a)\\ &=((\mathrm{id}_P\odot c)F) \circ(\mathrm{id}_P\odot a). \end{aligned}
```


Hence,


```math
L_P(n\circ m)=L_P(n)\circ L_P(m).
```


Preservation of identities follows similarly so this is a functor. This is a nice introduction maybe to parameterization. The intuition is that adding the same parameter object to the input representations of two priors does not interfere with their existing relationship. For every prior morphism $m$, ordinary transport applied to $L_P(m)$ is precisely


```math
\begin{aligned} H(L_P(m))(\Phi) &=b\circ(\Phi F) \circ(\mathrm{id}_P\odot a)\\ &=T_m^P(\Phi). \end{aligned}
```


So the general theorem follows from this.

However, we can also consider a more general case of non-shared parameters where the action is extended to $\odot:[\mathcal{S},\mathcal{M}]\times[\mathcal{S},\mathcal{C}]\rightarrow{}[\mathcal{S},\mathcal{C}]$, which we refer to as the *pointwise action*. Now, a parameter object is itself a functor $W:\mathcal{S}\rightarrow{}\mathcal{M}$, and so we define:


```math
\begin{aligned} (W\odot X)(s)&=W(s)\odot X(s),\\ (W\odot X)(u)&=W(u)\odot X(u).\end{aligned}
```



In the regular Cartesian setting, the former parameter-sharing extension yields a naturality condition


```math
Y(u)(\Phi_s(p,x)) = \Phi_t(p,X(u)(x)).
```


In the latter case, we instead have


```math
Y(u)(\Phi_s(p,x)) = \Phi_t(W(u)(p),X(u)(x)).
```


This expresses compatibility with the joint transformation of parameters and inputs, rather than a transformation of inputs at fixed parameters.

The relationship between the two actions is given by the constant-diagram functor


```math
\Delta:\mathcal M\rightarrow [\mathcal S,\mathcal M],
```


which assigns to each parameter object $P\in\mathcal M$ the constant functor $\Delta P$, defined by


```math
\begin{aligned} (\Delta P)(s)&=P,\\ (\Delta P)(u)&=\mathrm{id}_P, \end{aligned}
```


and to each morphism $r:Q\to P$ the natural transformation $\Delta r:\Delta Q\Rightarrow\Delta P$ with components $(\Delta r)_s=r$. The external action is thus the restriction of the pointwise action along this functor:


```math
\text{external} =\text{pointwise}\circ(\Delta\times\mathrm{id}).
```



This restriction expresses the intention that parameters are shared across the specification and remain unaffected by specification morphisms. We require the structural prior to be satisfied at each fixed parameter state, rather than under a joint transformation of parameters and inputs. 

The more general pointwise action may be of independent interest in settings involving transformations of parameter spaces, such as the study of parameter-space symmetries (Zhao et al., 2025), or joint transformations of conditioning variables and inputs, as encountered in equivariant neural fields (Wessels et al., 2025). However, our present interest lies in structural constraints on models at fixed parameter states. We therefore restrict ourselves to the external action and leave the study of pointwise extended actions to future work.

A realization is not merely a parametrized model satisfying a structural constraint. It is a parametrization of models that individually satisfy the structural constraint.

# Transporting parameterized admissible maps
With the generalized setting, we clean up theorem 2.17 from [structural_priors_v0](../../../field-notes/structural_priors_v0.pdf). 

The intuition is: Given a parameterized family of models respecting a prior, can we systematically construct a family respecting another prior while preserving its underlying parameterization and its relationships to other parameterized families? The components have the intuitions:
- $F$ determines which component of the original model family is used.
- $a$ adapts the inputs to that component.
- $\Phi$ provides the existing parameterized computation.
- $b$ adapts its outputs to the new prior.

I also need to emphasize more that at this point we have two independent mathematical objects we vary: We can transport the prior using a prior morphism, while retaining the parameter object, or we can change the parameterization while retaining the prior. The theorem essentially says that the follow diagram must commute:


```math
R_{\Pi_{2}}(P)\xrightarrow{T_{m}^{P}}R_{\Pi_{1}}(P)\xrightarrow{r^{*}}R_{\Pi_{1}}(Q)=R_{\Pi_{2}}(P)\xrightarrow{r^{*}}R_{\Pi_{2}}(Q)\xrightarrow{T_{m}^{Q}}R_{\Pi_{1}}(Q).
```


The only changes we make is to use the external action: We define its transport along $m$ by


```math
T_m^P(\Phi) = b\circ(\Phi F)\circ(\mathrm{id}_P\odot a).
```


Theorem: Let $\mathcal{C}$ be an $\mathcal{M}$-actegory, and let $m=(F,a,b):\Pi_{1}\rightarrow{}\Pi_{2}$ be a prior morphism. Then: 
- **(i) Transport of realizations.** For every parameter object $P\in\mathcal M$, there exists a map

  ```math
  T_m^P:R_{\Pi_2}(P)\longrightarrow R_{\Pi_1}(P)
  ```

   given by

  ```math
  T_m^P(\Phi)= b\circ(\Phi F)\circ(\mathrm{id}_P\odot a).
  ```

  
- **(ii) Compatibility with reparameterization.** For every morphism $r:Q\to P$ in $\mathcal M$,

  ```math
  T_m^Q(r^*\Phi)=r^*(T_m^P\Phi).
  ```

  Consequently, the maps $T_m^P$ form a natural transformation of presheaves

  ```math
  T_m:R_{\Pi_2}\Rightarrow R_{\Pi_1}.
  ```

  
- **(iii) Functoriality.** These natural transformations induce a strict contravariant functor

  ```math
  \mathrm{Real}_\odot: \mathbf{Prior}(\mathcal C)^{\mathrm{op}} \longrightarrow\mathbf{CAT}/\mathcal M,
  ```

  whose action on realizations and reparameterizations is given by

  ```math
  (P,\Phi)\longmapsto(P,T_m^P\Phi), \qquad r\longmapsto r.
  ```

  I should explicitly unpack this componentwise in the theorem or immediately before it:


```math
(T_m^P\Phi)_s = b_s\circ\Phi_{F(s)} \circ(\mathrm{id}_P\odot a_s).
```



The horizontal part of the diagrams shows how we have constructed a new parameterized model family that is mathematically guaranteed to satisfy the target structural constraints, using the original parameter object. The vertical part is about reparameterizations. Suppose we have a reparameterization


```math
r:Q\longrightarrow P.
```


Recall that it induces


```math
r^*\Phi=\Phi\circ(r\odot\mathrm{id}_{X_2}).
```


Such a map could represent weight tying, freezing certain parameters, imposing a low-rank factorization, embedding a smaller parameter space into a larger one, or changing parameter coordinates. The theorem thus tells us that the semantic transformation induced by a prior morphism is compatible with the reparameterization structure of the original realization.

# Deployed Models
There is a canonical bijection $R_{\Pi}(I)\cong{}\text{Nat}(X,Y)$ given by $\Phi\mapsto\Phi\circ{}\lambda_{X}^{-1}$, call it $d_{\Pi}$, which we call *deployment*. Furthermore, a parameter state $p:I\rightarrow{}P$ selects a *deployment* that is an admissible model


```math
f_{p}:=\Phi\circ{}(p\odot X)\circ{}\lambda_{X}^{-1}.
```


Proof: The inverse sends $f$ to $f\circ{}\lambda_{X}$. By the results above, $p$ is a reparameterization, it induces a map $R_{\Pi}(P)\xrightarrow{p^{*}}R_{\Pi}(I)\xrightarrow{d_{\Pi}}f_{p}$.

What makes this corollary useful is that it establishes that your parameterized semantics genuinely extends your unparameterized semantics. One insight here is that weight selection, weight tying, parameter restriction, and changes of parameter coordinates are all instances of the same reparameterization operation.

|Deep learning operation|Parameter map|
|---|---|
|Selecting trained weights|$p:I\to P$|
|Weight tying|$r:W\to W\times W$|
|Freezing some parameters|$r:Q\to P$ inserting constants|
|Low-rank parameterization|$r:(U,V)\mapsto UV^\top$|
|Invertible coordinate change|$r:Q\xrightarrow{\sim}P$|

All of these preserve admissibility whenever the appropriate parameter map exists in $\mathcal M$.

## Theorem 2.7
A note about Theorem 2.7 in [structural_priors_v0](../../../field-notes/structural_priors_v0.pdf). We can simply specialize $P=I$, and the $T_{m}^{P}=T_{m}$. Then, we obtain the diagram


```math
R_{\Pi_{2}}(I)\xrightarrow{T_{m}}R_{\Pi_{1}}(I)\xrightarrow{d_{\Pi_{1}}}\mathcal{H}(\Pi_{1})=R_{\Pi_{2}}(I)\xrightarrow{d_{\Pi_{2}}}\mathcal{H}(\Pi_{2})\xrightarrow{T_{m}}\mathcal{H}(\Pi_{1})
```


We get a natural isomorphism of functors


```math
R_{(-)}(I)\cong{}H.
```


So the ordinary admissible-model functor is naturally isomorphic to the parameterized realization semantics evaluated at the monoidal unit.

# The two-variable presheaf and total category of prior morphisms and reparameterizations.
The realization functor follows from the presheaf-valued semantics.
