# Mock final — official format

Same shape as the Fall 2025 final: **Part I** select-all MCQs (tick every correct option; each wrong tick costs a mark; a question never goes below zero) and **Part II** written problems. It follows Dr. Zubair's announced scope: Notes 07 onwards, with no logistic regression and nothing from Notes 12 slides 116–120 or 131–136. Every numeric answer was checked in SymPy.

The real exam runs 8:00 to 11:00 (3 hours). This mock is shorter: **Part I 40 minutes, Part II 80 minutes.** Use your four hand-written sheets and a calculator, as in the exam. Then open the solutions and mark strictly: in Part II the reason earns the mark, not the final number.

## Part I — MCQs (select all that apply)

:::question Q1
A symmetric matrix $A$ is positive definite if and only if:
(a) all its entries are positive (b) all its eigenvalues are positive (c) $x^\top Ax>0$ for every $x\neq0$ (d) $\det A>0$
:::

:::question Q2
For any real matrix $A$, the matrix $A^\top A$:
(a) is symmetric (b) is positive semi-definite (c) is always invertible (d) has eigenvalues equal to the squared singular values of $A$
:::

:::question Q3
The singular values of $A\in\mathbb R^{m\times n}$:
(a) are non-negative (b) equal the eigenvalues of $A$ when $A$ is square (c) number of non-zero ones equals $\operatorname{rank}A$ (d) exist only when $m=n$
:::

:::question Q4
With singular values $\sigma_1\ge\sigma_2\ge\sigma_3>0$, the best rank-1 approximation $A_1$ satisfies:
(a) $\lVert A-A_1\rVert_2=\sigma_2$ (b) $\lVert A-A_1\rVert_F=\sqrt{\sigma_2^2+\sigma_3^2}$ (c) $A_1=\sigma_1u_1v_1^\top$ (d) $\lVert A-A_1\rVert_2=\sigma_1$
:::

:::question Q5
In PCA:
(a) the data must be centred before forming the covariance matrix (b) principal directions are eigenvectors of the covariance matrix (c) the projected features are uncorrelated (d) the first component always separates the classes best
:::

:::question Q6
You reduce 50-dimensional data to 3 features with PCA. The projection matrix $W$ in $z=W^\top(x-\mu)$ has size:
(a) $3\times50$ (b) $50\times3$ (c) $50\times50$ (d) $3\times3$
:::

:::question Q7
As the dimension $d$ grows with $\varepsilon$ fixed, the fraction of a unit cube within $\varepsilon$ of its surface:
(a) tends to 0 (b) equals $1-(1-\varepsilon)^d$ (c) tends to 1 (d) is independent of $d$
:::

:::question Q8
For $f:\mathbb R^n\to\mathbb R$, $f(x)=x^\top Ax$ with $A$ not symmetric:
(a) $\nabla f=2Ax$ (b) $\nabla f=(A+A^\top)x$ (c) $\nabla^2f=A+A^\top$ (d) $\nabla f$ is an $n\times n$ matrix
:::

:::question Q9
Which functions are convex on $\mathbb R$?
(a) $e^x$ (b) $\max(x,\ -2x)$ (c) $x^3$ (d) $|x|+x^2$
:::

:::question Q10
For gradient descent on $f(x)=\tfrac12x^\top Qx$ with $Q\succ0$:
(a) it converges for every step size (b) it converges when $0<\gamma<2/\lambda_{\max}(Q)$ (c) the update is $x\leftarrow x-\gamma Qx$ (d) one step lands on the minimum when $\gamma=1/\lambda$ and $Q=\lambda I$
:::

:::question Q11
A linear program $\min c^\top x$ subject to $Gx\preceq h$ (bounded, feasible):
(a) has an optimum at a vertex of the feasible polyhedron (b) is a convex problem (c) always has a unique solution (d) has a quadratic objective
:::

:::question Q12
In the soft-margin SVM, a training point with slack $\xi_i=0.4$:
(a) is misclassified (b) lies inside the margin but on the correct side (c) contributes $0.4C$ to the objective (d) is not a support vector
:::

:::question Q13
Increasing $C$ in a soft SVM tends to:
(a) widen the margin (b) penalise margin violations more (c) move towards the hard SVM (d) reduce overfitting
:::

:::question Q14
The Gaussian (RBF) kernel $K(x,z)=\exp(-\gamma\lVert x-z\rVert^2)$:
(a) takes values in $(0,1]$ (b) equals 1 when $x=z$ (c) corresponds to a finite feature map (d) gives a smoother boundary as $\gamma$ grows
:::

