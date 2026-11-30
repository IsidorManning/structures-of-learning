---
id: N-202611281520
type: construction
status: active
created: 2026-10-17
---

Let $A=\mathbb R^d$ and $B=\mathbb R^e$. Define the specification category


```math
\mathcal S_{\mathrm{pre}}=(\mathbb N_{>0},\leq)^{op}.
```


Its objects are sequence lengths, and it has a unique morphism


```math
u_{n,m}:n\longrightarrow m
```


whenever $m\leq n$, interpreted as truncation. Define the input and output functors by


```math
\begin{aligned} X(n)&=A^n,\\ Y(n)&=B^n,\\ X(u_{n,m})&=\pi^A_{n,m},\\ Y(u_{n,m})&=\pi^B_{n,m}, \end{aligned}
```


where the maps $\pi_{n,m}^{X}:X^{n}\rightarrow{}X^{m}$ are prefix projections:


```math
(x_{1},x_{2},\dots,x_{n})\longmapsto{}(x_{1},x_{2},\dots,x_{m}).
```



Thus,


```math
\Pi_{\mathrm{causal}}= (\mathcal S_{\mathrm{pre}},X,Y).
```


Let $P$ be a parameter space. A realization of this prior is a natural transformation


```math
\Phi:\Delta P\times X\Rightarrow Y.
```


Naturality says precisely that


```math
\pi^B_{n,m}\circ\Phi_n = \Phi_m\circ (\mathrm{id}_P\times\pi^A_{n,m})
```


for every $m\leq n$. Componentwise, i.e., evaluating both sides at $(p,x)$, gives


```math
\begin{aligned} &\big( \Phi_n(p,x)_1,\ldots,\Phi_n(p,x)_m \big)\\ &\qquad=\Phi_m(p,x_1,\ldots,x_m). \end{aligned}
```


Consequently, for every $1\leq i\leq m\leq n$,


```math
\Phi_n(p,x)_i = \Phi_m(p,x_1,\ldots,x_m)_i.
```


Now choose $m=i$. We obtain


```math
\Phi_n(p,x)_i = \Phi_i(p,x_1,\ldots,x_i)_i.
```


The right-hand side only receives the first $i$ input positions. Therefore, regardless of what happens to the subsequent inputs $x_{i+1},\ldots,x_n$, the output at position $i$ remains unchanged. Importantly, nothing has been said about attention, matrices, masking or softmax yet. We have only specified a property the architecture must satisfy: Truncating  the inputs $m< i\leq n$ then applying $\Phi_{m}$ should equal to just applying the "full" $\Phi_{n}$, and then truncating the outputs.

Something we can prove is that $\Phi$ respects $\Pi_{\text{causal}}$ if and only if there exists a family $g_{i}:P\times A^{i}\rightarrow{}B$ such that:


```math
\Phi_{n}(p,x)=(g_{1}(p,x_{1}),g_{2}(p,x_{1},x_{2}),\dots,g_{n}(p,x_{1},x_{2},\dots,x_{n})). \tag 1
```


Suppose $\Phi$ respects the prior, and define:


```math
g_{i}=\pi_{i}\circ{}\Phi_{i},
```


where $\pi_{i}:X^{n}\rightarrow{}X$ is the regular coordinate-projection at $i$. Then, by naturality with respect to the truncation $n\rightarrow{}i$ in $\mathcal{S}$,


```math
\pi_{n,i}^{B}\Phi_{n}(p,x)=\Phi_{i}(p,x_{1},x_{2},\dots,x_{i}).
```


However, $\pi_{n,i}^{B}\Phi_{n}(p,x)=(\Phi_{n}(p,x))_{i}$ and $\Phi_{i}(p,x_{1},x_{2},\dots,x_{i})=g_{i}(p,x_{1},x_{2},\dots,x_{i})$, so:


```math
(\Phi_{n}(p,x))_{i}=g_{i}(p,x_{1},x_{2},\dots,x_{i}).
```


Since $i$ was an arbitrarily chosen index, we get the desired result. Conversely, any family $\{(g_{1}(p,x_{1}),\dots,g_{n}(p,x_{1},x_{2},\dots,x_{i}))\}_{i\in{}\text{Ob}(\mathcal{S})}$ commutes with prefix truncations, since the first $m$ components do not depend on $x_{m+1},\dots,x_{n}$.

