---
id: N-202611291641
type: note
status: active
created: 2026-11-29
---

Let $C_{n}=\mathbb{Z}/n\mathbb{Z}$ be the cyclic group of order $n$, and define a specification $\mathcal{S}=BC_{n}$. Let the base category $\mathcal{C}=\mathbf{Smooth}$. An element $x\in{}\mathbb{R}^{C_{n}}$ is a signal $x:G\rightarrow{}\mathbb{R}$. Define a translation action by


```math
(\rho(g)x)_{i}=x_{i-g},
```


where subtraction is modulo $n$. Define the input and output functors by


```math
X(*)=Y(*)=\mathbb{R}^{C_{n}},\quad X(g)=Y(g)=\rho(g).
```


These functors are well-defined and functoriality follows from the group actions laws. This gives us a prior


```math
\Pi_{\text{cyc}}:=(BC_{n},X,Y).
```


Since $BC_{n}$ has one object, an admissible model consists of a single smooth map $f:\mathbb{R}^{C_{n}}\rightarrow{}\mathbb{R}^{C_{n}}$ such that the naturality square commutes, which is equivariance. Restricting to admissible models that are linear, we obtain a set


```math
\mathcal{H}_{\Pi_{\text{cyc}}}^{\text{lin}}=\mathcal{H}_{\Pi_{\text{cyc}}}\cap{}\text{End}_{\mathbb{R}}(\mathbb{R}^{C_{n}}).
```


Every such model admits a matrix representation


```math
f(x)=Mx,\quad M\in{}\mathbb{R}^{n\times n},
```


and naturality now becomes


```math
M\rho(g)=\rho(g)M.
```


Since $f$ is linear, write


```math
f(x)_i=\sum_j M_{ij}x_j.
```


Now consider a translation by $g$. On one hand,


```math
\begin{aligned} f(\rho(g)x)_i &=\sum_j M_{ij}x_{j-g}\\ &=\sum_k M_{i,k+g}x_k. \end{aligned}
```


On the other hand,


```math
\begin{aligned} (\rho(g)f(x))_i &=f(x)_{i-g}\\ &=\sum_k M_{i-g,k}x_k. \end{aligned}
```


Equivariance requires these expressions to agree for every $x$. Consequently,


```math
M_{i,k+g}=M_{i-g,k}.
```


Equivalently,


```math
M_{i+g,j+g}=M_{ij}.
```


Setting $g=-j$, we obtain


```math
M_{ij}=M_{i-j,0}.
```


Define


```math
w_r:=M_{r,0}.
```


It follows that


```math
M_{ij}=w_{i-j},
```


and hence


```math
f(x)_i=\sum_jw_{i-j}x_j.
```


Conversely, any matrix of the form $M_{ij}=w_{i-j}$ satisfies


```math
M_{i+g,j+g} =w_{(i+g)-(j+g)} =w_{i-j} =M_{ij}.
```


Therefore, the corresponding linear map is equivariant. Uniqueness follows from $w_r=M_{r,0}$. This is simply the regular architectural information the prior enforces; matrices must satisfy


```math
M_{ij}=M_{i+g,j+g}.
```


Hence, we obtain the isomorphism in our base category:


```math
\mathcal{H}_{\Pi_{\text{cyc}}}^{\text{lin}}\cong{}\mathbb{R}^{C_{n}}.
```



Consider now a syntactic grid $A_{n}=[n]\times[n]$. The equation states that the coefficient array $M:A_n\to\mathbb{R}$ must be invariant under the action:


```math
g\cdot(i,j)=(i+g,j+g).
```


Define the orbit equivalence relation


```math
(i,j)\sim(i',j') \iff \exists g\in G : (i',j')=(i+g,j+g).
```


Equivalently,


```math
(i,j)\sim(i',j') \iff i-j=i'-j'\pmod n.
```


The prior therefore determines the quotient indexing set


```math
Q_n=A_n/{\sim}.
```


The difference map identifies this quotient with $G$:


```math
Q_n\cong G.
```


The quotient map can consequently be represented as


```math
\delta_n:A_n\twoheadrightarrow G, \qquad (i,j)\longmapsto i-j\pmod n.
```


Applying the array functor yields


```math
\delta_n^*:\mathbb R^G \longrightarrow\mathbb R^{A_n}.
```


Its action is


```math
(\delta_n^*w)_{ij}=w_{i-j}.
```


By our characterization of shared arrays,


```math
\operatorname{im}(\delta_n^*)
```


consists of exactly those matrices that satisfy the parameter equalities required by cyclic equivariance.

The above interprets the act of enforcing a prior as a certain reindexing in the syntactic category. However, we can also interpret it at the semantic level as a reparameterization. Consider the unrestricted dense realization


```math
D:\mathbb R^{A_n}\times\mathbb R^G \longrightarrow\mathbb R^G
```


given by


```math
D(M,x)=Mx.
```


It has $n^2$ independent parameters.
Now define


```math
r=\delta_n^*: \mathbb R^G\longrightarrow\mathbb R^{A_n}.
```


The reparameterized family is


```math
\Phi=D\circ(r\times\operatorname{id}).
```


Equivalently,


```math
\Phi(w,x)_i = \sum_jw_{i-j}x_j.
```


Hence the prior induces a parameter-space reparameterization of the unrestricted dense family.


```math
\Phi=D\circ(\delta_n^*\times\operatorname{id})
```


Convolution is obtained by restricting the parameterization of a dense linear computation to the quotient-induced sharing scheme. In the category of parameterized families, we obtain the morphism


```math
(\mathbb R^G,\Phi) \xrightarrow{\delta_n^*} (\mathbb R^{A_n},D).
```


This is not a morphism within the cyclic-equivariant realization category, because the unrestricted dense family does not generally respect the prior. It is a morphism in the ambient category $\mathbf{Fam}$, connecting an admissible parameterization to an unrestricted one.