:::question Q15
For a continuous random variable with pdf $f$ and CDF $F$:
(a) $f(x)\le1$ for all $x$ (b) $P(X=a)=0$ (c) $F'(x)=f(x)$ where $f$ is continuous (d) $P(a<X\le b)=F(b)-F(a)$
:::

:::question Q16
Which are always true?
(a) $\mathbb E[X+Y]=\mathbb E[X]+\mathbb E[Y]$ (b) $\operatorname{var}(X+5)=\operatorname{var}X+5$ (c) $\operatorname{var}(3X+2)=9\operatorname{var}X$ (d) $\mathbb E[X^2]\ge(\mathbb E[X])^2$
:::

:::question Q17
$A$ and $B$ are independent events with $0<P(A)<1$ and $0<P(B)<1$. Then:
(a) $P(A\cap B)=P(A)P(B)$ (b) $P(A\mid B)=P(A)$ (c) $A$ and $B$ are disjoint (d) $A$ and $B^c$ are independent
:::

:::question Q18
For a joint pmf $p_{XY}(x,y)$:
(a) $p_X(x)=\sum_yp_{XY}(x,y)$ (b) $p_{Y\mid X}(y\mid x)=p_{XY}(x,y)/p_X(x)$ (c) one cell with $p_{XY}(x,y)=p_X(x)p_Y(y)$ proves independence (d) all the entries sum to 1
:::

:::question Q19
$X\sim N(2,9)$. Then:
(a) $(X-2)/9\sim N(0,1)$ (b) $P(X>2)=\tfrac12$ (c) $P(-1<X<5)\approx0.68$ (d) the pdf peaks at $x=2$
:::

:::question Q20
A hard-margin SVM is trained on separable data. Then:
(a) removing a point that is not a support vector leaves the classifier unchanged (b) training is a convex QP (c) the margin width is $\lVert w\rVert$ (d) every training point satisfies $y_i(w^\top x_i+b)\ge1$
:::

:::solution Part I answers and reasons
1. **(b), (c).** Positive entries do not suffice ($\begin{bmatrix}1&2\\2&1\end{bmatrix}$); $\det>0$ also holds for negative definite matrices ($-I$ in 2-D).
2. **(a), (b), (d).** $x^\top A^\top Ax=\lVert Ax\rVert^2\ge0$; invertible only with independent columns.
3. **(a), (c).** They are square roots of the eigenvalues of $A^\top A$, not eigenvalues of $A$ (unless $A$ is symmetric PSD); the SVD exists for every shape.
4. **(a), (b), (c).** Eckart–Young.
5. **(a), (b), (c).** PCA ignores labels.
6. **(b).** One column per kept direction, each of length 50; $W^\top$ is $3\times50$.
7. **(b), (c).**
8. **(b), (c).** The gradient is a vector of length $n$.
9. **(a), (b), (d).** $x^3$ has $f''=6x<0$ for $x<0$. Pointwise max of affine functions and sums of convex functions are convex.
10. **(b), (c), (d).** With $Q=\lambda I$, $x-\tfrac1\lambda\lambda x=0$.
11. **(a), (b).** Ties (a whole edge optimal) are possible, so not always unique.
12. **(b), (c).** $0<\xi\le1$: inside the street, correct side; any point with $\xi>0$ is a support vector.
13. **(b), (c).** Larger $C$ narrows the margin and can overfit.
14. **(a), (b).** Infinite-dimensional; large $\gamma$ makes the boundary wiggly.
15. **(b), (c), (d).** A density can exceed 1.
16. **(a), (c), (d).** A shift does not change the spread, so (b) should read $\operatorname{var}(X+5)=\operatorname{var}X$. (d) is $\operatorname{var}X\ge0$.
17. **(a), (b), (d).** Disjoint events with positive probabilities are dependent. For (d): $P(A\cap B^c)=P(A)-P(A)P(B)=P(A)P(B^c)$.
18. **(a), (b), (d).** Independence needs **every** cell to factorise; one failing cell disproves it, one matching cell proves nothing.
19. **(b), (c), (d).** Divide by $\sigma=3$, not by the variance 9. $(-1,5)$ is one standard deviation either side of the mean.
20. **(a), (b), (d).** The width is $2/\lVert w\rVert$.
:::

