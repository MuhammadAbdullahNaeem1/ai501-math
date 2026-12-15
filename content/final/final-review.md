# Final review — the whole syllabus on one page

**Scope (official):** Notes 07–13 and Problem Sets 07–10. Notes 13 (logistic regression) only **up to and including the decision boundary**. Expectation is tested **in proportion** to how briefly it was covered. Pre-mid ideas (rank, eigenvectors, least squares, norms) appear only as tools inside questions. Coding is not examinable.

**Format:** like the mid. Part I MCQs (last year: 25 questions, *select all correct*, −1 per wrong tick, floor 0). Part II written problems (last year: 9 problems, 30 marks). Closed book, **three hand-written two-sided A4 sheets** and a calculator.

<div class="pdf-links">
<a href="final-formulas.html">Formula sheet + 6 cheat-sheet pages</a>
<a href="final-past-paper.html">Fall 2025 final, solved</a>
<a href="final-mock.html">Mock final</a>
<a href="pset08-explained.html">PSet 8 P1–P5</a>
<a href="pset10-explained.html">PSet 10 solved</a>
<a href="l13-notes.html">L13 logistic regression</a>
</div>

:::note How to use this page
Read it top to bottom in one sitting. Each section has the **idea in one line**, the **formulas** in display form, **one worked example** with every step, the **trap** that MCQs use, and a **★ Remember** line. The deep notes are one click away in each heading's link. The drill at the very end is marked like a viva: say the reason out loud.
:::

## The course in one table

| Notes | Topic | What the exam asks you to *do* | Deep notes |
|---|---|---|---|
| 07 | Definite matrices, SVD | test PD/PSD; compute $U,\Sigma,V$ of a 2×2; rank; best rank-$k$ error | [L07](l07-notes.html) |
| 08 | Curse of dimensionality, PCA | shell fraction $1-(1-\varepsilon)^d$; five PCA steps; choose $k$; size of $W$ | [L08](l08-notes.html) |
| 09 | Gradient, Hessian, Taylor, convexity, GD | gradients of $a^\top x$, $x^\top Ax$, $\lVert Ax-b\rVert^2$; classify critical points; GD / SGD steps | [L09](l09-notes.html) |
| 10 | Convex optimisation | standard form; LP at a vertex; QP needs $P\succeq0$ | [L10](l10-notes.html) |
| 11 | SVM | margin $2/\lVert w\rVert$; hard and soft primal; slacks; hinge loss; kernels and feature maps | [L11](l11-notes.html) |
| 12 | Probability | Bayes; independence; pmf, **pdf, CDF**; **expectation**, LOTUS, variance, covariance; entropy, KL | [L12](l12-notes.html) |
| 13 | Logistic regression (to the boundary) | sigmoid facts; $P(y=1\mid x)$; boundary $\theta^\top x=0$; non-linear boundary from features | [L13](l13-notes.html) |

:::remember The two links examiners love
**PCA is the SVD of the centred data** (eigenvectors of $S$ = right singular vectors of $X_c$, $\lambda_i=\sigma_i^2/n$). **SVM and logistic regression both draw a hyperplane** $w^\top x+b=0$ (or $\theta^\top x=0$): SVM picks the one with the widest margin, logistic regression turns the signed score into a probability.
:::

---

## 1. Definite matrices (Notes 07)

**Idea.** A symmetric $A$ is positive definite if the "energy" $x^\top Ax$ is positive in every direction: a bowl with one lowest point.

:::def Definitions ($A$ symmetric, $n\times n$)
$$
\begin{aligned}
A\succ0 &\iff x^\top Ax>0\ \text{ for all }x\neq0 &&\text{(positive definite)}\\
A\succeq0 &\iff x^\top Ax\ge0\ \text{ for all }x &&\text{(positive semi-definite)}\\
A\prec0,\ A\preceq0 &\ \text{ — same with the signs flipped} &&\text{(negative (semi-)definite)}
\end{aligned}
$$
Neither: **indefinite** (a saddle).
:::

:::thm The eigenvalue test
$A\succ0\iff$ every eigenvalue $\lambda_i>0$; $A\succeq0\iff$ every $\lambda_i\ge0$. For a 2×2 $\begin{bmatrix}a&b\\b&c\end{bmatrix}$: positive definite $\iff a>0$ and $\det=ac-b^2>0$.
:::

:::derive why the eigenvalues decide it
:::steps
Write $x$ in the orthonormal eigenbasis of the symmetric $A=Q\Lambda Q^\top$
$$
y=Q^\top x
$$
The energy becomes a weighted sum of squares
$$
x^\top Ax=x^\top Q\Lambda Q^\top x=y^\top\Lambda y=\lambda_1y_1^2+\cdots+\lambda_ny_n^2
$$
All $\lambda_i>0$ makes every term positive for $y\neq0$; one $\lambda_i<0$ lets you pick $y=e_i$ and get a negative value.
:::
:::

:::thm Gram matrices are always PSD
$$
x^\top(A^\top A)x=(Ax)^\top(Ax)=\lVert Ax\rVert^2\ge0
$$
So $A^\top A\succeq0$ always, and $A^\top A\succ0$ exactly when $Ax=0$ forces $x=0$ (independent columns). This is why the **singular values are real and non-negative**, and why least squares, ridge and the SVM objective are convex.
:::

:::example Classify four matrices
| $A$ | eigenvalues | verdict |
|---|---|---|
| $\begin{bmatrix}2&1\\1&4\end{bmatrix}$ | $3\pm\sqrt2$ (both $>0$) | positive definite |
| $\begin{bmatrix}4&2\\2&1\end{bmatrix}$ | $5,\ 0$ | PSD, not PD (singular) |
| $\begin{bmatrix}1&2\\2&1\end{bmatrix}$ | $3,\ -1$ | indefinite |
| $\begin{bmatrix}4&3\\3&2\end{bmatrix}$ | $3\pm\sqrt{10}$ ($\approx6.16,\ -0.16$) | indefinite (2025 Quiz 4 Hessian: a trap — positive diagonal is not enough) |
:::

