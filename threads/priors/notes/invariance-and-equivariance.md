---
id: N-202610170003
type: construction
status: active
created: 2026-10-17
---

A core part of the definition of the prior is that the input and output representation of the prior is part of the prior itself. This means morphisms of priors are not just morphisms between prior specifications, but between prior representations as well. 

Let $G=C_{n}$ be a group, and let $X,Y:BG\rightarrow{}\mathbf{Smooth}$ describe the regular translation action:


```math
X(*)=Y(*)=\mathbb{R}^{G},\quad X(g)=Y(g)=\rho(g).
```


Then, define a trivial output representation $T:BG\rightarrow{}\mathbf{Smooth}$ by


```math
T(*)=\mathbb{R},\quad T(g)=\text{id}_{\mathbb{R}}.
```


This gives us, respectively, an equivariance and invariance prior:


```math
\Pi_{\text{eq}}=(BG,X,Y),\quad \Pi_{\text{inv}}=(BG,X,T).
```


Define average pooling $b:\mathbb R^{G}\rightarrow{}\mathbb R$ given by:


```math
b(y)=\frac1n\sum_{i\in G}y_i.
```


Because translations permute the summation indices,


```math
b\circ\rho(g)=b.
```


Hence \(b:Y\Rightarrow T\) is natural.
Using the convention of prior morphisms in your October draft, we obtain


```math
m_b=(\operatorname{id}_{BG},\operatorname{id}_X,b): \Pi_{\mathrm{inv}}\longrightarrow\Pi_{\mathrm{eq}}.
```


Its induced realization transport acts in the opposite direction:


```math
T_{m_b}^P: \mathcal R_{\Pi_{\mathrm{eq}}}(P) \longrightarrow \mathcal R_{\Pi_{\mathrm{inv}}}(P), \quad \Phi\longmapsto b\circ\Phi.
```


This is your existing transport theorem instantiated with an invariant output readout.

Let $\Pi_{\mathbb{L}G}:=(\mathbb{L}^\mathrm{act}_G,X,Y)$. Next, consider a second prior $\Pi_{\mathbb{L}G}'=(\mathbb{L}^\mathrm{act}_G,X,T)$ where $T:\mathcal{\mathbb{L}}_G^\mathrm{act}\to \mathbf{Set}$ is a \enquote{trivial} output functor defined as:


```math
\begin{aligned}
    T(1)&:=\mathbb{R}^n,\\
    T(s_g)&:=\mathrm{id} _{\mathbb{R}^n}.
\end{aligned}
```


Functoriality of $T$ holds since:


```math
\begin{aligned}
    T(s_g\circ s_h)&=X(s_{gh})=\mathrm{id} _{\mathbb{R}^n}=\mathrm{id} _{\mathbb{R}^n}\circ \mathrm{id}_{\mathbb{R}^n}=T(s_g)\circ T(s_h),\\
    T(\mathrm{id}_1)&=T(s_e)=\mathrm{id}_{\mathbb{R}^n}.
\end{aligned}
```


$\mathcal{H}_{\Pi_{\mathbb{L}G}'}$ consists of predictors that satisfy invariance, which, element-wise, after unpacking the naturality square becomes:


```math
h_1(g\cdot x)=\mathrm{id} _{\mathbb{R}^n}\circ h(x)=h(x).
```


Now, there exists a morphism from the invariance prior to the equivariance prior, namely


```math
\phi:=(\mathrm{id} _\mathcal{S},\mathrm{id} _X,q):\Pi'_{\mathbb{L}G}\to \Pi_{\mathbb{L}G},
```


where $q:T\Rightarrow Y$ is determined by $q_1:\mathbb{R}^n \to \mathbb{R}^n$, which we define as:


```math
q_1(\rho(g)x)=q_1(x).
```


This satisfies naturality:


```math
(q_1 \circ \rho_{\mathbb{R}^n}(g))(x)=q_1(\rho_{\mathbb{R}^n}(g)(x))=q_1(x)=\mathrm{id}_{\mathbb{R}^n}\circ q_1(x).
```


$\phi$ induces a contravariant function


```math
T_\phi :\mathrm{Nat}(X,T)\longrightarrow \mathrm{Nat}(X,Y),\quad T_\phi(h)=q \circ (h\mathrm{id} _{\mathcal{S}})\circ \mathrm{id} _X=q\circ h.
```


This means prior morphisms can express output postprocessing, and here an equivariant predictor is turned into an invariant one by an invariant readout $q$. To take it down one more level of abstraction, let $G=\{e,\sigma\}$ act on $\mathbb{R}^2$ by swapping coordinates. That is, $\sigma(x_1,x_2):=(x_2,x_1)$ and $\rho(g)=\sigma$. We can for example choose $q(y_1,y_2)=y_1+y_2$, which is invariant because


```math
q(\sigma(y_1,y_2))=q(y_2,y_1)=y_2+y_1=q(y_1,y_2).
```


Now, consider a neural network $h:\mathbb{R}^2 \to \mathbb{R}$ that respects this specific instance of $\Pi_{\mathbb{L}G}$. Then, for $f:=q\circ h : \mathbb{R}^2 \to \mathbb{R}$,


```math
\begin{aligned}
    f(\sigma x)&=q(h(\sigma x))\\
    &= q(\sigma h (x))\\
    &= q(h(x))\\
    &= f(x).
\end{aligned}
```


So $f$ is invariant.

This highlights the semantic content of the prior morphism; a morphism from the equivariance prior $\Pi_{\mathbb{L}G}$ to the invariance prior $\Pi'_{\mathbb{L}G}$ induces a contravariant function which maps any equivariant model to its invariant model. The distinction between prior morphism and the induced admissible model morphism is important to note here.

The prior morphism $\phi$ in \Cref{eg:group-invariance-lawvere} should not be misinterpreted as saying that all *equivariant models are invariant*, which isn't true. Instead, it should be interpreted as saying that every equivariant predictor $h$ can be transformed into an invariant predictor $f$, provided we have chosen an invariant output map $q$, by precomposing with $q$.