## Part II — written problems

:::question Problem 1 · SVD (6 marks)
Let $A=\begin{bmatrix}1&1\\0&1\\1&0\end{bmatrix}$.
(a) Find the singular values of $A$ and its rank.
(b) Find $v_1,v_2$ and $u_1,u_2$.
(c) Write the best rank-1 approximation $A_1$ and its Frobenius error.
:::

:::solution Solution and marking
:::steps
(a) Gram matrix [1]
$$
A^\top A=\begin{bmatrix}2&1\\1&2\end{bmatrix}
$$
Eigenvalues $2\pm1$, so [1]
$$
\lambda_1=3,\ \lambda_2=1\quad\Rightarrow\quad\sigma_1=\sqrt3,\ \sigma_2=1,\qquad\operatorname{rank}A=2
$$
(b) Unit eigenvectors of $A^\top A$ [1]
$$
v_1=\tfrac1{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix},\qquad v_2=\tfrac1{\sqrt2}\begin{bmatrix}1\\-1\end{bmatrix}
$$
$u_i=Av_i/\sigma_i$ [1]
$$
u_1=\frac{1}{\sqrt3}\cdot\frac{1}{\sqrt2}\begin{bmatrix}2\\1\\1\end{bmatrix}=\frac1{\sqrt6}\begin{bmatrix}2\\1\\1\end{bmatrix},\qquad u_2=\frac{1}{\sqrt2}\begin{bmatrix}0\\-1\\1\end{bmatrix}
$$
(For the full $3\times3$ $U$, complete with $u_3=\tfrac1{\sqrt3}(1,-1,-1)$, orthogonal to both.)
(c) Keep the first term [1]
$$
A_1=\sigma_1u_1v_1^\top=\sqrt3\cdot\frac{1}{\sqrt6}\begin{bmatrix}2\\1\\1\end{bmatrix}\frac1{\sqrt2}\begin{bmatrix}1&1\end{bmatrix}=\begin{bmatrix}1&1\\0.5&0.5\\0.5&0.5\end{bmatrix}
$$
Error [1]
$$
\lVert A-A_1\rVert_F=\sigma_2=1
$$
:::
Check: $A-A_1=\begin{bmatrix}0&0\\-0.5&0.5\\0.5&-0.5\end{bmatrix}$, whose squared entries sum to $1$ ✓.
:::

:::question Problem 2 · PCA (5 marks)
Four observations: $(0,0)$, $(2,2)$, $(1,3)$, $(3,1)$.
(a) Compute the mean and the covariance matrix (divide by $n$).
(b) Find the principal components and the fraction of variance kept with $k=1$.
(c) Give the 1-D feature $z$ of the point $(0,0)$.
:::

:::solution Solution and marking
:::steps
(a) Mean and centred data [1]
$$
\mu=\begin{bmatrix}1.5\\1.5\end{bmatrix},\qquad X_c=\begin{bmatrix}-1.5&-1.5\\0.5&0.5\\-0.5&1.5\\1.5&-0.5\end{bmatrix}
$$
Covariance [1]
$$
S=\tfrac14X_c^\top X_c=\begin{bmatrix}1.25&0.25\\0.25&1.25\end{bmatrix}
$$
(b) Eigen-pairs ($a\pm b$ pattern) [1]
$$
\lambda_1=1.5,\ q_1=\tfrac1{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix};\qquad\lambda_2=1,\ q_2=\tfrac1{\sqrt2}\begin{bmatrix}1\\-1\end{bmatrix}
$$
Variance kept [1]
$$
T(1)=\frac{1.5}{2.5}=60\%
$$
(c) Project the centred point [1]
$$
z=q_1^\top\big((0,0)-\mu\big)=\tfrac1{\sqrt2}(-1.5-1.5)=-\tfrac{3}{\sqrt2}\approx-2.12
$$
:::
Only 60% is kept: the second direction carries almost as much spread, so dropping it loses a lot. A reason like this is worth a mark in a "should we reduce to 1-D?" question.
:::

:::question Problem 3 · Gradient, Hessian, GD (6 marks)
$f(x)=x_1^2+x_1x_2+2x_2^2-3x_1$.
(a) Write $f$ as $\tfrac12x^\top Qx+c^\top x$ and give $\nabla f$ and $\nabla^2f$.
(b) Is $f$ convex? Find its minimiser and minimum value.
(c) Take one gradient-descent step from $x_0=0$ with $\gamma=0.2$, and give the range of $\gamma$ for convergence.
:::