Consequently, in a Cartesian base category, we have a canonical bijection


```math
\mathcal{R}_{\Pi_{\text{causal}}}(P)\cong{}\prod_{i\geq1}\mathcal{C}(P\times A^{i},B),
```


also natural in $P$.  For fixed $n$, an unrestricted architecture potentially allows every output $y_{i}$ to depend on every input $x_{j}$. The proposition tells us that respecting $\Pi_{\text{causal}}$ requires every output to be independent of all input positions $j>i$. 

So far it is still rather *semantic* in the sense described. Let's consider what enforcing this prior actually tells us about the architectural syntax, using $\mathbf{Para}(\mathbf{Arch})=\mathbf{Para}([\mathbf{\mathbf{Smooth}};\mathcal{A}])$. First, let $A_{n}=[n]\times[n]$ be a 2D array in $\mathcal{A}$ and define a *coordinate dependency* relation on morphisms $f_{n}:P\times A^{n}\rightarrow{}B^{n}$ in $\mathbf{Fam}_{\mathcal{C}}$ , $\text{Dep}(f)\subseteq{}A_{n}$, given by:


```math
(i,j)\in{}\text{Dep}(f)\iff \exists{}p\in{}P.x,x'\in{}A^{n}:x_{k}=x_{k}'.\forall{}k\neq j.f(p,x)_{i}\neq f(p,x')_{i}.
```


For example, consider $f:\mathbb R^3\rightarrow{}\mathbb R^3$ given by


```math
f(x_1,x_2,x_3)= \begin{pmatrix} x_1\\ x_1+x_2\\ x_2 \end{pmatrix}.
```


Then, we can collect this information of what outputs depend on what inputs using this relation:


```math
\operatorname{Dep}(f)= \{(1,1),(2,1),(2,2),(3,2)\}.
```


Now, we can clearly see that:


```math
\text{Def}(\Phi_{n})\subseteq{}\{(i,j)\in{}A_{n}:j\leq i\}=:L_{n}.
```


Suppose $j>i$, and let $x,x'\in A^{n}$ differ only at coordinate $j$. Since $j>i$, their length-$i$ prefixes coincide:


```math
\pi^{A}_{n,i}(x)=\pi^{A}_{n,i}(x').
```


By naturality, for every $p\in P$,


```math
\begin{aligned} \Phi_n(p,x)_i &=\Phi_i(p,\pi^{A}_{n,i}(x))_i\\ &=\Phi_i(p,\pi^{A}_{n,i}(x'))_i\\ &=\Phi_n(p,x')_i. \end{aligned}
```


Hence changing input coordinate $j$ cannot change output coordinate $i$. Therefore,


```math
(i,j)\notin\operatorname{Dep}(\Phi_n).
```


This holds for every $j>i$, proving the claim. In the real-valued setting, this relation is precisely the lower-triangular relation $L_n$. Consequently, the triangular indexing object commonly used in causal attention can be motivated semantically, rather than introduced as an a priori architectural choice.

We have access to a canonical inclusion morphism, namely:


```math
\iota_{n}:L_{n}\hookrightarrow A_{n},\quad (i,j)\mapsto(i,j).
```


This induces, for every datatype $a$, a morphism


```math
\iota_n^*:a^{A_n}\longrightarrow a^{L_n}.
```


In particular, for some syntactic datatype $S\in{}a^{A_{n}}$, we obtain


```math
\iota_n^*(S)=S|_{L_n}.
```


Notice how an abstract prior has characterized architectural information, i.e., that operations must be a subset of $L_{n}$, which in turns gives an embedding into arrays $A_{n}$, which yields a reindexing morphism $\iota_{n}^{*}$. The only problem now is that $\iota_{n}$ is not included in our chosen syntax, since $L_{n}$ is not naturally a rectangular product of finite axes (since its rows have different lengths), i.e., its not an object in $\mathbf{Arch}$. In fact, for $n\geq2$, a triangular grid cannot be the image of an ordinary affine map from a rectangular grid (source). However, the prior does induce a family of stride morphisms that *is* included as morphisms $\mathbf{Arch}$. For every $i\in{}[n]$, define


```math
\eta_{i}:[i]\rightarrow{}A_{n},\quad j \mapsto(i,j).
```


This is an affine indexing map, and it induces a reindexing morphism in the syntax:


