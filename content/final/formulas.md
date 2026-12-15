# Final formula sheet — text formulas, then your six cheat-sheet sides

Part 1 is every formula on the syllabus, grouped by lecture, in the order you would use it in a question. Part 2 is the **six A4 sides** (three sheets, both sides) laid out for you to copy by hand onto the three sheets the exam allows: formulas, recipes, the worked numericals from past papers and problem sets, and the MCQ traps. Copying them out is itself good revision.

<div class="pdf-links">
<a href="#part-2-the-six-cheat-sheet-sides-to-copy-by-hand">Jump to the six sheet images ↓</a>
<a href="final-review.html">One-page final review</a>
<a href="final-past-paper.html">Fall 2025 final, solved</a>
</div>

:::warn Hand-written only
The rules allow **three hand-written two-sided A4 sheets**. The images are a template to copy, not something to print and bring.
:::

## Part 1 — the formulas

### Definite matrices and SVD (Notes 07)

$$
A\succ0\iff x^\top Ax>0\ \ \forall x\neq0\iff\lambda_i>0\ \ \forall i;\qquad A\succeq0\iff\lambda_i\ge0;\qquad\begin{bmatrix}a&b\\b&c\end{bmatrix}\succ0\iff a>0,\ ac-b^2>0
$$
$$
x^\top A^\top Ax=\lVert Ax\rVert^2\ge0\quad\Rightarrow\quad A^\top A\succeq0
$$
$$
A=U\Sigma V^\top=\sum_{i=1}^r\sigma_iu_iv_i^\top,\qquad A^\top Av_i=\sigma_i^2v_i,\qquad u_i=\frac{Av_i}{\sigma_i},\qquad\operatorname{rank}A=\#\{\sigma_i>0\}
$$
$$
A_k=\sum_{i=1}^k\sigma_iu_iv_i^\top,\qquad\lVert A-A_k\rVert_2=\sigma_{k+1},\qquad\lVert A-A_k\rVert_F=\sqrt{\sigma_{k+1}^2+\cdots+\sigma_r^2},\qquad\lVert A\rVert_F^2=\sum_i\sigma_i^2
$$

### Curse of dimensionality and PCA (Notes 08)

$$
\text{shell fraction}=1-(1-\varepsilon)^d\to1,\qquad k\text{ bins per axis}\Rightarrow k^d\text{ cells}
$$
$$
\mu=\frac1n\sum_ix_i,\qquad S=\frac1n\sum_i(x_i-\mu)(x_i-\mu)^\top=\frac1nX_c^\top X_c,\qquad S=Q\Lambda Q^\top
$$
$$
z=W^\top(x-\mu),\quad W=\begin{bmatrix}q_1&\cdots&q_k\end{bmatrix}\in\mathbb R^{d\times k},\qquad T(k)=\frac{\sum_{i\le k}\lambda_i}{\sum_{i\le d}\lambda_i},\qquad\lambda_i=\frac{\sigma_i(X_c)^2}{n}
$$

### Vector calculus (Notes 09)

$$
\nabla f\in\mathbb R^n,\qquad J=\Big[\frac{\partial f_i}{\partial x_j}\Big]\in\mathbb R^{m\times n},\qquad H=\Big[\frac{\partial^2f}{\partial x_i\partial x_j}\Big]=H^\top
$$
$$
\nabla a^\top x=a,\qquad\nabla x^\top Ax=(A+A^\top)x,\qquad\nabla\lVert Ax-b\rVert^2=2A^\top(Ax-b),\qquad\nabla^2\lVert Ax-b\rVert^2=2A^\top A
$$
$$
f(x_0+\delta)\approx f(x_0)+\nabla f(x_0)^\top\delta+\tfrac12\delta^\top H(x_0)\delta,\qquad\sigma'(z)=\sigma(z)\big(1-\sigma(z)\big)
$$

### Convexity and gradient descent (Notes 09)

$$
f\big(\theta x+(1-\theta)y\big)\le\theta f(x)+(1-\theta)f(y),\qquad\nabla^2f\succeq0,\qquad f(y)\ge f(x)+\nabla f(x)^\top(y-x),\qquad f(\mathbb EX)\le\mathbb Ef(X)
$$
$$
x_{k+1}=x_k-\gamma\nabla f(x_k),\qquad\text{quadratic: }0<\gamma<\frac{2}{\lambda_{\max}(Q)},\qquad\theta^*_{\text{ridge}}=\big(X^\top X+N\lambda I\big)^{-1}X^\top y
$$

### Convex optimisation (Notes 10)

$$
\min_xf_0(x)\ \ \text{s.t.}\ \ f_i(x)\le0\ (\text{convex}),\ \ h_j(x)=0\ (\text{affine})
$$
$$
\text{LP: }\min c^\top x\ \ \text{s.t. }Gx\preceq h,\ Ax=b\qquad\text{QP: }\min\tfrac12x^\top Px+q^\top x+r\ \ \text{s.t. }Gx\preceq h,\ Ax=b,\ \ P\succeq0
$$

### Support vector machines (Notes 11)

$$
\operatorname{dist}(x_0)=\frac{|w^\top x_0+b|}{\lVert w\rVert},\qquad\text{margin}=\frac{2}{\lVert w\rVert}
$$
$$
\text{hard: }\min\tfrac12\lVert w\rVert^2\ \ \text{s.t. }y_i(w^\top x_i+b)\ge1;\qquad\text{soft: }\min\tfrac12\lVert w\rVert^2+C\sum_i\xi_i\ \ \text{s.t. }y_i(w^\top x_i+b)\ge1-\xi_i,\ \xi_i\ge0
$$
$$
\xi_i=\max\big(0,\ 1-y_i(w^\top x_i+b)\big),\qquad K(x,z)=\phi(x)^\top\phi(z),\qquad(x^\top z+1)^p\text{ in }\mathbb R^2:\ \dim=\binom{2+p}{p},\qquad e^{-\gamma\lVert x-z\rVert^2}
$$