:::solution Solution and marking
:::steps
(a) Match coefficients ($\tfrac12Q_{11}=1$, $Q_{12}=1$, $\tfrac12Q_{22}=2$) [1]
$$
Q=\begin{bmatrix}2&1\\1&4\end{bmatrix},\qquad c=\begin{bmatrix}-3\\0\end{bmatrix}
$$
Gradient and Hessian [1]
$$
\nabla f=Qx+c=\begin{bmatrix}2x_1+x_2-3\\x_1+4x_2\end{bmatrix},\qquad\nabla^2f=Q
$$
(b) Convex: $\lambda(Q)=3\pm\sqrt2>0$ (or $2>0$ and $\det=7>0$) [1]. Solve $\nabla f=0$: the second row gives $x_1=-4x_2$, then $-8x_2+x_2=3$ [1]
$$
x^*=\begin{bmatrix}12/7\\-3/7\end{bmatrix},\qquad f(x^*)=-\frac{18}{7}
$$
(c) One step [1]
$$
x_1=x_0-0.2\,\nabla f(0)=-0.2\begin{bmatrix}-3\\0\end{bmatrix}=\begin{bmatrix}0.6\\0\end{bmatrix}
$$
Convergence range [1]
$$
0<\gamma<\frac{2}{\lambda_{\max}}=\frac{2}{3+\sqrt2}\approx0.453
$$
:::
:::

:::question Problem 4 · Reading a soft SVM (5 marks)
A soft SVM returns $w=(1,-1)$, $b=0$. Training data: $(2,0)$ and $(0.5,0)$ with $y=+1$; $(1,2)$ and $(2,1)$ with $y=-1$.
(a) Compute the minimal slack of each point and say which are inside the margin or misclassified.
(b) Compute the objective with $C=1$.
(c) Give the margin width and the distance of $(0.5,0)$ from the boundary.
:::

:::solution Solution and marking
Use $\xi_i=\max\big(0,1-y_i(w^\top x_i+b)\big)$ with $w^\top x=x_1-x_2$. [1 for the formula]

| point | $y$ | $w^\top x+b$ | $y(w^\top x+b)$ | $\xi$ | status |
|---|---|---|---|---|---|
| $(2,0)$ | $+1$ | $2$ | $2$ | $0$ | outside margin, correct |
| $(0.5,0)$ | $+1$ | $0.5$ | $0.5$ | $0.5$ | inside the street, correct |
| $(1,2)$ | $-1$ | $-1$ | $1$ | $0$ | on the margin (support vector) |
| $(2,1)$ | $-1$ | $1$ | $-1$ | $2$ | misclassified |

[2 for the table]

:::steps
(b) Objective [1]
$$
\tfrac12\lVert w\rVert^2+C\sum\xi_i=\tfrac12(2)+1\cdot(0+0.5+0+2)=3.5
$$
(c) Margin width and a distance [1]
$$
\frac{2}{\lVert w\rVert}=\frac{2}{\sqrt2}=\sqrt2,\qquad\operatorname{dist}\big((0.5,0)\big)=\frac{|0.5|}{\sqrt2}\approx0.354
$$
:::
:::

:::question Problem 5 · A kernel (3 marks)
For $K(x,z)=(x^\top z)^2$ on $\mathbb R^2$, find $\phi$ with $K(x,z)=\phi(x)^\top\phi(z)$ and check it on $x=(1,-1)$, $z=(2,3)$.
:::

:::solution Solution and marking
:::steps
Expand [1]
$$
(x_1z_1+x_2z_2)^2=x_1^2z_1^2+2x_1x_2z_1z_2+x_2^2z_2^2
$$
Feature map [1]
$$
\phi(x)=\begin{bmatrix}x_1^2\\\sqrt2\,x_1x_2\\x_2^2\end{bmatrix}
$$
Check [1]: $x^\top z=2-3=-1$, so $K=1$; and $\phi(x)=(1,-\sqrt2,1)$, $\phi(z)=(4,6\sqrt2,9)$
$$
\phi(x)^\top\phi(z)=4-12+9=1\ \checkmark
$$
:::
:::