```math
[a;\eta_{i}]: [a,[n]\times[n]] \longrightarrow [a,[i]].
```


This gives the canonical bijection


```math
a^{L_n} \cong \prod_{i=1}^n a^{[i]}.
```


Therefore, the complete restriction $\iota_n^*$ can be represented semantically by the tuple of row-prefix restrictions $\left\langle \eta_1^*,\ldots,\eta_n^* \right\rangle$. This is a concrete candidate for representing the prior-induced indexing relation in Abbott's framework without introducing a dependent indexing object.
Its interpretation is


```math
J([a;\eta_{n,i}])(S) = (S_{i0},\ldots,S_{ii}).
```


The prior determines which input-to-output dependencies are permissible. The architectural syntax can implement this restriction by changing the domain over which particular operations are performed, via a reindexing lift morphisms in $\mathbf{Arch}$. 

We will now continue to see this induced reindexing morphisms and how it affects the structure of a particular architecture. Consider a simplified single-head attention layer with shared parameters


```math
p=(W_Q,W_K,W_{V}),\quad x=(x_{1},x_{2},\dots,x_{n}).
```


Define, for each $x_{i}$,


```math
q_i=W_Qx_i,\qquad k_j=W_Kx_j,\qquad v_j=W_Vx_j.
```


Unrestricted (unmasked) attention is given by


```math
(\operatorname{Att}_{n}(p,x))_{i}= \frac{ \sum_{j\in{}[n]}e^{s(q_{i},k_{j})}v_j }{ \sum_{j\in{}[n]}e^{s(q_{i},k_{j})} },
```

where $s:Q\times K\rightarrow{}\mathbb{R}$ is the attention score operation:


```math
s(q_{i},k_{j}):=\frac{\langle q_i,k_j\rangle}{\sqrt{d_k}}.
```


This does not satisfy our prior initially, and we can see that this violates the prior by a short counterexample: Assume $n=2$ and $m=1$, and the inputs are scalars. Take $W_{Q}=W_{K}=0$, and $W_{V}=1$ so that $p=(0,0,1)$, $q_{i}=k_{i}=0$ and $v_{i}=x_{i}$. Then,


```math
(\text{Att}_{n}(p,x))_{i}=\frac{\sum_{j=1}^{n}x_{j}}{n}.
```


and thus, we have a violation:


```math
\pi_{2,1}\circ{}\text{Att}_{2}(x_{1},x_{2})=\frac{x_{1}+x_{2}}{2}\neq\text{Att}_{1}(x_{1})=x_{1}.
```


The attention family is not natural with respect to prefix truncations. To fix this, we will first understand the syntax behind this operation. First, start with the array objects $[Q;[n]]$ and $[K;[n]]$. We compute a score for every query-key pair, and organize them in a grid $A_{n}$. This means we have two indexing maps


```math
\begin{aligned} \rho_Q:A_n&\longrightarrow[n], & (i,j)&\longmapsto i,\\ \rho_K:A_n&\longrightarrow[n], & (i,j)&\longmapsto j. \end{aligned}
```


These determine how the query and key arrays are reindexed:


```math
\begin{aligned} \rho_Q^*(q)&=(q_i)_{(i,j)\in A_n},\\ \rho_K^*(k)&=(k_j)_{(i,j)\in A_n}. \end{aligned}
```


In $\mathbf{Arch}$, these induce the reindexing morphisms


```math
[Q;\rho_Q]:[Q;[n]]\longrightarrow[Q;A_n]
```


and


```math
[K;\rho_K]:[K;[n]]\longrightarrow[K;A_n].
```


Their semantic interpretations are, for example,


```math
J([Q;\rho_Q])(q)_{ij}=q_i.
```


We can now introduce the batch lift of $s$ over $A_n$:


```math
[s;A_n]: [Q\times K;A_n]\longrightarrow[\mathbb R;A_n].
```


Using the canonical identification employed by Abbott,


```math
[Q\times K;A_n] \cong [Q;A_n]\times[K;A_n],
```


we can regard the batch lift as a morphism


```math
[s;A_n]: [Q;A_n]\times[K;A_n] \longrightarrow[\mathbb R;A_n].
```


Putting these operations together, define the score computation morphism