:::warn Trap
Positive **entries** do not make a matrix positive definite ($\begin{bmatrix}1&2\\2&1\end{bmatrix}$). Check $\det$ or the eigenvalues.
:::

---

## 2. Singular value decomposition (Notes 07)

**Idea.** *Every* matrix (any shape) rotates, stretches along perpendicular axes, and rotates again: a circle becomes an ellipse.

:::figs
l07-p15|Rotate (Vᵀ), stretch (Σ), rotate (U)
:::

:::def SVD of $A\in\mathbb R^{m\times n}$
$$
A=U\Sigma V^\top,\qquad U\in\mathbb R^{m\times m},\ \ \Sigma\in\mathbb R^{m\times n},\ \ V\in\mathbb R^{n\times n}
$$
$U$, $V$ orthogonal; $\Sigma$ diagonal with $\sigma_1\ge\sigma_2\ge\cdots\ge0$. Column by column:
$$
Av_i=\sigma_iu_i,\qquad A=\sum_{i=1}^{r}\sigma_iu_iv_i^\top .
$$
:::

:::thm How to compute it
$$
A^\top A=V(\Sigma^\top\Sigma)V^\top,\qquad AA^\top=U(\Sigma\Sigma^\top)U^\top
$$
So $v_i$ = eigenvectors of $A^\top A$, $\sigma_i=\sqrt{\lambda_i(A^\top A)}$, and $u_i=\dfrac{Av_i}{\sigma_i}$ (this fixes the signs so that $A=U\Sigma V^\top$ really holds).
:::

:::example SVD of a 2×2, every step
$$
A=\begin{bmatrix}3&0\\4&5\end{bmatrix}
$$
:::steps
Step 1 — the Gram matrix
$$
A^\top A=\begin{bmatrix}3&4\\0&5\end{bmatrix}\begin{bmatrix}3&0\\4&5\end{bmatrix}=\begin{bmatrix}25&20\\20&25\end{bmatrix}
$$
Step 2 — its eigenvalues (characteristic equation)
$$
(25-\lambda)^2-400=0\quad\Longrightarrow\quad\lambda_1=45,\ \ \lambda_2=5
$$
Step 3 — singular values
$$
\sigma_1=\sqrt{45}=3\sqrt5,\qquad\sigma_2=\sqrt5
$$
Step 4 — right singular vectors (unit eigenvectors of $A^\top A$)
$$
v_1=\frac1{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix},\qquad v_2=\frac1{\sqrt2}\begin{bmatrix}1\\-1\end{bmatrix}
$$
Step 5 — left singular vectors from $u_i=Av_i/\sigma_i$
$$
u_1=\frac{1}{3\sqrt5}\cdot\frac1{\sqrt2}\begin{bmatrix}3\\9\end{bmatrix}=\frac1{\sqrt{10}}\begin{bmatrix}1\\3\end{bmatrix},\qquad u_2=\frac{1}{\sqrt5}\cdot\frac1{\sqrt2}\begin{bmatrix}3\\-1\end{bmatrix}=\frac1{\sqrt{10}}\begin{bmatrix}3\\-1\end{bmatrix}
$$
Check: $u_1^\top u_2=\tfrac{3-3}{10}=0$ and $U\Sigma V^\top=A$ ✓ (verified in SymPy).
:::
:::result
$$
A=\underbrace{\frac1{\sqrt{10}}\begin{bmatrix}1&3\\3&-1\end{bmatrix}}_{U}\ \underbrace{\begin{bmatrix}3\sqrt5&0\\0&\sqrt5\end{bmatrix}}_{\Sigma}\ \underbrace{\frac1{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}}_{V^\top}
$$
:::
:::

:::thm Rank and best low-rank approximation (Eckart–Young)
$\operatorname{rank}A$ = number of non-zero singular values. Keeping the top $k$ terms,
$$
A_k=\sum_{i=1}^k\sigma_iu_iv_i^\top,\qquad \lVert A-A_k\rVert_2=\sigma_{k+1},\qquad \lVert A-A_k\rVert_F=\sqrt{\sigma_{k+1}^2+\cdots+\sigma_r^2}
$$
is the **best** rank-$k$ matrix. In the example, $A_1=\begin{bmatrix}1.5&1.5\\4.5&4.5\end{bmatrix}$ and $\lVert A-A_1\rVert_F=\sigma_2=\sqrt5$ ✓. Storage of $A_k$: $k(m+n+1)$ numbers instead of $mn$.

**Noisy rank estimation:** singular values like $10,\ 2,\ 0.5,\ 0.01,\ 0.003$ → effective rank 2 or 3; look for the gap.
:::

:::warn Traps
$\sigma_i$ are **not** the eigenvalues of $A$ (they are $\sqrt{\lambda(A^\top A)}$); they equal $|\lambda_i|$ only for symmetric $A$. SVD exists for **every** matrix; eigen-decomposition does not. Computing $u_i$ and $v_i$ separately from eigenvectors can give the wrong sign: use $u_i=Av_i/\sigma_i$.
:::

:::remember ★ Remember
$v$ from $A^\top A$, $\sigma=\sqrt\lambda$, $u=Av/\sigma$. Rank = number of non-zero $\sigma$. Truncate the sum to compress, error $=\sigma_{k+1}$.
:::

---

## 3. Curse of dimensionality and PCA (Notes 08)

**Idea.** In high dimension, space is empty and all volume sits near the surface, so we need either huge data or fewer dimensions. PCA rotates the axes to the directions of greatest variance and drops the rest.

