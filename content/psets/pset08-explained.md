# Problem Set 8 explained — vector calculus (P1–P5) and a recap of P6–P9

Problems 6–9 (convexity, regularised least squares, gradient descent) are worked in depth on the [Quiz 7 prep page](quiz7-prep.html). This page does **Problems 1–5** in full and ends with a one-screen recap of 6–9 so the whole set is in one place for the final. Every answer was checked with SymPy.

<div class="pdf-links">
<a href="pdfs/psets/PSet-08.pdf">Problem Set 8 (PDF)</a>
<a href="l09-notes.html">L09 notes</a>
<a href="quiz7-prep.html">P6–P9 in depth</a>
</div>

## P1 · The derivative of the sigmoid

:::orig Problem Set 8, Problem 1
Let $f(x)=\dfrac{1}{1+e^{-x}}$ be the logistic sigmoid. Show that $f'(x)=f(x)\big(1-f(x)\big)$.
:::

:::steps
Write $f=(1+e^{-x})^{-1}$ and use the chain rule (outer: $u^{-1}$, inner: $u=1+e^{-x}$, $u'=-e^{-x}$)
$$
f'(x)=-(1+e^{-x})^{-2}\cdot(-e^{-x})=\frac{e^{-x}}{(1+e^{-x})^2}
$$
Split the fraction into two factors
$$
f'(x)=\frac{1}{1+e^{-x}}\cdot\frac{e^{-x}}{1+e^{-x}}
$$
The second factor is $1-f(x)$, because $\frac{e^{-x}}{1+e^{-x}}=\frac{(1+e^{-x})-1}{1+e^{-x}}=1-\frac{1}{1+e^{-x}}$
$$
f'(x)=f(x)\big(1-f(x)\big)
$$
:::

:::ml Why it matters
This is the slope used everywhere the sigmoid appears (logistic regression, neural networks). It is largest, $\tfrac14$, at $x=0$, and tends to 0 far from the boundary.
:::

## P2 · A chain rule with dimensions

:::orig Problem Set 8, Problem 2
Let $f(z)=\log(1+z)$ with $z=x^\top x$ and $x\in\mathbb R^D$. Use the chain rule to compute $\nabla f$ (the gradient of $f$ with respect to $x$), and state the dimension of each quantity you use.
:::

:::steps
Outer derivative: $f$ and $z$ are scalars
$$
\frac{df}{dz}=\frac{1}{1+z}\in\mathbb R
$$
Inner gradient: $z=x^\top x=\lVert x\rVert^2$
$$
\nabla_xz=2x\in\mathbb R^{D}
$$
Chain rule: (scalar) × (column of length $D$)
$$
\nabla_xf=\frac{df}{dz}\,\nabla_xz=\frac{2x}{1+x^\top x}\in\mathbb R^{D}
$$
:::

:::result Dimensions
$\frac{df}{dz}$: $1\times1$. $\frac{\partial z}{\partial x}$: $1\times D$ as a row (or $D\times1$ as the gradient). $\nabla f$: $D\times1$, the same size as $x$.
:::

## P3 · Gradient of a trace

:::orig Problem Set 8, Problem 3
Compute $\nabla f$ for $f(x)=\operatorname{tr}\big(xx^\top+\sigma^2I\big)$, where $x\in\mathbb R^D$ and $I$ is the $D\times D$ identity. (Hint: write out the outer product $xx^\top$ explicitly.)
:::

:::steps
The outer product is $D\times D$ with $x_i^2$ on the diagonal
$$
xx^\top=\begin{bmatrix}x_1^2&x_1x_2&\cdots&x_1x_D\\x_2x_1&x_2^2&\cdots&x_2x_D\\\vdots&&\ddots&\vdots\\x_Dx_1&\cdots&&x_D^2\end{bmatrix}
$$
The trace adds the diagonal; the trace of $\sigma^2I$ is $D\sigma^2$
$$
f(x)=x_1^2+\cdots+x_D^2+D\sigma^2=x^\top x+D\sigma^2
$$
Differentiate (the constant vanishes)
$$
\nabla f=2x
$$
:::

:::remember The shortcut
$\operatorname{tr}(xx^\top)=\operatorname{tr}(x^\top x)=\lVert x\rVert^2$ by $\operatorname{tr}(AB)=\operatorname{tr}(BA)$.
:::

## P4 · Taylor polynomials of $\sin x+\cos x$

:::orig Problem Set 8, Problem 4
Compute the Taylor polynomials $T_n$ for $n=0,1,\dots,5$ of $f(x)=\sin x+\cos x$ at $x_0=0$.
:::

:::steps
The derivatives cycle with period 4
$$
f=\sin x+\cos x,\quad f'=\cos x-\sin x,\quad f''=-\sin x-\cos x,\quad f'''=-\cos x+\sin x,\quad f^{(4)}=f
$$
Evaluate at 0
$$
f(0)=1,\quad f'(0)=1,\quad f''(0)=-1,\quad f'''(0)=-1,\quad f^{(4)}(0)=1,\quad f^{(5)}(0)=1
$$
Use $T_n(x)=\sum_{k=0}^n\frac{f^{(k)}(0)}{k!}x^k$
$$
\begin{aligned}
T_0&=1\\
T_1&=1+x\\
T_2&=1+x-\tfrac{x^2}{2}\\
T_3&=1+x-\tfrac{x^2}{2}-\tfrac{x^3}{6}\\
T_4&=1+x-\tfrac{x^2}{2}-\tfrac{x^3}{6}+\tfrac{x^4}{24}\\
T_5&=1+x-\tfrac{x^2}{2}-\tfrac{x^3}{6}+\tfrac{x^4}{24}+\tfrac{x^5}{120}
\end{aligned}
$$
:::

The signs go $+,+,-,-,+,+,\dots$ because $\sin$ contributes the odd powers and $\cos$ the even ones. Higher $n$ hugs the curve over a wider range (the slide 25 figure).

## P5 · Gradient, Hessian and quadratic Taylor in two variables

:::orig Problem Set 8, Problem 5
Let $f(x,y)=x^2+2xy+y^3$.
(a) Compute $\nabla f$ and the Hessian $H$ at the point $(1,2)$.
(b) Write the Taylor expansion of $f$ at $(1,2)$ through the quadratic terms.
:::

:::steps
(a) Partial derivatives
$$
\nabla f=\begin{bmatrix}2x+2y\\2x+3y^2\end{bmatrix}\ \Longrightarrow\ \nabla f(1,2)=\begin{bmatrix}6\\14\end{bmatrix}
$$
Second partials (the mixed ones agree)
$$
H=\begin{bmatrix}2&2\\2&6y\end{bmatrix}\ \Longrightarrow\ H(1,2)=\begin{bmatrix}2&2\\2&12\end{bmatrix}
$$
(b) Value at the point
$$
f(1,2)=1+4+8=13
$$
Second-order Taylor with $\delta=\begin{bmatrix}x-1\\y-2\end{bmatrix}$
$$
f\approx f(1,2)+\nabla f^\top\delta+\tfrac12\delta^\top H\delta
$$
Expand the quadratic term: $\tfrac12\big(2(x-1)^2+4(x-1)(y-2)+12(y-2)^2\big)$
$$
f(x,y)\approx13+6(x-1)+14(y-2)+(x-1)^2+2(x-1)(y-2)+6(y-2)^2
$$
:::

:::check Is $(1,2)$ special?
No: $\nabla f\neq0$, so it is not a critical point. $H(1,2)$ has $\det=24-4=20>0$ and trace $>0$, so $f$ is locally convex there — but $H$ depends on $y$ (the entry $6y$ is negative for $y<0$), so $f$ is **not** convex everywhere.
:::

## Recap of P6–P9 (full working on the Quiz 7 page)

:::orig [PSet 8 · Problem 6 ↗](pdfs/psets/PSet-08.pdf#page=1)
Let $f(x)=\tfrac12x^\top Qx+c^\top x$ with $Q=\begin{pmatrix}2&1\\1&4\end{pmatrix}$, $c=\begin{pmatrix}5\\3\end{pmatrix}$.
(a) Compute the Hessian of $f$ and its eigenvalues. Is $f$ convex?
(b) Find the minimizer $x^*$.
:::

:::result P6 · quadratic $f=\tfrac12x^\top Qx+c^\top x$, $Q=\begin{bmatrix}2&1\\1&4\end{bmatrix}$, $c=\begin{bmatrix}5\\3\end{bmatrix}$
$$
\nabla^2f=Q,\quad\lambda=3\pm\sqrt2>0\ (\text{convex}),\qquad x^*=-Q^{-1}c=\begin{bmatrix}-17/7\\-1/7\end{bmatrix}
$$
:::

:::orig [PSet 8 · Problem 7 ↗](pdfs/psets/PSet-08.pdf#page=1)
For each statement, decide whether it is true for convex functions $f,g:\mathbb{R}\to\mathbb{R}$. Prove it or give a counterexample.
(a) The sum $f+g$ is convex.
(b) The difference $f-g$ is convex.
(c) The product $fg$ is convex.
(d) The maximum $\max\{f,g\}$ is convex.
:::

:::result P7 · operations on convex $f,g$
- $f+g$: convex ✓ (add the two chord inequalities).
- $f-g$: not in general. Counterexample $f=0$, $g=x^2$ gives $-x^2$.
- $fg$: not in general. Counterexample $f=x$, $g=x^2$ (both convex) gives $x^3$, whose second derivative $6x$ is negative for $x<0$.
- $\max\{f,g\}$: convex ✓ (each chord lies above both graphs, so above their maximum).
:::

:::orig [PSet 8 · Problem 8 ↗](pdfs/psets/PSet-08.pdf#page=2)
Let $X\in\mathbb{R}^{N\times D}$, $y\in\mathbb{R}^N$, and $\lambda>0$. Define the regularized least-squares loss $\mathcal L(\theta)=\tfrac1N\|y-X\theta\|^2+\lambda\|\theta\|^2$.
(a) Compute $\nabla\mathcal L(\theta)$.
(b) Show that $\mathcal L$ is convex.
(c) Write the gradient descent update for $\mathcal L$, and give the closed-form minimizer.
:::

:::result P8 · ridge regression $L(\theta)=\tfrac1N\lVert y-X\theta\rVert^2+\lambda\lVert\theta\rVert^2$
$$
\nabla L=\tfrac2NX^\top(X\theta-y)+2\lambda\theta,\qquad\nabla^2L=\tfrac2NX^\top X+2\lambda I\succ0,\qquad\theta^*=\big(X^\top X+N\lambda I\big)^{-1}X^\top y
$$
:::

:::orig [PSet 8 · Problem 9 ↗](pdfs/psets/PSet-08.pdf#page=2)
(a) For a loss $\mathcal L(\theta)=\sum_{n=1}^N\mathcal L_n(\theta)$, write the stochastic gradient descent update with mini-batch size one.
(b) For a dataset of $N$ points in $D$ dimensions, compare the cost per update of batch gradient descent and of stochastic gradient descent.
(c) For the quadratic in Problem 6, gradient descent is $x_{k+1}=x_k-\gamma(Qx_k+c)$. Compute $x_1$ starting from $x_0=0$ with $\gamma=0.1$. For which values of $\gamma$ does the iteration converge?
:::

:::result P9 · SGD and step size
$$
\theta_{k+1}=\theta_k-\gamma\nabla L_{n}(\theta_k)\ (\text{one random }n),\qquad\text{batch }O(ND)\ \text{vs SGD }O(D)\text{ per update}
$$
$$
x_1=-0.1\,c=\begin{bmatrix}-0.5\\-0.3\end{bmatrix},\qquad\text{converges iff }0<\gamma<\frac{2}{\lambda_{\max}}=\frac{2}{3+\sqrt2}\approx0.453
$$
:::