```math
\sigma_{A_n}: [Q;[n]]\times[K;[n]] \longrightarrow[\mathbb R;A_n]
```


by


```math
\sigma_{A_n} := [s;A_n]\circ \big([Q;\rho_Q]\times[K;\rho_K]\big).
```


This yields the unrestricted attention mechanism. However, using the inclusion $\iota_{n}:L_{n}\hookrightarrow A_{n}$, the causal attention mechanism would be a reindexing


```math
\sigma_{L_n} := [s;L_n]\circ \big( [Q;\rho_Q\circ\iota_n] \times [K;\rho_K\circ\iota_n] \big).
```


Furthermore, the batch lifting and reindexing compatibility law in Abbott and Zardini's Lemma 1 gives, in the deterministic setting,


```math
[\mathbb R;\iota_n]\circ\sigma_{A_n} = \sigma_{L_n}.
```


If we consider some "placeholder" $R\subseteq A_n$ with


```math
(\operatorname{Att}_{R}(p,x))_{i}= \frac{ \sum_{(i,j)\in{}R}\exp(S_{ij})v_j }{ \sum_{(i,j)\in{}R}\exp(S_{ij}) },
```


then, unrestricted attention would correspond to $\text{Att}_{A_{n}}$, while causal attention would correspond to $\text{Att}_{L_{n}}$. 

If we instead the indexing of the sums in the attention mechanism so that


```math
(\text{Att}_{L_{n}}(p,x))_{i}= \frac{ \sum_{j=1}^{i}\exp(S_{ij})v_j }{ \sum_{j=1}^{i}\exp(S_{ij}) },
```


The conventional dense mask retains the rectangular score array. It applies an operation such as


```math
\text{Mask}(S)_{ij} = \begin{cases} S_{ij},&j\leq i,\\ -\infty,&j>i. \end{cases}
```


This is not a pure reindexing operation because it changes some of the values. Instead, it is another implementation of restricted normalization and aggregation, using a rectangular representation of the interaction domain. The point is not that every mask is a stride morphism, but that the prior induces a change in the syntax of architectures, in this case, a reindexing morphism, which can be realized through *several* architectural constructions.

Naturality implies prefix factorization, which in turn implies a restriction on permissible dependencies. Restricting attention's normalization and reduction domains realizes that dependency constraint. The last step depends on the chosen architectural syntax.

So far, we have derived useful architectural information from a prior. However, in this case, there exists a morphism of priors that actually induces exactly the modification that makes self-attention respect the prior. Let $\mathcal{S}_{\text{free}}$ be the discrete category with $\text{Ob}(\mathcal{S}_{\text{free}})=\text{Ob}(\mathcal{S}_{\text{pre}})$, and define $J:\mathcal{S}_{\text{free}}\hookrightarrow \mathcal{S}_{\text{pre}}$ by canonical inclusion. With


```math
\Pi_{\text{free}}:=(\mathcal{S}_{\text{free}},XJ,YJ),
```


we have a strict prior morphism


```math
m=(J,\text{id},\text{id}):\Pi_{\text{free}}\longrightarrow{}\Pi_{\text{causal}}.
```


The realization theorem supplies a functor


```math
\text{Real}(m):\text{Real}(\Pi_{\text{causal}})\longrightarrow{}\text{Real}(\Pi_{\text{free}})
```


which acts on realizations $(P,\Phi)\mapsto(P,\Phi J)$, essentially forgetting the naturality requirement. That is, both realizations consist of the same family of maps,
$\Phi_n:P\times A^n\rightarrow{} B^n$, but the free prior contains only identity morphisms, so it imposes no conditions connecting $\Phi_n$ to $\Phi_m$. Interestingly, in this case, we can even construct a *casualization*, going the other way,


```math
\text{Caus}:\text{Real}(\Pi_{\text{free}})\longrightarrow{}\text{Real}(\Pi_{\text{causal}}).
```


Recall that for $\Pi_{\text{causal}}$, we necessarily have that for $\Phi \in{}\mathbf{Real}(\Pi_{\text{causal}})$:


```math
\Phi_{n}(p,x)_{i}=\Phi_{i}(p,x_{1},\dots,x_{i})_{i}.
```


