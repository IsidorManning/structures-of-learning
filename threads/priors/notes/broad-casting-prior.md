---
id: N-202611281300
type: note
status: active
created: 2026-11-28
---

We might even consider a "broadcasting prior", where $\mathcal{S}=\mathbf{FinSet}^{\text{op}}$, and define the two specifications by


```math
X(I)=A^{I},\quad Y(I)=B^{I}.
```


A function $u:J\rightarrow{}I$ in $\mathcal{S}$ induces a reindexing maps


```math
u_{A}^{*}:A^{I}\rightarrow{}A^{J},\quad u_{B}^{*}:B^{I}\rightarrow{}B^{J}.
```


A realization of this prior consists of the pair $(P,\Phi_{I}:P\times A^{I}\rightarrow{}B^{I})$, satisfying


```math
u_{B}^{*}\circ{}\Phi_{I}=\Phi_{J}\circ{}(\text{id}_{P}\times u_{A}^{*})
```


for every $u:J\rightarrow{}I$. Now, by,


```math
\text{Nat}(\Delta P\times A^{(-)},B^{(-)})\cong{}\mathbf{Set}(P\times A,B).
```


Every coherent family then has the form


```math
\Phi_{I}(p,x)_{i}=f(p,x_{i})
```


for one function $f:P\times A\rightarrow{}B$.

For each $i\in I$, take the selector $u_i:\{*\}\to I$. Naturality forces


```math
\Phi_I(p,x)_i=\Phi_{\{*\}}(p,x_i).
```


Thus the entire family is determined by its singleton component. Conversely, applying one function independently at every index commutes with all reindexings.

Thus, the prior determines an architectural syntactic pattern that commutation with all finite reindexings forces shared pointwise application along that index.

The statement concerns the selected array axis. An element of $A$ may itself be a large feature vector, and $f$ may perform arbitrarily complicated computations within it. For example, a row-wise softmax is pointwise along the row axis, while mixing coordinates within each row. Softmax does not commute with arbitrary selection along its normalization axis: selecting one entry from $\operatorname{softmax}(0,0)$ gives $1/2$, whereas applying softmax to the selected singleton gives $1$. This gives a mathematical reason why distinguishing broadcast axes from target axes matters for your questions. They support different naturality claims. There is an especially useful connection to your prior morphisms. Let


```math
\Pi_{\mathrm{single}}=(\mathbf1,A,B), \qquad \Pi_{\mathrm{array}} =(\mathbf{FinSet}^{\mathrm{op}},A^{(-)},B^{(-)}).
```


Selecting the singleton gives a prior morphism


```math
j:\Pi_{\mathrm{single}}\longrightarrow\Pi_{\mathrm{array}}.
```


Its induced transport evaluates a coherent family at the singleton:


```math
T_j: \mathbf{Real}(\Pi_{\mathrm{array}}) \longrightarrow \mathbf{Real}(\Pi_{\mathrm{single}}).
```


The theorem above supplies an inverse by broadcasting, and that inverse preserves reparameterizations. Thus these realization categories are equivalent, despite their specification categories being very different.