:::thm The shell calculation
The fraction of a unit $d$-cube (or ball) lying in the outer shell of thickness $\varepsilon$:
$$
1-(1-\varepsilon)^d\ \xrightarrow{\ d\to\infty\ }\ 1
$$
$\varepsilon=0.1$: $d=1$: $0.1$; $d=10$: $0.65$; $d=50$: $0.995$. $\varepsilon=0.01$: $d=400$: $0.982$; $d=784$: $0.999$ (MNIST). Counting cells: $k$ bins per axis gives $k^d$ cells, so the data needed grows **exponentially** in $d$.
:::

:::def PCA in five steps (data $x_1,\dots,x_n\in\mathbb R^d$)
:::steps
1. Sample mean
$$
\mu=\frac1n\sum_{i=1}^nx_i
$$
2. Centre the data (rows of $X_c$ are $(x_i-\mu)^\top$)
$$
\tilde x_i=x_i-\mu
$$
3. Covariance matrix, $d\times d$, symmetric PSD (the course divides by $n$; $n-1$ gives the same directions)
$$
S=\frac1n\sum_{i=1}^n\tilde x_i\tilde x_i^\top=\frac1nX_c^\top X_c
$$
4. Eigen-decomposition, eigenvalues sorted
$$
S=Q\Lambda Q^\top,\qquad \lambda_1\ge\lambda_2\ge\cdots\ge\lambda_d\ge0
$$
5. Keep the top $k$ eigenvectors and project
$$
W=\begin{bmatrix}q_1&\cdots&q_k\end{bmatrix}\in\mathbb R^{d\times k},\qquad z_i=W^\top(x_i-\mu)\in\mathbb R^k
$$
:::
:::

:::thm Choosing $k$ and why it works
$$
T(k)=\frac{\lambda_1+\cdots+\lambda_k}{\lambda_1+\cdots+\lambda_d}\quad(\text{fraction of variance kept; }T=0.8\text{ means }80\%)
$$
- **Large variance:** the variance of the data along a unit $q$ is $q^\top Sq$, maximised by $q_1$ with value $\lambda_1$.
- **Uncorrelated:** the covariance of $z$ is $W^\top SW=\operatorname{diag}(\lambda_1,\dots,\lambda_k)$ — PCA **decorrelates** the features.
- **Link to SVD:** if $X_c=U\Sigma V^\top$ then $S=\tfrac1nV\Sigma^\top\Sigma V^\top$: principal directions = $V$, $\lambda_i=\sigma_i^2/n$.
- **Size of $W$:** best plane for 4-D data: $4\times2$; for 100-D data: $100\times2$.
:::

:::figs
d-pca-example|The worked example below: PC1 along (1,1), projections in green
:::

:::example PCA by hand: points $(1,2),(2,1),(3,4),(4,3)$, keep $k=1$
:::steps
Mean and centred data
$$
\mu=\begin{bmatrix}2.5\\2.5\end{bmatrix},\qquad X_c=\begin{bmatrix}-1.5&-0.5\\-0.5&-1.5\\0.5&1.5\\1.5&0.5\end{bmatrix}
$$
Covariance (divide by $n=4$)
$$
S=\frac14X_c^\top X_c=\begin{bmatrix}1.25&0.75\\0.75&1.25\end{bmatrix}
$$
Eigenvalues and eigenvectors ($\lambda=a\pm b$ for this symmetric pattern)
$$
\lambda_1=2,\ q_1=\tfrac1{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix};\qquad\lambda_2=0.5,\ q_2=\tfrac1{\sqrt2}\begin{bmatrix}1\\-1\end{bmatrix}
$$
Variance kept with $k=1$
$$
T(1)=\frac{2}{2+0.5}=0.8
$$
New 1-D features $z_i=q_1^\top\tilde x_i$
$$
z=\big(-\sqrt2,\ -\sqrt2,\ \sqrt2,\ \sqrt2\big),\qquad\frac14\sum z_i^2=2=\lambda_1\ \checkmark
$$
:::
:::

