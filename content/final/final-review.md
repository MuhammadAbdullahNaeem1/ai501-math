# Final review — the whole syllabus, taught from scratch, on one page

:::exam The exam (Dr. Zubair's announcement)
**When and where:** Sunday, 8:00 am to 11:00 am, **SDSB B3**. Reach the venue on time.
**Bring:** **four A4 sheets of hand-written notes, both sides** (8 sides), and a **calculator**. Otherwise closed book and closed notes.
**Format:** Part I is multiple-choice questions, Part II is problems.
**Covers:** the material after the mid, slides **Notes 07 onwards**.
**Not included:** Notes 12 **slides 116–120** and **131–136**, and the **logistic regression notes** (Notes 13).
:::

:::warn What "not included" means, topic by topic
- **Slides 116–120:** why the distribution matters in ML, and LOTUS (the expectation of a general $g(X)$, with the $\mathbb E[e^X]$ example).
- **Slides 131–136:** the mean/variance summary table, the Cauchy's missing mean, covariance and correlation, covariance and independence, Jensen's inequality for expectations, Monte Carlo.
- **Notes 13:** all of it, including the decision boundary (Fall 2025 final MCQ 5–7 and Part II Q4 are out).
- **Still included:** expectation (111–115), linearity (121), variance and moments (122–126), and the uniform, Bernoulli and exponential examples (127–130). Those examples compute $\mathbb E[X^2]$, so **keep the rule $\mathbb E[X^2]=\int x^2f(x)\,dx$**: you need it for every variance.

Slide numbers refer to the current 136-slide Notes 12, linked below. None of the excluded topics is taught on this page.
:::

<div class="pdf-links">
<a href="final-formulas.html">Formula sheet + 8 cheat-sheet sides</a>
<a href="final-past-paper.html">Fall 2025 final, solved</a>
<a href="final-mock.html">Mock final</a>
<a href="pset08-explained.html">PSet 8 P1–P5</a>
<a href="pset10-explained.html">PSet 10 solved</a>
<a href="pdfs/lectures/L12-Probability.pdf">Notes 12, current version (136 slides)</a>
</div>

:::exam Every question type that has appeared, and where it is taught here
| Question type | Where it appeared | Section |
|---|---|---|
| Test PD/PSD; is a Hessian PSD? | F25 Q1(b), F25 MCQ21, 2024 Mid MCQ22, 2025 Quiz 4 Q1, PSet 8 P6 | §1 |
| SVD by hand, rank, rank-$k$ error, storage | 2025 Mid MCQ9, 22 and II P1, P9, P10; 2024 Mid MCQ24 and II P1, P10; 2025 HW2 P4; PSet 7 P1–P4, P9 | §2 |
| PCA by hand: mean, covariance, eigen, scores, reconstruction, variance kept | 2025 Mid MCQ23, 2025 HW2 P5, PSet 7 P5–P8, P10 | §3 |
| Gradient / Hessian / Jacobian / chain rule / Taylor | F25 Q1, F25 MCQ16–18, 2025 Quiz 4 Q1, 2025 HW3 P1–P6, PSet 8 P1–P5 | §4 |
| Convexity proofs; GD and SGD steps; step size | F25 Q9, F25 MCQ19, 2025 Quiz 4 Q2–Q3, 2025 HW3 P7, PSet 8 P6–P9 | §5 |
| Standard form, LP, QP convexity | F25 MCQ20–21, Notes 10 examples | §6 |
| Hard SVM by hand; state primals; slacks and cost; hinge GD; kernels and feature maps; XOR | F25 Q6–Q8, F25 MCQ1–2, 22–25, 2025 Quiz 5, 2025 HW3 P9–P10, PSet 9 P1–P8 | §7 |
| Bayes / total probability; independence; counting; pmf/pdf/CDF; Gaussian; expectation and variance | F25 Q5, F25 MCQ3–4, 8, 14, 2025 Quiz 6, PSet 10 P1–P7, P9–P11 | §8 |
"F25" = Fall 2025 final ([solved here](final-past-paper.html)). Each section opens with a **Seen in** box and closes with **Past papers on this section**: the exact question, then the solution. Questions from the 2024 and 2025 **mids** are here too, because SVD and PCA were mid topics in those years and are final topics for you.
:::

:::note This page teaches, it does not just list
Every topic on the syllabus is here, built up in the order you need it: **the problem** that makes the idea necessary, the **precise definition**, the **derivation** (so you can say it out loud in a viva), the **picture**, a **worked example** with every step, the **trap** MCQs use, and a **★ Remember** line. Pre-mid tools (rank, eigenvectors, least squares, norms) are recalled in a "Background you need" box the first time they appear. Read it top to bottom; the deep notes linked in each section have more examples if a topic feels thin.
:::

## The course in one table

| Notes | Topic | What the exam asks you to *do* | Deep notes |
|---|---|---|---|
| 07 | Definite matrices, SVD | test PD/PSD; compute $U,\Sigma,V$ of a small matrix; rank; best rank-$k$ error | [L07](l07-notes.html) |
| 08 | Curse of dimensionality, PCA | shell fraction $1-(1-\varepsilon)^d$; five PCA steps; choose $k$; size of $W$ | [L08](l08-notes.html) |
| 09 | Derivatives, gradient, Jacobian, Hessian, Taylor, convexity, GD | gradients of $a^\top x$, $x^\top Ax$, $\lVert Ax-b\rVert^2$; classify critical points; GD / SGD steps | [L09](l09-notes.html) |
| 10 | Convex optimisation | standard form; LP at a vertex; QP needs $P\succeq0$ | [L10](l10-notes.html) |
| 11 | SVM | margin $2/\lVert w\rVert$; hard and soft primal; slacks; hinge loss; kernels and feature maps | [L11](l11-notes.html) |
| 12 | Probability | sets and axioms; Bayes; independence; counting; pmf, **pdf, CDF**; **expectation**, linearity, variance, moments | [L12](l12-notes.html) |

:::remember The links examiners love (the course derives central results twice)
**PCA = the SVD of the centred data** (eigenvectors of $S$ = right singular vectors of $X_c$, $\lambda_i=\sigma_i^2/n$). **Least squares is convex** three ways: its Hessian $2A^\top A\succeq0$, it is a QP, and gradient descent solves it. **Training an SVM is a QP too**, so it has one global minimum. **Kernels and polynomial regression are the same trick**: add features, stay linear in the parameters.
:::

---

## 1. Definite matrices (Notes 07)

### The problem

In optimisation we meet expressions like $f(x)=x^\top Ax$ (the curvature term of a Taylor expansion, the loss of least squares). We need to know: is this a **bowl** (one lowest point), an **upside-down bowl**, or a **saddle**? The answer depends only on the matrix $A$.

:::exam Seen in
**F25 Part II Q1(b)** (prove $2A^\top A\succeq0$ ⇒ convex) · **F25 MCQ21** (QP convex iff $P\succeq0$) · **2024 Mid MCQ22** (conditions for PSD) · **2025 Quiz 4 Q1** (Hessian $\begin{bmatrix}4&3\\3&2\end{bmatrix}$) · **PSet 8 P6(a)** (eigenvalues of the Hessian ⇒ convex). In the final it is a *tool*: you will use it to decide convexity and to explain why singular values are real.
:::

:::note Background you need — Quadratic forms and symmetric matrices
For $x=(x_1,x_2)$ and $A=\begin{bmatrix}a&b\\b&c\end{bmatrix}$:
$$
x^\top Ax=\begin{bmatrix}x_1&x_2\end{bmatrix}\begin{bmatrix}a&b\\b&c\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=ax_1^2+2bx_1x_2+cx_2^2
$$
A number, built from the squares and the cross term. Only the symmetric part of $A$ matters ($x^\top Ax=x^\top\tfrac{A+A^\top}{2}x$), so we always take $A=A^\top$. A real symmetric matrix has **real eigenvalues** and **orthonormal eigenvectors**: $A=Q\Lambda Q^\top$ with $Q^\top Q=I$ (L06).
:::

:::def Definiteness ($A$ symmetric, $n\times n$)
$$
\begin{aligned}
A\succ0 &\iff x^\top Ax>0\ \text{ for all }x\neq0 &&\text{(positive definite, PD)}\\
A\succeq0 &\iff x^\top Ax\ge0\ \text{ for all }x &&\text{(positive semi-definite, PSD)}\\
A\prec0 &\iff x^\top Ax<0\ \text{ for all }x\neq0 &&\text{(negative definite)}\\
A\preceq0 &\iff x^\top Ax\le0\ \text{ for all }x &&\text{(negative semi-definite)}
\end{aligned}
$$
If $x^\top Ax$ takes both signs, $A$ is **indefinite**.
:::

**Picture.** Plot $z=x^\top Ax$ over the plane. PD: a bowl, zero only at the origin. PSD but not PD: a trough (a valley floor along a line, where $x^\top Ax=0$). Indefinite: a saddle (up in one direction, down in another).

:::proof the eigenvalue test
:::steps
Diagonalise the symmetric matrix and change coordinates
$$
A=Q\Lambda Q^\top,\qquad y=Q^\top x\quad(\text{a rotation, so }y=0\iff x=0)
$$
The quadratic form becomes a weighted sum of squares
$$
x^\top Ax=x^\top Q\Lambda Q^\top x=(Q^\top x)^\top\Lambda(Q^\top x)=y^\top\Lambda y=\lambda_1y_1^2+\lambda_2y_2^2+\cdots+\lambda_ny_n^2
$$
If every $\lambda_i>0$, every term is $\ge0$ and at least one is $>0$ when $y\neq0$: positive. If some $\lambda_i<0$, choose $y=e_i$ (i.e. $x=q_i$, its eigenvector): $x^\top Ax=\lambda_i<0$.
:::
:::

:::thm Tests you can use in the exam
$$
A\succ0\iff\text{all }\lambda_i>0,\qquad A\succeq0\iff\text{all }\lambda_i\ge0,\qquad\text{indefinite}\iff\text{eigenvalues of both signs}
$$
For $2\times2$, since $\det A=\lambda_1\lambda_2$ and $\operatorname{tr}A=\lambda_1+\lambda_2$:
$$
\begin{bmatrix}a&b\\b&c\end{bmatrix}\succ0\iff a>0\ \text{and}\ ac-b^2>0;\qquad\det<0\Rightarrow\text{indefinite};\qquad\det=0\Rightarrow\text{singular (at best PSD)}
$$
:::

:::example Prove $A=\begin{bmatrix}2&1\\1&4\end{bmatrix}\succ0$ three ways
:::steps
1 — Complete the square in the quadratic form
$$
x^\top Ax=2x_1^2+2x_1x_2+4x_2^2=(x_1+x_2)^2+x_1^2+3x_2^2>0\ \text{ unless }x_1=x_2=0
$$
2 — The $2\times2$ test
$$
a=2>0,\qquad ac-b^2=8-1=7>0
$$
3 — Eigenvalues from $\lambda^2-6\lambda+7=0$
$$
\lambda=3\pm\sqrt2\approx4.41,\ 1.59\quad(\text{both}>0)
$$
:::
:::

:::example Classify four more (each one is an MCQ pattern)
| $A$ | key number | verdict |
|---|---|---|
| $\begin{bmatrix}4&2\\2&1\end{bmatrix}$ | $\det=0$, $\lambda=5,0$ | PSD, not PD: $x=(1,-2)$ gives $x^\top Ax=0$ |
| $\begin{bmatrix}1&2\\2&1\end{bmatrix}$ | $\det=-3$, $\lambda=3,-1$ | indefinite although every entry is positive |
| $\begin{bmatrix}4&3\\3&2\end{bmatrix}$ | $\det=-1$, $\lambda=3\pm\sqrt{10}$ | indefinite (2025 Quiz 4's Hessian: a saddle) |
| $\begin{bmatrix}-2&0\\0&-5\end{bmatrix}$ | $\lambda=-2,-5$ | negative definite (an upside-down bowl) |
:::

:::thm Gram matrices are always PSD (used all term)
For any $A\in\mathbb R^{m\times n}$:
$$
x^\top(A^\top A)x=(Ax)^\top(Ax)=\lVert Ax\rVert^2\ge0
$$
So $A^\top A\succeq0$, and it is $\succ0$ exactly when $Ax=0$ forces $x=0$, i.e. **$A$ has independent columns**. Consequences: the eigenvalues of $A^\top A$ are $\ge0$, so **singular values $\sigma=\sqrt\lambda$ are real**; the least-squares Hessian $2A^\top A$ is PSD, so **least squares is convex**; ridge's $A^\top A+\lambda I\succ0$ is always invertible.
:::

:::warn Traps
Positive **entries** ≠ positive definite. $\det>0$ alone is not enough ($-I$ has $\det=1$). Definiteness is defined for **symmetric** matrices.
:::

:::remember ★ Remember
PD ⇔ $x^\top Ax>0$ ⇔ all $\lambda>0$ ⇔ (2×2) $a>0$, $\det>0$. $A^\top A$ is always PSD because $x^\top A^\top Ax=\lVert Ax\rVert^2$.
:::

### Past papers on this section: definite matrices

:::example Which conditions guarantee PSD? (2024 Mid, MCQ 22)
:::orig [2024 Mid, Part I · MCQ 22 ↗](pdfs/past/Mid-2024-Part1.pdf#page=4)
Consider a symmetric matrix $A$. Which of the following conditions guarantee that $A$ is positive semi-definite (PSD)? (a) All eigenvalues of $A$ are non-negative. (b) $x^\top Ax\ge0$ for all $x\in\mathbb{R}^n$. (c) $A=B^\top B$ for some matrix $B$. (d) $\det(A)>0$.
:::
**Answer: (a), (b), (c).** (b) is the definition, (a) is the eigenvalue test, and (c) is the Gram argument $x^\top B^\top Bx=\lVert Bx\rVert^2\ge0$. (d) fails: $-I$ in 2-D has $\det=1$ but is negative definite.
:::

---

## 2. Singular value decomposition (Notes 07)

### The problem

Eigen-decomposition $A=Q\Lambda Q^{-1}$ only works for **square** matrices, and not even all of those. Data matrices are rectangular ($n$ samples × $d$ features). We want a decomposition that works for **every** matrix and tells us what it does geometrically, its rank, and how to compress it. That is the SVD, "the fundamental theorem of linear algebra".

:::exam Seen in
**PSet 7 P1–P3** (SVD of $2\times2$ matrices, $\lVert Ax\rVert$, geometry) · **PSet 7 P4** (rank, discarded Frobenius norm, energy kept) · **PSet 7 P8** (SVD ↔ PCA) · **PSet 7 P9** (image storage $k(m+n+1)$) · **PSet 7 P11–P12** (compression and recommender design). **2025 Mid** MCQ9, MCQ22, II P1, P9, P10 · **2024 Mid** MCQ24, II P1, P10 · **2025 HW2 P4**. The 2025 final had no SVD question because SVD was a mid topic that year. For you it is a final topic, so expect one computation.
:::

:::def SVD of $A\in\mathbb R^{m\times n}$
$$
A=U\Sigma V^\top,\qquad U\in\mathbb R^{m\times m},\ \ \Sigma\in\mathbb R^{m\times n},\ \ V\in\mathbb R^{n\times n}
$$
- $U$ and $V$ are **orthogonal** ($U^\top U=I$, $V^\top V=I$): columns $u_i$ (left singular vectors) and $v_i$ (right singular vectors) are orthonormal.
- $\Sigma$ is "diagonal" (zeros off the main diagonal) with the **singular values** $\sigma_1\ge\sigma_2\ge\cdots\ge0$.
- It always exists. Rank $r$ = number of non-zero $\sigma_i$.

Column by column, and as a sum of rank-1 pieces:
$$
Av_i=\sigma_iu_i,\qquad A^\top u_i=\sigma_iv_i,\qquad A=\sum_{i=1}^{r}\sigma_iu_iv_i^\top
$$
:::

:::figs
l07-p15|Rotate (Vᵀ), stretch (Σ), rotate (U)
l07-p17|The unit circle becomes an ellipse with semi-axes σ₁, σ₂
:::

**Geometric meaning.** Read $Ax=U\Sigma V^\top x$ right to left: $V^\top$ **rotates** (changes to the basis $v_i$), $\Sigma$ **stretches** axis $i$ by $\sigma_i$ (and drops or adds dimensions), $U$ **rotates** into the output space. So every linear map turns the unit circle (sphere) into an **ellipse** (ellipsoid) whose semi-axes have lengths $\sigma_i$ along the directions $u_i$. The largest stretch of any unit vector is $\sigma_1=\lVert A\rVert_2$.

:::proof how to compute it (and why singular values are non-negative)
:::steps
Multiply $A^\top$ by $A$ and use $U^\top U=I$
$$
A^\top A=(U\Sigma V^\top)^\top(U\Sigma V^\top)=V\Sigma^\top U^\top U\Sigma V^\top=V\,(\Sigma^\top\Sigma)\,V^\top
$$
This is an eigen-decomposition of the symmetric PSD matrix $A^\top A$: its eigenvectors are the $v_i$ and its eigenvalues are $\sigma_i^2$
$$
A^\top Av_i=\sigma_i^2v_i\quad\Longrightarrow\quad\sigma_i=\sqrt{\lambda_i(A^\top A)}\ \ge0
$$
Similarly $AA^\top=U(\Sigma\Sigma^\top)U^\top$ gives the $u_i$. To keep signs consistent, get $u_i$ from $v_i$
$$
u_i=\frac{Av_i}{\sigma_i}\qquad(\sigma_i>0)
$$
:::
Non-negative because $\lambda_i(A^\top A)\ge0$ (Gram matrix, §1).
:::

:::def The recipe (6 steps)
1. Form $A^\top A$ ($n\times n$; choose $AA^\top$ instead if it is smaller).
2. Solve $\det(A^\top A-\lambda I)=0$; sort $\lambda_1\ge\lambda_2\ge\cdots$.
3. $\sigma_i=\sqrt{\lambda_i}$.
4. Unit eigenvectors $v_i$ of $A^\top A$.
5. $u_i=Av_i/\sigma_i$ for each $\sigma_i>0$.
6. If $U$ must be $m\times m$ and $m>r$, complete $u_{r+1},\dots,u_m$ with any orthonormal vectors (orthogonal to the others).
:::

:::example SVD of a square matrix, every step
$$
A=\begin{bmatrix}3&0\\4&5\end{bmatrix}
$$
:::steps
Step 1 — the Gram matrix
$$
A^\top A=\begin{bmatrix}3&4\\0&5\end{bmatrix}\begin{bmatrix}3&0\\4&5\end{bmatrix}=\begin{bmatrix}25&20\\20&25\end{bmatrix}
$$
Step 2 — characteristic equation
$$
(25-\lambda)^2-400=0\ \Longrightarrow\ 25-\lambda=\pm20\ \Longrightarrow\ \lambda_1=45,\ \ \lambda_2=5
$$
Step 3 — singular values
$$
\sigma_1=\sqrt{45}=3\sqrt5\approx6.71,\qquad\sigma_2=\sqrt5\approx2.24
$$
Step 4 — unit eigenvectors: for $\lambda=45$, $\begin{bmatrix}-20&20\\20&-20\end{bmatrix}v=0$ gives $v\propto(1,1)$; for $\lambda=5$, $v\propto(1,-1)$
$$
v_1=\frac1{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix},\qquad v_2=\frac1{\sqrt2}\begin{bmatrix}1\\-1\end{bmatrix}
$$
Step 5 — left singular vectors
$$
u_1=\frac{Av_1}{\sigma_1}=\frac{1}{3\sqrt5}\cdot\frac{1}{\sqrt2}\begin{bmatrix}3\\9\end{bmatrix}=\frac1{\sqrt{10}}\begin{bmatrix}1\\3\end{bmatrix},\qquad u_2=\frac{Av_2}{\sigma_2}=\frac{1}{\sqrt5}\cdot\frac{1}{\sqrt2}\begin{bmatrix}3\\-1\end{bmatrix}=\frac1{\sqrt{10}}\begin{bmatrix}3\\-1\end{bmatrix}
$$
Check orthogonality and reconstruction
$$
u_1^\top u_2=\tfrac{3-3}{10}=0,\qquad U\Sigma V^\top=A\ \checkmark\ (\text{SymPy})
$$
:::
:::result
$$
A=\underbrace{\frac1{\sqrt{10}}\begin{bmatrix}1&3\\3&-1\end{bmatrix}}_{U}\ \underbrace{\begin{bmatrix}3\sqrt5&0\\0&\sqrt5\end{bmatrix}}_{\Sigma}\ \underbrace{\frac1{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}}_{V^\top}
$$
:::
:::

:::example A tall matrix: shapes and step 6
$$
A=\begin{bmatrix}1&1\\0&1\\1&0\end{bmatrix}\in\mathbb R^{3\times2}
$$
:::steps
Gram matrix and eigenvalues ($a\pm b$ pattern)
$$
A^\top A=\begin{bmatrix}2&1\\1&2\end{bmatrix},\qquad\lambda=3,\ 1,\qquad\sigma_1=\sqrt3,\ \sigma_2=1
$$
Right and left singular vectors
$$
v_1=\tfrac1{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix},\ v_2=\tfrac1{\sqrt2}\begin{bmatrix}1\\-1\end{bmatrix};\qquad u_1=\tfrac1{\sqrt6}\begin{bmatrix}2\\1\\1\end{bmatrix},\ u_2=\tfrac1{\sqrt2}\begin{bmatrix}0\\-1\\1\end{bmatrix}
$$
$U$ must be $3\times3$: complete with a unit vector orthogonal to both
$$
u_3=\tfrac1{\sqrt3}\begin{bmatrix}1\\-1\\-1\end{bmatrix},\qquad\Sigma=\begin{bmatrix}\sqrt3&0\\0&1\\0&0\end{bmatrix}\ (3\times2)
$$
:::
:::

:::thm Rank, the four subspaces, and the best low-rank approximation
- $\operatorname{rank}A=r$ = number of non-zero singular values. $u_1,\dots,u_r$ span the **column space**; $v_{r+1},\dots,v_n$ span the **null space**.
- **Rank estimation with noise:** measured data never has exact zeros. Singular values $10,\ 2,\ 0.5,\ 0.01,\ 0.003$ → effective rank 3 (or 2); look for the big **gap**.
- **Eckart–Young:** keeping the $k$ largest terms gives the best rank-$k$ approximation in both norms:
$$
A_k=\sum_{i=1}^k\sigma_iu_iv_i^\top,\qquad\lVert A-A_k\rVert_2=\sigma_{k+1},\qquad\lVert A-A_k\rVert_F=\sqrt{\sigma_{k+1}^2+\cdots+\sigma_r^2}
$$
- Storage of $A_k$: $k(m+n+1)$ numbers instead of $mn$ (image compression, PSet 7).
- $\lVert A\rVert_F^2=\sum_i\sigma_i^2$, $\lVert A\rVert_2=\sigma_1$.
:::

:::example Rank-1 approximation of the $2\times2$ example
:::steps
Keep the first term
$$
A_1=\sigma_1u_1v_1^\top=3\sqrt5\cdot\frac1{\sqrt{10}}\begin{bmatrix}1\\3\end{bmatrix}\cdot\frac1{\sqrt2}\begin{bmatrix}1&1\end{bmatrix}=\frac32\begin{bmatrix}1&1\\3&3\end{bmatrix}=\begin{bmatrix}1.5&1.5\\4.5&4.5\end{bmatrix}
$$
Error equals the dropped singular value
$$
A-A_1=\begin{bmatrix}1.5&-1.5\\-0.5&0.5\end{bmatrix},\qquad\lVert A-A_1\rVert_F=\sqrt{2.25+2.25+0.25+0.25}=\sqrt5=\sigma_2\ \checkmark
$$
:::
:::

:::example A rank-1 matrix (PSet 7 P2)
:::orig [PSet 7 · Problem 2 ↗](pdfs/psets/PSet-07.pdf#page=1)
Let $A=\begin{pmatrix}1&1\\0&0\end{pmatrix}$.
(a) Compute $A^\top A$ and find its eigenvalues and an orthonormal set of eigenvectors.
(b) Use your answer to identify the singular values of $A$.
(c) State the rank of $A$. How many nonzero singular values does it have?
:::
:::steps
$A=\begin{bmatrix}1&1\\0&0\end{bmatrix}$: equal columns, so rank 1
$$
A^\top A=\begin{bmatrix}1&1\\1&1\end{bmatrix},\quad\lambda=2,\ 0\quad\Longrightarrow\quad\sigma=\sqrt2,\ 0
$$
Unit eigenvectors of $A^\top A$ (one non-zero singular value, matching rank 1)
$$
v_1=\tfrac1{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix},\qquad v_2=\tfrac1{\sqrt2}\begin{bmatrix}1\\-1\end{bmatrix}
$$
:::
:::

:::example Rank, discarded part, energy kept (PSet 7 P4)
:::orig [PSet 7 · Problem 4 ↗](pdfs/psets/PSet-07.pdf#page=2)
Suppose a data matrix has singular values $10$, $2$ and $0.5$.
(a) What is the rank of the matrix?
(b) If we keep only the largest singular value, what rank approximation do we obtain, and what is the Frobenius norm of the discarded part?
(c) Compute the fraction of the squared Frobenius norm retained by this rank-one approximation.
:::
:::steps
Singular values $10,\ 2,\ 0.5$: rank 3; keep one term
$$
\lVert A-A_1\rVert_F=\sqrt{2^2+0.5^2}=\sqrt{4.25}\approx2.06,\qquad\text{energy kept}=\frac{10^2}{10^2+2^2+0.5^2}=\frac{400}{417}\approx95.9\%
$$
:::
:::

:::example Storage of a compressed image (PSet 7 P9)
:::orig [PSet 7 · Problem 9 ↗](pdfs/psets/PSet-07.pdf#page=4)
An image is represented by a matrix $A\in\mathbb{R}^{m\times n}$ of pixel intensities. Its rank-$k$ SVD approximation is $A_k=U_k\Sigma_kV_k^\top$.
(a) How many real numbers are needed to store $A$ directly? How many are needed to store the three factors in $A_k$?
(b) For an image of size $1000\times800$, compare these counts when $k=20$.
(c) Explain why increasing $k$ generally improves image fidelity but reduces compression.
:::
:::steps
(a) Directly $mn$ numbers; the three factors need $mk+k+kn=k(m+n+1)$. (b) For $1000\times800$ at rank $k=20$
$$
k(m+n+1)=20(1000+800+1)=36{,}020\ \text{ numbers vs }\ 800{,}000\ \ (\approx4.5\%)
$$
:::
(c) Each extra component lowers (or keeps) the error, so the image improves, but costs $m+n+1$ more numbers.
:::

:::example What a rank-1 map does to the plane (PSet 7 P3)
:::orig [PSet 7 · Problem 3 ↗](pdfs/psets/PSet-07.pdf#page=1)
One SVD of $A=\begin{pmatrix}3&0\\4&0\end{pmatrix}$ is $U=\begin{pmatrix}3/5&-4/5\\4/5&3/5\end{pmatrix}$, $\Sigma=\begin{pmatrix}5&0\\0&0\end{pmatrix}$, $V=\begin{pmatrix}1&0\\0&1\end{pmatrix}$.
(a) Verify the factorization by multiplying the three matrices.
(b) For a unit vector $x=(x_1,x_2)^\top$, what is $\|Ax\|$? Which input direction gives the largest output length?
(c) Describe geometrically what this matrix does to the plane.
:::
(a) $U\Sigma=\begin{bmatrix}3&0\\4&0\end{bmatrix}$ and $V=I$, so $U\Sigma V^\top=A$ ✓
(b), (c) $A=\begin{bmatrix}3&0\\4&0\end{bmatrix}$ sends $x$ to $x_1(3,4)$, so $\lVert Ax\rVert=5|x_1|$: largest stretch $\sigma_1=5$ along $(1,0)$, the other direction is collapsed ($\sigma_2=0$).
:::

:::thm SVD versus eigen-decomposition
| | eigen-decomposition | SVD |
|---|---|---|
| exists for | some square matrices | **every** matrix |
| bases | one basis (may be non-orthogonal) | two orthonormal bases |
| numbers | $\lambda$ (can be negative or complex) | $\sigma\ge0$ |
For a symmetric PSD matrix the two coincide; for a symmetric matrix $\sigma_i=|\lambda_i|$.
:::

:::warn Traps
$\sigma_i$ are **not** the eigenvalues of $A$. Computing $u_i$ from $AA^\top$ and $v_i$ from $A^\top A$ separately can give the wrong signs: use $u_i=Av_i/\sigma_i$. Shapes: $U$ is $m\times m$, $V$ is $n\times n$, $\Sigma$ is $m\times n$.
:::

:::remember ★ Remember
$A^\top A=V\Sigma^\top\Sigma V^\top$: $v$ from $A^\top A$, $\sigma=\sqrt\lambda$, $u=Av/\sigma$. Rotate–stretch–rotate. Rank = number of non-zero $\sigma$. Truncate to compress; error $=\sigma_{k+1}$.
:::

### Past papers on this section: SVD

:::example Determinant from singular values (2025 Mid MCQ 9 and 2024 Mid MCQ 24)
:::orig [2025 Mid, Part I · MCQ 9 ↗](pdfs/past/Mid-2025-Part1.pdf#page=2)
Let $A$ be a $3\times3$ matrix with singular values $\sigma_1=6$, $\sigma_2=3$, and $\sigma_3=2$. What is the determinant of $A^\top A$? (a) 36 (b) 72 (c) 1296 (d) 216
:::
**Answer: (c).** The eigenvalues of $A^\top A$ are $\sigma_i^2$ and a determinant is the product of the eigenvalues:
$$
\det(A^\top A)=\sigma_1^2\sigma_2^2\sigma_3^2=36\cdot9\cdot4=1296
$$
:::orig [2024 Mid, Part I · MCQ 24 ↗](pdfs/past/Mid-2024-Part1.pdf#page=5)
Let $A$ be a $3\times3$ matrix with singular values $\sigma_1=5$, $\sigma_2=3$, and $\sigma_3=1$. What is the determinant of $A^\top A$? (a) 45 (b) 75 (c) 225 (d) 27
:::
**Answer: (c).** $25\cdot9\cdot1=225$.
:::

:::example Eckart–Young (2025 Mid, MCQ 22)
:::orig [2025 Mid, Part I · MCQ 22 ↗](pdfs/past/Mid-2025-Part1.pdf#page=4)
Best rank-$k$ approximation of matrix $A$ is given by (Eckart–Young): (a) $A_k=\sum_{i=1}^k\sigma_iu_iv_i^\top$ minimizes $\|A-A_k\|_F$ (b) $\|A-A_k\|_F^2=\sum_{i>k}\sigma_i^2$ (c) Using smaller singular directions preserves of the matrix information in the approximation (d) Keeping more components always increases reconstruction error
:::
**Answer: (a), (b).** The information sits in the **largest** singular directions, so (c) is false. Each extra component removes a term $\sigma_i^2$ from the error, so (d) is false.
:::

:::example Storage of a low-rank image (2025 Mid Part II P1, 3 marks)
:::orig [2025 Mid, Part II · Problem 1 ↗](pdfs/past/Mid-2025-Part2.pdf#page=1)
Consider a medical image from an MRI scan represented as a matrix $X$ of size $2048\times1536$ (rows × columns). Assume that the matrix $X$ has only 80 non-zero singular values. Using a low-rank approximation with rank $k=80$, determine the storage savings achieved in terms of the number of pixels (or matrix entries) that need to be stored.
(a) What is the total number of entries in the original matrix $X$?
(b) How many entries need to be stored for the low-rank approximation of rank $k=80$?
(c) Calculate the percentage reduction in storage enabled by this low-rank approximation.
:::
:::steps
(a) Every entry
$$
2048\times1536=3{,}145{,}728
$$
(b) $U_k$, the $k$ singular values, and $V_k$
$$
k(m+n+1)=80(2048+1536+1)=286{,}800
$$
(c) Reduction
$$
1-\frac{286{,}800}{3{,}145{,}728}\approx90.88\%
$$
:::
:::

:::example The same question a year earlier (2024 Mid Part II P1, 6 marks)
:::orig [2024 Mid, Part II · Problem 1 ↗](pdfs/past/Mid-2024-Part2.pdf#page=1)
Consider a full HD image represented as a matrix $Z$ of size $1920\times1080$ (rows × columns). Assume that the matrix $Z$ has only 120 non-zero singular values. Using a low-rank approximation with rank $k=120$, determine the storage savings achieved in terms of the number of pixels (or matrix entries) that need to be stored.
1\. What is the total number of entries in the original matrix $Z$?
2\. How many entries need to be stored for the low-rank approximation of rank $k=120$?
3\. Calculate the percentage reduction in storage enabled by this low-rank approximation.
:::
:::steps
Original, then compressed
$$
1920\times1080=2{,}073{,}600,\qquad120(1920+1080+1)=360{,}120
$$
Reduction, from the unrounded ratio $0.17367$
$$
1-\frac{360{,}120}{2{,}073{,}600}\approx82.63\%\quad(\text{the official solution prints }82.64\%)
$$
:::
:::

:::example The SVD as geometry (2025 Mid Part II P9, 3 marks)
:::orig [2025 Mid, Part II · Problem 9 ↗](pdfs/past/Mid-2025-Part2.pdf#page=7)
The SVD provides a powerful geometric interpretation of a linear transformation.
(a) Describe the three-step geometric transformation (rotation/reflection, scaling, rotation/reflection) represented by the SVD of a matrix $A$.
(b) A $2\times2$ matrix $C$ transforms the unit circle into an ellipse. How are the left singular vectors $U$, the right singular vectors $V$, and the singular values $\Sigma$ related to the orientation and axes lengths of this ellipse?
:::
**(a)** Read $Ax=U\Sigma V^\top x$ from right to left. $V^\top$ rotates or reflects the input into the coordinates of the right singular vectors. $\Sigma$ stretches axis $i$ by $\sigma_i$, and adds or drops dimensions if $m\ne n$. $U$ rotates or reflects the result into the output space.
**(b)** The ellipse has semi-axes $\sigma_1u_1$ and $\sigma_2u_2$: the columns of $U$ give their **directions**, the singular values their **lengths**. The columns of $V$ are the input directions that land on those axes, because $Cv_i=\sigma_iu_i$.
:::

:::example Reading a given SVD (2025 Mid Part II P10, 2 marks)
:::orig [2025 Mid, Part II · Problem 10 ↗](pdfs/past/Mid-2025-Part2.pdf#page=7)
Suppose the SVD of a matrix $B\in\mathbb R^{3\times2}$ is given by:
$$U=\begin{bmatrix}1/\sqrt2&1/\sqrt2&0\\1/\sqrt2&-1/\sqrt2&0\\0&0&1\end{bmatrix},\quad\Sigma=\begin{bmatrix}5&0\\0&2\\0&0\end{bmatrix},\quad V=\begin{bmatrix}1&0\\0&1\end{bmatrix}.$$
(a) What are the eigenvalues of $B^\top B$?
(b) Compute the best rank-1 approximation $B_1$ of the matrix $B$.
:::
:::steps
(a) $B^\top B=V\Sigma^\top\Sigma V^\top$, so the eigenvalues are the squared singular values
$$
\lambda_1=25,\qquad\lambda_2=4
$$
(b) Keep only the first term
$$
B_1=\sigma_1u_1v_1^\top=5\begin{bmatrix}1/\sqrt2\\1/\sqrt2\\0\end{bmatrix}\begin{bmatrix}1&0\end{bmatrix}=\begin{bmatrix}5/\sqrt2&0\\5/\sqrt2&0\\0&0\end{bmatrix}
$$
:::
:::

:::example Build the SVD from clues (2024 Mid Part II P10, 16 marks)
:::orig [2024 Mid, Part II · Problem 10 ↗](pdfs/past/Mid-2024-Part2.pdf#page=12)
You have been invited on an extraordinary journey into the heart of a hidden melody encoded within a mysterious matrix. Your task is to decode the secret patterns that bring harmony to the Symphony of Sound. Solving these challenges will reveal the composition and unlock the grand finale of the symphony — the elusive Resonant Note!
You are given an $m\times n$ matrix $A$, containing information about musical notes. Below are five musical clues that will guide your way:
1\. Harmonic Balance: The inner matrix $A^\top A$ has two special eigenvalues, 25 and 9, representing two dominant frequencies in the composition.
2\. Chord Vector: One of the eigenvectors of $A^\top A$ is $w_1=\frac1{\sqrt{10}}[3\ \ 1]^\top$, which serves as a key interval in the harmonic structure.
3\. Note Patterns: The left singular matrix $U$ holds the essential patterns of the melody. One crucial part of the melody is encoded in the first column, $u_1=\frac1{\sqrt2}[1\ \ 1\ \ 0]^\top$.
4\. The Melody's Journey: Two musical phrases, $p_1$ and $p_2$, play important roles. They create the following transformations when played through the matrix $A$: $Ap_1=\frac5{\sqrt2}[1\ \ 1\ \ 0]^\top$, $Ap_2=[0\ \ 0\ \ 3]^\top$. These phrases correspond to the first two columns of the right singular matrix $V$.
5\. Resonant Note: At the heart of this composition lies the singular value matrix $\Sigma$. The note that concludes the symphony corresponds to the value of $\Sigma_{22}$.
Decode the clues and unlock the final note of the symphony as follows:
(a) (2 marks) Reveal the Composition: Determine the dimensions of the musical matrix $A$.
(b) (5 marks) Uncover the Patterns: Compute the left singular matrix, $U$, to reveal the underlying melody.
(c) (5 marks) Chart the Musical Phrases: Find the right singular matrix, $V$, to understand the structure of the musical phrases.
(d) (3 marks) Discover the Resonance: Calculate the singular values in $\Sigma$ to understand the harmonic structure.
(e) (1 mark) Find the Final Note: Determine the value of $\Sigma_{22}$, the Resonant Note of the symphony.
:::
:::steps
(a) $u_1$ has 3 entries (output space) and $w_1$ has 2 (input space)
$$
A\in\mathbb R^{3\times2}
$$
(d) Singular values are square roots of the eigenvalues of $A^\top A$
$$
\sigma_1=\sqrt{25}=5,\quad\sigma_2=\sqrt9=3,\qquad\Sigma=\begin{bmatrix}5&0\\0&3\\0&0\end{bmatrix}
$$
(b) $u_2=Ap_2/\sigma_2$, then complete with a unit vector orthogonal to both
$$
u_2=\frac13\begin{bmatrix}0\\0\\3\end{bmatrix}=\begin{bmatrix}0\\0\\1\end{bmatrix},\qquad U=\begin{bmatrix}1/\sqrt2&0&1/\sqrt2\\1/\sqrt2&0&-1/\sqrt2\\0&1&0\end{bmatrix}
$$
(c) $v_1=w_1$, and $v_2$ is the unit vector orthogonal to it
$$
V=\frac1{\sqrt{10}}\begin{bmatrix}3&-1\\1&3\end{bmatrix}
$$
(e) The final note
$$
\Sigma_{22}=3
$$
:::
:::

:::example SVD of a data matrix (2025 HW2 P4, 20 marks)
:::orig [2025 HW2 · Problem 4 ↗](pdfs/past/HW2-2025.pdf#page=5)
Given a zero-mean data matrix $X=\begin{bmatrix}2&0\\0&2\\1&1\end{bmatrix}$
(a) Compute the SVD of $X=U\Sigma V^\top$ explicitly.
(b) Verify that $U$ and $V$ are orthonormal.
(c) Construct a rank-1 approximation $X_1=U_1\Sigma_1V_1^\top$ and compute the reconstruction error $\|X-X_1\|_F$.
(d) Interpret geometrically what the rank-1 approximation represents in the data space.
:::
:::steps
(a) Gram matrix, eigenvalues ($a\pm b$ pattern), singular values
$$
X^\top X=\begin{bmatrix}5&1\\1&5\end{bmatrix},\qquad\lambda=6,\ 4,\qquad\sigma_1=\sqrt6,\ \sigma_2=2
$$
Right singular vectors, then $u_i=Xv_i/\sigma_i$, then complete $U$
$$
V=\frac1{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix},\quad u_1=\frac1{\sqrt3}\begin{bmatrix}1\\1\\1\end{bmatrix},\ u_2=\frac1{\sqrt2}\begin{bmatrix}1\\-1\\0\end{bmatrix},\ u_3=\frac1{\sqrt6}\begin{bmatrix}1\\1\\-2\end{bmatrix}
$$
(b) Every column has length 1 and all dot products are 0
$$
U^\top U=I_3,\qquad V^\top V=I_2
$$
(c) Keep the first term; the error is the dropped singular value
$$
X_1=\sqrt6\,u_1v_1^\top=\begin{bmatrix}1&1\\1&1\\1&1\end{bmatrix},\qquad\lVert X-X_1\rVert_F=\sqrt{1+1+1+1+0+0}=2=\sigma_2\ \checkmark
$$
:::
**(d)** Each row (a data point) is projected onto the line through the origin along $v_1=(1,1)/\sqrt2$. All three points land on $(1,1)$: the best one-dimensional subspace for this data. (The homework calls $X$ "zero-mean", but its column means are 1. The SVD arithmetic does not depend on that.)
:::

:::example The SVD of a diagonal matrix (PSet 7 P1)
:::orig [PSet 7 · Problem 1 ↗](pdfs/psets/PSet-07.pdf#page=1)
Consider $A=\begin{pmatrix}3&0\\0&1\end{pmatrix}$.
(a) Give matrices $U$, $\Sigma$ and $V$ such that $A=U\Sigma V^\top$.
(b) What are the singular values of $A$? Which input direction is stretched more by the transformation $x\mapsto Ax$?
:::

**What it is really asking.** The SVD describes any matrix as *rotate → stretch → rotate*. A diagonal matrix with non-negative entries does **only** the stretch: it multiplies the $x$-coordinate by 3 and the $y$-coordinate by 1. So the two rotations should be "do nothing" — the identity.

**See it first.** Feed in the two axis vectors:

:::steps
The $x$-axis direction is stretched by 3
$$
A\begin{bmatrix}1\\0\end{bmatrix}=\begin{bmatrix}3&0\\0&1\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}=\begin{bmatrix}3\\0\end{bmatrix}=3\begin{bmatrix}1\\0\end{bmatrix}
$$
The $y$-axis direction is stretched by 1 (left as it is)
$$
A\begin{bmatrix}0\\1\end{bmatrix}=\begin{bmatrix}0\\1\end{bmatrix}=1\begin{bmatrix}0\\1\end{bmatrix}
$$
:::

**Now confirm with the recipe** (so you can do it for any matrix):

:::steps
Step 1 · form $A^\top A$ ($A$ is symmetric, so $A^\top=A$)
$$
A^\top A=\begin{bmatrix}3&0\\0&1\end{bmatrix}\begin{bmatrix}3&0\\0&1\end{bmatrix}=\begin{bmatrix}9&0\\0&1\end{bmatrix}
$$
Step 2 · a diagonal matrix has its eigenvalues on the diagonal; take square roots
$$
\lambda_1=9,\quad\lambda_2=1\qquad\Longrightarrow\qquad \sigma_1=3,\quad\sigma_2=1
$$
Step 3 · the eigenvectors of a diagonal matrix are the axis vectors
$$
v_1=\begin{bmatrix}1\\0\end{bmatrix}\qquad v_2=\begin{bmatrix}0\\1\end{bmatrix}
$$
Step 4 · $u_i=Av_i/\sigma_i$
$$
u_1=\frac13\begin{bmatrix}3\\0\end{bmatrix}=\begin{bmatrix}1\\0\end{bmatrix}\qquad u_2=\frac11\begin{bmatrix}0\\1\end{bmatrix}=\begin{bmatrix}0\\1\end{bmatrix}
$$
:::

:::result Answer
$$
A=\underbrace{\begin{bmatrix}1&0\\0&1\end{bmatrix}}_{U=I}\ \underbrace{\begin{bmatrix}3&0\\0&1\end{bmatrix}}_{\Sigma=A}\ \underbrace{\begin{bmatrix}1&0\\0&1\end{bmatrix}}_{V^\top=I}\qquad\qquad \sigma_1=3,\ \ \sigma_2=1
$$
:::

**(b)** The direction stretched more is $(1,0)$ — the $x$-axis — by a factor of 3. Picture: the unit circle becomes an ellipse 3 wide and 1 tall.

:::warn Why this only works because the entries are non-negative
Singular values are never negative. For $\operatorname{diag}(3,-1)$ the singular values are $3$ and $1$, and the minus sign has to go into $U$ (a flip): $U=\operatorname{diag}(1,-1)$, $\Sigma=\operatorname{diag}(3,1)$, $V=I$.
:::
:::

---

## 3. Curse of dimensionality and PCA (Notes 08)

### The problem

kNN, density estimation and many other methods need training points **near** the query. In many dimensions there are no near points: space is huge and empty. We either need exponentially more data, or fewer dimensions. PCA gives fewer dimensions while losing as little information as possible.

:::exam Seen in
**PSet 7 P5** (mean, $X_c$, covariance, eigenvectors) · **PSet 7 P6** (scores and reconstruction) · **PSet 7 P7** (variance kept; keep 1 or 2 components?) · **PSet 7 P8** (PCA via SVD) · **PSet 7 P10** (pipeline: centre, standardise units, choose $k$). **2025 Mid MCQ23** · **2025 HW2 P5** (PCA on five points). The curse appears as MCQ-style reasoning (why kNN fails in high $d$).
:::

:::thm Illustration 1: counting cells
Split each axis into $k$ bins. In $d$ dimensions there are $k^d$ cells. With $k=10$: $d=1$ needs 10 cells, $d=3$ needs 1,000, $d=10$ needs $10^{10}$. To keep every cell non-empty the data must grow **exponentially** with $d$.
:::

:::proof Illustration 2: almost all the volume is near the surface
:::steps
A unit cube $[0,1]^d$ has volume 1. The inner cube that stays at least $\varepsilon/2$ from each face has side $1-\varepsilon$
$$
\text{inner volume}=(1-\varepsilon)^d
$$
So the fraction in the outer shell is
$$
1-(1-\varepsilon)^d\ \xrightarrow{\ d\to\infty\ }\ 1
$$
:::
| $d$ | 1 | 2 | 10 | 50 | 400 | 784 |
|---|---|---|---|---|---|---|
| shell, $\varepsilon=0.1$ | 0.1 | 0.19 | 0.65 | 0.995 | 1.000 | 1.000 |
| shell, $\varepsilon=0.01$ | 0.01 | 0.02 | 0.096 | 0.395 | 0.982 | 0.999 |
In 784 dimensions (an MNIST image) a 1% shell holds 99.9% of the volume: random points are all near the boundary and far from each other.
:::

**The saving grace.** Real data is not spread over all of $\mathbb R^d$: it sits near a low-dimensional subspace or **manifold** (an object's orientation in a 1-million-pixel image is effectively one number). And real data is smooth, so interpolation works. Hence **dimensionality reduction**: find a map $z=f(x)$ from $\mathbb R^d$ to $\mathbb R^k$, $k\ll d$, that keeps the information we care about.

- **Feature extraction** builds new features from old ones (a map $f$), linear or non-linear.
- Objective "**minimum information loss**" → **PCA** (linear, unsupervised). Objective "**maximum class discrimination**" → **LDA** (uses labels).
- Why linear: simple to compute and analytically tractable.

:::def PCA: what we want
A linear map $z=W^\top(x-\mu)$ with $W\in\mathbb R^{d\times k}$ (orthonormal columns) such that
1. the new features are **uncorrelated** (no redundancy left), and
2. they have **large variance** (they keep the spread, i.e. the information).

Size of $W$: the best plane for 4-D data has $W\in\mathbb R^{4\times2}$; for 100-D data $W\in\mathbb R^{100\times2}$.
:::

:::note Background you need — Variance and covariance of data
For centred features $\tilde x_i=x_i-\mu$: the variance of feature $j$ is $\tfrac1n\sum_i\tilde x_{ij}^2$, and the covariance of features $j,k$ is $\tfrac1n\sum_i\tilde x_{ij}\tilde x_{ik}$ (positive: they rise together; zero: no linear relation). Stack them into the **covariance matrix** $S$, $d\times d$: variances on the diagonal, covariances off it. $S=\tfrac1nX_c^\top X_c$ is a Gram matrix, so it is **symmetric PSD** (§1).
:::

:::proof why the principal directions are eigenvectors of $S$
:::steps
Project the centred data onto a unit direction $q$: $z_i=q^\top\tilde x_i$. Its variance is
$$
\frac1n\sum_iz_i^2=\frac1n\sum_iq^\top\tilde x_i\tilde x_i^\top q=q^\top Sq
$$
Maximise it subject to $q^\top q=1$ with a Lagrange multiplier
$$
\mathcal L=q^\top Sq-\lambda(q^\top q-1),\qquad\nabla_q\mathcal L=2Sq-2\lambda q=0\ \Longrightarrow\ Sq=\lambda q
$$
At such a $q$ the variance equals the eigenvalue
$$
q^\top Sq=\lambda\,q^\top q=\lambda
$$
:::
So the best direction is the eigenvector with the **largest** eigenvalue, the next best (orthogonal to it) the second, and so on. Orthogonal eigenvectors make the new features uncorrelated:
$$
\operatorname{cov}(z)=W^\top SW=\operatorname{diag}(\lambda_1,\dots,\lambda_k)
$$
:::

:::def PCA in five steps
:::steps
1. Sample mean
$$
\mu=\frac1n\sum_{i=1}^nx_i
$$
2. Subtract the mean (rows of $X_c$ are $\tilde x_i^\top$)
$$
\tilde x_i=x_i-\mu
$$
3. Covariance matrix (the course divides by $n$; dividing by $n-1$ gives the same directions)
$$
S=\frac1n\sum_{i=1}^n\tilde x_i\tilde x_i^\top=\frac1nX_c^\top X_c\in\mathbb R^{d\times d}
$$
4. Eigen-decomposition, eigenvalues sorted
$$
S=Q\Lambda Q^\top,\qquad\lambda_1\ge\lambda_2\ge\cdots\ge\lambda_d\ge0
$$
5. Keep the top $k$ eigenvectors and project
$$
W=\begin{bmatrix}q_1&\cdots&q_k\end{bmatrix},\qquad z_i=W^\top(x_i-\mu)\in\mathbb R^k
$$
:::
:::

:::thm Choosing $k$, reconstruction, and the SVD link
$$
T(k)=\frac{\lambda_1+\cdots+\lambda_k}{\lambda_1+\cdots+\lambda_d}\qquad(T=1\text{ when }k=d;\ T=0.8\text{ means }80\%\text{ of the variance kept})
$$
- Reconstruction $\hat x=\mu+Wz$; the average squared reconstruction error is the sum of the **dropped** eigenvalues.
- If $X_c=U\Sigma V^\top$, then $S=\tfrac1nX_c^\top X_c=V\big(\tfrac1n\Sigma^\top\Sigma\big)V^\top$: the principal directions are the **right singular vectors** and $\lambda_i=\sigma_i^2/n$.
:::

:::figs
d-pca-example|PC1 along (1,1); the PSet 7 data below has the same covariance and directions
:::

:::example PCA by hand — PSet 7 P5 and P6: $x_1=(2,1)$, $x_2=(0,-1)$, $x_3=(1,2)$, $x_4=(-1,0)$
:::orig [PSet 7 · Problem 5 ↗](pdfs/psets/PSet-07.pdf#page=2)
Four observations, each with two features, are $x_1=(2,1)^\top$, $x_2=(0,-1)^\top$, $x_3=(1,2)^\top$, $x_4=(-1,0)^\top$.
(a) Find the sample mean and write the centered observations as rows of a matrix $X_c$.
(b) Compute the covariance matrix $C=\tfrac14X_c^\top X_c$.
(c) Find the eigenvalues and corresponding unit eigenvectors of $C$. Which direction is the first principal component?
:::
:::steps
P5(a) Mean and centred data (rows = observations)
$$
\mu=\begin{bmatrix}1/2\\1/2\end{bmatrix},\qquad X_c=\begin{bmatrix}3/2&1/2\\-1/2&-3/2\\1/2&3/2\\-3/2&-1/2\end{bmatrix}
$$
P5(b) Covariance: e.g. $C_{11}=\tfrac14\big(\tfrac94+\tfrac14+\tfrac14+\tfrac94\big)=\tfrac54$, $C_{12}=\tfrac14\big(\tfrac34+\tfrac34+\tfrac34+\tfrac34\big)=\tfrac34$
$$
C=\frac14X_c^\top X_c=\begin{bmatrix}5/4&3/4\\3/4&5/4\end{bmatrix}
$$
P5(c) Eigen-pairs (a matrix $\begin{bmatrix}a&b\\b&a\end{bmatrix}$ has $\lambda=a\pm b$ with vectors $(1,1)$, $(1,-1)$)
$$
\lambda_1=2,\ q_1=\tfrac1{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix};\qquad\lambda_2=\tfrac12,\ q_2=\tfrac1{\sqrt2}\begin{bmatrix}1\\-1\end{bmatrix}
$$
:::
:::orig [PSet 7 · Problem 6 ↗](pdfs/psets/PSet-07.pdf#page=3)
Use the centered observations from Problem 5.
(a) Project each observation onto the first principal component to obtain its one-dimensional PCA score.
(b) Reconstruct each observation using only this score and the first principal component. Give the reconstructed points in the original two-feature coordinates.
(c) In words, describe what information this one-dimensional representation keeps and what it loses.
:::
:::steps
P6(a) Scores $z_i=q_1^\top\tilde x_i$, e.g. $z_1=\tfrac1{\sqrt2}\big(\tfrac32+\tfrac12\big)=\sqrt2$
$$
z=\big(\sqrt2,\ -\sqrt2,\ \sqrt2,\ -\sqrt2\big),\qquad\tfrac14\sum z_i^2=2=\lambda_1\ \checkmark
$$
P6(b) Reconstruction $\hat{\tilde x}_i=z_iq_1$ (centred coordinates; add $\mu$ to return)
$$
\begin{bmatrix}1&1\\-1&-1\\1&1\\-1&-1\end{bmatrix}\ \xrightarrow{+\mu}\ \begin{bmatrix}1.5&1.5\\-0.5&-0.5\\1.5&1.5\\-0.5&-0.5\end{bmatrix}
$$
Variance kept with $k=1$
$$
T(1)=\frac{2}{2+1/2}=0.8
$$
:::
P6(c) in words: the 1-D score keeps the spread along the diagonal $(1,1)$ and throws away the spread along $(1,-1)$ (the $\lambda_2=\tfrac12$ part).
:::

:::example How many components to keep? (PSet 7 P7)
:::orig [PSet 7 · Problem 7 ↗](pdfs/psets/PSet-07.pdf#page=3)
The following centered observations describe four objects using two measurements:
$$X_c=\begin{pmatrix}2&0\\0&1\\-2&0\\0&-1\end{pmatrix}.$$
(a) Compute the covariance matrix $C=\tfrac14X_c^\top X_c$ and its eigenvalues.
(b) What fraction of the total variance is retained by keeping only the first principal component?
(c) A researcher wants a two-dimensional view for visualization. Should they keep one or two components? Explain the trade-off using your results.
:::
The same skill as P5: $X_c$ with rows $(2,0),(0,1),(-2,0),(0,-1)$ gives $C=\operatorname{diag}(2,\tfrac12)$, again 80% with one component; keep two only if a 2-D view is required (100% kept, no reduction).
:::

:::warn Practical points and limitations (slide 27)
- **Normalise first:** subtract each feature's mean and divide by its standard deviation, or a feature measured in large units dominates.
- PCA **decorrelates** features.
- PCA ignores labels: the direction of maximum variance may not separate the classes. Fix: **LDA** (directions of best class separation).
- PCA is linear: a curved manifold needs non-linear methods.
:::

:::remember ★ Remember
Curse: shell $1-(1-\varepsilon)^d\to1$, cells $k^d$. PCA: mean → centre → $S=\tfrac1nX_c^\top X_c$ → eigenvectors → top $k$; variance along $q$ is $q^\top Sq$, maximised by the top eigenvector; kept fraction $\sum_{i\le k}\lambda_i/\sum\lambda_i$; same answer as the SVD of $X_c$.
:::

### Past papers on this section: PCA

:::example What PCA keeps (2025 Mid, MCQ 23)
:::orig [2025 Mid, Part I · MCQ 23 ↗](pdfs/past/Mid-2025-Part1.pdf#page=4)
We can reduce dimensionality of the Data using PCA by: (a) Retaining the first $k$ principal components with largest eigenvalues (b) Discarding small components reduces noise and redundancy (c) Retaining all components changes variance distribution (d) Projection onto top $k$ PCs minimizes reconstruction error in $\ell_2$ sense
:::
**Answer: (a), (b), (d).** Keeping all components is only a rotation of the axes, so nothing is lost and no dimension is removed: (c) is false.
:::

:::example PCA on five points (2025 HW2 P5, 20 marks)
:::orig [2025 HW2 · Problem 5 ↗](pdfs/past/HW2-2025.pdf#page=6)
Given the following centered dataset: $X=\begin{bmatrix}2&0\\0&2\\1&1\\-1&-1\\-2&0\end{bmatrix}$
(a) Compute the covariance matrix of $X$.
(b) Find the principal components and eigenvalues.
(c) Project $X$ onto the first principal component (1D).
(d) Compute how much of the total variance is retained by the first principal component.
(e) Present a visualization of given $X$ as a projection on the first principal component.
:::
:::steps
(a) The 2025 solution divides by $n-1=4$ (your slides divide by $n=5$: every eigenvalue is then multiplied by $\tfrac45$, directions and percentages do not change)
$$
X^\top X=\begin{bmatrix}10&2\\2&6\end{bmatrix},\qquad C=\tfrac14X^\top X=\begin{bmatrix}2.5&0.5\\0.5&1.5\end{bmatrix}
$$
(b) Characteristic equation $\lambda^2-4\lambda+3.5=0$
$$
\lambda=2\pm\tfrac{\sqrt2}2\approx2.707,\ 1.293;\qquad q_1\approx\begin{bmatrix}0.924\\0.383\end{bmatrix},\quad q_2\approx\begin{bmatrix}-0.383\\0.924\end{bmatrix}
$$
(c) Scores $z=Xq_1$
$$
z\approx(1.848,\ 0.765,\ 1.307,\ -1.307,\ -1.848)
$$
(d) Variance kept
$$
\frac{2.707}{2.707+1.293}\approx67.7\%
$$
:::
**(e)** Draw the line through the origin along $q_1$ (slope $0.383/0.924\approx0.41$) and drop a perpendicular from each point; the feet are $z_iq_1$. (Strictly, the columns sum to 0 and 2, so the second is not exactly centred. The solution above follows the question, which says it is.)
:::

:::example Why PCA directions are singular vectors (PSet 7 P8)
:::orig [PSet 7 · Problem 8 ↗](pdfs/psets/PSet-07.pdf#page=3)
A centered data matrix has SVD $X_c=U\Sigma V^\top$. Explain the relationship between the PCA directions and the columns of $V$ by showing how $C=\tfrac1nX_c^\top X_c$ can be written using $V$ and $\Sigma$. If the singular values are $\sigma_1\ge\sigma_2\ge\cdots$, which columns of $V$ should be used for a $k$-dimensional PCA representation? Explain briefly.
:::

**What it is really asking.** Show that "do PCA" and "do an SVD of the centred data" give the same directions. Just substitute and simplify.

:::steps
Substitute the SVD into the covariance (samples are rows here)
$$
C=\frac1nX_c^\top X_c=\frac1n\big(U\Sigma V^\top\big)^\top\big(U\Sigma V^\top\big)
$$
Transpose of a product reverses the order
$$
\big(U\Sigma V^\top\big)^\top=V\Sigma^\top U^\top
$$
So
$$
C=\frac1nV\Sigma^\top\,U^\top U\,\Sigma V^\top
$$
$U$ is orthogonal, so $U^\top U=I$ and it disappears
$$
C=V\left(\frac{\Sigma^\top\Sigma}{n}\right)V^\top
$$
:::

**Read the result.** This has the shape (orthogonal)(diagonal)(same orthogonal)$^\top$ — that **is** an eigen-decomposition of $C$. So:

:::result
$$
\text{columns of }V=\text{eigenvectors of }C=\text{principal components},\qquad \lambda_i=\frac{\sigma_i^2}{n}
$$
:::

For a $k$-dimensional representation use the **first $k$ columns of $V$**: they belong to the largest singular values, and larger $\sigma_i$ means larger variance $\sigma_i^2/n$.

*(If the samples were the columns instead, $C=\tfrac1nX_cX_c^\top$ and the same algebra gives the columns of $U$.)*
:::

:::example Designing a PCA pipeline (PSet 7 P10)
:::orig [PSet 7 · Problem 10 ↗](pdfs/psets/PSet-07.pdf#page=4)
You are asked to build a compact representation of a dataset containing thousands of customer records, each described by hundreds of numeric measurements. The downstream model is too slow with all measurements.
(a) Describe a PCA-based preprocessing pipeline from raw measurements to reduced features. Include how you handle centering and how you choose the number of components.
(b) Two measurements use very different units (annual income in dollars and age in years). What should you check before applying PCA, and what choice would you make if scale differences are not meaningful?
(c) Give one measure of information retained and one downstream check you would use to decide whether the reduction is useful.
:::

**(a) The pipeline, step by step, with the reason for each step.**

1. **Split** the data into a training set and an evaluation set. *Why:* you must judge the final model on data it never saw, and that includes the PCA step itself.
2. **Compute the feature means on the training set only**, and centre the training data with them. *Why:* using the evaluation data to compute the mean would leak information from it into training.
3. **Fit PCA on the centred training data**: covariance, eigenvectors, keep the top $k$ in $W$.
4. **Apply the same mean and the same $W$** to the evaluation data: $z=W^\top(x-\bar x_{\text{train}})$.
5. **Train the model** on the reduced training features $z$.
6. **Choose $k$** either by a target fraction of variance (for example, the smallest $k$ with $T_k\ge0.95$) or by trying several $k$ and keeping the one with the best validation score.

**(b) Units.** PCA looks for large variance, and variance depends on units: income in dollars has variance in the millions, age in years only in the hundreds. Without fixing this, the first principal component would simply be "income" — not because income matters more, but because its numbers are bigger. If the scale differences are not meaningful, **standardise** each feature (subtract its mean, divide by its standard deviation, both from the training set) before PCA.

**(c) Two checks.**
- *Information kept:* the fraction of variance retained, $T_k=\sum_{i\le k}\lambda_i\big/\sum_i\lambda_i$.
- *Usefulness downstream:* compare the model's validation accuracy (and its speed) with and without the reduction. If accuracy barely drops while the model becomes much faster, the reduction is worth it.
:::

---

## 4. Vector calculus (Notes 09)

### The problem

Training a model means choosing parameters that make a loss small. A loss is a function of many variables, so we need derivatives in many variables: which direction is downhill (gradient), how the ground curves (Hessian), and what the function looks like near a point (Taylor).

:::exam Seen in
**F25 Part II Q1(a)** (gradient and Hessian of $\lVert Ax\rVert^2$) · **F25 MCQ16** (Jacobian $m\times n$) · **F25 MCQ17** (Hessian = curvature, convexity) · **F25 MCQ18** ($\nabla\tfrac12\lVert X\theta-y\rVert^2$) · **2025 Quiz 4 Q1** (gradient and Hessian of $2x^2+3xy+y^2$) · **2025 HW3 P1–P6** (Taylor, Jacobians, chain rules, stationary points) · **PSet 8 P1–P5** (sigmoid derivative, chain rule, trace, Taylor).
:::

:::def Functions we meet
A function $f$ maps inputs to outputs. In this course: $f:\mathbb R\to\mathbb R$ (one variable), $f:\mathbb R^n\to\mathbb R$ (a loss of $n$ parameters, a **scalar field**), and $f:\mathbb R^n\to\mathbb R^m$ (a vector of outputs, e.g. a layer of a network). Examples: linear regression $f(x)=\theta^\top x$; a quadratic $x^\top Ax$; the sigmoid $\sigma(z)$.
:::

### 4.1 The derivative in one variable

:::def Derivative
The slope of the tangent: the limit of the slope of secants
$$
f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}
$$
:::

Picture: zoom in on a smooth curve and it looks like a straight line of slope $f'(x)$. So $f(x+h)\approx f(x)+f'(x)h$ for small $h$.

:::thm Rules
$$
(f+g)'=f'+g',\qquad(fg)'=f'g+fg',\qquad\Big(\frac fg\Big)'=\frac{f'g-fg'}{g^2},\qquad\big(f(g(x))\big)'=f'(g(x))\,g'(x)
$$
Useful derivatives: $(x^n)'=nx^{n-1}$, $(e^x)'=e^x$, $(\ln x)'=1/x$, $(\sin x)'=\cos x$, $(\cos x)'=-\sin x$.
:::

:::example The sigmoid's derivative (PSet 8 P1)
:::orig [PSet 8 · Problem 1 ↗](pdfs/psets/PSet-08.pdf#page=1)
Let $f(x)=\dfrac{1}{1+e^{-x}}$ be the logistic sigmoid. Show that $f'(x)=f(x)\big(1-f(x)\big)$.
:::
:::steps
Chain rule on $\sigma(x)=(1+e^{-x})^{-1}$
$$
\sigma'(x)=-(1+e^{-x})^{-2}\cdot(-e^{-x})=\frac{e^{-x}}{(1+e^{-x})^2}
$$
Split into two factors; the second is $1-\sigma$
$$
\sigma'(x)=\frac{1}{1+e^{-x}}\cdot\frac{e^{-x}}{1+e^{-x}}=\sigma(x)\big(1-\sigma(x)\big)
$$
:::
:::

### 4.2 Partial derivatives and the gradient

:::def Partial derivative and gradient ($f:\mathbb R^n\to\mathbb R$)
$\partial f/\partial x_i$: differentiate in $x_i$ treating every other variable as a constant. The **gradient** collects them in a **column** the same size as $x$:
$$
\nabla f(x)=\begin{bmatrix}\partial f/\partial x_1\\\vdots\\\partial f/\partial x_n\end{bmatrix}\in\mathbb R^n
$$
:::

:::example $f(x,y)=x^2y+3y$ at $(1,2)$
:::steps
Partials (hold the other variable fixed)
$$
\frac{\partial f}{\partial x}=2xy,\qquad\frac{\partial f}{\partial y}=x^2+3
$$
Gradient at the point
$$
\nabla f(1,2)=\begin{bmatrix}4\\4\end{bmatrix}
$$
Rate of change along a unit direction $u=(0.6,\ 0.8)$ (the directional derivative)
$$
\nabla f^\top u=4(0.6)+4(0.8)=5.6\ \le\ \lVert\nabla f\rVert=4\sqrt2\approx5.66
$$
:::
:::

:::proof why the gradient is the direction of steepest ascent
:::steps
Near $x$, moving a small step $t$ along a unit vector $u$
$$
f(x+tu)\approx f(x)+t\,\nabla f(x)^\top u
$$
By Cauchy–Schwarz, the rate $\nabla f^\top u$ is largest when $u$ points along $\nabla f$
$$
\nabla f^\top u\le\lVert\nabla f\rVert\,\lVert u\rVert=\lVert\nabla f\rVert,\qquad\text{equality at }u=\frac{\nabla f}{\lVert\nabla f\rVert}
$$
:::
So $\nabla f$ points **uphill fastest**, $-\nabla f$ downhill fastest, and along a contour ($f$ constant) the rate is 0, so **the gradient is perpendicular to the contours**.
:::

:::proof the identities, component by component
:::steps
Linear: $a^\top x=a_1x_1+\cdots+a_nx_n$, so $\partial/\partial x_k=a_k$
$$
\nabla_x(a^\top x)=a
$$
Quadratic: $x^\top Ax=\sum_i\sum_jA_{ij}x_ix_j$; $x_k$ appears in row $k$ and in column $k$
$$
\frac{\partial}{\partial x_k}x^\top Ax=\sum_jA_{kj}x_j+\sum_iA_{ik}x_i=(Ax)_k+(A^\top x)_k\ \Longrightarrow\ \nabla_x(x^\top Ax)=(A+A^\top)x
$$
Least squares: expand $\lVert Ax-b\rVert^2=x^\top A^\top Ax-2b^\top Ax+b^\top b$ and use the two rules ($A^\top A$ is symmetric)
$$
\nabla_x\lVert Ax-b\rVert^2=2A^\top Ax-2A^\top b=2A^\top(Ax-b)
$$
:::
:::

:::thm The identities you will use in every question
$$
\begin{aligned}
\nabla_x(a^\top x)&=a &&\nabla_x\lVert x\rVert^2=2x\\
\nabla_x(x^\top Ax)&=(A+A^\top)x &&=2Ax\ \text{ if }A=A^\top\\
\nabla_x\lVert Ax-b\rVert^2&=2A^\top(Ax-b) &&\nabla^2=2A^\top A\\
\nabla_x\big(\tfrac12x^\top Qx+c^\top x\big)&=Qx+c &&\nabla^2=Q\quad(Q=Q^\top)
\end{aligned}
$$
:::

:::thm Chain rule in many variables
If $f$ depends on $x$ through intermediate variables, **multiply the derivatives along each path from $x$ to $f$ and add over the paths**. For a scalar inside: $\nabla_xf(g(x))=f'(g(x))\,\nabla g(x)$.
:::

:::example Chain rule with a squared norm (PSet 8 P2)
:::orig [PSet 8 · Problem 2 ↗](pdfs/psets/PSet-08.pdf#page=1)
Let $f(z)=\log(1+z)$ with $z=x^\top x$ and $x\in\mathbb R^D$. Use the chain rule to compute $\nabla f$ (the gradient of $f$ with respect to $x$), and state the dimension of each quantity you use.
:::
:::steps
$f=\log(1+z)$, $z=x^\top x$; outer derivative (scalar) times inner gradient ($\mathbb R^D$)
$$
\nabla_xf=\frac{1}{1+z}\cdot2x=\frac{2x}{1+x^\top x}\in\mathbb R^D
$$
:::
Dimensions: $z$ and $\tfrac{df}{dz}$ are scalars; $\nabla_xz=2x$ and $\nabla_xf$ are $D\times1$.
:::

:::example Gradient of a trace (PSet 8 P3)
:::orig [PSet 8 · Problem 3 ↗](pdfs/psets/PSet-08.pdf#page=1)
Compute $\nabla f$ for $f(x)=\operatorname{tr}\big(xx^\top+\sigma^2I\big)$, where $x\in\mathbb R^D$ and $I$ is the $D\times D$ identity. (Hint: write out the outer product $xx^\top$ explicitly.)
:::
:::steps
$\operatorname{tr}(xx^\top)$ adds the diagonal $x_1^2+\cdots+x_D^2$, and $\operatorname{tr}(\sigma^2I)=D\sigma^2$ is a constant
$$
f=x^\top x+D\sigma^2\ \Longrightarrow\ \nabla f=2x
$$
:::
:::

### 4.3 The Jacobian

:::def Jacobian of $f:\mathbb R^n\to\mathbb R^m$
All first partials in an $m\times n$ matrix: **row $i$ = gradient of output $i$ (transposed), column $j$ = input $j$**.
$$
J=\begin{bmatrix}\dfrac{\partial f_1}{\partial x_1}&\cdots&\dfrac{\partial f_1}{\partial x_n}\\\vdots&&\vdots\\\dfrac{\partial f_m}{\partial x_1}&\cdots&\dfrac{\partial f_m}{\partial x_n}\end{bmatrix}\in\mathbb R^{m\times n}
$$
It is the best linear approximation: $f(x+\delta)\approx f(x)+J\delta$. For $f(x)=Ax$, $J=A$.
:::

:::example $f(x_1,x_2)=\begin{bmatrix}x_1x_2\\x_1+x_2^2\end{bmatrix}$
$$
J=\begin{bmatrix}x_2&x_1\\1&2x_2\end{bmatrix},\qquad J(1,2)=\begin{bmatrix}2&1\\1&4\end{bmatrix}
$$
Not symmetric in general (here it happens to be at this point); not square unless $m=n$.
:::

### 4.4 The Hessian and critical points

:::def Hessian of $f:\mathbb R^n\to\mathbb R$
$$
H=\nabla^2f=\Big[\frac{\partial^2f}{\partial x_i\partial x_j}\Big]\in\mathbb R^{n\times n},\qquad H=H^\top\ \ (\text{mixed partials agree})
$$
It is the Jacobian of the gradient. It measures **curvature** in every direction: the second derivative along unit $u$ is $u^\top Hu$.
:::

:::thm Classifying a critical point ($\nabla f(x^*)=0$)
$$
H\succ0\Rightarrow\text{local minimum},\qquad H\prec0\Rightarrow\text{local maximum},\qquad H\text{ indefinite}\Rightarrow\text{saddle},\qquad H\text{ singular}\Rightarrow\text{test inconclusive}
$$
Why: near $x^*$ the gradient term vanishes and $f(x^*+\delta)\approx f(x^*)+\tfrac12\delta^\top H\delta$, so the sign of $\delta^\top H\delta$ (§1) decides.
:::

:::example Three critical points at the origin
| $f$ | $H$ | verdict |
|---|---|---|
| $x^2+y^2$ | $\begin{bmatrix}2&0\\0&2\end{bmatrix}$ | minimum |
| $x^2-y^2$ | $\begin{bmatrix}2&0\\0&-2\end{bmatrix}$ | saddle |
| $2x^2+3xy+y^2$ | $\begin{bmatrix}4&3\\3&2\end{bmatrix}$, $\det=-1$ | saddle (2025 Quiz 4) |
:::

### 4.5 The Taylor series

:::thm Taylor series: a local polynomial map of $f$
One variable, around $x_0$:
$$
f(x)\approx T_n(x)=\sum_{k=0}^n\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k
$$
Many variables, through second order:
$$
f(x_0+\delta)\approx f(x_0)+\nabla f(x_0)^\top\delta+\tfrac12\,\delta^\top H(x_0)\,\delta
$$
Order 1 is the tangent plane (used by gradient descent); order 2 adds the curvature (decides minima and step sizes).
:::

:::example Taylor polynomials of $\sin x+\cos x$ (PSet 8 P4)
:::orig [PSet 8 · Problem 4 ↗](pdfs/psets/PSet-08.pdf#page=1)
Compute the Taylor polynomials $T_n$ for $n=0,1,\dots,5$ of $f(x)=\sin x+\cos x$ at $x_0=0$.
:::
:::steps
$\sin x+\cos x$ at 0: derivatives cycle $1,1,-1,-1,1,1,\dots$
$$
T_5(x)=1+x-\frac{x^2}{2}-\frac{x^3}{6}+\frac{x^4}{24}+\frac{x^5}{120}
$$
:::
$T_0,\dots,T_4$ are the same sum stopped after the $x^0,\dots,x^4$ term.
:::

:::example Gradient, Hessian and quadratic Taylor (PSet 8 P5)
:::orig [PSet 8 · Problem 5 ↗](pdfs/psets/PSet-08.pdf#page=1)
Let $f(x,y)=x^2+2xy+y^3$.
(a) Compute $\nabla f$ and the Hessian $H$ at the point $(1,2)$.
(b) Write the Taylor expansion of $f$ at $(1,2)$ through the quadratic terms.
:::
:::steps
$f=x^2+2xy+y^3$ at $(1,2)$: value, gradient, Hessian
$$
f=13,\qquad\nabla f=\begin{bmatrix}2x+2y\\2x+3y^2\end{bmatrix}=\begin{bmatrix}6\\14\end{bmatrix},\qquad H=\begin{bmatrix}2&2\\2&6y\end{bmatrix}=\begin{bmatrix}2&2\\2&12\end{bmatrix}
$$
Quadratic Taylor expansion
$$
f(x,y)\approx13+6(x-1)+14(y-2)+(x-1)^2+2(x-1)(y-2)+6(y-2)^2
$$
:::
:::

:::example Fall 2025 final Q1: $f(x)=\lVert Ax\rVert_2^2$
:::orig [Fall 2025 final, Part II · Problem 1 ↗](pdfs/past/Final-2025-Part2.pdf#page=1)
Let $f(x)=\lVert Ax\rVert_2^2$, where $A\in\mathbb R^{m\times n}$ and $x\in\mathbb R^n$.
(a) Compute $\nabla f(x)$ and the Hessian of the function.
(b) Using the result in part (a), determine whether the function is convex or not.
:::
:::steps
Quadratic form with the symmetric $B=A^\top A$
$$
f(x)=x^\top A^\top Ax
$$
Gradient and Hessian
$$
\nabla f=2A^\top Ax,\qquad\nabla^2f=2A^\top A
$$
Convex: for any $z$
$$
z^\top(2A^\top A)z=2\lVert Az\rVert^2\ge0
$$
:::
:::

:::remember ★ Remember
Gradient: column, size of $x$, steepest ascent, ⟂ contours. Jacobian: outputs × inputs. Hessian: symmetric, curvature; its definiteness classifies critical points. $\nabla x^\top Ax=(A+A^\top)x$, $\nabla\lVert Ax-b\rVert^2=2A^\top(Ax-b)$.
:::

### Past papers on this section: vector calculus

:::question Fall 2025 final · MCQ 16 · Jacobian
:::orig Fall 2025 final, Part I, Q16
For a vector-valued function $f:\mathbb R^n\to\mathbb R^m$, the Jacobian: (a) Is always symmetric (b) Is an $m\times n$ matrix (c) Contains first-order partial derivatives (d) Is equivalent to the Hessian
:::
:::solution Answer: (b), (c)
$J_{ij}=\partial f_i/\partial x_j$: rows are outputs, columns are inputs. It need not be square, so not symmetric. The Hessian is the Jacobian of the **gradient** of a scalar function, a different object.
:::
:::

:::question Fall 2025 final · MCQ 17 · Hessian
:::orig Fall 2025 final, Part I, Q17
The Hessian provides information about: (a) Local curvature (b) Convexity of the function (c) Gradient direction (d) Step size
:::
:::solution Answer: (a), (b)
Second derivatives measure curvature; $H\succeq0$ everywhere is the convexity test. The gradient gives the direction; the step size is our choice.
:::
:::

:::question Fall 2025 final · MCQ 18 · Least-squares gradient
:::orig Fall 2025 final, Part I, Q18
For the least-squares function $f(\theta)=\frac12\lVert X\theta-y\rVert^2$, the gradient is: (a) $X(X\theta-y)$ (b) $X^\top(X\theta-y)$ (c) $(X\theta-y)^\top X$ (d) Linear in $\theta$
:::
:::solution Answer: (b), (d)
$\nabla\tfrac12\lVert X\theta-y\rVert^2=X^\top(X\theta-y)=X^\top X\theta-X^\top y$, which is linear (affine) in $\theta$. (a) has the wrong shape; (c) is the row-vector derivative, the transpose of the gradient — with the course's column-vector convention it is not "the gradient".
:::
:::

:::example Gradient and Hessian of a quadratic (2025 Quiz 4 Q1, 3 marks)
:::orig [2025 Quiz 4 · Question 1 ↗](pdfs/past/Quiz-2025-4.pdf#page=1)
Consider the bivariate function $f(x,y)=2x^2+3xy+y^2$.
(a) Find the gradient of the function, $\nabla f(x,y)$. [1 mark]
(b) Find the Hessian matrix of the function, $H_f(x,y)$. [2 marks]
:::
:::steps
Differentiate in each variable, then again
$$
\nabla f=\begin{bmatrix}4x+3y\\3x+2y\end{bmatrix},\qquad H=\begin{bmatrix}4&3\\3&2\end{bmatrix}
$$
:::
$\det H=8-9=-1<0$: indefinite, so the critical point $(0,0)$ is a **saddle** and $f$ is not convex.
:::

:::example Jacobians and their shapes (2025 HW3 P2, 8 marks)
:::orig [2025 HW3 · Problem 2 ↗](pdfs/past/HW3-2025.pdf#page=3)
Three neural architects are tasked with designing transformation functions for the embedding space of a next-generation language model. Each function maps tokens to their semantic representations. Consider the following embedding transformations and determine the dimensional structure of each transformation's output space:
Transformation Alpha (Logarithmic Encoder): $f_1(x)=\sin(x_1)\cos(x_2)$, $x\in\mathbb R^2$
Transformation Beta (Weighted Projection): $f_2(x,y)=x^\top\cdot y$, $x,y\in\mathbb R^n$
Transformation Gamma (Exponential Attention): $f_3(x)=xx^\top$, $x\in\mathbb R^n$
(a) What are the dimensions of $\frac{\partial f_1}{\partial x}$?
(b) Compute the Jacobians that govern gradient flow through this architecture.
:::
:::steps
(a) One output, two inputs: the Jacobian is a row (the gradient is its transpose, $2\times1$)
$$
J_{f_1}\in\mathbb R^{1\times2}
$$
(b) Alpha
$$
J_{f_1}=\begin{bmatrix}\cos x_1\cos x_2&-\sin x_1\sin x_2\end{bmatrix}
$$
Beta: the full input is $(x,y)\in\mathbb R^{2n}$
$$
J_{f_2}=\begin{bmatrix}y^\top&x^\top\end{bmatrix}\in\mathbb R^{1\times2n}
$$
Gamma: $n^2$ outputs, so differentiate entry by entry ($\delta_{ik}=1$ if $i=k$, else 0)
$$
\frac{\partial(x_ix_j)}{\partial x_k}=\delta_{ik}x_j+\delta_{jk}x_i
$$
:::
:::

:::example Nested chain rule and a matrix trace (2025 HW3 P3, 8 marks)
:::orig [2025 HW3 · Problem 3 ↗](pdfs/past/HW3-2025.pdf#page=4)
During backpropagation through a transformer's attention layers, the gradient flow encounters a nested computation path. The forward pass computes: $f(t)=\sin(\log(t^\top\cdot t))$, $t\in\mathbb R^D$
The attention matrix is defined as: $a(X)=\operatorname{tr}(AXB)$
Differentiate $f$ with respect to $t$ and $a$ with respect to $X$.
:::
:::steps
Let $u=t^\top t$, $v=\log u$, $f=\sin v$ and multiply along the path
$$
\nabla_tf=\cos(v)\cdot\frac1u\cdot2t=\frac{2\cos\big(\log(t^\top t)\big)}{t^\top t}\,t\in\mathbb R^D
$$
Cycle the trace, then use $\nabla_X\operatorname{tr}(CX)=C^\top$ with $C=BA$
$$
\operatorname{tr}(AXB)=\operatorname{tr}(BAX)\ \Longrightarrow\ \nabla_Xa=(BA)^\top=A^\top B^\top
$$
:::
:::

:::example Chain rule with every shape (2025 HW3 P4, 8 marks)
:::orig [2025 HW3 · Problem 4 ↗](pdfs/past/HW3-2025.pdf#page=5)
A research team at DeepMind is experimenting with novel activation functions. They need to compute all partial derivatives to understand the gradient landscape during training.
Compute the derivatives $\partial f/\partial x$ of the following activation candidates by using the chain rule. Provide the dimensions of every single partial derivative. Describe your steps in detail.
Activation Candidate A (Logarithmic Softplus): $f(z)=\log(1+z)$, $z=x^\top x$, $x\in\mathbb R^D$
Activation Candidate B (Generalized Sine Activation): $f(z)=\sin(z)$, $z=Ax+b$, $A\in\mathbb R^{E\times D}$, $b\in\mathbb R^E$, $x\in\mathbb R^D$ where $\sin(\cdot)$ is applied to every element of $z$.
:::
:::steps
A: $(1\times1)(1\times D)$
$$
\frac{\partial f}{\partial x}=\frac1{1+z}\cdot2x^\top=\frac{2x^\top}{1+x^\top x}\in\mathbb R^{1\times D}
$$
B, outer: $f_i=\sin z_i$ depends only on $z_i$, so the Jacobian is diagonal, $E\times E$
$$
\frac{\partial f}{\partial z}=\operatorname{diag}(\cos z_1,\dots,\cos z_E)
$$
B, inner is $\partial z/\partial x=A$ ($E\times D$); multiply
$$
\frac{\partial f}{\partial x}=\operatorname{diag}\big(\cos(Ax+b)\big)\,A\in\mathbb R^{E\times D}
$$
:::
:::

:::example Three-link chain (2025 HW3 P5, 8 marks)
:::orig [2025 HW3 · Problem 5 ↗](pdfs/past/HW3-2025.pdf#page=6)
An AI safety researcher is analyzing the loss surface of a language model to understand training stability. The model's loss function has a complex geometric structure.
The loss function for token prediction is: $f(z)=\exp\left(-\frac12z\right)$
The pre-activation logits are computed as: $z=g(y)=y^\top S^{-1}y$
The hidden representation is: $y=h(x)=x-\mu$ where $\mu,x\in\mathbb R^D$, $S\in\mathbb R^{D\times D}$.
Compute the derivatives $\partial f/\partial x$ using the chain rule. Provide the dimensions of every single partial derivative. Describe your steps in detail.
:::
:::steps
The three links: $1\times1$, $1\times D$, $D\times D$
$$
\frac{\partial f}{\partial z}=-\tfrac12e^{-z/2},\qquad\frac{\partial z}{\partial y}=y^\top\big(S^{-1}+S^{-\top}\big),\qquad\frac{\partial y}{\partial x}=I_D
$$
Multiply and put $y=x-\mu$ back
$$
\frac{\partial f}{\partial x}=-\tfrac12e^{-\frac12(x-\mu)^\top S^{-1}(x-\mu)}\,(x-\mu)^\top\big(S^{-1}+S^{-\top}\big)\in\mathbb R^{1\times D}
$$
:::
For symmetric $S$ (a covariance matrix) this is $-e^{-z/2}(x-\mu)^\top S^{-1}$.
:::

:::example Stationary points in one variable (2025 HW3 P6, 8 marks)
:::orig [2025 HW3 · Problem 6 ↗](pdfs/past/HW3-2025.pdf#page=7)
You are an AI researcher analyzing the loss surface of a neural network. The model's loss function over a single parameter space is given by: $f(x)=x^3+6x^2-3x-5$
This represents a simplified view of how loss changes as we adjust one critical hyperparameter during training.
Find the stationary points of this loss landscape and classify each one. Determine whether they represent:
• Local minima (stable training points where the model converges)
• Local maxima (unstable peaks to avoid)
• Saddle points (treacherous plateaus that slow down training)
:::
:::steps
Set the derivative to zero
$$
f'(x)=3x^2+12x-3=0\iff x^2+4x-1=0\iff x=-2\pm\sqrt5
$$
Second derivative at each
$$
f''(x)=6x+12:\qquad f''(-2+\sqrt5)=6\sqrt5>0,\qquad f''(-2-\sqrt5)=-6\sqrt5<0
$$
:::
Local **minimum** at $x=-2+\sqrt5\approx0.236$, local **maximum** at $x=-2-\sqrt5\approx-4.236$, no saddle. (2025 HW3 Problem 1 is the Taylor question of $\sin x+\cos x$ already worked above as PSet 8 P4.)
:::

---

## 5. Convexity and gradient descent (Notes 09)

### The problem

Gradient descent only finds a point where the ground is flat. If the loss has several valleys, it might stop in a bad one. **Convex** functions have one valley: every local minimum is global. So we want to recognise convexity, and then walk downhill efficiently.

:::exam Seen in
**F25 Part II Q9** (two SGD steps) · **F25 MCQ19** (SGD vs batch) · **2025 Quiz 4 Q2** (one GD step for linear regression) · **2025 Quiz 4 Q3** (prove an affine function is convex) · **2025 HW3 P7** (operations on convex sets) · **PSet 8 P6** (minimise a quadratic) · **P7** (sum/difference/product/max of convex) · **P8** (ridge gradient, convexity, closed form) · **P9** (SGD, cost per update, step-size range).
:::

:::def Convex combination, convex set
A **convex combination** of $x$ and $y$ is $\theta x+(1-\theta)y$ with $\theta\in[0,1]$: a point on the segment between them ($\theta=1$ gives $x$, $\theta=\tfrac12$ the midpoint). An **affine** combination allows any $\theta$: the whole line. A set is **convex** if it contains the segment between any two of its points (a disc, a half-plane, a line; not a ring).
:::

:::def Convex function
On a convex domain, for all $x,y$ and $\theta\in[0,1]$:
$$
f\big(\theta x+(1-\theta)y\big)\ \le\ \theta f(x)+(1-\theta)f(y)
$$
Left: the curve at the mixed point. Right: the chord at the same place. **The chord lies on or above the graph.** Concave: $-f$ is convex.
:::

:::example Check the definition with numbers: $f(x)=x^2$, $x=-1$, $y=3$, $\theta=0.25$
:::steps
Curve at the mixed point
$$
\theta x+(1-\theta)y=2,\qquad f(2)=4
$$
Chord at the same place
$$
0.25f(-1)+0.75f(3)=0.25+6.75=7\ \ge4\ \checkmark
$$
:::
:::

:::thm Why convexity matters
For convex $f$, **every local minimum is a global minimum**, and the set of minimisers is convex. (Last year's quiz calls the chord inequality above "Jensen's inequality". That form is in Notes 09 and is included; the version for expectations, Notes 12 slide 135, is not.)
:::

:::thm Three tests
$$
\text{(1) }f''(x)\ge0\ \forall x\qquad\text{(2) }\nabla^2f(x)\succeq0\ \forall x\qquad\text{(3) }f(y)\ge f(x)+\nabla f(x)^\top(y-x)\ \forall x,y
$$
(3) says the graph lies above every tangent plane. Strict versions ($>0$, $\succ0$) give strictly convex (a unique minimiser).
:::

:::thm Examples and closure rules
- Convex: affine $a^\top x+b$ (both convex and concave), $x^2$, $e^x$, $-\log x$, $|x|$, every norm, $\lVert Ax-b\rVert^2$ (Hessian $2A^\top A\succeq0$), quadratics with $Q\succeq0$.
- Kept by: non-negative weighted sums $\sum w_if_i$; composition with an affine map $f(Ax+b)$; pointwise maximum $\max(f,g)$.
- **Not** kept: $f-g$ ($0-x^2$), $fg$ ($x\cdot x^2=x^3$), composition with a non-affine map in general.
:::

:::example 2025 Quiz 4 Q3: an affine function is convex
:::orig [2025 Quiz 4 · Question 3 ↗](pdfs/past/Quiz-2025-4.pdf#page=2)
Using Jensen's inequality, $f(\theta x+(1-\theta)y)\le\theta f(x)+(1-\theta)f(y)$, prove that the linear function $f(x)=a^\top x+b$ is convex.
:::
:::steps
Substitute and split $b=\theta b+(1-\theta)b$
$$
a^\top\big(\theta x+(1-\theta)y\big)+b=\theta(a^\top x+b)+(1-\theta)(a^\top y+b)
$$
:::
Equality, so "$\le$" holds: convex (and by the same equality, concave).
:::

### 5.1 Gradient descent

:::def The optimisation problem and the algorithm
$$
\min_{x\in\mathbb R^n}f(x)\qquad\text{repeat:}\quad x_{k+1}=x_k-\gamma\,\nabla f(x_k)
$$
$\gamma>0$ is the **step size** (learning rate). Stop when $\lVert\nabla f\rVert$ is small or after a fixed number of iterations. Update all coordinates **simultaneously**.
:::

:::proof why a small step along $-\nabla f$ goes down
:::steps
First-order Taylor with $\delta=-\gamma\nabla f(x_k)$
$$
f(x_k-\gamma\nabla f)\approx f(x_k)-\gamma\,\nabla f^\top\nabla f=f(x_k)-\gamma\lVert\nabla f(x_k)\rVert^2<f(x_k)
$$
:::
Decrease is guaranteed only for small enough $\gamma$ (the approximation must hold).
:::

:::example Step size on $f(x)=x^2$: where "$\gamma<2/\lambda_{\max}$" comes from
:::steps
The update
$$
x_{k+1}=x_k-\gamma\cdot2x_k=(1-2\gamma)\,x_k\quad\Longrightarrow\quad x_k=(1-2\gamma)^kx_0
$$
Converges iff the factor has size below 1
$$
|1-2\gamma|<1\iff0<\gamma<1=\frac{2}{f''}
$$
:::
$\gamma=0.25$: halves each step. $\gamma=0.5$: lands on 0 in one step. $\gamma=1$: bounces $x_0,-x_0,\dots$ forever. $\gamma>1$: diverges. For a quadratic with Hessian $Q$ the same argument along each eigenvector gives $0<\gamma<2/\lambda_{\max}(Q)$.
:::

:::example PSet 8 P6 and P9(c): $f=\tfrac12x^\top Qx+c^\top x$, $Q=\begin{bmatrix}2&1\\1&4\end{bmatrix}$, $c=\begin{bmatrix}5\\3\end{bmatrix}$
:::orig [PSet 8 · Problem 6 ↗](pdfs/psets/PSet-08.pdf#page=1)
Let $f(x)=\tfrac12x^\top Qx+c^\top x$ with $Q=\begin{pmatrix}2&1\\1&4\end{pmatrix}$, $c=\begin{pmatrix}5\\3\end{pmatrix}$.
(a) Compute the Hessian of $f$ and its eigenvalues. Is $f$ convex?
(b) Find the minimizer $x^*$.
:::
:::steps
Convex: $\nabla^2f=Q$ with eigenvalues $3\pm\sqrt2>0$. Minimiser from $Qx+c=0$
$$
x^*=-Q^{-1}c=-\frac17\begin{bmatrix}4&-1\\-1&2\end{bmatrix}\begin{bmatrix}5\\3\end{bmatrix}=\begin{bmatrix}-17/7\\-1/7\end{bmatrix}
$$
:::
:::orig [PSet 8 · Problem 9 ↗](pdfs/psets/PSet-08.pdf#page=2)
(a) For a loss $\mathcal L(\theta)=\sum_{n=1}^N\mathcal L_n(\theta)$, write the stochastic gradient descent update with mini-batch size one.
(b) For a dataset of $N$ points in $D$ dimensions, compare the cost per update of batch gradient descent and of stochastic gradient descent.
(c) For the quadratic in Problem 6, gradient descent is $x_{k+1}=x_k-\gamma(Qx_k+c)$. Compute $x_1$ starting from $x_0=0$ with $\gamma=0.1$. For which values of $\gamma$ does the iteration converge?
:::
(a), (b): see the table in §5.3 below. (c):
:::steps
One GD step from $x_0=0$ with $\gamma=0.1$
$$
x_1=x_0-0.1(Qx_0+c)=\begin{bmatrix}-0.5\\-0.3\end{bmatrix}
$$
Convergence range
$$
0<\gamma<\frac{2}{3+\sqrt2}\approx0.453
$$
:::
:::

### 5.2 Gradient descent for linear regression

:::def The loss and its gradient
Model $h_\theta(x)=\theta^\top x$ (with $x_0=1$), data $(x_i,y_i)$, $i=1..n$:
$$
L(\theta)=\frac{1}{2n}\sum_{i=1}^n\big(h_\theta(x_i)-y_i\big)^2,\qquad\frac{\partial L}{\partial\theta_j}=\frac1n\sum_{i=1}^n\big(h_\theta(x_i)-y_i\big)x_{ij}
$$
Batch update: $\theta_j\leftarrow\theta_j-\alpha\,\frac1n\sum_i(h_\theta(x_i)-y_i)x_{ij}$ for every $j$ at once. In matrix form, $\nabla L=\tfrac1nX^\top(X\theta-y)$.
:::

**Why not the closed form $(X^\top X)^{-1}X^\top y$?** Inverting a $d\times d$ matrix costs about $d^3$ operations and needs all data in memory; GD needs only matrix–vector products and works for losses with no closed form (SVMs, neural networks).

:::example One step (2025 Quiz 4 Q2): $(x,y)=(2,5)$, $\theta_0=\theta_1=1$, $\alpha=0.1$
:::orig [2025 Quiz 4 · Question 2 ↗](pdfs/past/Quiz-2025-4.pdf#page=1)
This question assesses the batch gradient descent update rule for linear regression.
(a) [1 mark] Write down the update rule for a single parameter $\theta_j$ in a linear regression model.
(b) [4 marks] Consider a single data point $(x_1,y_1)=((2),5)$ for a model $h(x)=\theta_0+\theta_1x_1$. Given initial parameters $\theta_0=1$, $\theta_1=1$ and a learning rate $\alpha=0.1$, compute the updated values for $\theta_0$ and $\theta_1$ after one step of gradient descent.
:::
:::steps
(a) Update rule, with $x_{i0}=1$ for the intercept
$$
\theta_j\leftarrow\theta_j-\alpha\,\frac1n\sum_{i=1}^n\big(h(x_i)-y_i\big)x_{ij}
$$
(b) Error
$$
e=\theta_0+\theta_1\cdot2-5=-2
$$
Gradients ($n=1$) and the simultaneous update
$$
\frac{\partial L}{\partial\theta_0}=e=-2,\quad\frac{\partial L}{\partial\theta_1}=e\cdot2=-4\quad\Longrightarrow\quad\theta_0=1.2,\ \ \theta_1=1.4
$$
:::
:::

:::thm Ridge regression (PSet 8 P8)
:::orig [PSet 8 · Problem 8 ↗](pdfs/psets/PSet-08.pdf#page=2)
Let $X\in\mathbb{R}^{N\times D}$, $y\in\mathbb{R}^N$, and $\lambda>0$. Define the regularized least-squares loss $\mathcal L(\theta)=\tfrac1N\|y-X\theta\|^2+\lambda\|\theta\|^2$.
(a) Compute $\nabla\mathcal L(\theta)$.
(b) Show that $\mathcal L$ is convex.
(c) Write the gradient descent update for $\mathcal L$, and give the closed-form minimizer.
:::
$$
L(\theta)=\frac1N\lVert y-X\theta\rVert^2+\lambda\lVert\theta\rVert^2,\qquad\nabla L=\frac2NX^\top(X\theta-y)+2\lambda\theta,\qquad\nabla^2L=\frac2NX^\top X+2\lambda I\succ0
$$
Gradient descent: $\theta\leftarrow\theta-\gamma\nabla L(\theta)$. Setting $\nabla L=0$: $\theta^*=(X^\top X+N\lambda I)^{-1}X^\top y$. Strictly convex for $\lambda>0$.
:::

### 5.3 Stochastic and mini-batch gradient descent

:::def Three versions (loss $L=\sum_nL_n$, one term per data point)
| | uses per update | cost per update | path |
|---|---|---|---|
| batch GD | all $N$ points | $O(ND)$ | smooth |
| SGD | 1 random point | $O(D)$ | noisy, cheap |
| mini-batch | $B$ random points | $O(BD)$ | in between (the usual choice) |
SGD update: $\theta\leftarrow\theta-\gamma\nabla L_n(\theta)$ with $n$ random (or cycling). One **epoch** = one pass through the data. The noise averages out, and it can even help escape flat regions; it is not guaranteed to converge faster.
:::

:::example Two SGD steps (Fall 2025 final Q9)
:::orig [Fall 2025 final, Part II · Problem 9 ↗](pdfs/past/Final-2025-Part2.pdf#page=7)
Assume the MSE loss $L(w)=\frac1N\sum_{i=1}^N(y_i-x_i^\top w)^2$, with $N=4$ samples and $d=2$ features: $X=\begin{bmatrix}1&0\\0&1\\1&1\\2&1\end{bmatrix}$, $y=\begin{bmatrix}1\\2\\3\\4\end{bmatrix}$, $w^{(0)}=\begin{bmatrix}0\\0\end{bmatrix}$. Use SGD (batch size 1) with learning rate $\eta=0.1$ and the update $w\leftarrow w-\eta\,\frac{dL}{dw}$. Perform two SGD updates using samples in the order $i=4$ then $i=2$. Report $w^{(1)}$ and $w^{(2)}$.
:::
$L=\frac1N\sum(y_i-x_i^\top w)^2$, $N=4$, $\eta=0.1$, $w^{(0)}=0$, samples $x_4=(2,1),y_4=4$ then $x_2=(0,1),y_2=2$.
:::steps
Per-sample gradient, with $2/N=1/2$
$$
g_i=\tfrac12x_i\big(x_i^\top w-y_i\big)
$$
Sample 4: residual $-4$
$$
g_4=\tfrac12\begin{bmatrix}2\\1\end{bmatrix}(-4)=\begin{bmatrix}-4\\-2\end{bmatrix},\qquad w^{(1)}=-0.1\,g_4=\begin{bmatrix}0.4\\0.2\end{bmatrix}
$$
Sample 2: residual $0.2-2=-1.8$
$$
g_2=\begin{bmatrix}0\\-0.9\end{bmatrix},\qquad w^{(2)}=\begin{bmatrix}0.4\\0.2\end{bmatrix}-0.1\begin{bmatrix}0\\-0.9\end{bmatrix}=\begin{bmatrix}0.4\\0.29\end{bmatrix}
$$
:::
:::

:::warn Traps
SGD does **not** always converge faster (2025 MCQ). Convexity needs $\nabla^2f\succeq0$ **everywhere**, not at one point. $f-g$ and $fg$ of convex functions need not be convex.
:::

:::remember ★ Remember
Convex: chord above graph ⇔ $H\succeq0$ ⇔ above tangents; local min = global. GD: $x\leftarrow x-\gamma\nabla f$, works because $f$ drops by $\approx\gamma\lVert\nabla f\rVert^2$; quadratic converges iff $0<\gamma<2/\lambda_{\max}$. Batch $O(ND)$, SGD $O(D)$, mini-batch between.
:::

### Past papers on this section: convexity and gradient descent

:::question Fall 2025 final · MCQ 19 · SGD
:::orig Fall 2025 final, Part I, Q19
Compared to batch gradient descent, stochastic gradient descent: (a) Uses the full dataset per update (b) Introduces randomness in updates (c) Produces noisier trajectories (d) Always converges faster
:::
:::solution Answer: (b), (c)
SGD uses one random sample per update: cheap and noisy. "Always" makes (d) false: it is cheaper per step, not guaranteed faster to converge.
:::
:::

:::example Operations on convex sets (2025 HW3 P7, 8 marks)
:::orig [2025 HW3 · Problem 7 ↗](pdfs/past/HW3-2025.pdf#page=8)
A team at DeepMind is investigating the geometric properties of feasible regions in their optimization problems. They've encountered three controversial claims about convex sets.
Determine whether the following statements are TRUE or FALSE. Provide rigorous proofs or counterexamples.
(a) The Intersection Theorem: "The intersection of any two convex sets is convex."
(b) The Union Conjecture: "The union of any two convex sets is convex."
(c) The Difference Dilemma: "The difference of a convex set $A$ from another convex set $B$ is convex."
:::
**(a) TRUE.** Take $x,y\in A\cap B$ and $\theta\in[0,1]$. Both points are in $A$, which is convex, so $\theta x+(1-\theta)y\in A$. The same argument gives $\theta x+(1-\theta)y\in B$. So the point is in $A\cap B$.
**(b) FALSE.** $A=[0,1]$, $B=[2,3]$: the points $1$ and $2$ are in the union but their midpoint $1.5$ is not.
**(c) FALSE.** A unit disc minus a disc of radius $0.5$ at its centre is a ring: $(-0.8,0)$ and $(0.8,0)$ are in it, their midpoint $(0,0)$ is not.
:::

:::example Which operations keep convexity (PSet 8 P7)
:::orig [PSet 8 · Problem 7 ↗](pdfs/psets/PSet-08.pdf#page=1)
For each statement, decide whether it is true for convex functions $f,g:\mathbb{R}\to\mathbb{R}$. Prove it or give a counterexample.
(a) The sum $f+g$ is convex.
(b) The difference $f-g$ is convex.
(c) The product $fg$ is convex.
(d) The maximum $\max\{f,g\}$ is convex.
:::

Write $m=\theta x+(1-\theta)y$ for the mixed point, with $0\le\theta\le1$.

**(a) Sum — TRUE.** Add the two convexity inequalities:

:::steps
The two given facts
$$
f(m)\le\theta f(x)+(1-\theta)f(y)\qquad\qquad g(m)\le\theta g(x)+(1-\theta)g(y)
$$
Add them
$$
(f+g)(m)\le\theta\,(f+g)(x)+(1-\theta)\,(f+g)(y)
$$
:::

That is exactly the definition for $f+g$. (The same works for any non-negative weights.)

**(b) Difference — FALSE.** One counterexample is enough:

:::steps
Take two convex functions
$$
f(x)=0\qquad g(x)=x^2
$$
Their difference curves down
$$
f-g=-x^2,\qquad (-x^2)''=-2<0\quad\Longrightarrow\quad\text{concave, not convex}
$$
:::

**(c) Product — FALSE.**

:::steps
Both convex: a line and a parabola
$$
f(x)=x\qquad g(x)=x^2
$$
The product bends down for negative $x$
$$
fg=x^3,\qquad (x^3)''=6x<0\ \text{ for }x<0
$$
:::

**(d) Maximum — TRUE.** Let $h=\max\{f,g\}$. Each of $f,g$ is at most $h$ everywhere, so:

:::steps
Use convexity of $f$, then $f\le h$
$$
f(m)\le\theta f(x)+(1-\theta)f(y)\le\theta h(x)+(1-\theta)h(y)
$$
Same for $g$
$$
g(m)\le\theta h(x)+(1-\theta)h(y)
$$
So the larger of the two is also below that bound
$$
h(m)=\max\{f(m),g(m)\}\le\theta h(x)+(1-\theta)h(y)
$$
:::
:::

---

## 6. Convex optimisation (Notes 10)

### The problem

Many learning problems come with constraints (weights in a box, a classifier that must separate the data). We need a standard language for "minimise this subject to those", and to know when such a problem is easy (convex).

:::exam Seen in
**F25 MCQ20** (decision variables, constraints) · **F25 MCQ21** (QP convex iff $P\succeq0$) · the Notes 10 LP and constrained examples. Mostly MCQs and the vocabulary you need to state the SVM as a QP.
:::

:::def Optimisation problem and standard convex form
$$
\begin{aligned}
\min_{x}\ \ &f_0(x) &&\text{(objective)}\\
\text{s.t.}\ \ &f_i(x)\le0,\quad i=1,\dots,m &&(\text{each }f_i\text{ convex})\\
&h_j(x)=0,\quad j=1,\dots,p &&(\text{each }h_j\text{ affine})
\end{aligned}
$$
$x$ = **decision variables**. The **feasible set** $\mathcal C$ = all $x$ satisfying the constraints. It is convex: each $f_i(x)\le0$ is a convex sublevel set, each $h_j=0$ a flat hyperplane, and an intersection of convex sets is convex.
:::

**Picture.** Draw the contours of $f_0$ and shade $\mathcal C$. If the unconstrained minimum lies inside $\mathcal C$, that is $x^*$. Otherwise $x^*$ is where the **lowest contour just touches $\mathcal C$**. Convex $f_0$ and $\mathcal C$ rule out false valleys.

:::example Unconstrained and constrained (slide 4)
:::steps
Unconstrained: $f=(x-2)^2$, set $f'=2(x-2)=0$
$$
x^*=2,\qquad f(x^*)=0
$$
Constrained: $\min x_1^2+x_2^2$ s.t. $x_1+x_2=1$. Substitute $x_2=1-x_1$
$$
g(x_1)=x_1^2+(1-x_1)^2,\qquad g'=4x_1-2=0\ \Rightarrow\ x^*=\big(\tfrac12,\tfrac12\big)
$$
:::
The smallest circle centred at the origin that touches the line $x_1+x_2=1$ touches it at $(\tfrac12,\tfrac12)$.
:::

:::def Linear program (LP)
$$
\min_x\ c^\top x\quad\text{s.t.}\quad Gx\preceq h,\quad Ax=b
$$
Shapes: $c^\top$ is $1\times n$, $G$ is $m_{\text{ineq}}\times n$ (one row per inequality), $A$ is $m_{\text{eq}}\times n$; every matrix has $n$ columns, one per entry of $x$. The feasible set is a **polyhedron**. Level sets of $c^\top x$ are parallel lines; slide them in the $-c$ direction: the last point of $\mathcal C$ they touch is a **vertex**. So an LP optimum (if it exists) is at a vertex: check the corners.
:::

:::figs
d-cvx-lp|An LP's optimum sits at a vertex
:::

:::example LP from the slides: $\min\ 3x_1+5x_2$ s.t. $2x_1+x_2\le6$, $x_1+3x_2\le9$, $x\succeq0$
:::steps
Corners: axes intercepts and the crossing of the two lines ($2x_1+x_2=6$, $x_1+3x_2=9$ ⇒ $x_2=2.4$, $x_1=1.8$)
$$
(0,0),\quad(3,0),\quad(0,3),\quad(1.8,\ 2.4)
$$
Costs
$$
0,\qquad9,\qquad15,\qquad17.4
$$
:::
Minimum at $x^*=(0,0)$ (produce nothing); the maximum would be $(1.8,2.4)$.
:::

:::def Quadratic program (QP)
$$
\min_x\ \tfrac12x^\top Px+q^\top x+r\quad\text{s.t.}\quad Gx\preceq h,\quad Ax=b,\qquad P\in\mathbb S^n_+\ (P\succeq0)
$$
Convex **iff $P\succeq0$**: then the objective is a bowl with elliptical contours; a negative eigenvalue gives a saddle with no minimum. $x^*$ is the centre of the ellipses if feasible, otherwise on the boundary.
- **Least squares** $\lVert Ax-b\rVert^2$ is an unconstrained QP with $P=2A^\top A$.
- **Box-constrained least squares** adds $a\preceq x\preceq b$: when the box cuts off the unconstrained minimum, $x^*$ moves to the edge of the box where a contour just touches it.
- **Training an SVM is a convex QP** (next section).
:::

:::warn Traps
In $\min f_0(x)$ s.t. $x\in\mathcal C$: $f_0$ is the objective, **not** the feasible set; $\mathcal C$ encodes the constraints and is usually infinite. A QP's convexity depends only on $P$ (not on $q$, $r$, or $P$ being diagonal).
:::

:::remember ★ Remember
Convex problem = convex objective + convex inequality constraints + affine equality constraints. LP: linear objective, polyhedron, answer at a vertex. QP: quadratic objective with $P\succeq0$; least squares and the SVM are QPs.
:::

### Past papers on this section: convex optimisation

:::question Fall 2025 final · MCQ 20 · Anatomy of an optimisation problem
:::orig Fall 2025 final, Part I, Q20
In the formulation $\min_xf_0(x)$ subject to $x\in\mathcal C$: (a) $f_0(x)$ defines the feasible set (b) $x$ represents the decision variables (c) $\mathcal C$ encodes the constraints (d) $\mathcal C$ must be finite
:::
:::solution Answer: (b), (c)
$f_0$ is the objective; $\mathcal C$ is the feasible set given by the constraints and is usually infinite (a segment, a polyhedron).
:::
:::

:::question Fall 2025 final · MCQ 21 · Convex quadratic
:::orig Fall 2025 final, Part I, Q21
A quadratic objective $f(x)=\frac12x^\top Px+q^\top x+r$ is convex if: (a) $P$ is diagonal (b) $P$ is positive semi-definite (c) $q=0$ (d) $r\ge0$
:::
:::solution Answer: (b)
The Hessian is $P$ (taking $P$ symmetric); convex iff $P\succeq0$. The linear and constant terms never affect convexity; a diagonal $P$ with a negative entry is not convex.
:::
:::

---

## 7. Support vector machines (Notes 11)

### The problem

Two classes can be separated by a line in infinitely many ways (different methods all give some line). Which is best? The one that stays **as far as possible from both classes**: a new point slightly off the training data is still classified correctly. That is the **maximum-margin classifier**: choose the **fattest** separating street.

:::exam Seen in
**F25 Part II Q6** (state hard and soft primals) · **Q7** (hard SVM by hand) · **Q8** (feature map of $(x^\top z+1)^2$) · **F25 MCQ1–2, 22–25** · **2025 Quiz 5** (slacks and cost, kernel check, MCQs) · **2025 HW3 P9–P10** · **PSet 9 P1–P8** (hard SVM, breakdown, slacks, hinge GD, XOR kernel, kernel cost, RBF, choosing $C,\gamma$). The most-tested topic last year.
:::

:::figs
d-svm-street|The widest street between the classes; support vectors on its edges
:::

:::def Linear separability and a linear classifier
Data $(x_i,y_i)$ with labels $y_i\in\{-1,+1\}$ is **linearly separable** if some hyperplane $w^\top x+b=0$ has all $+1$ points on one side and all $-1$ points on the other. Classify by the sign of the score:
$$
\hat y=\operatorname{sign}\big(w^\top x+b\big)
$$
:::

:::note Background you need — The hyperplane $w^\top x+b=0$
$w$ is **normal** (perpendicular) to it: for two points on it, $w^\top(x_A-x_B)=0$. Moving along $w$ increases the score $w^\top x+b$; the plane splits space into the half-spaces $w^\top x+b>0$ and $<0$. Scaling $(w,b)$ by any $c>0$ gives the same plane.
:::

:::proof the distance from a point to the hyperplane
:::steps
Let $x_p$ be the foot of the perpendicular from $x_0$; then $x_0=x_p+t\,\tfrac{w}{\lVert w\rVert}$ for a signed distance $t$
$$
w^\top x_0+b=\underbrace{w^\top x_p+b}_{0}+t\,\frac{w^\top w}{\lVert w\rVert}=t\,\lVert w\rVert
$$
So
$$
\operatorname{dist}(x_0)=\frac{|w^\top x_0+b|}{\lVert w\rVert}
$$
:::
:::

:::proof the margin is $2/\lVert w\rVert$
:::steps
Fix the scale so the closest points (the **support vectors**) have score exactly $\pm1$
$$
w^\top x_++b=+1,\qquad w^\top x_-+b=-1\qquad(\text{the two margin planes})
$$
Subtract, then measure the gap along the unit normal $w/\lVert w\rVert$
$$
w^\top(x_+-x_-)=2\quad\Longrightarrow\quad\text{width}=\frac{w^\top(x_+-x_-)}{\lVert w\rVert}=\frac{2}{\lVert w\rVert}
$$
:::
Each side of the boundary gets $1/\lVert w\rVert$. Maximising $2/\lVert w\rVert$ is the same as minimising $\lVert w\rVert$, or (smooth, a QP) $\tfrac12\lVert w\rVert^2$.
:::

:::def Hard-margin SVM
$$
\min_{w,b}\ \tfrac12\lVert w\rVert^2\qquad\text{s.t.}\qquad y_i\big(w^\top x_i+b\big)\ge1,\quad i=1,\dots,n
$$
One constraint per point: "on the correct side, outside the street" ($y_i=+1$ needs score $\ge1$, $y_i=-1$ needs $\le-1$). Zero training error, hence **hard**. It is a convex QP.
:::

:::thm Support vectors and the dual (why kernels will work)
At the optimum, $w=\sum_i\alpha_iy_ix_i$ with $\alpha_i\ge0$ and $\sum_i\alpha_iy_i=0$, and $\alpha_i>0$ **only for support vectors** (points on the margin). So only the support vectors determine the boundary; deleting any other point changes nothing. The classifier becomes
$$
w^\top x+b=\sum_i\alpha_iy_i\,x_i^\top x+b
$$
— it uses the data **only through inner products** $x_i^\top x$ (and the dual problem likewise only needs $x_i^\top x_j$).
:::

:::figs
d-f25-svm|Last year's exam: the street between (2,4) and (4,6)
:::

:::example Hard SVM by hand (Fall 2025 final, Part II Q7)
:::orig [Fall 2025 final, Part II · Problem 7 ↗](pdfs/past/Final-2025-Part2.pdf#page=6)
Consider the following 2D dataset with two classes where each point is labeled either $+1$ or $-1$: Class $-1$: $(1,1),(2,2),(2,4),(1,3)$. Class $+1$: $(4,6),(6,7),(7,6)$.
(a) Plot the dataset on the $x_1$–$x_2$ plane (using different marking symbols) for the two classes. Using the plot and the geometric interpretation of maximum-margin separation, identify the support vectors (the closest points to the separating hyperplane from each class).
(b) Find the weight vector $w$ and bias parameter $\theta$ for the decision boundary $w^\top x-\theta=0$ that maximizes the classification margin. Also compute the classification margin.
:::
Class −1: $(1,1),(2,2),(2,4),(1,3)$; class +1: $(4,6),(6,7),(7,6)$; boundary written $w^\top x-\theta=0$.
:::steps
Plot; the closest cross-class pair are the support vectors
$$
x_-=(2,4),\qquad x_+=(4,6),\qquad x_+-x_-=(2,2)
$$
With two support vectors, $w$ is parallel to their difference, and both sit on the margins
$$
w=\alpha\begin{bmatrix}2\\2\end{bmatrix},\qquad w^\top x_+-\theta=1,\qquad w^\top x_--\theta=-1
$$
Subtract the margin equations
$$
w^\top(x_+-x_-)=2\ \Longrightarrow\ 8\alpha=2\ \Longrightarrow\ \alpha=\tfrac14,\quad w=\begin{bmatrix}1/2\\1/2\end{bmatrix}
$$
Bias from $x_+$
$$
\tfrac12(4)+\tfrac12(6)-\theta=1\ \Longrightarrow\ \theta=4
$$
Check all points: class −1 scores $-3,-2,-1,-2$ (all $\le-1$), class +1 scores $1,\ 2.5,\ 2.5$ (all $\ge1$) ✓
:::
:::result
$$
\boxed{\ x_1+x_2=8,\qquad\text{margin width }\frac{2}{\lVert w\rVert}=\frac{2}{1/\sqrt2}=2\sqrt2\approx2.83\ }
$$
:::
:::

:::warn When the hard SVM breaks (slide 15)
One mislabelled or noisy point can make the data **non-separable**: the constraints have no solution (infeasible). Even if still separable, one outlier near the boundary can tilt it and shrink the margin: the hard SVM **overfits**.
:::

:::def Soft-margin SVM
First idea (candidate 1): minimise $\tfrac12\lVert w\rVert^2+C\cdot\#\text{errors}$. Rejected: the error count is not a QP and ignores **how far** a point is on the wrong side. Candidate 2: give each point a **slack** $\xi_i\ge0$ that measures its violation:
$$
\min_{w,b,\xi}\ \tfrac12\lVert w\rVert^2+C\sum_{i=1}^n\xi_i\qquad\text{s.t.}\qquad y_i\big(w^\top x_i+b\big)\ge1-\xi_i,\quad\xi_i\ge0
$$
:::

:::figs
d-svm-slack|Slack: zero outside the street, between 0 and 1 inside it, above 1 when misclassified
:::

:::thm Reading slacks and $C$
- Smallest allowed slack: $\xi_i=\max\big(0,\ 1-y_i(w^\top x_i+b)\big)$.
- $\xi_i=0$: on or outside its margin. $0<\xi_i\le1$: inside the street, still correct. $\xi_i>1$: misclassified.
- **Large $C$:** violations are expensive → narrow margin, few violations, approaches the hard SVM, may overfit. **Small $C$:** wide margin, tolerates violations, smoother. Choose $C$ by cross-validation.
:::

:::proof the hinge-loss form
:::steps
For fixed $(w,b)$ the best slack is the smallest allowed one
$$
\xi_i=\max\big(0,\ 1-y_i(w^\top x_i+b)\big)
$$
Substitute it into the objective: an unconstrained problem
$$
\min_{w,b}\ \underbrace{\tfrac12\lVert w\rVert^2}_{\text{L2 regulariser}}+C\sum_i\underbrace{\max\big(0,\ 1-y_i(w^\top x_i+b)\big)}_{\text{hinge loss}}
$$
:::
The **hinge loss** is 0 for points safely on the right side and grows linearly with the violation; it is a convex upper bound of the 0/1 loss and also charges correct points that are inside the street. The $\tfrac12\lVert w\rVert^2$ term is exactly ridge's L2 penalty.
:::

:::example Training the soft SVM by gradient descent (PSet 9 P4)
:::orig [PSet 9 · Problem 4 ↗](pdfs/psets/PSet-09-with-Solutions.pdf#page=4)
**(Training a soft SVM by gradient descent)** The soft SVM can be rewritten as the unconstrained problem
$$\text{minimise}\quad J(w,\theta)=\|w\|^2+C\sum_{i=1}^n\max\big(0,\,1-y_i(w^\top x_i-\theta)\big).$$
(a) For one training point, the hinge loss is $\ell_i=\max(0,1-y_i(w^\top x_i-\theta))$. Find $\nabla_w\ell_i$ and $\partial\ell_i/\partial\theta$ when $y_i(w^\top x_i-\theta)<1$ and when $y_i(w^\top x_i-\theta)>1$. Write the gradient of $J$ with respect to $w$ and $\theta$.
(b) Take two training points, $x_1=[1\ \ 2]^\top$ with $y_1=+1$ and $x_2=[2\ \ 0]^\top$ with $y_2=-1$, and use $C=1$. Starting from $w=0$, $\theta=0$, carry out two gradient descent steps with step size $\eta=0.1$. Record $w$, $\theta$ and $J$ after each step.
(c) The 0/1 loss version, $\|w\|^2+C$ (number of misclassified points), cannot be minimised this way. Explain why, in terms of its gradient.
:::
**The idea.** Give each point a score and ask one question: is it safely on its own side? If yes, ignore it. If no, let it push $w$.

**(a) The gradient, in three plain facts.**

:::steps
1 — Score and **margin** of a point ($y$ is its label)
$$
f(x)=w^\top x-\theta,\qquad m=y\cdot f(x)
$$
2 — Its hinge loss is $\max(0,\,1-m)$. If $m>1$ the loss is 0 and flat, so the point does nothing
$$
m>1:\qquad\nabla_w\ell=\begin{bmatrix}0\\0\end{bmatrix},\qquad\frac{\partial\ell}{\partial\theta}=0
$$
3 — If $m<1$ the point is **active**: the loss is $1-y\,w^\top x+y\,\theta$, so differentiate that
$$
m<1:\qquad\nabla_w\ell=-y\,x,\qquad\frac{\partial\ell}{\partial\theta}=y
$$
Add up: $2w$ comes from $\lVert w\rVert^2$, and only the active points contribute the rest
$$
\nabla_wJ=2w-C\sum_{\text{active}}y\,x,\qquad\frac{\partial J}{\partial\theta}=C\sum_{\text{active}}y
$$
:::

In words: gradient descent subtracts the gradient, so each active point **pushes $w$ by a bit of $+y\,x$** (times $\eta C$). A $+1$ point pulls $w$ towards itself, a $-1$ point pushes $w$ away. The $2w$ term shrinks $w$ a little.

**(b) Two steps.** The pushes $y\,x$ never change, so work them out once ($C=1$, $\eta=0.1$):

:::steps
Push from point 1, push from point 2, and their sum
$$
(+1)\begin{bmatrix}1\\2\end{bmatrix}=\begin{bmatrix}1\\2\end{bmatrix},\qquad(-1)\begin{bmatrix}2\\0\end{bmatrix}=\begin{bmatrix}-2\\0\end{bmatrix},\qquad\text{sum}=\begin{bmatrix}-1\\2\end{bmatrix}
$$
:::

**Start: $w=(0,0)$, $\theta=0$.** Both margins are 0, so each point has loss 1 and $J=0+1+1=2$.

**Step 1**

:::steps
Margins
$$
m_1=(+1)(0)=0,\qquad m_2=(-1)(0)=0
$$
Which are active? Both, because $0<1$. Gradient: $2w$ minus the sum of the pushes
$$
\nabla_wJ=2\begin{bmatrix}0\\0\end{bmatrix}-\begin{bmatrix}-1\\2\end{bmatrix}=\begin{bmatrix}1\\-2\end{bmatrix},\qquad\frac{\partial J}{\partial\theta}=(+1)+(-1)=0
$$
Update: new = old $-\ \eta\,\times$ gradient ($\theta$ stays 0)
$$
w=\begin{bmatrix}0\\0\end{bmatrix}-0.1\begin{bmatrix}1\\-2\end{bmatrix}=\begin{bmatrix}-0.1\\0.2\end{bmatrix},\qquad\theta=0
$$
New margins, which give the new $J$ and are also the starting margins of step 2
$$
\begin{aligned}m_1&=(+1)\big(-0.1(1)+0.2(2)\big)=0.3\\m_2&=(-1)\big(-0.1(2)+0.2(0)\big)=0.2\end{aligned}
$$
New $J$: $\lVert w\rVert^2$, plus $1-m$ for each active point
$$
J=\underbrace{0.01+0.04}_{\lVert w\rVert^2}+\underbrace{(1-0.3)}_{\text{point 1}}+\underbrace{(1-0.2)}_{\text{point 2}}=0.05+0.7+0.8=1.55
$$
:::

**Step 2**

:::steps
Margins (from above)
$$
m_1=0.3,\qquad m_2=0.2
$$
Which are active? Both again, because $0.3<1$ and $0.2<1$. Gradient: the pushes are the same, but $2w$ is no longer zero
$$
\nabla_wJ=2\begin{bmatrix}-0.1\\0.2\end{bmatrix}-\begin{bmatrix}-1\\2\end{bmatrix}=\begin{bmatrix}-0.2+1\\0.4-2\end{bmatrix}=\begin{bmatrix}0.8\\-1.6\end{bmatrix},\qquad\frac{\partial J}{\partial\theta}=0
$$
Update
$$
w=\begin{bmatrix}-0.1\\0.2\end{bmatrix}-0.1\begin{bmatrix}0.8\\-1.6\end{bmatrix}=\begin{bmatrix}-0.18\\0.36\end{bmatrix},\qquad\theta=0
$$
New margins
$$
\begin{aligned}m_1&=(+1)\big(-0.18(1)+0.36(2)\big)=0.54\\m_2&=(-1)\big(-0.18(2)+0.36(0)\big)=0.36\end{aligned}
$$
New $J$
$$
J=\underbrace{0.0324+0.1296}_{\lVert w\rVert^2}+(1-0.54)+(1-0.36)=0.162+0.46+0.64=1.262
$$
:::

:::result
$$
\boxed{\,w:\ (0,0)\to(-0.1,\ 0.2)\to(-0.18,\ 0.36),\qquad\theta=0,\qquad J:\ 2\to1.55\to1.262\,}
$$
:::

Both margins keep growing ($0\to0.3\to0.54$ and $0\to0.2\to0.36$) and $J$ keeps falling: it is working. Once a point's margin passes 1, it stops being active and stops pushing.

**(c)** The number of mistakes only jumps between whole numbers. Nudge $w$ slightly and the count usually does not change, so its gradient is 0 almost everywhere (and undefined at the jumps): gradient descent gets no direction. The hinge has a slope for every point with $m<1$.
:::

:::example Slacks and cost (2025 Quiz 5 Q1)
:::orig [2025 Quiz 5 · Question 1 ↗](pdfs/past/Quiz-2025-5.pdf#page=3)
Consider Soft SVM objective:
$$\min\ \frac12\|w\|^2+C\sum_i\xi_i\qquad\text{subject to}\qquad y_i(w^\top x_i+b)\ge1-\xi_i,\quad\xi_i\ge0$$
Given data points $x_1=(0,0)$, $y_1=+1$, and $x_2=(2,0)$, $y_2=-1$.
(a) Show that no perfectly separating linear classifier exists with margin 1.
(b) Compute minimal slack $\xi_1$ and $\xi_2$ for classifier $w=(1,0)$, $b=-0.5$.
(c) For $C=10$ compute the cost.
:::
$x_1=(0,0)$ with $y=+1$, $x_2=(2,0)$ with $y=-1$; classifier $w=(1,0)$, $b=-0.5$, $C=10$.
:::steps
Margins $y_i(w^\top x_i+b)$
$$
1\cdot(0-0.5)=-0.5,\qquad-1\cdot(2-0.5)=-1.5
$$
Slacks
$$
\xi_1=1-(-0.5)=1.5,\qquad\xi_2=1-(-1.5)=2.5\quad(\text{both}>1:\text{ both misclassified})
$$
Cost
$$
\tfrac12\lVert w\rVert^2+C(\xi_1+\xi_2)=0.5+10(4)=40.5
$$
:::
(The quiz's part (a) claims no separator with margin 1 exists; that is false, since $w=(-1,0)$, $b=1$ works. See the past-paper page.)
:::

### 7.1 The kernel trick

:::figs
d-svm-lift|Lift 1-D data with x ↦ (x, x²): a line now separates it
:::

**The idea.** Data that no line separates can become separable after mapping to more features, e.g. $x\mapsto(x,x^2)$ in 1-D, or adding $x_1x_2$ for an XOR pattern. A linear boundary in the feature space is a **curved** boundary in the original space. The cost: high-dimensional features are expensive (or infinite).

:::def Kernel
A kernel computes the feature-space inner product directly from the original vectors:
$$
K(x,z)=\phi(x)^\top\phi(z)
$$
Because the SVM needs only inner products (dual + decision rule), replace every $x_i^\top x_j$ with $K(x_i,x_j)$:
$$
\hat y=\operatorname{sign}\Big(\sum_{i\in\text{SV}}\alpha_iy_iK(x_i,x)+b\Big)
$$
We never build $\phi$; we store only the support vectors and their weights.
:::

:::thm Common kernels
- Linear: $K=x^\top z$.
- Polynomial: $K=(x^\top z+1)^p$ — an explicit finite feature map of all monomials of degree $\le p$: in $\mathbb R^2$ the dimension is $\binom{2+p}{p}=\frac{(p+1)(p+2)}{2}$ (6 for $p=2$); in $\mathbb R^d$, $\binom{d+p}{p}$. Computing $K$ costs $O(d)$, building $\phi$ costs $O(d^p)$.
- Gaussian/RBF: $K=\exp(-\gamma\lVert x-z\rVert^2)\in(0,1]$, equal to 1 when $x=z$: a **similarity**. Infinite-dimensional features. Large $\gamma$ → very local, wiggly boundary (overfit); small $\gamma$ → smooth.
:::

:::example Feature map of $(x^\top z+1)^2$ in $\mathbb R^2$ (Fall 2025 Q8, 2025 Quiz 5 Q2)
:::orig [Fall 2025 final, Part II · Problem 8 ↗](pdfs/past/Final-2025-Part2.pdf#page=7)
Let $x=[x_1,x_2]^\top\in\mathbb R^2$ and consider the polynomial kernel $k(x,z)=(x^\top z+1)^2$.
(a) Construct an explicit feature map $\phi:\mathbb R^2\to\mathbb R^6$ such that $k(x,z)=\phi(x)^\top\phi(z)$.
(b) State the dimension of the corresponding feature space for $(x^\top z+1)^p$ in $\mathbb R^2$ (general $p$).
:::
:::steps
Expand
$$
(x_1z_1+x_2z_2+1)^2=x_1^2z_1^2+x_2^2z_2^2+2x_1x_2z_1z_2+2x_1z_1+2x_2z_2+1
$$
Write each term as (a function of $x$) × (the same function of $z$)
$$
\phi(x)=\begin{bmatrix}x_1^2&\sqrt2\,x_1x_2&x_2^2&\sqrt2\,x_1&\sqrt2\,x_2&1\end{bmatrix}^\top\in\mathbb R^6
$$
:::
F25 Q8(b): for general $p$ the features are all monomials of degree $\le p$ in two variables, so the dimension is $\binom{p+2}{2}=\tfrac{(p+1)(p+2)}2$ (for $p=2$: 6 ✓).
:::orig [2025 Quiz 5 · Question 2 ↗](pdfs/past/Quiz-2025-5.pdf#page=3)
Consider the polynomial kernel of degree 2 defined as $K(x,z)=(1+x^\top z)^2$, for input vectors $x,z\in\mathbb{R}^2$.
(a) Derive an explicit feature mapping $\phi(x)$ such that $K(x,z)=\phi(x)^\top\phi(z)$.
(b) For $x=(1,2)^\top$ and $z=(2,1)^\top$, compute $K(x,z)$ directly from the kernel definition.
(c) Using your mapping $\phi(\cdot)$ from part (a), compute $\phi(x)^\top\phi(z)$ for the same $x$ and $z$, and verify that it matches the result from part (b).
:::
(a) is the same $\phi$ as above.
:::steps
(b), (c) Check with $x=(1,2)$, $z=(2,1)$: directly $x^\top z=4$, $K=25$; through the features
$$
\phi(x)^\top\phi(z)=1\cdot4+(2\sqrt2)(2\sqrt2)+4\cdot1+(\sqrt2)(2\sqrt2)+(2\sqrt2)(\sqrt2)+1=4+8+4+4+4+1=25\ \checkmark
$$
:::
:::

:::example The XOR pattern with a polynomial kernel (PSet 9 P5)
:::orig [PSet 9 · Problem 5 ↗](pdfs/psets/PSet-09-with-Solutions.pdf#page=4)
**(A kernel SVM for an "XOR" pattern)** A machine-monitoring system reads two sensors, each measuring deviation from its normal value. A fault ($y=+1$) occurs when both deviate in the same direction; otherwise the machine is fine ($y=-1$). The training data are
$$\begin{aligned}x_1&=\begin{pmatrix}1\\1\end{pmatrix},&x_2&=\begin{pmatrix}-1\\-1\end{pmatrix}&&(y=+1),\\x_3&=\begin{pmatrix}1\\-1\end{pmatrix},&x_4&=\begin{pmatrix}-1\\1\end{pmatrix}&&(y=-1).\end{aligned}$$
An SVM with the polynomial kernel $K(x,z)=(1+x^\top z)^2$ is trained on these data. All four points are support vectors, with $\alpha_i=1/8$ for every $i$, and $\theta=0$.
(a) Sketch the data and explain why no linear classifier can separate them.
(b) Compute the $4\times4$ Gram matrix with entries $K(x_i,x_j)$.
(c) Use the Gram matrix to evaluate $f(x_j)=\sum_i\alpha_iy_iK(x_i,x_j)-\theta$ at each training point. Where do the training points lie relative to the plus and minus planes?
(d) Expand $f(x)$ for a general $x=[x^{(1)}\ x^{(2)}]^\top$ and simplify it. (Hint: write $a=x^{(1)}+x^{(2)}$ and $b=x^{(1)}-x^{(2)}$.) Describe the decision boundary, and classify the new readings $[2\ \ 0.5]^\top$ and $[-3\ \ 0.2]^\top$.
:::
Faults $(1,1),(-1,-1)$ with $y=+1$; healthy $(1,-1),(-1,1)$ with $y=-1$. No line separates them (each pair's segment passes through the centre). With $K=(1+x^\top z)^2$, all four points are support vectors, $\alpha_i=\tfrac18$, $\theta=0$.
:::steps
Gram matrix: $x_i^\top x_i=2\Rightarrow9$; opposite corners $x^\top z=-2\Rightarrow1$; neighbours $x^\top z=0\Rightarrow1$
$$
K=\begin{bmatrix}9&1&1&1\\1&9&1&1\\1&1&9&1\\1&1&1&9\end{bmatrix}
$$
Scores on the training points, $f(x_j)=\sum_i\alpha_iy_iK(x_i,x_j)$
$$
f(x_1)=\tfrac18(9+1-1-1)=1,\quad f(x_2)=1,\quad f(x_3)=f(x_4)=-1\quad(\text{all on their margin planes})
$$
For a general $x$, with $a=x^{(1)}+x^{(2)}$, $b=x^{(1)}-x^{(2)}$
$$
f(x)=\tfrac18\big[(1+a)^2+(1-a)^2-(1+b)^2-(1-b)^2\big]=x^{(1)}x^{(2)}
$$
:::
Boundary $x^{(1)}x^{(2)}=0$: the two axes. $(2,0.5)$: $f=1>0$, fault; $(-3,0.2)$: $f=-0.6<0$, healthy.
:::

:::example What the kernel saves (PSet 9 P6)
:::orig [PSet 9 · Problem 6 ↗](pdfs/psets/PSet-09-with-Solutions.pdf#page=5)
**(What the kernel trick saves)** For $d=2$ the quadratic kernel $K(x,z)=(1+x^\top z)^2$ equals $\phi(x)^\top\phi(z)$ with
$$\phi(x)=\big[\,1\ \ (x^{(1)})^2\ \ \sqrt2\,x^{(1)}x^{(2)}\ \ (x^{(2)})^2\ \ \sqrt2\,x^{(1)}\ \ \sqrt2\,x^{(2)}\,\big]^\top.$$
(a) For $x=[1\ \ 2]^\top$ and $z=[3\ \ {-1}]^\top$, compute $K(x,z)$ in two ways: directly from the formula, and by forming $\phi(x)$ and $\phi(z)$ and taking their inner product. Which way is less work?
(b) A digit classifier works on $28\times28$ grayscale images, so $x\in\mathbb{R}^{784}$. For the cubic kernel $(1+x^\top z)^3$, the matching feature vectors $\phi(x)$ have about 81 million entries. Roughly how many multiplications does one inner product $\phi(x)^\top\phi(z)$ take, compared with computing $(1+x^\top z)^3$ directly? In one or two sentences, explain what the kernel trick lets the SVM do.
(c) Training needs the kernel value for every pair of training points. If the number of training images doubles, by what factor does the number of kernel values grow? What does this suggest about kernel SVMs on very large datasets?
:::
- $x=(1,2)$, $z=(3,-1)$: directly $x^\top z=1$, $K=(1+1)^2=4$ (2 multiplications); through the 6 features it is 6 products. For images in $\mathbb R^{784}$ with the cubic kernel, $\phi$ has about 81 million entries, but $K$ needs about 784 multiplications.
- Training needs $K$ for every pair: doubling the data multiplies the kernel values by about 4 ($n^2$ growth), so kernel SVMs are slow on huge datasets.
:::

:::example The RBF kernel as similarity (PSet 9 P7)
:::orig [PSet 9 · Problem 7 ↗](pdfs/psets/PSet-09-with-Solutions.pdf#page=6)
**(The Gaussian kernel as a similarity score)** The Gaussian (radial basis function) kernel is $K(x,z)=\exp\big(-\|x-z\|^2/\sigma^2\big)=\exp\big(-\gamma\|x-z\|^2\big)$. Consider three training points $x_1=[0\ \ 0]^\top$, $x_2=[1\ \ 0]^\top$, $x_3=[3\ \ 0]^\top$.
(a) With $\gamma=1$, compute $K(x_1,x_1)$, $K(x_1,x_2)$ and $K(x_1,x_3)$. Explain why $K$ behaves like a similarity score between 0 and 1.
(b) What happens to $K(x_1,x_2)$ when $\gamma$ is very small (say 0.01) and when it is very large (say 100)? In each case, does the SVM see the training points as all alike or all unrelated, and is it more likely to underfit or overfit?
(c) The classifier is $f(x)=\sum_i\alpha_iy_iK(x_i,x)-\theta$. With a very large $\gamma$, what is $f(x)$ at a point far from every training point? What does this say about how the classifier behaves on new data?
:::
- **(a)** $\gamma=1$: $K(x_1,x_1)=e^0=1$, $K(x_1,x_2)=e^{-1}\approx0.368$, $K(x_1,x_3)=e^{-9}\approx0.0001$. Identical points give 1 and the value decays to 0 with distance: a similarity score.
- **(b)** $\gamma=0.01$: $K(x_1,x_2)=e^{-0.01}\approx0.99$, all points look alike, very smooth boundary, underfit. $\gamma=100$: $e^{-100}\approx0$, all points look unrelated, boundary wraps around single points, overfit.
- **(c)** Far from every training point all $K\approx0$, so $f(x)\approx-\theta$: the same answer everywhere. It memorised the data and does not generalise.
- Another value, $\gamma=0.5$: $K\big((1,0),(0,0)\big)=e^{-0.5\cdot1}\approx0.61$; identical points give 1; far points give nearly 0. Large $\gamma$ makes similarity die off fast (wiggly boundary, overfit); choose $C$ and $\gamma$ by validation (PSet 9 P8).
:::

:::warn Traps
Maximising the margin = minimising $\lVert w\rVert$ **and** $\lVert w\rVert^2$. Support vectors are the **closest** points. $C$ controls the margin/violation trade-off and the violation penalty, not the number of support vectors "directly". A kernel is an inner product, not a distance or a probability. Polynomial = finite expansion; RBF = infinite.
:::

:::remember ★ Remember
Distance $|w^\top x+b|/\lVert w\rVert$; margin $2/\lVert w\rVert$. Hard: $\min\tfrac12\lVert w\rVert^2$ s.t. $y_i(w^\top x_i+b)\ge1$. Soft: add $C\sum\xi_i$, constraints $\ge1-\xi_i$ ⇔ hinge loss + L2. Only support vectors matter; only inner products are needed ⇒ kernels.
:::

### Past papers on this section: SVM

:::question Fall 2025 final · MCQ 1 · Kernel function
:::orig Fall 2025 final, Part I, Q1
A kernel function $K(x_i,x_j)$ represents: (a) Euclidean distance (b) Inner product in feature space (c) $\phi(x_i)^\top\phi(x_j)$ (d) A probability measure
:::
:::solution Answer: (b), (c)
A kernel is defined as $K(x_i,x_j)=\phi(x_i)^\top\phi(x_j)$, an inner product in the feature space. It is not a distance (RBF uses a distance inside, but its value is a similarity) and not a probability measure.
:::
:::

:::question Fall 2025 final · MCQ 2 · Polynomial kernel
:::orig Fall 2025 final, Part I, Q2
The polynomial kernel corresponds to: (a) Infinite-dimensional mapping (b) Explicit polynomial feature expansion (c) Higher-degree feature interactions (d) Linear classification
:::
:::solution Answer: (b), (c)
$(x^\top z+1)^p$ expands into a **finite** list of monomials of degree $\le p$ (6 of them for $p=2$ in $\mathbb R^2$), which include products like $x_1x_2$: interactions. Infinite-dimensional is the RBF kernel. The boundary it gives is non-linear in the input space, so (d) is not what it "corresponds to".
:::
:::

:::question Fall 2025 final · MCQ 22–25 · SVM
:::orig Fall 2025 final, Part I, Q22–Q25
**Q22.** The key idea behind Support Vector Machines is to: (a) Minimize classification error only (b) Maximize the classification margin (c) Choose the fattest separating hyperplane (d) Fit all points exactly
**Q23.** Support vectors are the data points that: (a) Are farthest from the decision boundary (b) Lie closest to the separating hyperplane (c) Determine the position of the hyperplane (d) Can be removed without affecting the classifier
**Q24.** Maximizing the margin in Hard SVM is equivalent to: (a) Maximizing $\lVert w\rVert$ (b) Minimizing $\lVert w\rVert$ (c) Minimizing $\lVert w\rVert^2$ (d) Maximizing classification accuracy
**Q25.** The parameter $C$ in Soft SVM controls: (a) Kernel complexity (b) Trade-off between margin and misclassification (c) Penalty for violating constraints (d) Number of support vectors directly
:::
:::solution Answers: Q22 (b), (c) · Q23 (b), (c) · Q24 (b), (c) · Q25 (b), (c)
- **Q22.** "Fat separator, maximise the margin" is the slide's own phrase. It does not fit all points (soft SVM allows errors).
- **Q23.** Support vectors sit on the margin, closest to the boundary, and they alone determine it; removing a non-support vector changes nothing, removing a support vector can.
- **Q24.** Margin $=2/\lVert w\rVert$, so maximising it means minimising $\lVert w\rVert$, equivalently $\lVert w\rVert^2$ (same minimiser, smooth). Accuracy on training data is already 100% for a hard SVM.
- **Q25.** $C$ multiplies $\sum\xi_i$: it is the penalty for violations and sets the margin/violation trade-off. It affects the number of support vectors only indirectly.
:::
:::

:::example State the hard and soft SVM (Fall 2025 final, Part II Q6)
:::orig [Fall 2025 final, Part II · Problem 6 (2 pts) ↗](pdfs/past/Final-2025-Part2.pdf#page=5)
State the Hard-SVM and Soft-SVM primal problems. In one sentence each, explain: (i) when the hard-margin formulation can fail, and (ii) what role the slack variables $\{\xi_i\}$ and parameter $C$ play in soft-margin SVM.
:::

The official solution left this blank; here is a full-marks answer.

:::steps
Hard SVM
$$
\min_{w,b}\ \tfrac12\lVert w\rVert^2\quad\text{subject to}\quad y_i(w^\top x_i+b)\ge1,\quad i=1,\dots,n
$$
Soft SVM
$$
\min_{w,b,\xi}\ \tfrac12\lVert w\rVert^2+C\sum_{i=1}^n\xi_i\quad\text{subject to}\quad y_i(w^\top x_i+b)\ge1-\xi_i,\quad\xi_i\ge0
$$
:::

- **(i)** The hard SVM fails when the training data are not linearly separable (for example one noisy or mislabelled point): the constraints have no solution, and even a single outlier near the boundary can shrink the margin and overfit.
- **(ii)** Each slack $\xi_i$ measures how far point $i$ violates its margin ($0<\xi_i\le1$ inside the street, $\xi_i>1$ misclassified), and $C$ sets the price of violations: large $C$ approaches the hard SVM with a narrow margin, small $C$ tolerates violations for a wider margin.
:::

:::example Four quick MCQs (2025 Quiz 5 Q3)
:::orig [2025 Quiz 5 · Question 3 (MCQs) ↗](pdfs/past/Quiz-2025-5.pdf#page=4)
Multiple options can be correct.
MCQ1: Hard SVM fails when: (a) Data is normalized (b) The margin becomes too large (c) Data is not linearly separable due to noise or outliers (d) Number of features is small
MCQ2: Gaussian (RBF) kernel corresponds to mapping into: (a) 2D space (b) Finite polynomial space (c) Infinite-dimensional space (d) 1D space only
MCQ3: The decision function for SVM is: (a) $y=w+x$ (b) $y=\operatorname{sign}(w^\top x+b)$ (c) $y=x^\top x$ (d) $y=\operatorname{hinge}(x)$
MCQ4: Which of the following interpretations of the SVM weight vector $w$ is correct? (a) Magnitude of $w$ controls number of support vectors (b) $w$ determines bias adjustment (c) $w$ determines the orientation (normal vector) of the separating hyperplane (d) magnitude of $w$ determines the classification margin
:::
:::solution Answers: MCQ1 (c) · MCQ2 (c) · MCQ3 (b) · MCQ4 (c), (d)
Infeasible when not separable; RBF is infinite-dimensional; classify by the sign of the affine score; $w$ is the normal (orientation) and $2/\lVert w\rVert$ is the margin.
:::
:::

:::example Hard SVM for a spam filter (PSet 9 P1)
:::orig [PSet 9 · Problem 1 ↗](pdfs/psets/PSet-09-with-Solutions.pdf#page=1)
**(Hard SVM for a spam filter)** A spam filter describes each email by $x=[x^{(1)}\ x^{(2)}]^\top$, where $x^{(1)}$ is a scaled count of suspicious links and $x^{(2)}$ a scaled count of words like "free" or "winner". Spam is labelled $y=+1$ and legitimate email $y=-1$.

| Email | $x^{(1)}$ | $x^{(2)}$ | $y$ |
|---|---|---|---|
| 1 | 2 | 2 | +1 |
| 2 | 2 | 3 | +1 |
| 3 | 3 | 2 | +1 |
| 4 | 0 | 0 | −1 |
| 5 | 1 | 0 | −1 |
| 6 | 0 | 1 | −1 |

(a) Two engineers propose the boundaries $H_1$: $x^{(1)}=1.5$ and $H_2$: $x^{(1)}+x^{(2)}=2.5$. Both classify all six emails correctly. A new legitimate email arrives at $x=[1.6\ \ 0.2]^\top$, slightly different from email 5. Which boundary gets it right, and what property of that boundary explains this?
(b) Find the hard SVM classifier $(w,\theta)$. The data are symmetric about the line $x^{(1)}=x^{(2)}$, so you may assume $w=[a\ \ a]^\top$. Write the six constraints in terms of $a$ and $\theta$, decide which of them matter, and minimise $\|w\|^2$.
(c) Identify the support vectors, write the equations of the plus and minus planes, and compute the margin $\rho$.
(d) Which emails could be removed from the training set without changing the classifier? What happens if a new legitimate email at $[1.5\ \ 1]^\top$ is added to the training set?
:::

:::figs
d-svm-spam|H₁ passes 0.5 from three emails; the SVM boundary H₂ keeps a 2.12-wide street
:::

**(a)** $H_1$: $f=x^{(1)}-1.5=0.1>0$ → spam (**wrong**). $H_2$: $f=1.6+0.2-2.5=-0.7<0$ → legitimate (**right**). $H_1$ passes only $0.5$ from emails 1, 2 and 5, so a small change crosses it; $H_2$ keeps every email at least $1.5/\sqrt2\approx1.06$ away. Wider margin ⇒ tolerates bigger perturbations.

**(b)** With $w=(a,a)$ and $s=x^{(1)}+x^{(2)}$, $f=as-\theta$:

:::steps
Spam emails have $s=4,5,5$; legitimate have $s=0,1,1$
$$
4a-\theta\ge1,\quad 5a-\theta\ge1,\qquad -(0-\theta)\ge1\Rightarrow\theta\ge1,\quad -(a-\theta)\ge1\Rightarrow\theta-a\ge1
$$
Add $4a-\theta\ge1$ and $\theta-a\ge1$ ($\theta$ cancels)
$$
3a\ge2\ \Rightarrow\ a\ge\tfrac23
$$
Minimise $\|w\|^2=2a^2$: take $a=\tfrac23$; then
$$
\theta\le4a-1=\tfrac53,\qquad\theta\ge1+a=\tfrac53\ \Rightarrow\ \theta=\tfrac53
$$
:::

:::result
$w=\big(\tfrac23,\tfrac23\big)$, $\theta=\tfrac53$: boundary $x^{(1)}+x^{(2)}=2.5$ — exactly $H_2$.
:::

**(c)** Tight constraints (score exactly 1): emails **1, 5, 6** are the support vectors. Plus plane $\tfrac23s-\tfrac53=1\Rightarrow s=4$; minus plane $s=1$. $\|w\|=\tfrac23\sqrt2$, so $\rho=\dfrac{2}{(2/3)\sqrt2}=\dfrac{3}{\sqrt2}\approx2.12$.

**(d)** Emails 2, 3, 4 satisfy their constraints strictly (and were implied by the others) — removing any of them changes nothing. The new email at $(1.5,1)$ has $s=2.5$, so $f=0$ and $yf=0<1$: it violates its constraint, sitting on the current boundary inside the old street, so the boundary must move and the margin shrink. *Takeaway:* a deployed SVM stores only its support vectors.
:::

:::example When the hard SVM breaks (PSet 9 P2)
:::orig [PSet 9 · Problem 2 ↗](pdfs/psets/PSet-09-with-Solutions.pdf#page=2)
**(When the hard SVM breaks, and what the soft SVM does)** A one-feature classifier is $f(x)=wx-\theta$, with boundary point $x=\theta/w$. The training data are $x=-3,-1$ with label $-1$ and $x=2,4$ with label $+1$.
(a) Find the hard SVM solution $(w,\theta)$, the boundary point and the margin $\rho$.
(b) One extra training point is added: $x=0$ with label $+1$ (a correct but unusual example). Find the new hard SVM solution, boundary and margin. By what factor did the margin change?
(c) For the data in (b), compare two candidates under the soft SVM objective $w^2+C\sum_i\xi_i$: classifier A is your answer to (a) and classifier B your answer to (b). Compute both objectives as functions of $C$, and find the range of $C$ for which A is preferred. Interpret the result.
(d) Suppose instead that the extra point is $x=3$ with label $-1$ (a labelling mistake). Explain why the hard SVM now has no solution, and why the soft SVM still does.
:::

:::figs
d-svm-1d|One unusual point shrinks the margin from 3 to 1
:::

**(a)**
:::steps
Constraints
$$
2w-\theta\ge1,\quad 4w-\theta\ge1,\quad w+\theta\ge1,\quad 3w+\theta\ge1
$$
Add the 1st and 3rd
$$
3w\ge2\ \Rightarrow\ w=\tfrac23\ \text{(smallest)}
$$
Squeeze $\theta$
$$
\theta\le2w-1=\tfrac13,\quad\theta\ge1-w=\tfrac13\ \Rightarrow\ \theta=\tfrac13
$$
:::
Boundary $x=\theta/w=\tfrac12$ (midway between $-1$ and $2$), $\rho=2/w=3$ — the whole gap.

**(b)** New constraint $-\theta\ge1\Rightarrow\theta\le-1$; with $w+\theta\ge1$ this forces $w\ge2$. So $w=2$, $\theta=-1$, boundary $x=-\tfrac12$, $\rho=1$: **one point shrank the margin by a factor of 3**.

**(c)** Classifier A misclassifies $x=0$: $y(wx-\theta)=-\tfrac13$, so $\xi=\tfrac43$.
:::steps
Objectives
$$
J_A=\big(\tfrac23\big)^2+C\cdot\tfrac43=\tfrac49+\tfrac43C,\qquad J_B=2^2+0=4
$$
A is preferred when
$$
\tfrac49+\tfrac43C<4\ \Rightarrow\ C<\tfrac83\approx2.67
$$
:::
Small $C$: violations are cheap, so the wide-margin classifier wins and treats $x=0$ as an outlier. Large $C$: the soft SVM behaves like the hard one. (The true soft-SVM optimum need not be A or B; it is B for every $C\ge4$.)

**(d)** Reading left to right the labels at $-3,-1,2,3,4$ are $-,-,+,-,+$: they change sign three times, but one cut-off point can change the label only once. No $(w,\theta)$ is feasible. The soft SVM is **always feasible**: for any $(w,\theta)$, $\xi_i=\max(0,1-y_i(wx_i-\theta))$ satisfies every constraint, at a cost.
:::

:::example Reading a soft SVM: slacks and errors (PSet 9 P3)
:::orig [PSet 9 · Problem 3 ↗](pdfs/psets/PSet-09-with-Solutions.pdf#page=3)
**(Reading a soft SVM: slacks and errors)** A clinic screens patients using two standardised blood-test measurements $x=[x^{(1)}\ x^{(2)}]^\top$, with $y=+1$ for disease and $y=-1$ for healthy. A soft SVM trained with $C=4$ gives $w=[1\ \ 1]^\top$, $\theta=2$.

| Patient | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| $x$ | (2, 2) | (2, 1) | (1, 1.5) | (0.5, 1) | (0, 0) | (1, 0) | (0.2, 1.5) | (1.3, 1) |
| $y$ | +1 | +1 | +1 | +1 | −1 | −1 | −1 | −1 |

(a) Compute $y_i(w^\top x_i-\theta)$ and the slack $\xi_i$ for every patient.
(b) Sort the patients into three groups: on or beyond the plus/minus plane of their class ($\xi_i=0$), correctly classified but inside the margin ($0<\xi_i\le1$), and misclassified ($\xi_i>1$). How many training errors does the classifier make, and how does this compare with $\sum_i\xi_i$? Explain why $\sum_i\xi_i$ can never be smaller than the number of training errors.
(c) Which patients influence the classifier (are support vectors), and which could move slightly without changing it?
:::

:::figs
d-svm-slack|w = (1,1), θ = 2: the street is 1 ≤ s ≤ 3
:::

With $s=x^{(1)}+x^{(2)}$, $f=s-2$, and $\xi=\max(0,1-yf)$:

| patient | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| $y$ | + | + | + | + | − | − | − | − |
| $s$ | 4 | 3 | 2.5 | 1.5 | 0 | 1 | 1.7 | 2.3 |
| $yf$ | 2 | 1 | 0.5 | −0.5 | 2 | 1 | 0.3 | −0.3 |
| $\xi$ | 0 | 0 | 0.5 | **1.5** | 0 | 0 | 0.7 | **1.3** |

- $\xi=0$: patients 1, 2, 5, 6 (2 and 6 exactly on their planes).
- Inside the street, still correct: 3 and 7.
- **Misclassified: 4 and 8** — 2 training errors, while $\sum\xi_i=4$. A misclassified point has $yf<0$, so $\xi=1-yf>1$; hence $\sum\xi_i\ge$ #errors — the slack sum is a convex stand-in for the 0/1 loss.
- **(c)** Support vectors: every point with $yf\le1$ — patients 2, 3, 4, 6, 7, 8. Patients 1 and 5 ($yf>1$) can move slightly without changing anything.
:::

:::example Choosing $C$ and $\gamma$ (PSet 9 P8)
:::orig [PSet 9 · Problem 8 ↗](pdfs/psets/PSet-09-with-Solutions.pdf#page=6)
**(Choosing $C$ and $\gamma$)** A team trains a Gaussian-kernel SVM to recognise handwritten digits. They try several values of $C$ and $\gamma$ and record the accuracy on the training set and on a separate validation set. The results below are hypothetical.

| Training / validation accuracy (%) | $\gamma=0.001$ | $\gamma=0.01$ | $\gamma=0.1$ | $\gamma=1$ |
|---|---|---|---|---|
| $C=0.1$ | 88 / 87 | 92 / 91 | 95 / 90 | 99 / 70 |
| $C=1$ | 91 / 90 | 96 / 95 | 99 / 93 | 100 / 72 |
| $C=10$ | 93 / 92 | 98.5 / 96.5 | 100 / 93 | 100 / 72 |
| $C=100$ | 94 / 92.5 | 99.8 / 96 | 100 / 93 | 100 / 72 |

(a) Which $(C,\gamma)$ would you choose, and why not a setting with 100% training accuracy?
(b) Where in the table does the model underfit, and where does it overfit? Explain each in terms of what $C$ and $\gamma$ control.
(c) The chosen model has 9,000 support vectors out of 60,000 training images. What does the model need to keep in order to classify a new image, and what does it compute?
:::

**(a)** $C=10$, $\gamma=0.01$: the highest **validation** accuracy (96.5%). Several settings reach 100% training accuracy but only 72–93% validation — memorisation.

**(b)** **Underfitting:** small $\gamma$ and small $C$ (top-left, both accuracies low) — wide bumps and cheap violations give an over-smooth boundary. **Overfitting:** the $\gamma=1$ column — ~100% training, ~70% validation — narrow bumps wrap individual images.

**(c)** Only the 9,000 support vectors, their $\alpha_i$ and labels, and $\theta$. For a new image $x$: compute $K(x_i,x)$ against each support vector and output the sign of $\sum_i\alpha_iy_iK(x_i,x)-\theta$.
:::

:::example Where can the fourth point go? (2025 HW3 P9, 16 marks)
:::orig [2025 HW3 · Problem 9 (16 marks) ↗](pdfs/past/HW3-2025.pdf#page=10) · [solution](pdfs/past/HW3-2025-Solution.pdf#page=10)
Consider the following 2-class classification problem with circle class as the positive class and triangle class as the negative class. There are a total of 4 points; however, one of the points is labeled as $(x,y)$.
<img src="assets/fig/o-hw3-p9.jpg" alt="Figure from the homework: circles at (0,0) and (2,0), triangles at (1,3) and a point labelled (x,y)" style="max-width:320px;width:100%" loading="lazy">
(a) Determine the range of values for $x$ and $y$ for which the data remains linearly separable.
(b) Now suppose $x=y=1$:
(i) Draw the maximum margin separator on the graph.
(ii) Clearly label Support Vectors.
(iii) Find bias $w_0$ and orientation vector $w=[w_1,w_2]$ for the maximum margin separator.
(c) Now suppose $x=1$ and $y=4$:
(i) Draw the maximum margin separator on the graph.
(ii) Clearly label Support Vectors.
(iii) Find bias $w_0$ and orientation vector $w=[w_1,w_2]$ for the maximum margin separator.
:::
*(Read off the figure: circles at $(0,0)$ and $(2,0)$; triangles at $(1,3)$ and the movable point $(x,y)$.)*


:::figs
d-svm-hw3p9|(b) the gap is from x₂ = 0 to 1; (c) from 0 to 3
:::

**(a)** Two classes are linearly separable **iff their convex hulls do not intersect**. The positive hull is the segment $\{(t,0):0\le t\le2\}$; the negative hull is the segment from $(1,3)$ to $(x,y)$.

- If $y>0$, the negative segment lies entirely above the $x_1$-axis: always separable.
- If $y\le0$, the segment crosses $x_2=0$ at $c=1+\dfrac{3(x-1)}{3-y}$, and we need $c\notin[0,2]$:
:::steps
Crossing left of 0
$$
c<0\iff3(x-1)<-(3-y)\iff y>3x
$$
Crossing right of 2
$$
c>2\iff3(x-1)>3-y\iff y>6-3x
$$
:::
:::result
Separable iff $y>0$, or ($y\le0$ and [$y>3x$ or $y>6-3x$]) — i.e. $(x,y)$ is **not** in the "forbidden cone" below $(1,3)$ through $(0,0)$ and $(2,0)$.
:::

**(b) $(x,y)=(1,1)$.** The closest gap is vertical, from the positive segment ($x_2=0$) to $(1,1)$, width 1, so the separator is the horizontal line $x_2=0.5$ and $w_1=0$. Support vectors: $(0,0)$, $(2,0)$ (positive) and $(1,1)$ (negative). With the 2025 form $w^\top x+w_0=\pm1$ on the support vectors:
:::steps
Positive SV $(0,0)$ scores $+1$
$$
w_0=1
$$
Negative SV $(1,1)$ scores $-1$
$$
w_2(1)+1=-1\ \Rightarrow\ w_2=-2
$$
:::
:::result
$w_0=1$, $w=(0,-2)$: boundary $1-2x_2=0$, i.e. $x_2=0.5$; margin $2/\|w\|=1$ ✓ (= the gap). In the 2026 form: $w=(0,-2)$, $\theta=-1$.
:::

**(c) $(x,y)=(1,4)$.** Now the nearest negative point is $(1,3)$; $(1,4)$ is farther away and **not** a support vector. Separator $x_2=1.5$; from $(0,0)$: $w_0=1$; from $(1,3)$: $3w_2+1=-1\Rightarrow w_2=-\tfrac23$. So $w_0=1$, $w=(0,-\tfrac23)$, margin $2/\tfrac23=3$ ✓.
:::

:::example A feature map makes it separable (2025 HW3 P10, 16 marks)
:::orig [2025 HW3 · Problem 10 (16 marks) ↗](pdfs/past/HW3-2025.pdf#page=11) · [solution](pdfs/past/HW3-2025-Solution.pdf#page=13)
In the following figure, a 2-class (circle $(-1)$ or triangle $(+1)$) classification is being considered based on two input features $x_1$ and $x_2$. Clearly, the data is not linearly separable by a single linear classifier. Our goal is to obtain a new representation of the original 2-dimensional data such that the new data becomes linearly separable by a single linear classifier in the new domain. For this purpose, perform the following:
(a) Using the given data points, fit a linear classifier of the form: $w^\top x+w_0=0$ using the average Hinge-loss over all points:
$$I(w)=\frac1N\sum_{i=1}^N\max(0,1-m_i)$$
where $m_i=y_i(w^\top x_i+w_0)$ is the margin.
You may want to write a small piece of code for Gradient Descent to obtain the final weight vector. Report the training accuracy of this classifier (specifically, how many points are misclassified?).
(b) Now, use the following feature map (or kernel) to transform every 2-dimensional point $x_i$ into a new 3-dimensional vector $\hat x_i$: $\hat x_i=\begin{bmatrix}x_{i1}^2\\x_{i2}^2\\\sqrt2\,x_{i1}x_{i2}\end{bmatrix}$
Once you have the new data, fit a linear classifier (with one extra dimension) on the transformed data: $w^\top\hat x+w_0=0$ using the average Hinge-loss over all points:
$$\tilde I(w)=\frac1N\sum_{i=1}^N\max(0,1-\hat m_i)$$
where $\hat m_i=y_i(w^\top\hat x_i+w_0)$.
You may want to write a small piece of code for Gradient Descent to obtain the final weight vector. Report the training accuracy of this classifier (specifically, how many points are misclassified?).
<img src="assets/fig/o-hw3-p10.jpg" alt="Figure from the homework: five triangles and five circles on the x1–x2 plane" style="max-width:320px;width:100%" loading="lazy">
:::
*(Read off the figure: triangles ($+1$) at $(0,1),(0,2),(2,0),(3,1),(2,3)$; circles ($-1$) at $(-1,0),(1,1),(1.5,1),(2,1),(1.5,2)$.)*


:::figs
d-svm-hw3p10|The posted 3-D weights give a curved (conic) boundary in the plane
:::

- **(a)** The circles sit in the middle of the triangles, so no line works. The posted gradient-descent solution ($w_0=-0.558$, $w=(0.443,0.227)$) gets only **4/10** right. The (sub)gradient of the average hinge loss is $\tfrac1N\sum_{m_i<1}(-y_ix_i)$ — the same rule as PSet 9 P4 without the $\|w\|^2$ term.
- **(b)** In the lifted space a plane $w^\top\hat x+w_0=0$ is, back in the original plane, the **conic** $w_1x_1^2+w_2x_2^2+\sqrt2w_3x_1x_2+w_0=0$. The posted weights $w_0=-1.569$, $w=(0.7025,1.053,-1.148)$ classify **9/10** correctly (only $(0,1)$ is still wrong) — the kernel idea in action: linear in $\hat x$, curved in $x$. Note this $\hat x$ is part of the $\phi$ for $(1+x^\top z)^2$ (without the constant and linear terms), i.e. the kernel $(x^\top z)^2$.
:::

:::note 2025 HW3 P8 (smoothing the hinge with a convex conjugate)
Conjugates are not in your slides. The question and the idea behind it are on the [Quiz 8 page](quiz8-prep.html#2025-hw3-p8-why-smooth-the-hinge).
:::

---

## 8. Probability (Notes 12)

### Why probability for AI

A model is never certain. **Aleatoric** uncertainty is randomness in the data itself (measurement noise): irreducible. **Epistemic** uncertainty is our lack of knowledge about the model (its parameters and structure): it shrinks with more data. Probability is the language for both, and for training (losses are expectations; classifiers output probabilities).

:::exam Seen in
**F25 Part II Q5** (total probability + Bayes) · **F25 MCQ3** (epistemic/aleatoric) · **MCQ4** (variance) · **MCQ8** (Bayes' rule terms) · **MCQ14** (counting $2^d$) · **2025 Quiz 6** (three-company Bayes; mean, variance and pdf of uniform noise) · **PSet 10 P1–P7 and P9–P11**. Priority: §8.2 (Bayes) and §8.6–8.7 (pdf, CDF, mean and variance).
:::

### 8.1 Experiments, sample spaces and events

:::def The vocabulary
- **Sample space** $\Omega$: the set of all outcomes. Two dice: $\Omega=\{(i,j):i,j=1..6\}$, 36 outcomes.
- **Event:** a subset of $\Omega$. "Sum is 7" $=\{(1,6),(2,5),\dots,(6,1)\}$.
- Set language: complement $A^c$ (not $A$), union $A\cup B$ (A or B), intersection $A\cap B$ (A and B), difference $A\setminus B$; disjoint (mutually exclusive) if $A\cap B=\varnothing$.
:::

:::def Kolmogorov's axioms
$$
P(A)\ge0,\qquad P(\Omega)=1,\qquad A\cap B=\varnothing\ \Rightarrow\ P(A\cup B)=P(A)+P(B)\ \ (\text{and for countably many})
$$
Equally likely outcomes: $P(A)=\dfrac{|A|}{|\Omega|}$ (count).
:::

:::proof the properties from the axioms
:::steps
Complement: $A$ and $A^c$ are disjoint and fill $\Omega$
$$
P(A)+P(A^c)=P(\Omega)=1\ \Longrightarrow\ P(A^c)=1-P(A)
$$
Inclusion–exclusion: split $A\cup B$ into the disjoint pieces $A$ and $B\setminus A$, and $B$ into $B\setminus A$ and $A\cap B$
$$
P(A\cup B)=P(A)+P(B)-P(A\cap B)
$$
:::
Also: $A\subseteq B\Rightarrow P(A)\le P(B)$ (monotonicity), and the **union bound** $P(A\cup B)\le P(A)+P(B)$.
:::

### 8.2 Conditional probability, total probability, Bayes

:::def Conditional probability
Knowing $B$ happened shrinks the sample space to $B$; keep only the part of $A$ inside it and rescale:
$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}\qquad(P(B)>0)
$$
With equally likely outcomes: $P(A\mid B)=|A\cap B|/|B|$. Two dice: $P(\text{sum}=8\mid\text{first}=3)=\tfrac16$ (only $(3,5)$ out of 6 outcomes).
:::

:::thm Product rule, chain rule, total probability
$$
P(A\cap B)=P(A\mid B)P(B)=P(B\mid A)P(A),\qquad P(A\cap B\cap C)=P(A)P(B\mid A)P(C\mid A\cap B)
$$
If $A_1,\dots,A_k$ **partition** $\Omega$ (disjoint, cover everything), split $B$ along them:
$$
P(B)=\sum_{i=1}^kP(B\cap A_i)=\sum_{i=1}^kP(B\mid A_i)P(A_i)
$$
:::

:::proof Bayes' rule
:::steps
Write $P(A\cap B)$ both ways with the product rule and divide by $P(B)$
$$
P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}=\frac{P(B\mid A)P(A)}{\sum_iP(B\mid A_i)P(A_i)}
$$
:::
Names: **prior** $P(A)$ (belief before the data), **likelihood** $P(B\mid A)$ (how well $A$ explains the data), **evidence** $P(B)$ (normaliser), **posterior** $P(A\mid B)$. In ML: $P(\theta\mid D)=P(D\mid\theta)P(\theta)/P(D)$.
:::

:::example Radar (PSet 10 P2)
:::orig [PSet 10 · Problem 2 ↗](pdfs/psets/PSet-10-with-Solutions.pdf#page=1)
An aircraft is present in an area with probability 0.05. If it is present, the radar detects it with probability 0.99. If it is not present, the radar raises a false alarm with probability 0.10.
(a) Find the probability of a false alarm (no aircraft, but a detection) and of a missed detection (aircraft present, but no detection).
(b) Find the probability that the radar registers a detection.
(c) Given that the radar registers a detection, find the probability that an aircraft is actually present.
:::
Aircraft present $P(A)=0.05$; detection $P(B\mid A)=0.99$; false alarm $P(B\mid A^c)=0.10$.
:::steps
(a) False alarm and missed detection, by the product rule
$$
P(A^c\cap B)=0.95(0.10)=0.095,\qquad P(A\cap B^c)=0.05(0.01)=0.0005
$$
(b) Evidence by total probability
$$
P(B)=0.05(0.99)+0.95(0.10)=0.0495+0.095=0.1445
$$
Posterior
$$
P(A\mid B)=\frac{0.0495}{0.1445}\approx0.343
$$
:::
Two thirds of alarms are false: aircraft are rare (the **base rate** dominates).
:::

:::example Three companies (2025 Quiz 6 Q1, 4 marks)
:::orig [2025 Quiz 6 · Question 1 ↗](pdfs/past/Quiz-2025-6.pdf#page=1)
To ensure reliable IoT-enabled vending machines in Pakistan, manufacturers monitor machine defects through AI-based anomaly detection systems. Suppose three companies A, B, and C produce vending machines, and their market shares and defect rates are as follows:

- Company A: Produces 80% of all vending machines and has a defect rate of 4%.
- Company B: Produces 15% of all vending machines and has a defect rate of 6%.
- Company C: Produces 5% of all vending machines and has a defect rate of 9%.

An AI model has flagged a randomly selected vending machine as defective. We aim to determine the probability that this defective machine came from Company A
:::
Market shares $0.80,\ 0.15,\ 0.05$; defect rates $0.04,\ 0.06,\ 0.09$. A machine is flagged defective: $P(A\mid D)$?
:::steps
Evidence by total probability
$$
P(D)=0.80(0.04)+0.15(0.06)+0.05(0.09)=0.032+0.009+0.0045=0.0455
$$
Bayes
$$
P(A\mid D)=\frac{0.032}{0.0455}\approx0.703
$$
:::
:::

:::example Two factories (Fall 2025 final, Part II Q5)
:::orig [Fall 2025 final, Part II · Problem 5 ↗](pdfs/past/Final-2025-Part2.pdf#page=5)
Two factories A and B supply components. 55% come from A and 45% from B. A component works beyond a specified lifetime with probability $P(H\mid A)=0.97$ if made by A and $P(H\mid B)=0.92$ if made by B, where $H$ is the event "works beyond the lifetime".
(a) Compute $P(H)$.
(b) Compute $P(A\mid H)$.
:::
The same method with two sources: $P(H)=0.97(0.55)+0.92(0.45)=0.9475$, $P(A\mid H)=0.5335/0.9475\approx0.563$.
:::

:::example Prior × likelihood table (PSet 10 P3: coins A, B, C)
:::orig [PSet 10 · Problem 3 ↗](pdfs/psets/PSet-10-with-Solutions.pdf#page=2)
A drawer contains 2 type-A coins ($P(\text{heads})=0.5$), 2 type-B coins ($P(\text{heads})=0.6$) and 1 type-C coin ($P(\text{heads})=0.9$). You pick a coin at random, toss it once, and get heads.
(a) Identify the prior, the likelihood and the evidence in this problem.
(b) Find the posterior probability of each coin type.
:::
| type | prior | likelihood $P(H\mid\cdot)$ | product | posterior |
|---|---|---|---|---|
| A | 0.4 | 0.5 | 0.20 | 0.323 |
| B | 0.4 | 0.6 | 0.24 | 0.387 |
| C | 0.2 | 0.9 | 0.18 | 0.290 |
| sum | 1 | | **0.62** = evidence | 1 |
:::

### 8.3 Independence

:::def Independence
$$
P(A\cap B)=P(A)\,P(B)\quad\Longleftrightarrow\quad P(A\mid B)=P(A)
$$
Knowing $B$ tells nothing about $A$. **Independent ≠ mutually exclusive:** disjoint events with positive probabilities are strongly dependent (if $A$ happens, $B$ cannot).

Three events are **mutually independent** if every pair multiplies **and** $P(A\cap B\cap C)=P(A)P(B)P(C)$. Neither condition implies the other (PSet 10 P4: sum 7 / die 1 is 3 / die 2 is 4 are pairwise independent but not mutually).

**Conditional independence** given $C$: $P(A\cap B\mid C)=P(A\mid C)P(B\mid C)$. It does not imply independence: tosses of a randomly chosen biased coin are independent given the coin, yet $P(H_1\cap H_2)=0.41\neq0.25=P(H_1)P(H_2)$ (PSet 10 P5).
:::

### 8.4 Counting and binomial probabilities

:::thm Counting rules (choose $k$ from $n$)
$$
\text{ordered, with replacement: }n^k\qquad\text{ordered, without: }\frac{n!}{(n-k)!}\qquad\text{unordered, without: }\binom nk=\frac{n!}{k!\,(n-k)!}
$$
Birthday problem: $P(\text{a shared birthday among }n)=1-\frac{365\cdot364\cdots(365-n+1)}{365^n}$, which first exceeds $\tfrac12$ at $n=23$. Full house $13\binom43\cdot12\binom42=3744$ of $\binom{52}5$ hands.
:::

:::proof the binomial probability
:::steps
$n$ independent trials, each a success with probability $p$. One particular sequence with $k$ successes (e.g. SS…SFF…F) has probability
$$
p^k(1-p)^{n-k}
$$
There are $\binom nk$ such sequences (choose which $k$ positions succeed), all disjoint
$$
P(k\text{ successes})=\binom nkp^k(1-p)^{n-k}
$$
:::
Example: 3 heads in 5 fair tosses: $\binom53\big(\tfrac12\big)^5=\tfrac{10}{32}$. **PSet 10 P6:** customers needing a modem, $X\sim\text{Bin}(1000,0.01)$; with $\lambda=np=10$ the Poisson approximation gives $P(X=10)\approx e^{-10}10^{10}/10!\approx0.125$ (exact binomial $0.1257$).
:::

### 8.5 Random variables and pmfs

:::def Random variable and pmf
A **random variable** $X$ is a function from outcomes to numbers ($X$ = number of heads in 3 tosses). Statements about $X$ are events. A **discrete** RV has a **pmf**
$$
p_X(x)=P(X=x),\qquad p_X(x)\ge0,\qquad\sum_xp_X(x)=1,\qquad P(X\in B)=\sum_{x\in B}p_X(x)
$$
Three coins: $p_X=(\tfrac18,\tfrac38,\tfrac38,\tfrac18)$ for $x=0,1,2,3$.
:::

| name | pmf | use |
|---|---|---|
| Bernoulli$(p)$ | $p^x(1-p)^{1-x}$, $x\in\{0,1\}$ | one yes/no trial |
| Binomial$(n,p)$ | $\binom nkp^k(1-p)^{n-k}$ | successes in $n$ trials |
| Uniform | $1/n$ on $n$ values | fair die |
| Categorical | $\pi_k$, $\sum\pi_k=1$ | one of $K$ classes |
| Poisson$(\lambda)$ | $e^{-\lambda}\lambda^k/k!$, $k=0,1,\dots$ | counts per interval; Binomial with $n$ large, $p$ small, $\lambda=np$ |

:::def Several random variables
**Joint pmf** $p_{XY}(x,y)=P(X=x,Y=y)$ (a table). **Marginal**: sum over the other variable, $p_X(x)=\sum_yp_{XY}(x,y)$ (row/column sums). **Conditional**: $p_{Y\mid X}(y\mid x)=p_{XY}(x,y)/p_X(x)$ (a row divided by its sum). **Independent** iff $p_{XY}(x,y)=p_X(x)p_Y(y)$ for **every** cell — one failing cell proves dependence.
:::

### 8.6 Continuous random variables: pdf and CDF

:::def pdf
A continuous RV takes values in an interval; every single value has probability 0 ($P(Y=y)\le P(y-\varepsilon<Y<y+\varepsilon)\to0$), so probability lives on **intervals**. The **pdf** $f$ is a curve whose **area** gives probability:
$$
P(a\le X\le b)=\int_a^bf(x)\,dx,\qquad f(x)\ge0,\qquad\int_{-\infty}^{\infty}f(x)\,dx=1,\qquad P(x<X\le x+\Delta x)\approx f(x)\Delta x
$$
$f(x)$ is probability **per unit length**, so it can exceed 1 (uniform on $[0,0.5]$ has $f=2$). Endpoints do not matter.
:::

:::def CDF (any random variable)
$$
F(x)=P(X\le x),\qquad P(a<X\le b)=F(b)-F(a)
$$
Non-decreasing, from $0$ (at $-\infty$) to $1$ (at $+\infty$). Discrete: a **staircase** with jumps equal to the masses. Continuous: $F(x)=\int_{-\infty}^xf(t)\,dt$ and $f=F'$.
:::

:::example Exponential CDF from its pdf, $f(x)=\lambda e^{-\lambda x}$ for $x\ge0$
:::steps
Integrate the pdf up to $x$
$$
F(x)=\int_0^x\lambda e^{-\lambda t}\,dt=\Big[-e^{-\lambda t}\Big]_0^x=1-e^{-\lambda x}
$$
Tail probability
$$
P(X>t)=1-F(t)=e^{-\lambda t}
$$
:::
:::

| name | pdf | notes |
|---|---|---|
| Uniform$[a,b]$ | $\dfrac{1}{b-a}$ on $[a,b]$ | probability = length / total length |
| Exponential$(\lambda)$ | $\lambda e^{-\lambda x}$, $x\ge0$ | waiting times, lifetimes |
| Laplace$(\lambda)$ | $\tfrac\lambda2e^{-\lambda\lvert x\rvert}$ | sharp peak at 0, symmetric |
| Cauchy$(\lambda)$ | $\dfrac{\lambda/\pi}{\lambda^2+x^2}$ | heavy $1/x^2$ tails |
| Gaussian $N(m,\sigma^2)$ | $\dfrac{1}{\sqrt{2\pi}\,\sigma}e^{-(x-m)^2/2\sigma^2}$ | peak at $m$, spread $\sigma$ |

:::thm Standardising a Gaussian
If $X\sim N(m,\sigma^2)$ then $Z=\dfrac{X-m}{\sigma}\sim N(0,1)$ with CDF $\Phi$, and $\Phi(-z)=1-\Phi(z)$:
$$
P(a<X\le b)=\Phi\Big(\frac{b-m}{\sigma}\Big)-\Phi\Big(\frac{a-m}{\sigma}\Big)
$$
About 68%, 95%, 99.7% of the mass lies within 1, 2, 3 standard deviations. PSet 10 P10, $X\sim N(3,9)$ so $\sigma=3$: $P(2<X<5)=\Phi(\tfrac23)-\Phi(-\tfrac13)\approx0.378$, $P(X>0)=\Phi(1)\approx0.841$, $P(|X-3|>6)=2(1-\Phi(2))\approx0.0456$.
:::

:::figs
d-pdf-cdf|PSet 10 P9: the pdf (area = probability) and its CDF
:::

:::example The standard pdf question (PSet 10 P9): $f(x)=C(4x-2x^2)$ on $(0,2)$
:::orig [PSet 10 · Problem 9 ↗](pdfs/psets/PSet-10-with-Solutions.pdf#page=5)
A continuous random variable $X$ has pdf
$$f(x)=\begin{cases}C(4x-2x^2),&0<x<2,\\0,&\text{otherwise.}\end{cases}$$
(a) Find $C$.
(b) Find $P(X>1)$.
(c) Find the CDF $F(x)$ for all $x$.
(d) Find $\mathbb E[X]$ and $\operatorname{var}(X)$.
:::
:::steps
Normalise (total area 1)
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
Mean (the curve $2x(2-x)$ is symmetric about 1) and second moment
$$
\mathbb E[X]=1,\qquad\mathbb E[X^2]=\tfrac38\int_0^2(4x^3-2x^4)\,dx=\tfrac38\cdot\tfrac{16}5=\tfrac65
$$
Variance
$$
\operatorname{var}(X)=\tfrac65-1^2=\tfrac15
$$
:::
Checks: $F(2)=1$, $F(1)=\tfrac12$ matches $P(X>1)=\tfrac12$, and $F'=f$.
:::

### 8.7 Expectation, variance and moments (slides 111–115 and 121–130)

:::def Expectation: the long-run average
Roll a die many times: the average of the results tends to $\sum_xx\,P(X=x)$, because relative frequencies become probabilities. So
$$
\mathbb E[X]=\sum_xx\,p_X(x)\qquad\text{or}\qquad\mathbb E[X]=\int_{-\infty}^{\infty}x\,f(x)\,dx
$$
the **balance point** of the pmf/pdf. Three coins: $\mathbb E[X]=0\cdot\tfrac18+1\cdot\tfrac38+2\cdot\tfrac38+3\cdot\tfrac18=1.5$. It depends only on the distribution: write $\mathbb E_{X\sim p}[X]$ and always ask **"with respect to which distribution?"** (the same die values with different weights give a different mean).
:::

:::thm Linearity, and the second moment
$$
\mathbb E[aX+b]=a\,\mathbb E[X]+b,\qquad\mathbb E[X+Y]=\mathbb E[X]+\mathbb E[Y]\quad(\text{always, independent or not})
$$
For a variance you also need the mean of the **square**: weight $x^2$ instead of $x$.
$$
\mathbb E[X^2]=\sum_xx^2\,p_X(x)\qquad\text{or}\qquad\mathbb E[X^2]=\int x^2f(x)\,dx
$$
:::

:::def Variance and moments
$$
\operatorname{var}(X)=\mathbb E\big[(X-m)^2\big],\qquad m=\mathbb E[X],\qquad\sigma=\sqrt{\operatorname{var}X}
$$
The average squared distance from the mean: the **spread**. $n$-th moment $\mathbb E[X^n]$; $n$-th central moment $\mathbb E[(X-m)^n]$; variance is the **second central moment**. Skewness (third, scaled by $\sigma^3$) is $0$ for a symmetric distribution; kurtosis (fourth, scaled by $\sigma^4$) is $3$ for the Gaussian.
:::

:::proof $\operatorname{var}X=\mathbb E[X^2]-(\mathbb E X)^2$ and $\operatorname{var}(aX+b)=a^2\operatorname{var}X$
:::steps
Expand the square; $m$ is a constant, so use linearity
$$
\mathbb E[(X-m)^2]=\mathbb E[X^2]-2m\,\mathbb E[X]+m^2=\mathbb E[X^2]-m^2
$$
Shift and scale: $aX+b-\mathbb E[aX+b]=a(X-m)$
$$
\operatorname{var}(aX+b)=\mathbb E[a^2(X-m)^2]=a^2\operatorname{var}X
$$
:::
:::

:::proof the uniform$[a,b]$ mean and variance
:::steps
Mean
$$
\mathbb E[X]=\int_a^b\frac{x}{b-a}\,dx=\frac{b^2-a^2}{2(b-a)}=\frac{a+b}{2}
$$
Second moment and variance
$$
\mathbb E[X^2]=\frac{b^3-a^3}{3(b-a)}=\frac{a^2+ab+b^2}{3},\qquad\operatorname{var}X=\frac{a^2+ab+b^2}{3}-\frac{(a+b)^2}{4}=\frac{(b-a)^2}{12}
$$
:::
:::

:::proof the Bernoulli and exponential mean and variance (slides 129–130)
:::steps
Bernoulli: $X\in\{0,1\}$, so $X^2=X$
$$
\mathbb E[X]=p,\qquad\mathbb E[X^2]=p,\qquad\operatorname{var}X=p-p^2=p(1-p)
$$
Exponential, with the given result $\int_0^\infty x^ne^{-\lambda x}dx=n!/\lambda^{n+1}$
$$
\mathbb E[X]=\lambda\cdot\frac1{\lambda^2}=\frac1\lambda,\qquad\mathbb E[X^2]=\lambda\cdot\frac2{\lambda^3}=\frac2{\lambda^2},\qquad\operatorname{var}X=\frac2{\lambda^2}-\frac1{\lambda^2}=\frac1{\lambda^2}
$$
:::
:::

:::example Uniform quantisation noise (2025 Quiz 6 Q2, 6 marks)
:::orig [2025 Quiz 6 · Question 2 ↗](pdfs/past/Quiz-2025-6.pdf#page=1)
In digital audio and image processing, a continuous-valued signal is often quantized to a finite set of levels. A common model for quantization error is uniform noise.
Let a single clean sample (e.g., a pixel or audio sample) be denoted by $x_0\in\mathbb{R}$. After uniform quantization with step size $\Delta>0$, we model the observed (noisy) value as $Y=x_0+U$, where $U$ represents the quantization error and follows a uniform distribution given by $U\sim\text{Unif}\big[-\tfrac\Delta2,\tfrac\Delta2\big]$.
For fixed $x_0$ and $\Delta$, view $Y$ as a random variable over the noise $U$. Find the mean and variance of $Y$. What is the pdf of $Y$?
:::
$Y=x_0+U$ with $x_0$ fixed and $U\sim\text{Unif}\big[-\tfrac\Delta2,\tfrac\Delta2\big]$. Find $\mathbb E[Y]$, $\operatorname{var}(Y)$ and the pdf of $Y$.
:::steps
Uniform facts with $a=-\tfrac\Delta2$, $b=\tfrac\Delta2$
$$
\mathbb E[U]=\frac{a+b}{2}=0,\qquad\operatorname{var}(U)=\frac{(b-a)^2}{12}=\frac{\Delta^2}{12}
$$
Linearity and "shifting does not change spread"
$$
\mathbb E[Y]=x_0+\mathbb E[U]=x_0,\qquad\operatorname{var}(Y)=\operatorname{var}(U)=\frac{\Delta^2}{12}
$$
A shifted uniform is uniform
$$
f_Y(y)=\begin{cases}\dfrac1\Delta,&x_0-\tfrac\Delta2\le y\le x_0+\tfrac\Delta2\\[4pt]0,&\text{otherwise}\end{cases}
$$
:::
:::

:::example A joint pmf table end to end (PSet 10 P7, condensed)
:::orig [PSet 10 · Problem 7 ↗](pdfs/psets/PSet-10-with-Solutions.pdf#page=4)
Random variables $X$ and $Y$ have joint pmf
$$p_{X,Y}(x,y)=c\,(x^2+y^2),\qquad x\in\{1,2,4\},\ y\in\{1,3\},$$
and $p_{X,Y}(x,y)=0$ otherwise.
(a) Find $c$.
(b) Find $P(Y<X)$, $P(Y>X)$ and $P(Y=X)$.
(c) Find the marginal pmfs $p_X$ and $p_Y$. Are $X$ and $Y$ independent?
(d) Find the conditional pmf $p_{Y\mid X}(\cdot\mid4)$, and the conditional expectation $\mathbb E[Y\mid X=x]$ for each $x$.
(e) Find $\mathbb E[X]$ and $\mathbb E[Y]$, and verify the law of total expectation $\mathbb E\big[\mathbb E[Y\mid X]\big]=\mathbb E[Y]$.
(f) Find $\mathbb E[XY]$, $\operatorname{var}(X)$, $\operatorname{var}(Y)$, $\operatorname{cov}(X,Y)$ and $\operatorname{var}(X+Y)$.
:::
*Parts (a) to (d) and the means are what your slides cover. Conditional expectation in (d) and (e) is not in the current slides and covariance in (f) is excluded; both stay on the [PSet 10 page](pset10-explained.html).*

$p(x,y)=\tfrac{x^2+y^2}{72}$ for $x\in\{1,2,4\}$, $y\in\{1,3\}$ (the 72 makes the six entries $2,5,17,10,13,25$ sum to 1).
:::steps
(a) The six entries must sum to 1
$$
c\,(2+5+17+10+13+25)=72c=1\ \Longrightarrow\ c=\tfrac1{72}
$$
(b) Add the cells in each region; no cell has $x=y$ except $(1,1)$
$$
P(Y<X)=\tfrac{5+17+25}{72}=\tfrac{47}{72},\qquad P(Y>X)=\tfrac{10+13}{72}=\tfrac{23}{72},\qquad P(Y=X)=\tfrac2{72}
$$
(c) Marginals (column and row sums over 72)
$$
p_X=\big(\tfrac{12}{72},\tfrac{18}{72},\tfrac{42}{72}\big),\qquad p_Y=\big(\tfrac{24}{72},\tfrac{48}{72}\big)
$$
Dependence from one cell
$$
p(1,1)=\tfrac2{72}\neq p_X(1)p_Y(1)=\tfrac4{72}
$$
(d) Conditional pmf: the $x=4$ cells divided by their sum
$$
p_{Y\mid X}(1\mid4)=\tfrac{17}{42},\qquad p_{Y\mid X}(3\mid4)=\tfrac{25}{42}
$$
(e) Means from the marginals
$$
\mathbb E[X]=\tfrac{1(12)+2(18)+4(42)}{72}=3,\qquad\mathbb E[Y]=\tfrac{1(24)+3(48)}{72}=\tfrac73
$$
:::
:::

:::note In PSet 10 but not in the current slides
P8 (trapped miner, total expectation), P12 (entropy and KL) and P13 (softmax and cross-entropy) rest on slides that Dr. Zubair removed from the current Notes 12. He did not name them as excluded, so treat them as **last priority**: they are solved on the [PSet 10 page](pset10-explained.html).
:::

:::warn Traps
$P(A\mid B)\neq P(B\mid A)$. Independent ≠ disjoint. Pairwise ≠ mutual independence. A pdf can exceed 1; a probability cannot. $\mathbb E[X^2]\neq(\mathbb EX)^2$. For $N(m,\sigma^2)$ divide by $\sigma$, not $\sigma^2$.
:::

:::remember ★ Remember
Conditioning shrinks the space; total probability splits it; Bayes = prior × likelihood / evidence. pdf: integrate to 1, area = probability; CDF = running area, $F'=f$. $\mathbb E$ = balance point, linear; $\operatorname{var}=\mathbb EX^2-(\mathbb EX)^2$; $\operatorname{var}(aX+b)=a^2\operatorname{var}X$.
:::

### Past papers on this section: probability

:::question Fall 2025 final · MCQ 3 · Epistemic uncertainty
:::orig Fall 2025 final, Part I, Q3
Epistemic uncertainty refers to uncertainty due to: (a) Measurement noise (b) Uncertainty in model parameters (c) Uncertainty in model structure (d) Irreducible randomness in data
:::
:::solution Answer: (b), (c)
Epistemic = lack of knowledge about the **model** (its parameters and its structure); it shrinks with more data. Measurement noise and irreducible randomness are **aleatoric**.
:::
:::

:::question Fall 2025 final · MCQ 4 · Variance
:::orig Fall 2025 final, Part I, Q4
Variance of a random variable can be written as: (a) $\operatorname{Var}(X)=\mathbb E[X^2]-(\mathbb E[X])^2$ (b) $\mathbb E[X^2]+(\mathbb E[X])^2$ (c) Second central moment (d) First raw moment
:::
:::solution Answer: (a), (c)
$\operatorname{var}X=\mathbb E[(X-m)^2]$ is the second central moment; expanding gives $\mathbb E[X^2]-m^2$. The first raw moment is the mean.
:::
:::

:::question Fall 2025 final · MCQ 8 · Bayes' rule
:::orig Fall 2025 final, Part I, Q8
In the Bayesian learning framework, Bayes' rule can be written as: (a) $P(\theta\mid D)=\dfrac{P(D\mid\theta)P(\theta)}{P(D)}$ (b) $P(D\mid\theta)=\dfrac{P(\theta\mid D)P(D)}{P(\theta)}$ always implies $P(D)$ depends on $\theta$ (c) $P(\theta)$ is the prior and $P(\theta\mid D)$ is the posterior (d) $P(D)$ is the likelihood
:::
:::solution Answer: (a), (c)
(a) is Bayes' rule. (b) rearranges it correctly but the claim "$P(D)$ depends on $\theta$" is false: the evidence is a sum over all $\theta$. (d) $P(D)$ is the evidence; the likelihood is $P(D\mid\theta)$.
:::
:::

:::question Fall 2025 final · MCQ 14 · Counting outcomes
:::orig Fall 2025 final, Part I, Q14
If $d=6$ binary features, then representing the full conditional $P(x\mid y)$ (without naïve assumption) requires accounting for: (a) $2d=12$ outcomes (b) $2^d=64$ outcomes per class (c) $d^2=36$ outcomes (d) $2^{d+1}=256$ outcomes per class
:::
:::solution Answer: (b)
Each of the 6 features has 2 values, so there are $2^6=64$ joint values of $x$, for each class. (d) is wrong twice: $2^{7}=128$, not 256.
:::
:::

:::example Birthdays and poker hands (PSet 10 P1)
:::orig [PSet 10 · Problem 1 ↗](pdfs/psets/PSet-10-with-Solutions.pdf#page=1)
(a) Suppose $n$ people have independent birthdays, each equally likely to be any of 365 days. Find the probability that at least two of them share a birthday. What is the smallest $n$ for which this probability exceeds $1/2$?
(b) A 5-card hand is dealt from a well-shuffled 52-card deck. Find the probability that the hand is a full house (three cards of one rank and two cards of another rank), and the probability that it is two pair (two cards of one rank, two of a second rank, and one card of a third rank).
:::

**(a)** Ordered sampling with replacement gives $365^n$ outcomes; "all different" is ordered without replacement. Use the complement.

:::steps
Complement
$$
P(\text{some shared birthday})=1-\frac{365\cdot364\cdots(365-n+1)}{365^n}
$$
Evaluate near the threshold
$$
n=22:\ 0.476,\qquad n=23:\ 0.507
$$
:::
:::result
$$
\boxed{n=23}
$$
:::

**(b)** Hands are unordered, so the sample space has $\binom{52}{5}=2{,}598{,}960$ equally likely hands.

:::steps
Full house: rank of the triple, 3 of its 4 suits, rank of the pair (12 left), 2 of its suits
$$
13\cdot\binom43\cdot12\cdot\binom42=13\cdot4\cdot12\cdot6=3{,}744,\qquad P=\frac{3744}{2598960}\approx0.00144
$$
Two pair: the two pair ranks are interchangeable, so choose them as a set; then suits; then the fifth card from the 44 of other ranks
$$
\binom{13}{2}\binom42^2\cdot44=78\cdot36\cdot44=123{,}552,\qquad P\approx0.0475
$$
:::

:::warn The ordered/unordered trap
In a full house the triple rank and the pair rank play **different roles** ($13\times12$, ordered). In two pair the two pair ranks play the **same role** ($\binom{13}2$, unordered). Writing $13\times12$ for two pair double-counts.
:::
:::

:::example Pairwise versus mutual independence (PSet 10 P4)
:::orig [PSet 10 · Problem 4 ↗](pdfs/psets/PSet-10-with-Solutions.pdf#page=2)
Two fair dice are thrown.
(a) Let $A$ = {the sum is 7}, $B$ = {die 1 shows 3} and $C$ = {die 2 shows 4}. Are $A,B,C$ pairwise independent? Are they mutually independent?
(b) Let $A$ = {die 1 shows 1, 2 or 3}, $B$ = {die 1 shows 3, 4 or 5} and $C$ = {the sum is 9}. Check whether $P(A\cap B\cap C)=P(A)P(B)P(C)$, and whether the three pairwise conditions hold.
:::

All 36 outcomes $(i,j)$ are equally likely.

:::steps
(a) Each event has probability $\tfrac16$; each pairwise intersection is the single outcome $(3,4)$
$$
P(A\cap B)=P(A\cap C)=P(B\cap C)=\tfrac1{36}=\tfrac16\cdot\tfrac16\quad\Rightarrow\quad\text{pairwise independent}
$$
The triple
$$
P(A\cap B\cap C)=\tfrac1{36}\neq\tfrac1{216}=P(A)P(B)P(C)\quad\Rightarrow\quad\text{not mutually independent}
$$
(b) Probabilities, with $C=\{(3,6),(4,5),(5,4),(6,3)\}$
$$
P(A)=P(B)=\tfrac12,\qquad P(C)=\tfrac4{36}=\tfrac19,\qquad A\cap B\cap C=\{(3,6)\}
$$
The triple product holds
$$
P(A\cap B\cap C)=\tfrac1{36}=\tfrac12\cdot\tfrac12\cdot\tfrac19
$$
But every pair fails
$$
P(A\cap B)=\tfrac16\neq\tfrac14,\qquad P(A\cap C)=\tfrac1{36}\neq\tfrac1{18},\qquad P(B\cap C)=\tfrac3{36}=\tfrac1{12}\neq\tfrac1{18}
$$
:::

:::remember ★ Remember
Neither condition implies the other. **Mutual** independence = the product rule for **every** sub-collection (all pairs and the triple).
:::
:::

:::example The hidden coin (PSet 10 P5)
:::orig [PSet 10 · Problem 5 ↗](pdfs/psets/PSet-10-with-Solutions.pdf#page=3)
Coin A lands heads with probability 0.9 and coin B with probability 0.1. You pick one of the coins, each with probability 1/2, and toss it repeatedly. Given which coin was picked, the tosses are independent. Let $H_k$ be the event that toss $k$ is heads.
(a) Find $P(H_1)$.
(b) Find $P(H_1\cap H_2)$. Are $H_1$ and $H_2$ independent?
(c) Find $P(H_{11}\mid H_1\cap\cdots\cap H_{10})$.
:::

:::steps
(a) Total probability over the coin
$$
P(H_1)=0.5(0.9)+0.5(0.1)=0.5
$$
(b) Given the coin, the two tosses multiply; then total probability
$$
P(H_1\cap H_2)=0.5(0.9)^2+0.5(0.1)^2=0.405+0.005=0.41\neq0.25=P(H_1)P(H_2)
$$
(c) Ratio of "11 heads" to "10 heads", each by total probability
$$
P(H_{11}\mid H_1\cdots H_{10})=\frac{0.5(0.9)^{11}+0.5(0.1)^{11}}{0.5(0.9)^{10}+0.5(0.1)^{10}}\approx0.9
$$
:::

The tosses are **conditionally** independent given the coin, but **dependent** unconditionally: early heads are evidence about which coin you hold. Ten heads make coin A almost certain, so the next toss is heads with probability about $0.9$, not $0.5$.
:::

:::example Binomial and Poisson: modems (PSet 10 P6)
:::orig [PSet 10 · Problem 6 ↗](pdfs/psets/PSet-10-with-Solutions.pdf#page=3)
An internet service provider has 50 modems serving 1000 customers. At any given time, each customer needs a connection with probability 0.01, independently of the others. Let $X$ be the number of customers needing a connection.
(a) Give the pmf of $X$.
(b) Approximate the pmf of $X$ by a Poisson pmf, and compare the two at $k=10$.
(c) Write exact and approximate expressions for $P(X>50)$, the probability that some customers are blocked, and estimate its size.
:::

:::steps
(a) Successes in $n=1000$ independent Bernoulli$(0.01)$ trials
$$
P(X=k)=\binom{1000}{k}(0.01)^k(0.99)^{1000-k},\qquad k=0,1,\dots,1000
$$
(b) $n$ large, $p$ small, $\lambda=np=10$
$$
P(X=k)\approx e^{-10}\frac{10^k}{k!};\qquad k=10:\ \text{binomial }0.1257,\ \ \text{Poisson }0.1251
$$
(c) Sum the upper tail
$$
P(X>50)=\sum_{k=51}^{1000}\binom{1000}{k}(0.01)^k(0.99)^{1000-k}\approx\sum_{k=51}^{\infty}e^{-10}\frac{10^k}{k!}\approx10^{-20}
$$
:::

With 10 customers on average, 50 modems are effectively never exceeded.
:::

:::example The Gaussian by standardising (PSet 10 P10)
:::orig [PSet 10 · Problem 10 ↗](pdfs/psets/PSet-10-with-Solutions.pdf#page=6)
Let $X\sim N(3,9)$, a Gaussian random variable with mean 3 and variance 9. Find:
(a) $P(2<X<5)$;
(b) $P(X>0)$;
(c) $P(|X-3|>6)$. Let $\Phi$ denote the CDF of the standard normal distribution $N(0,1)$. You may use $\Phi(1/3)=0.6293$, $\Phi(2/3)=0.7486$, $\Phi(1)=0.8413$ and $\Phi(2)=0.9772$.
:::

:::steps
Standardise ($\sigma=3$, not 9)
$$
Z=\frac{X-3}{3}\sim N(0,1),\qquad\Phi(-z)=1-\Phi(z)
$$
(a)
$$
P\big(-\tfrac13<Z<\tfrac23\big)=\Phi(\tfrac23)-\big[1-\Phi(\tfrac13)\big]=0.7486+0.6293-1\approx0.378
$$
(b)
$$
P(Z>-1)=\Phi(1)\approx0.8413
$$
(c)
$$
P(|Z|>2)=2\big[1-\Phi(2)\big]=2(0.0228)\approx0.0456
$$
:::

(c) is the "95% within two standard deviations" rule.
:::

:::example The Laplace density (PSet 10 P11)
:::orig [PSet 10 · Problem 11 ↗](pdfs/psets/PSet-10-with-Solutions.pdf#page=6)
Let $X$ have pdf $f(x)=\frac\lambda2e^{-\lambda|x|}$ for $x\in\mathbb R$, where $\lambda>0$.
(a) Verify that $f$ is a valid pdf.
(b) Find $\mathbb E[X]$ and $\operatorname{var}(X)$. You may use $\int_0^\infty x^ne^{-\lambda x}\,dx=n!/\lambda^{n+1}$.
(c) Find $P(|X|>t)$ for $t>0$.
:::

:::steps
(a) Non-negative; symmetric, so double the right half
$$
\int_{-\infty}^\infty f=2\cdot\frac\lambda2\int_0^\infty e^{-\lambda x}\,dx=\lambda\cdot\frac1\lambda=1
$$
(b) The mean exists ($\mathbb E|X|=1/\lambda<\infty$) and the pdf is symmetric about 0
$$
\mathbb E[X]=0
$$
Second moment with $n=2$
$$
\mathbb E[X^2]=2\cdot\frac\lambda2\int_0^\infty x^2e^{-\lambda x}\,dx=\lambda\cdot\frac{2}{\lambda^3}=\frac{2}{\lambda^2}=\operatorname{var}(X)
$$
(c) Two tails
$$
P(|X|>t)=2\cdot\frac\lambda2\int_t^\infty e^{-\lambda x}\,dx=e^{-\lambda t}
$$
:::

Tails decay like $e^{-\lambda|x|}$, slower than the Gaussian's $e^{-x^2/2}$: heavier tails. (A Laplace prior on weights gives L1 / lasso.)
:::

---

## 9. Eighteen MCQ traps from past papers

1. Maximising the margin = **minimising** $\lVert w\rVert$ and $\lVert w\rVert^2$ (both true).
2. Support vectors lie **closest** to the hyperplane and **determine** it; the others can be removed without change.
3. Large $C$: fewer violations, narrower margin. $C$ does not set the number of support vectors "directly".
4. A kernel is an inner product in feature space, $\phi(x_i)^\top\phi(x_j)$; not a distance, not a probability.
5. Polynomial kernel = explicit (finite) polynomial expansion with higher-degree interactions; RBF = infinite-dimensional.
6. Jacobian of $f:\mathbb R^n\to\mathbb R^m$ is $m\times n$, not symmetric in general, not the Hessian.
7. Hessian tells curvature and convexity, not the gradient direction or the step size.
8. $\nabla\tfrac12\lVert X\theta-y\rVert^2=X^\top(X\theta-y)$, linear in $\theta$.
9. QP $\tfrac12x^\top Px+q^\top x+r$ is convex iff $P\succeq0$ (diagonal is irrelevant; $q,r$ irrelevant).
10. In $\min f_0(x)$ s.t. $x\in\mathcal C$: $x$ = decision variables, $\mathcal C$ = constraints; $\mathcal C$ need not be finite.
11. $\operatorname{var}X=\mathbb E[X^2]-(\mathbb EX)^2$ = second **central** moment.
12. Epistemic uncertainty = about the model (parameters, structure); aleatoric = irreducible noise in the data.
13. Pairwise independence does not give mutual independence; the triple product alone does not give pairwise.
14. A pdf value can exceed 1; a probability cannot.
15. Singular values are non-negative and are not the eigenvalues of $A$ (unless $A$ is symmetric PSD).
16. PCA needs centring; it is unsupervised and can discard the direction that separates the classes.
17. SGD uses one sample, adds randomness and noise; it does not always converge faster.
18. Intersections of convex sets are convex; unions and differences need not be.

---

## 10. Drill (mark yourself like a viva)

:::check Fifteen questions, one line each
1. Is $\begin{bmatrix}3&2\\2&1\end{bmatrix}$ positive definite? Reason?
2. Singular values of $\begin{bmatrix}0&2\\0&0\end{bmatrix}$? Its rank?
3. You keep $k=2$ of eigenvalues $6,3,1$. Variance kept?
4. $\nabla_x(x^\top Ax+b^\top x)$ for a non-symmetric $A$?
5. One GD step on $f=x^2$ from $x_0=3$ with $\gamma=0.25$? For which $\gamma$ does GD converge?
6. Classify the critical point of $f=x^2+4xy+y^2$ at the origin.
7. Distance of $(1,1)$ from $3x_1+4x_2-2=0$?
8. Minimal slack of a point with $y=+1$ and $w^\top x+b=0.4$? Is it misclassified?
9. Dimension of the feature space of $(x^\top z+1)^3$ in $\mathbb R^2$?
10. $X\sim$ Uniform$[0,4]$: $\mathbb E[X^2]$ and $\operatorname{var}X$?
11. $P(A)=0.3$, $P(B)=0.5$, independent: $P(A\cup B)$?
12. $f(x)=cx$ on $[0,2]$. Find $c$ and $F(1)$.
13. Exponential$(\lambda=2)$: $P(X>1)$?
14. $X$ has $\mathbb E[X]=2$, $\operatorname{var}X=3$: mean and variance of $5-2X$?
15. Why does a kernel SVM never need $\phi(x)$ explicitly?
:::

:::solution Answers and marking
1. No: $\det=3-4=-1<0$, so one eigenvalue is negative (indefinite). *The reason earns the mark.*
2. $A^\top A=\begin{bmatrix}0&0\\0&4\end{bmatrix}$, so $\sigma_1=2$, $\sigma_2=0$; rank 1.
3. $(6+3)/10=90\%$.
4. $(A+A^\top)x+b$. Writing $2Ax+b$ loses the mark.
5. $x_1=3-0.25(2\cdot3)=1.5$; converges for $0<\gamma<1$ ($=2/f''$).
6. $H=\begin{bmatrix}2&4\\4&2\end{bmatrix}$, $\det=4-16<0$: saddle.
7. $|3+4-2|/\sqrt{9+16}=5/5=1$.
8. $\xi=\max(0,1-0.4)=0.6$: inside the street but correctly classified (misclassified needs $\xi>1$).
9. $\binom{2+3}{3}=10$.
10. $\int_0^4x^2\cdot\tfrac14\,dx=\tfrac{16}3$; $\operatorname{var}=\tfrac{16}3-4=\tfrac43=\tfrac{(4-0)^2}{12}$ ✓.
11. $0.3+0.5-0.3(0.5)=0.65$.
12. $\int_0^2cx\,dx=2c=1\Rightarrow c=\tfrac12$; $F(1)=\int_0^1\tfrac x2dx=\tfrac14$.
13. $e^{-2}\approx0.135$.
14. Mean $5-2(2)=1$; variance $(-2)^2\cdot3=12$. A negative variance loses the mark.
15. The dual problem and the decision rule use the data only through inner products $x_i^\top x_j$, which the kernel supplies as $K(x_i,x_j)=\phi(x_i)^\top\phi(x_j)$.
:::
