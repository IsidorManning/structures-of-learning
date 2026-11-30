---
id: N-202611292153
type: note
status: active
created: 2026-11-29
---

Let $H\leq G$ be a subgroup, and suppose $G$ acts on finite input and output indexing sets $I$ and $O$. Let $A:=O\times I$ be the indexing set of a linear map $f:\mathbb{R}^{I}\rightarrow{}\mathbb{R}^{O}$. Define $\Pi_{G}$ to be the usual $G$-equivariance prior. Restricting representations to $H$, we obtain $\Pi_{H}$ in the following way: The subgroup inclusion $j:H \hookrightarrow G$ induces a functor $Bj:BH\rightarrow{}BG$ given by:


```math
Bj(*_{H})=*_{G},\quad Bj(g)=g
```


Therefore, we obtain a strict prior morphism $m_{j}=(Bj,\text{id},\text{id}):\Pi_{H}\rightarrow{}\Pi_{G}$. Its contravariant transport in realizations sends a $G$-equivariant model to the same underlying model regarded as $H$-equivariant. Since $H\leq G$, every $H$-orbit in $A$ is contained in a $G$-orbit. Thus there is a well-defined surjection


```math
r:A/H\twoheadrightarrow A/G, \qquad [a]_H\longmapsto[a]_G.
```


Let


```math
q_H:A\to A/H, \qquad q_G:A\to A/G
```


denote the respective quotient maps. Then


```math
q_G=r\circ q_H.
```


By contravariant functoriality,


```math
q_G^*=q_H^*\circ r^*.
```



The subgroup prior morphism has induced a comparison between two canonical parameter spaces. Let


```math
P_H=\mathbb R^{A/H}, \qquad P_G=\mathbb R^{A/G}.
```


Then


```math
r^*:P_G\longrightarrow P_H
```


is a parameter-sharing reparameterization. If $\Phi_H$ and $\Phi_G$ are the corresponding canonical linear realizations, then


```math
\Phi_G = \Phi_H\circ (r^*\times\operatorname{id}).
```


The stronger symmetry can therefore be enforced by tying additional parameters in the parameterization of the weaker symmetry. Hence, for this particular class of priors, a morphism of priors induce a corresponding change in architectural syntax.