### Probability (Notes 12)

$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)},\qquad P(B)=\sum_iP(B\mid A_i)P(A_i),\qquad P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}
$$
$$
P(a\le X\le b)=\int_a^bf(x)\,dx,\qquad F(x)=\int_{-\infty}^xf(t)\,dt,\qquad f=F',\qquad P(a<X\le b)=F(b)-F(a)
$$
$$
\mathbb E[g(X)]=\sum_xg(x)p(x)=\int g(x)f(x)\,dx,\qquad\operatorname{var}X=\mathbb E[X^2]-(\mathbb EX)^2,\qquad\operatorname{var}(aX+b)=a^2\operatorname{var}X
$$
$$
\operatorname{cov}(X,Y)=\mathbb E[XY]-\mathbb EX\,\mathbb EY,\qquad\operatorname{var}(X+Y)=\operatorname{var}X+\operatorname{var}Y+2\operatorname{cov}(X,Y),\qquad\mathbb EY=\mathbb E\big[\mathbb E[Y\mid X]\big]
$$
$$
Z=\frac{X-m}{\sigma}\sim N(0,1),\qquad H(p)=-\sum p\log p,\qquad\mathrm{KL}(p\Vert q)=\sum p\log\frac pq\ge0,\qquad\operatorname{softmax}(z)_k=\frac{e^{z_k}}{\sum_je^{z_j}}
$$

| distribution | mean | variance |
|---|---|---|
| Bernoulli$(p)$ | $p$ | $p(1-p)$ |
| Binomial$(n,p)$ | $np$ | $np(1-p)$ |
| Poisson$(\lambda)$ | $\lambda$ | $\lambda$ |
| Uniform$[a,b]$ | $(a+b)/2$ | $(b-a)^2/12$ |
| Exponential$(\lambda)$ | $1/\lambda$ | $1/\lambda^2$ |
| Laplace$(\lambda)$ | $0$ | $2/\lambda^2$ |
| Gaussian $N(m,\sigma^2)$ | $m$ | $\sigma^2$ |

### Logistic regression to the boundary (Notes 13)

$$
h_\theta(x)=\sigma(\theta^\top x)=\frac{1}{1+e^{-\theta^\top x}}=P(y=1\mid x),\qquad\sigma(-z)=1-\sigma(z),\qquad\theta^\top x=\ln\frac{p}{1-p}
$$
$$
\hat y=1\iff\theta^\top x>0,\qquad\text{boundary }\theta^\top x=0,\qquad\text{threshold }t:\ \theta^\top x=\ln\frac{t}{1-t},\qquad\text{circle: }\theta=(-r^2,0,0,1,1)
$$

## Part 2 — the six cheat-sheet sides to copy by hand

Each image is one A4 side at print resolution. Tap to zoom; use the links to open full size.

| Sheet | Side | Contents |
|---|---|---|
| 1 | front | Definite matrices, SVD recipe, two SVDs worked |
| 1 | back | Curse of dimensionality, PCA steps and example, derivative identities |
| 2 | front | Taylor, convexity, gradient descent (worked), LP and QP |
| 2 | back | SVM: hard, soft, slacks, hinge, last year's SVM, kernels |
| 3 | front | Probability rules, Bayes examples, counting, pmfs, pdf and CDF, Gaussian |
| 3 | back | Expectation, variance, covariance, entropy and KL, logistic regression, MCQ traps |

<div class="sheet-imgs">
<a class="zoom" href="assets/sheets/final-sheet-1.png"><img src="assets/sheets/final-sheet-1.png" alt="Cheat sheet side 1: definite matrices and SVD" loading="lazy"></a>
<a class="zoom" href="assets/sheets/final-sheet-2.png"><img src="assets/sheets/final-sheet-2.png" alt="Cheat sheet side 2: curse of dimensionality, PCA, vector calculus" loading="lazy"></a>
<a class="zoom" href="assets/sheets/final-sheet-3.png"><img src="assets/sheets/final-sheet-3.png" alt="Cheat sheet side 3: Taylor, convexity, gradient descent, convex optimisation" loading="lazy"></a>
<a class="zoom" href="assets/sheets/final-sheet-4.png"><img src="assets/sheets/final-sheet-4.png" alt="Cheat sheet side 4: support vector machines" loading="lazy"></a>
<a class="zoom" href="assets/sheets/final-sheet-5.png"><img src="assets/sheets/final-sheet-5.png" alt="Cheat sheet side 5: probability rules, pdf and CDF" loading="lazy"></a>
<a class="zoom" href="assets/sheets/final-sheet-6.png"><img src="assets/sheets/final-sheet-6.png" alt="Cheat sheet side 6: expectation, information, logistic regression, traps" loading="lazy"></a>
</div>

Full-size files: [side 1](assets/sheets/final-sheet-1.png) · [side 2](assets/sheets/final-sheet-2.png) · [side 3](assets/sheets/final-sheet-3.png) · [side 4](assets/sheets/final-sheet-4.png) · [side 5](assets/sheets/final-sheet-5.png) · [side 6](assets/sheets/final-sheet-6.png)