:::warn Traps
Forgetting to **centre** (then you get the direction to the mean, not the spread). Features on different scales: **standardise** first. PCA ignores labels: maximum variance need not separate classes (that is LDA's job). PCA is linear.
:::

:::remember ★ Remember
Mean → centre → $S=\tfrac1nX_c^\top X_c$ → eigenvectors → top $k$. Variance kept $=\sum_{i\le k}\lambda_i/\sum\lambda_i$. Same answer as the SVD of $X_c$.
:::

---

## 4. Vector calculus (Notes 09)

**Idea.** The gradient points uphill (steepest ascent) and is perpendicular to contours; the Hessian measures curvature; Taylor gives a local quadratic map.

:::def The three derivative objects
$$
f:\mathbb R^n\to\mathbb R:\ \nabla f=\begin{bmatrix}\partial f/\partial x_1\\\vdots\\\partial f/\partial x_n\end{bmatrix}\in\mathbb R^n,\qquad H=\nabla^2f=\Big[\frac{\partial^2f}{\partial x_i\partial x_j}\Big]\in\mathbb R^{n\times n}\ (\text{symmetric})
$$
$$
f:\mathbb R^n\to\mathbb R^m:\ J=\Big[\frac{\partial f_i}{\partial x_j}\Big]\in\mathbb R^{m\times n}\quad(\text{rows = outputs, columns = inputs})
$$
:::

:::thm The identities you will use in every question
$$
\begin{aligned}
\nabla_x(a^\top x)&=a\\
\nabla_x(x^\top Ax)&=(A+A^\top)x\ \ =2Ax\ \text{ if }A\text{ symmetric}\\
\nabla_x\lVert x\rVert^2&=2x\\
\nabla_x\lVert Ax-b\rVert^2&=2A^\top(Ax-b),\qquad \nabla^2=2A^\top A\\
\nabla_x\tfrac12x^\top Qx+c^\top x&=Qx+c,\qquad\nabla^2=Q\quad(Q\text{ symmetric})
\end{aligned}
$$
Chain rule: $\dfrac{d}{dx}f(g(x))=f'(g(x))\,\nabla g$; for several paths, **multiply along each path and add over paths**.
:::

:::example Fall 2025 final Q1 in four lines: $f(x)=\lVert Ax\rVert_2^2$
:::steps
Quadratic form
$$
f(x)=(Ax)^\top(Ax)=x^\top A^\top Ax
$$
Gradient, using $\nabla x^\top Bx=(B+B^\top)x$ with $B=A^\top A$ symmetric
$$
\nabla f(x)=2A^\top Ax
$$
Hessian
$$
\nabla^2f(x)=2A^\top A
$$
Convex, because the Hessian is PSD
$$
z^\top(2A^\top A)z=2\lVert Az\rVert^2\ge0
$$
:::
:::

:::thm Taylor and critical points
$$
f(x_0+\delta)\approx f(x_0)+\nabla f(x_0)^\top\delta+\tfrac12\delta^\top H(x_0)\,\delta
$$
At a critical point ($\nabla f=0$): $H\succ0$ minimum, $H\prec0$ maximum, indefinite → saddle, singular → test inconclusive. 1-D: $\sin x+\cos x\approx1+x-\tfrac{x^2}2-\tfrac{x^3}6+\tfrac{x^4}{24}+\tfrac{x^5}{120}$.
:::

:::example $f(x,y)=x^2+2xy+y^3$ at $(1,2)$ (PSet 8 P5)
:::steps
Value, gradient and Hessian
$$
f(1,2)=13,\qquad\nabla f=\begin{bmatrix}2x+2y\\2x+3y^2\end{bmatrix}=\begin{bmatrix}6\\14\end{bmatrix},\qquad H=\begin{bmatrix}2&2\\2&6y\end{bmatrix}=\begin{bmatrix}2&2\\2&12\end{bmatrix}
$$
Second-order Taylor with $\delta=(x-1,\ y-2)$
$$
f\approx13+6(x-1)+14(y-2)+(x-1)^2+2(x-1)(y-2)+6(y-2)^2
$$
:::
:::

:::remember ★ Remember
Gradient is a column the size of $x$; Jacobian is outputs × inputs; Hessian is symmetric. $\nabla\lVert Ax-b\rVert^2=2A^\top(Ax-b)$.
:::

---

## 5. Convexity and gradient descent (Notes 09)

**Idea.** Convex means one valley, so a local minimum is global; gradient descent walks downhill in steps of size $\gamma$.

:::def Convex set, convex function
Set: the segment between any two points stays inside. Function (on a convex domain), for $\theta\in[0,1]$:
$$
f\big(\theta x+(1-\theta)y\big)\le\theta f(x)+(1-\theta)f(y)\qquad(\text{chord above the graph})
$$
:::

:::thm Three tests and the closure rules
$$
\text{(1) } f''(x)\ge0\qquad\text{(2) } \nabla^2f(x)\succeq0\ \forall x\qquad\text{(3) } f(y)\ge f(x)+\nabla f(x)^\top(y-x)
$$
Preserve convexity: non-negative weighted sums, composition with an affine map $f(Ax+b)$, pointwise max. **Not** preserved: difference $f-g$, product $fg$ (e.g. $x\cdot x^2=x^3$). Affine functions are both convex and concave. Jensen: $f(\mathbb E X)\le\mathbb E f(X)$.
:::

:::def Gradient descent and its cousins
$$
x_{k+1}=x_k-\gamma\,\nabla f(x_k)
$$
- **Batch GD:** the gradient over all $N$ points, cost $O(ND)$ per update.
- **SGD:** one random point per update, cost $O(D)$; noisy path, cheap steps.
- **Mini-batch:** $B$ points; the usual compromise. One **epoch** = one pass over the data.
- **Step size:** too large diverges, too small crawls. For a quadratic with Hessian $Q$: converges iff $0<\gamma<2/\lambda_{\max}(Q)$.
:::

:::example Two GD questions that keep appearing
**(a) Quadratic (PSet 8 P6, P9c).** $Q=\begin{bmatrix}2&1\\1&4\end{bmatrix}$, $c=\begin{bmatrix}5\\3\end{bmatrix}$, $f=\tfrac12x^\top Qx+c^\top x$.
:::steps
Convex: eigenvalues $3\pm\sqrt2>0$. Minimiser from $\nabla f=Qx+c=0$
$$
x^*=-Q^{-1}c=-\frac17\begin{bmatrix}4&-1\\-1&2\end{bmatrix}\begin{bmatrix}5\\3\end{bmatrix}=\begin{bmatrix}-17/7\\-1/7\end{bmatrix}
$$
One GD step from $x_0=0$, $\gamma=0.1$
$$
x_1=x_0-\gamma(Qx_0+c)=-0.1\begin{bmatrix}5\\3\end{bmatrix}=\begin{bmatrix}-0.5\\-0.3\end{bmatrix}
$$
Convergence range
$$
0<\gamma<\frac{2}{3+\sqrt2}\approx0.453
$$
:::
**(b) Linear regression, one data point (2025 Quiz 4).** $h=\theta_0+\theta_1x$, $(x,y)=(2,5)$, $\theta_0=\theta_1=1$, $\alpha=0.1$, loss $\tfrac12(h-y)^2$.
:::steps
Error
$$
e=\theta_0+\theta_1x-y=1+2-5=-2
$$
Gradients and the simultaneous update
$$
\frac{\partial L}{\partial\theta_0}=e=-2,\quad\frac{\partial L}{\partial\theta_1}=e\,x=-4\quad\Longrightarrow\quad\theta_0=1.2,\ \ \theta_1=1.4
$$
:::
:::

:::warn Traps
SGD does **not** always converge faster (MCQ 2025 Q19); it is noisier. A positive-diagonal Hessian can still be indefinite. "Convex" needs the Hessian PSD **everywhere**, not at one point.
:::

---

## 6. Convex optimisation (Notes 10)

**Idea.** Minimise a convex objective over a convex feasible set; then every local optimum is global and solvers are reliable.

:::def Standard form
$$
\begin{aligned}
\min_{x}\ \ &f_0(x)\\
\text{s.t.}\ \ &f_i(x)\le0,\quad i=1,\dots,m\qquad(\text{each }f_i\text{ convex})\\
&h_j(x)=0,\quad j=1,\dots,p\qquad(\text{each }h_j\text{ affine})
\end{aligned}
$$
$x$ = decision variables; the constraints define the feasible set $\mathcal C$ (an intersection of convex sets, so convex). $x^*$ sits on the lowest contour of $f_0$ that still touches $\mathcal C$.
:::

:::thm LP and QP
$$
\text{LP:}\ \min_x c^\top x\ \ \text{s.t.}\ Gx\preceq h,\ Ax=b\qquad\qquad\text{QP:}\ \min_x\tfrac12x^\top Px+q^\top x+r\ \ \text{s.t.}\ Gx\preceq h,\ Ax=b
$$
LP optimum sits at a **vertex** (check the corners). QP is convex **iff $P\succeq0$**. Least squares $\lVert Ax-b\rVert^2$ is an unconstrained QP with $P=2A^\top A$; box-constrained least squares adds $a\preceq x\preceq b$. **Training an SVM is a convex QP.**
:::

:::example LP from the slides
$\min\ 3x_1+5x_2$ over $2x_1+x_2\le6$, $x_1+3x_2\le9$, $x\succeq0$. Vertices and costs: $(0,0)\to0$, $(3,0)\to9$, $(0,3)\to15$, $(1.8,2.4)\to17.4$. Minimum $x^*=(0,0)$ (and the maximum would be $(1.8,2.4)$).
:::

:::figs
d-cvx-lp|An LP's optimum sits at a vertex
:::

---

## 7. Support vector machines (Notes 11)

**Idea.** Of all separating lines, take the one with the widest empty "street" between the classes; only the points on the edge of the street (support vectors) matter.

:::thm Geometry of a hyperplane $w^\top x+b=0$
$w$ is the normal. Distance from a point to the plane, and the margin:
$$
\operatorname{dist}(x_0)=\frac{|w^\top x_0+b|}{\lVert w\rVert},\qquad\text{margin width}=\frac{2}{\lVert w\rVert}\quad(\text{scaling so that }y_i(w^\top x_i+b)=1\text{ on the support vectors})
$$
:::

:::def Hard and soft SVM primal problems
$$
\text{Hard:}\quad\min_{w,b}\ \tfrac12\lVert w\rVert^2\quad\text{s.t.}\quad y_i(w^\top x_i+b)\ge1\ \ \forall i
$$
$$
\text{Soft:}\quad\min_{w,b,\xi}\ \tfrac12\lVert w\rVert^2+C\sum_i\xi_i\quad\text{s.t.}\quad y_i(w^\top x_i+b)\ge1-\xi_i,\ \ \xi_i\ge0
$$
Equivalent unconstrained form (hinge loss + L2 regulariser):
$$
\min_{w,b}\ \tfrac12\lVert w\rVert^2+C\sum_i\max\big(0,\ 1-y_i(w^\top x_i+b)\big)
$$
:::

:::thm Reading slacks and $C$
- $\xi_i=0$: on or outside the correct margin. $0<\xi_i\le1$: inside the street, still correct. $\xi_i>1$: misclassified.
- Minimal slack for given $(w,b)$: $\xi_i=\max\big(0,1-y_i(w^\top x_i+b)\big)$.
- **Large $C$** → hate violations → narrow margin, risk of overfitting (→ hard SVM as $C\to\infty$). **Small $C$** → wide margin, more violations.
- Hard SVM fails when the data are not separable (infeasible) or one outlier drags the boundary.
:::

:::figs
d-f25-svm|Last year's exam: the street between (2,4) and (4,6)
:::

:::example Hard SVM by hand (Fall 2025 final, Part II Q7)
Class −1: $(1,1),(2,2),(2,4),(1,3)$; class +1: $(4,6),(6,7),(7,6)$; boundary $w^\top x-\theta=0$.
:::steps
Closest cross-class pair = support vectors
$$
x_-=(2,4),\qquad x_+=(4,6),\qquad x_+-x_-=(2,2)
$$
The normal points along that gap, and the support vectors sit on the margins
$$
w=\alpha\begin{bmatrix}2\\2\end{bmatrix},\qquad w^\top x_+-\theta=1,\qquad w^\top x_--\theta=-1
$$
Subtract the two margin equations
$$
w^\top(x_+-x_-)=2\ \Longrightarrow\ 8\alpha=2\ \Longrightarrow\ \alpha=\tfrac14,\quad w=\begin{bmatrix}1/2\\1/2\end{bmatrix}
$$
Bias from $x_+$
$$
\tfrac12(4)+\tfrac12(6)-\theta=1\ \Longrightarrow\ \theta=4
$$
Check every point: class −1 scores $-3,-2,-1,-2\le-1$ ✓; class +1 scores $1,\ 2.5,\ 2.5\ge1$ ✓.
:::
:::result
$$
\boxed{\ x_1+x_2=8,\qquad\text{margin width }\frac{2}{\lVert w\rVert}=\frac{2}{1/\sqrt2}=2\sqrt2\approx2.83\ }
$$
:::
:::

:::def Kernels
A kernel computes an inner product in a feature space without building the features:
$$
K(x,z)=\phi(x)^\top\phi(z)
$$
The dual and the decision rule need only inner products, so we swap $x_i^\top x_j$ for $K(x_i,x_j)$: a **linear** boundary in feature space is a **curved** one in the original space.
- Polynomial: $K=(x^\top z+1)^p$; in $\mathbb R^2$ the feature dimension is $\binom{2+p}{p}$ (6 for $p=2$).
- Gaussian/RBF: $K=\exp(-\gamma\lVert x-z\rVert^2)$, a similarity in $(0,1]$; infinite-dimensional features; large $\gamma$ → wiggly boundary.
:::

:::example Feature map of $(x^\top z+1)^2$ in $\mathbb R^2$
:::steps
Expand
$$
(x_1z_1+x_2z_2+1)^2=x_1^2z_1^2+x_2^2z_2^2+2x_1x_2z_1z_2+2x_1z_1+2x_2z_2+1
$$
Read off one factor per term
$$
\phi(x)=\begin{bmatrix}x_1^2&\sqrt2\,x_1x_2&x_2^2&\sqrt2\,x_1&\sqrt2\,x_2&1\end{bmatrix}^\top\in\mathbb R^6
$$
Check with $x=(1,2)$, $z=(2,1)$: $x^\top z=4$, so $K=25$; and $\phi(x)^\top\phi(z)=4+8+4+4+4+1=25$ ✓.
:::
:::

:::remember ★ Remember
Margin $2/\lVert w\rVert$ ⇒ maximise margin = minimise $\tfrac12\lVert w\rVert^2$. Soft SVM = hinge loss + L2. $C$ trades margin against violations. Kernel = inner product in a bigger space.
:::

---

## 8. Probability (Notes 12)

**Idea.** Every formula counts the right part of a crowd: conditioning shrinks the crowd, total probability splits it, Bayes turns the conditioning around.

:::thm Rules
$$
\begin{aligned}
P(A\mid B)&=\frac{P(A\cap B)}{P(B)} &&\text{(conditioning)}\\
P(B)&=\sum_iP(B\mid A_i)P(A_i) &&\text{(total probability, }A_i\text{ a partition)}\\
P(A\mid B)&=\frac{P(B\mid A)P(A)}{P(B)} &&\text{(Bayes: posterior = likelihood × prior / evidence)}\\
P(A\cap B)&=P(A)P(B) &&\text{(independence)}
\end{aligned}
$$
**Mutual** independence of $A,B,C$ needs every pair **and** the triple product. Neither condition implies the other (PSet 10 P4).
:::

:::example Bayes in a table (PSet 10 P2, radar)
$P(A)=0.05$ aircraft, $P(B\mid A)=0.99$ detection, $P(B\mid A^c)=0.10$ false alarm.
:::steps
Evidence by total probability
$$
P(B)=0.05(0.99)+0.95(0.10)=0.0495+0.095=0.1445
$$
Posterior
$$
P(A\mid B)=\frac{0.0495}{0.1445}\approx0.343
$$
:::
Two thirds of alarms are false, because aircraft are rare (base-rate effect).
:::

:::def Random variables: pmf, pdf, CDF (the tutorial's first 45 minutes)
$$
\text{pmf: }p_X(x)=P(X=x),\ \ \sum_xp_X(x)=1\qquad\text{pdf: }f(x)\ge0,\ \ \int_{-\infty}^{\infty}f(x)\,dx=1,\ \ P(a\le X\le b)=\int_a^bf(x)\,dx
$$
$$
\text{CDF: }F(x)=P(X\le x),\qquad F(x)=\int_{-\infty}^xf(t)\,dt,\qquad f=F',\qquad P(a<X\le b)=F(b)-F(a)
$$
For a continuous RV $P(X=x)=0$; $f(x)$ is probability **per unit length** and can exceed 1 (uniform on $[0,0.5]$ has $f=2$). The CDF is non-decreasing from 0 to 1; for a discrete RV it is a staircase with jumps equal to the masses.
:::

:::figs
d-pdf-cdf|PSet 10 P9: the pdf (area = probability) and its CDF
:::

:::example The standard pdf question (PSet 10 P9): $f(x)=C(4x-2x^2)$ on $(0,2)$
:::steps
Normalise
$$
\int_0^2(4x-2x^2)\,dx=\Big[2x^2-\tfrac23x^3\Big]_0^2=8-\tfrac{16}3=\tfrac83\ \Longrightarrow\ C=\tfrac38
$$
A probability is an area
$$
P(X>1)=\tfrac38\int_1^2(4x-2x^2)\,dx=\tfrac38\cdot\tfrac43=\tfrac12
$$
CDF on $(0,2)$ (0 before, 1 after)
$$
F(x)=\tfrac38\Big(2x^2-\tfrac23x^3\Big)=\tfrac34x^2-\tfrac14x^3
$$
Mean (symmetric about 1) and second moment by LOTUS
$$
\mathbb E[X]=1,\qquad\mathbb E[X^2]=\tfrac38\int_0^2(4x^3-2x^4)\,dx=\tfrac38\cdot\tfrac{16}5=\tfrac65
$$
Variance
$$
\operatorname{var}(X)=\tfrac65-1^2=\tfrac15
$$
:::
:::

:::thm Expectation toolkit
$$
\mathbb E[X]=\sum_xx\,p_X(x)\ \ \text{or}\ \int xf(x)\,dx,\qquad\mathbb E[g(X)]=\sum_xg(x)p_X(x)\ \ \text{or}\ \int g(x)f(x)\,dx\ \ (\text{LOTUS})
$$
$$
\mathbb E[aX+bY+c]=a\,\mathbb E[X]+b\,\mathbb E[Y]+c\ \ (\text{always}),\qquad\operatorname{var}(X)=\mathbb E[X^2]-(\mathbb E[X])^2,\qquad\operatorname{var}(aX+b)=a^2\operatorname{var}(X)
$$
$$
\operatorname{cov}(X,Y)=\mathbb E[XY]-\mathbb E[X]\mathbb E[Y],\qquad\operatorname{var}(X+Y)=\operatorname{var}X+\operatorname{var}Y+2\operatorname{cov}(X,Y),\qquad\mathbb E[Y]=\mathbb E\big[\mathbb E[Y\mid X]\big]
$$
Independent ⇒ uncorrelated, **not** the converse ($X$ uniform on $\{-1,0,1\}$, $Y=X^2$). $\mathbb E[g(X)]\neq g(\mathbb E[X])$ in general (Jensen: $\le$ for convex $g$). "Expectation **with respect to which distribution?**" — same $X$, different $p$, different mean (PSet 10 P13: $1.93$ vs $2$).
:::

| distribution | pmf / pdf | mean | variance |
|---|---|---|---|
| Bernoulli$(p)$ | $p^x(1-p)^{1-x}$ | $p$ | $p(1-p)$ |
| Binomial$(n,p)$ | $\binom nkp^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ |
| Poisson$(\lambda)$ | $e^{-\lambda}\lambda^k/k!$ | $\lambda$ | $\lambda$ |
| Uniform$[a,b]$ | $1/(b-a)$ | $(a+b)/2$ | $(b-a)^2/12$ |
| Exponential$(\lambda)$ | $\lambda e^{-\lambda x}$, $x\ge0$ | $1/\lambda$ | $1/\lambda^2$ |
| Laplace$(\lambda)$ | $\tfrac\lambda2e^{-\lambda\lvert x\rvert}$ | $0$ | $2/\lambda^2$ |
| Gaussian $N(m,\sigma^2)$ | $\frac{1}{\sqrt{2\pi}\sigma}e^{-(x-m)^2/2\sigma^2}$ | $m$ | $\sigma^2$ |
| Cauchy | $\frac{\lambda/\pi}{\lambda^2+x^2}$ | none | none |

:::example Gaussian by standardising (PSet 10 P10), $X\sim N(3,9)$, so $\sigma=3$
:::steps
Standardise
$$
Z=\frac{X-3}{3}\sim N(0,1),\qquad\Phi(-z)=1-\Phi(z)
$$
Three answers
$$
P(2<X<5)=\Phi(\tfrac23)-\Phi(-\tfrac13)=0.7486+0.6293-1\approx0.378,\qquad P(X>0)=\Phi(1)\approx0.841,\qquad P(|X-3|>6)=2\big(1-\Phi(2)\big)\approx0.0456
$$
:::
:::

:::def Information (in scope through PSet 10)
$$
H(p)=-\sum_xp(x)\log p(x),\qquad H(p,q)=-\sum_xp(x)\log q(x),\qquad\mathrm{KL}(p\Vert q)=\sum_xp(x)\log\frac{p(x)}{q(x)}=H(p,q)-H(p)\ge0
$$
KL is **not symmetric**. Softmax $q_k=e^{z_k}/\sum_je^{z_j}$ gives a categorical pmf; with a one-hot label the cross-entropy is $-\ln q_{\text{true}}$.
:::

:::remember ★ Remember
pdf → integrate to 1 → area = probability → CDF is the running area → mean by $\int xf$ → variance by $\mathbb E X^2-(\mathbb EX)^2$. Bayes: prior × likelihood, then divide by the evidence.
:::

---

## 9. Logistic regression, up to the decision boundary (Notes 13)

**Idea.** Compute a linear score $z=\theta^\top x$ (with $x_0=1$ for the bias), then squash it into a probability with the sigmoid.

:::figs
d-lr-sigmoid|The sigmoid and its three exam facts
d-lr-boundary|Linear and circular decision boundaries
:::

:::def Model
$$
h_\theta(x)=\sigma(\theta^\top x)=\frac{1}{1+e^{-\theta^\top x}}=P(y=1\mid x),\qquad\theta^\top x=\theta_0+\theta_1x^{(1)}+\cdots+\theta_dx^{(d)}
$$
$$
\hat y=\begin{cases}1,&\sigma(\theta^\top x)>0.5\\0,&\text{otherwise}\end{cases}\qquad\Longleftrightarrow\qquad\hat y=\begin{cases}1,&\theta^\top x>0\\0,&\text{otherwise}\end{cases}
$$
:::

:::thm Sigmoid facts (each is a past MCQ)
$$
\sigma(z)\in(0,1),\qquad\sigma(0)=\tfrac12,\qquad\sigma(-z)=1-\sigma(z),\qquad\sigma'(z)=\sigma(z)\big(1-\sigma(z)\big),\qquad\ln\frac{\sigma(z)}{1-\sigma(z)}=z
$$
Differentiable everywhere, monotone increasing, **not** linear, **not** even ($\sigma(z)\neq\sigma(-z)$). The last identity says the score is the **log-odds**.
:::

:::thm The decision boundary
$\theta^\top x=0$ is a **hyperplane** in $\mathbb R^d$ (a point for $d=1$, a line for $d=2$); $(\theta_1,\dots,\theta_d)$ is its normal; it splits space into the half-spaces $\theta^\top x>0$ (class 1) and $\theta^\top x<0$ (class 0). Points far from the boundary get $\sigma$ close to 0 or 1; points on it get exactly $0.5$. Changing the threshold from $0.5$ to $t$ moves the boundary to $\theta^\top x=\ln\frac{t}{1-t}$ (a parallel shift).
:::

:::example The admissions example (slide 13): $\theta=(-92,\ 92/95,\ 1)$
:::steps
Boundary
$$
-92+\tfrac{92}{95}x^{(1)}+x^{(2)}=0\quad\Longleftrightarrow\quad x^{(2)}=92-\tfrac{92}{95}x^{(1)}
$$
A student with exam scores $(60,40)$
$$
\theta^\top x=-92+\tfrac{92}{95}(60)+40=\tfrac{116}{19}\approx6.11>0\ \Longrightarrow\ \text{admitted},\ \ \sigma(6.11)\approx0.998
$$
:::
:::

:::example Non-linear boundary (slides 14–15)
Add squared features, $h_\theta(x)=\sigma\big(\theta_0+\theta_1x^{(1)}+\theta_2x^{(2)}+\theta_3(x^{(1)})^2+\theta_4(x^{(2)})^2\big)$, with $\theta=(-2.25,0,0,1,1)$:
:::steps
Boundary
$$
(x^{(1)})^2+(x^{(2)})^2=2.25\qquad(\text{a circle of radius }1.5)
$$
Test points
$$
(1,1):\ -2.25+2=-0.25<0\ \Rightarrow\ \text{class }0\ (\text{inside}),\qquad(1,2):\ -2.25+5=2.75>0\ \Rightarrow\ \text{class }1
$$
:::
Same trick as polynomial regression and as a kernel feature map: the model is still **linear in $\theta$**. (Fall 2025 final Q4 asked exactly this with general radius $r$: $\theta=(-r^2,0,0,1,1)$.)
:::

:::remember ★ Remember
Score $\theta^\top x$ → sigmoid → probability. Threshold 0.5 ⇔ score 0. Boundary $\theta^\top x=0$ is a hyperplane; add squared features for a circle.
:::

---

## 10. Twenty MCQ traps from past papers

1. $\lVert w\rVert$ small ⇔ margin large. Maximising the margin = **minimising** $\lVert w\rVert$ or $\lVert w\rVert^2$ (both true).
2. Support vectors lie **closest** to the hyperplane and **determine** it; the others can be removed without change.
3. Large $C$: fewer violations, narrower margin. $C$ does not set the number of support vectors "directly".
4. A kernel is an inner product in feature space, $\phi(x_i)^\top\phi(x_j)$; not a distance, not a probability.
5. Polynomial kernel = explicit (finite) polynomial feature expansion with higher-degree interactions; RBF = infinite-dimensional.
6. Jacobian of $f:\mathbb R^n\to\mathbb R^m$ is $m\times n$, not symmetric in general, not the Hessian.
7. Hessian tells curvature and convexity, not the gradient direction or the step size.
8. $\nabla\tfrac12\lVert X\theta-y\rVert^2=X^\top(X\theta-y)$, linear in $\theta$.
9. QP $\tfrac12x^\top Px+q^\top x+r$ is convex iff $P\succeq0$ (diagonal is irrelevant; $q,r$ irrelevant).
10. In $\min f_0(x)$ s.t. $x\in\mathcal C$: $x$ = decision variables, $\mathcal C$ = constraints; $\mathcal C$ need not be finite.
11. $\operatorname{var}X=\mathbb E[X^2]-(\mathbb EX)^2$ = second **central** moment.
12. Epistemic uncertainty = about the model (parameters, structure); aleatoric = irreducible noise in the data.
13. Pairwise independence does not give mutual independence; the triple product alone does not give pairwise.
14. Uncorrelated does not mean independent.
15. A pdf value can exceed 1; a probability cannot.
16. $\sigma(z)\in(0,1)$, differentiable, $\sigma(-z)=1-\sigma(z)$; not linear.
17. Softmax outputs a distribution over classes by normalising exponentials; sigmoid is its $M=2$ case.
18. Singular values are non-negative and are not the eigenvalues of $A$ (unless $A$ is symmetric PSD).
19. PCA needs centring; it is unsupervised and can discard the direction that separates the classes.
20. SGD uses one sample, adds randomness and noise; it does not always converge faster.

---

## 11. Drill (mark yourself like a viva)

:::check Ten questions, one line each
1. Is $\begin{bmatrix}3&2\\2&1\end{bmatrix}$ positive definite? Reason?
2. Singular values of $\begin{bmatrix}0&2\\0&0\end{bmatrix}$?
3. You keep $k=2$ of eigenvalues $6,3,1$. Variance kept?
4. $\nabla_x(x^\top Ax+b^\top x)$ for a non-symmetric $A$?
5. One GD step on $f=x^2$ from $x_0=3$ with $\gamma=0.25$?
6. Distance of $(1,1)$ from $3x_1+4x_2-2=0$?
7. Minimal slack of a point with $y=+1$ and $w^\top x+b=0.4$?
8. $X\sim$ Uniform$[0,4]$: $\mathbb E[X^2]$?
9. $P(A)=0.3$, $P(B)=0.5$, independent: $P(A\cup B)$?
10. $\theta=(1,-2,1)$: which class is $x=(1,1)$, and what is $P(y=1\mid x)$?
:::

:::solution Answers and marking
1. No: $\det=3-4=-1<0$, so one eigenvalue is negative (indefinite). *The reason earns the mark.*
2. $A^\top A=\begin{bmatrix}0&0\\0&4\end{bmatrix}$, so $\sigma_1=2$, $\sigma_2=0$ (rank 1).
3. $(6+3)/10=90\%$.
4. $(A+A^\top)x+b$. Writing $2Ax+b$ loses the mark.
5. $x_1=3-0.25(2\cdot3)=1.5$.
6. $|3+4-2|/\sqrt{9+16}=5/5=1$.
7. $\xi=\max(0,1-0.4)=0.6$: inside the street, still correctly classified.
8. $\int_0^4x^2\cdot\tfrac14\,dx=\tfrac{16}3$ (then $\operatorname{var}=\tfrac{16}3-4=\tfrac43=\tfrac{(4-0)^2}{12}$ ✓).
9. $0.3+0.5-0.15=0.65$.
10. $\theta^\top x=1-2+1=0$: exactly on the boundary, $P=\sigma(0)=0.5$, predicted class 0 under the rule "$>0.5$".
:::