Let $\pi_{i}:B^{i}\rightarrow{}B$ denote the projection onto the last, $i$-th coordinate. Then, for a realization $\Phi \in{}\mathbf{Real}(\Pi_{\text{free}})$, define its *casualization* $\text{Caus}_{P}(\Phi)_{n}:P\times A^{n}\rightarrow{}B^{n}$, componentwise by:


```math
\text{Caus}_{P}(\Phi)_{n}(p,x)_{i}:=\Phi_{i}(p,x_{1},\dots,x_{i})_{i}.
```


Equivalently,


```math
\text{Caus}_{P}(\Phi)_{n}=\left\langle \pi_{i}^{(1)}\circ{}\Phi_{i}\circ{}(\text{id}_{P}\times\pi_{n,i}^{B}) \right\rangle_{i=1}^{n}.
```


The angle brackets denote the product pairing of the $n$ component maps. In other words, instead of evaluating the original model on the entire sequence and retaining its $i$-th output, we evaluate it on the prefix of length $i$ and retain its last output. Now we can show that $\text{Caus}_{P}(\Phi)\in{}\mathbf{Real}(\Phi_{\text{causal}})$. Indeed, for any $i\leq m\leq n$,


```math
\begin{aligned} \text{Caus}_{P}(\Phi)_n(p,x)_i &=\Phi_i(p,x_{1},\dots,x_{i})_i\\ &=\text{Caus}_{P}(\Phi)_m(p,x_{1},\dots,x_{m})_i. \end{aligned}
```


Therefore,


```math
\pi^{A}_{n,m}\circ \text{Caus}_{P}(\Phi)_n = \text{Caus}_{P}(\Phi)_m\circ (\operatorname{id}_P\times\pi^{B}_{n,m}).
```


Moreover, we can show that $\text{Caus}_{P}(\Phi)$ is the unique such realization of $\Pi_{\text{causal}}$.

Let $r:Q\rightarrow{}P$ be a reparameterization. As usual, we write


```math
(r^{*}\Phi)_{n}=\Phi_{n}\circ{}(r\times \text{id}_{B^{n}}).
```


Then:


```math
\begin{aligned} \text{Caus}_{Q}(r^*\Phi)_n(q,x)_i &=(r^*\Phi)_i(q,x_{1:i})_i\\ &=\Phi_i(r(q),x_{1:i})_i\\ &=\text{Caus}_{P}(\Phi)_n(r(q),x)_i\\ &=(r^*\text{Caus}_{P}(\Phi))_n(q,x)_i. \end{aligned}
```

Thus


```math
\text{Caus}_{Q}\circ r^*=r^*\circ \text{Caus}_{P}.
```


This shows that causalization is natural in the parameter space. Consequently, causalization induces a functor


```math
\text{C}: \mathrm{Real}(\Pi_{\mathrm{free}}) \longrightarrow \mathrm{Real}(\Pi_{\mathrm{causal}})
```


given by:


```math
(P,\Phi)\mapsto(P,\text{Caus}_{P}(\Phi)),\quad r \mapsto r.
```



Moreover, if $\Phi$ is already causal, then


```math
\text{Caus}_{P}(\Phi)_n(p,x)_i = \Phi_i(p,x_{1:i})_i = \Phi_n(p,x)_i,
```


hence,


```math
\text{Caus}\circ{}\text{Real}(m)=\text{id}.
```


We can even derive causal attention through this causalization. Let


```math
\operatorname{Att} = (\operatorname{Att}_{A_n})_{n\geq1}
```


be the unrestricted attention family, regarded as a free realization.
Applying causalization gives


```math
\text{Caus}_{P}(\operatorname{Att})_n(p,x)_i = \operatorname{Att}_{A_i}(p,x_{1:i})_i.
```


Expanding the right-hand side yields


```math
\text{Caus}_{P}(\operatorname{Att})_n(p,x)_i = \frac{ \sum_{j=1}^{i} e^{s(q_{i},k_{j})}v_j }{ \sum_{j=1}^{i} e^{s(q_{i},k_{j})} }=\operatorname{Att}_{L_n}(p,x)_i.
```


Here we use the fact that the query, key and value transformations are positionwise and shared across sequence lengths. Computing them on a prefix gives the same values as computing them on the full sequence and then restricting.
Hence we obtain the result


```math
\text{Caus}_{P}(\operatorname{Att}) = \operatorname{CAtt}.
```



We have established that causal attention is precisely the result of applying a general semantic operation to unrestricted attention.