:::question Problem 6 · pdf, CDF, expectation (7 marks)
$X$ has pdf $f(x)=cx^2$ on $[0,3]$ and $0$ elsewhere.
(a) Find $c$. (b) Find the CDF. (c) Find $P(1<X\le2)$ two ways. (d) Find $\mathbb E[X]$, $\operatorname{var}(X)$, $\mathbb E[2X+1]$ and $\operatorname{var}(2X+1)$.
:::

:::solution Solution and marking
:::steps
(a) Total area 1 [1]
$$
c\int_0^3x^2\,dx=c\cdot9=1\ \Rightarrow\ c=\tfrac19
$$
(b) Running area [1]
$$
F(x)=\begin{cases}0,&x<0\\x^3/27,&0\le x\le3\\1,&x>3\end{cases}
$$
(c) From the CDF, and from the pdf [1]
$$
F(2)-F(1)=\frac{8-1}{27}=\frac7{27},\qquad\int_1^2\frac{x^2}{9}\,dx=\frac{8-1}{27}=\frac7{27}
$$
(d) Mean [1]
$$
\mathbb E[X]=\int_0^3x\cdot\frac{x^2}9\,dx=\frac{81}{36}=\frac94
$$
Second moment and variance [2]
$$
\mathbb E[X^2]=\int_0^3\frac{x^4}{9}\,dx=\frac{243}{45}=\frac{27}5,\qquad\operatorname{var}X=\frac{27}5-\frac{81}{16}=\frac{27}{80}
$$
Linearity and scaling [1]
$$
\mathbb E[2X+1]=2\cdot\tfrac94+1=\tfrac{11}2,\qquad\operatorname{var}(2X+1)=4\cdot\tfrac{27}{80}=\tfrac{27}{20}
$$
:::
:::

:::question Problem 7 · Bayes and a discrete expectation (4 marks)
(a) A disease affects 1% of people. A test detects it with probability 0.95 and gives a false positive with probability 0.05. Find $P(\text{disease}\mid+)$.
(b) $X$ takes values $0,1,2$ with probabilities $0.2,0.5,0.3$. Find $\mathbb E[X]$ and $\operatorname{var}(X)$.
:::

:::solution Solution and marking
:::steps
(a) Evidence [1]
$$
P(+)=0.95(0.01)+0.05(0.99)=0.0095+0.0495=0.059
$$
Posterior [1]
$$
P(D\mid+)=\frac{0.0095}{0.059}\approx0.161
$$
(b) Mean [1]
$$
\mathbb E[X]=0(0.2)+1(0.5)+2(0.3)=1.1
$$
Variance [1]
$$
\mathbb E[X^2]=0.5+4(0.3)=1.7,\qquad\operatorname{var}X=1.7-1.21=0.49
$$
:::
Only 16% of positives are sick: the base rate dominates.
:::

:::question Problem 8 · Hard SVM by hand (4 marks)
Class $+1$: $(3,3)$, $(4,3)$. Class $-1$: $(1,1)$, $(0,1)$.
(a) Identify the support vectors and find $w$ and $b$ for the maximum-margin boundary $w^\top x+b=0$.
(b) Give the margin width and check all four constraints.
(c) A new point $(2,2)$ with label $-1$ is added. Is the data still separable? What happens to the margin?
:::

:::solution Solution and marking
:::steps
(a) The closest cross-class pair are the support vectors, and $w$ is parallel to their difference [1]
$$
x_+=(3,3),\quad x_-=(1,1),\qquad w=\alpha\begin{bmatrix}2\\2\end{bmatrix}
$$
Subtract the two margin equations, then use $x_+$ for the bias [1]
$$
w^\top(x_+-x_-)=8\alpha=2\ \Rightarrow\ w=\begin{bmatrix}1/2\\1/2\end{bmatrix},\qquad3+b=1\ \Rightarrow\ b=-2
$$
(b) Width, and scores of $(3,3),(4,3),(1,1),(0,1)$ [1]
$$
\frac2{\lVert w\rVert}=2\sqrt2\approx2.83,\qquad w^\top x+b=1,\ 1.5,\ -1,\ -1.5\ \checkmark
$$
(c) The new point scores $2-2=0$, so $y\cdot0=0<1$: its constraint is violated and the boundary must move. The closest pair is now $(3,3)$ and $(2,2)$ [1]
$$
w=\begin{bmatrix}1\\1\end{bmatrix},\quad b=-5:\qquad x_1+x_2=5,\qquad\text{width }\frac2{\sqrt2}=\sqrt2
$$
:::
Still separable, but one point halves the margin.
:::
