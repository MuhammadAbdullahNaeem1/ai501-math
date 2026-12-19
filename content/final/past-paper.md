# Past papers for the final — Fall 2025 final, and 2025 Quizzes 4 and 5

Last year's final is the best guide to this year's: same instructor, same format (Part I MCQs, Part II problems). Every question is shown **as it was set**, then solved. Scope follows Dr. Zubair's announcement: Notes 07 onwards, **without** Notes 12 slides 116–120 and 131–136 and **without** the logistic regression notes.

- **In scope** — practise it. Each of these also sits in its topic section of the [one-page final review](final-review.html).
- **Not on the 2026 final** — logistic regression, softmax, MLE, MAP, naive Bayes and Bayesian inference. These are collected at the bottom, answered briefly, so they do not distract you.

The 2024 and 2025 **mid** questions on SVD and PCA, 2025 HW2 and 2025 HW3 are solved in the final review, in [§2](final-review.html#past-papers-on-this-section-svd), [§3](final-review.html#past-papers-on-this-section-pca), [§4](final-review.html#past-papers-on-this-section-vector-calculus) and [§7](final-review.html#past-papers-on-this-section-svm).

<div class="pdf-links">
<a href="pdfs/past/Final-2025-Part1.pdf">Fall 2025 final Part I (PDF)</a>
<a href="pdfs/past/Final-2025-Part2.pdf">Fall 2025 final Part II with solutions (PDF)</a>
<a href="pdfs/past/Quiz-2025-4.pdf">2025 Quiz 4</a>
<a href="pdfs/past/Quiz-2025-5.pdf">2025 Quiz 5</a>
<a href="quiz9-prep.html#part-1-last-year-39-s-probability-quiz-2025-quiz-6-solved">2025 Quiz 6 (on the Quiz 9 page)</a>
<a href="quiz8-prep.html#part-2-last-year-39-s-svm-homework-2025-hw3">2025 HW3 SVM (on the Quiz 8 page)</a>
</div>

:::exam What last year's paper tells you
**Part I** (50 min, 75 points, 25 MCQs): *select ALL (up to three) correct; −1 for each wrong tick; never below 0.* So tick only what you can justify. **Part II** (60%, 9 problems, 30 points): one gradient/Hessian/convexity proof, one Bayes total-probability computation, one SVM by hand, one kernel feature map, one SGD computation, one logistic decision boundary (**out** this year), one "state the primal" question. Expect a similar mix, with PCA/SVD and pdf/CDF/mean/variance added, since Notes 07–08 are on your final.
:::

## Part I — the in-scope MCQs, answered

The answer sheet marks are **select all that apply**. The bold letters are the correct choices; the line after each gives the one-line reason you should be able to say.

:::question Q1 · Kernel function (In scope)
:::orig Fall 2025 final, Part I, Q1
A kernel function $K(x_i,x_j)$ represents: (a) Euclidean distance (b) Inner product in feature space (c) $\phi(x_i)^\top\phi(x_j)$ (d) A probability measure
:::
:::solution Answer: (b), (c)
A kernel is defined as $K(x_i,x_j)=\phi(x_i)^\top\phi(x_j)$, an inner product in the feature space. It is not a distance (RBF uses a distance inside, but its value is a similarity) and not a probability measure.
:::
:::

:::question Q2 · Polynomial kernel (In scope)
:::orig Fall 2025 final, Part I, Q2
The polynomial kernel corresponds to: (a) Infinite-dimensional mapping (b) Explicit polynomial feature expansion (c) Higher-degree feature interactions (d) Linear classification
:::
:::solution Answer: (b), (c)
$(x^\top z+1)^p$ expands into a **finite** list of monomials of degree $\le p$ (6 of them for $p=2$ in $\mathbb R^2$), which include products like $x_1x_2$: interactions. Infinite-dimensional is the RBF kernel. The boundary it gives is non-linear in the input space, so (d) is not what it "corresponds to".
:::
:::

:::question Q3 · Epistemic uncertainty (In scope, L12 slide 4–5)
:::orig Fall 2025 final, Part I, Q3
Epistemic uncertainty refers to uncertainty due to: (a) Measurement noise (b) Uncertainty in model parameters (c) Uncertainty in model structure (d) Irreducible randomness in data
:::
:::solution Answer: (b), (c)
Epistemic = lack of knowledge about the **model** (its parameters and its structure); it shrinks with more data. Measurement noise and irreducible randomness are **aleatoric**.
:::
:::

:::question Q4 · Variance (In scope)
:::orig Fall 2025 final, Part I, Q4
Variance of a random variable can be written as: (a) $\operatorname{Var}(X)=\mathbb E[X^2]-(\mathbb E[X])^2$ (b) $\mathbb E[X^2]+(\mathbb E[X])^2$ (c) Second central moment (d) First raw moment
:::
:::solution Answer: (a), (c)
$\operatorname{var}X=\mathbb E[(X-m)^2]$ is the second central moment; expanding gives $\mathbb E[X^2]-m^2$. The first raw moment is the mean.
:::
:::

:::question Q8 · Bayes' rule (In scope as Bayes' rule; PSet 10 P3 uses the words prior/posterior)
:::orig Fall 2025 final, Part I, Q8
In the Bayesian learning framework, Bayes' rule can be written as: (a) $P(\theta\mid D)=\dfrac{P(D\mid\theta)P(\theta)}{P(D)}$ (b) $P(D\mid\theta)=\dfrac{P(\theta\mid D)P(D)}{P(\theta)}$ always implies $P(D)$ depends on $\theta$ (c) $P(\theta)$ is the prior and $P(\theta\mid D)$ is the posterior (d) $P(D)$ is the likelihood
:::
:::solution Answer: (a), (c)
(a) is Bayes' rule. (b) rearranges it correctly but the claim "$P(D)$ depends on $\theta$" is false: the evidence is a sum over all $\theta$. (d) $P(D)$ is the evidence; the likelihood is $P(D\mid\theta)$.
:::
:::

:::question Q14 · Counting outcomes (In scope as counting, L12 combinatorics)
:::orig Fall 2025 final, Part I, Q14
If $d=6$ binary features, then representing the full conditional $P(x\mid y)$ (without naïve assumption) requires accounting for: (a) $2d=12$ outcomes (b) $2^d=64$ outcomes per class (c) $d^2=36$ outcomes (d) $2^{d+1}=256$ outcomes per class
:::
:::solution Answer: (b)
Each of the 6 features has 2 values, so there are $2^6=64$ joint values of $x$, for each class. (d) is wrong twice: $2^{7}=128$, not 256.
:::
:::

:::question Q16 · Jacobian (In scope)
:::orig Fall 2025 final, Part I, Q16
For a vector-valued function $f:\mathbb R^n\to\mathbb R^m$, the Jacobian: (a) Is always symmetric (b) Is an $m\times n$ matrix (c) Contains first-order partial derivatives (d) Is equivalent to the Hessian
:::
:::solution Answer: (b), (c)
$J_{ij}=\partial f_i/\partial x_j$: rows are outputs, columns are inputs. It need not be square, so not symmetric. The Hessian is the Jacobian of the **gradient** of a scalar function, a different object.
:::
:::

:::question Q17 · Hessian (In scope)
:::orig Fall 2025 final, Part I, Q17
The Hessian provides information about: (a) Local curvature (b) Convexity of the function (c) Gradient direction (d) Step size
:::
:::solution Answer: (a), (b)
Second derivatives measure curvature; $H\succeq0$ everywhere is the convexity test. The gradient gives the direction; the step size is our choice.
:::
:::

:::question Q18 · Least-squares gradient (In scope)
:::orig Fall 2025 final, Part I, Q18
For the least-squares function $f(\theta)=\frac12\lVert X\theta-y\rVert^2$, the gradient is: (a) $X(X\theta-y)$ (b) $X^\top(X\theta-y)$ (c) $(X\theta-y)^\top X$ (d) Linear in $\theta$
:::
:::solution Answer: (b), (d)
$\nabla\tfrac12\lVert X\theta-y\rVert^2=X^\top(X\theta-y)=X^\top X\theta-X^\top y$, which is linear (affine) in $\theta$. (a) has the wrong shape; (c) is the row-vector derivative, the transpose of the gradient — with the course's column-vector convention it is not "the gradient".
:::
:::

:::question Q19 · SGD (In scope)
:::orig Fall 2025 final, Part I, Q19
Compared to batch gradient descent, stochastic gradient descent: (a) Uses the full dataset per update (b) Introduces randomness in updates (c) Produces noisier trajectories (d) Always converges faster
:::
:::solution Answer: (b), (c)
SGD uses one random sample per update: cheap and noisy. "Always" makes (d) false: it is cheaper per step, not guaranteed faster to converge.
:::
:::

:::question Q20 · Optimisation problem anatomy (In scope, L10)
:::orig Fall 2025 final, Part I, Q20
In the formulation $\min_xf_0(x)$ subject to $x\in\mathcal C$: (a) $f_0(x)$ defines the feasible set (b) $x$ represents the decision variables (c) $\mathcal C$ encodes the constraints (d) $\mathcal C$ must be finite
:::
:::solution Answer: (b), (c)
$f_0$ is the objective; $\mathcal C$ is the feasible set given by the constraints and is usually infinite (a segment, a polyhedron).
:::
:::

:::question Q21 · Convex quadratic (In scope, L10)
:::orig Fall 2025 final, Part I, Q21
A quadratic objective $f(x)=\frac12x^\top Px+q^\top x+r$ is convex if: (a) $P$ is diagonal (b) $P$ is positive semi-definite (c) $q=0$ (d) $r\ge0$
:::
:::solution Answer: (b)
The Hessian is $P$ (taking $P$ symmetric); convex iff $P\succeq0$. The linear and constant terms never affect convexity; a diagonal $P$ with a negative entry is not convex.
:::
:::

:::question Q22–Q25 · SVM (In scope, L11)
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

## Part II — the in-scope written problems

### Problem 1 · Gradient, Hessian, convexity (5 marks, In scope)

:::orig Fall 2025 final, Part II, Problem 1 (5 pts)
Let $f(x)=\lVert Ax\rVert_2^2$, where $A\in\mathbb R^{m\times n}$ and $x\in\mathbb R^n$.
(a) Compute $\nabla f(x)$ and the Hessian of the function.
(b) Using the result in part (a), determine whether the function is convex or not.
:::

:::steps
(a) Write it as a quadratic form; $B=A^\top A$ is $n\times n$ and symmetric
$$
f(x)=(Ax)^\top(Ax)=x^\top A^\top Ax=x^\top Bx
$$
Gradient, from $\nabla(x^\top Bx)=(B+B^\top)x$
$$
\nabla f(x)=2A^\top Ax
$$
Hessian: differentiate the gradient
$$
\nabla^2f(x)=2A^\top A
$$
(b) Test the Hessian on any $z\in\mathbb R^n$
$$
z^\top(2A^\top A)z=2(Az)^\top(Az)=2\lVert Az\rVert_2^2\ge0
$$
:::
:::result
$$
\boxed{\nabla f=2A^\top Ax,\qquad\nabla^2f=2A^\top A\succeq0\ \Rightarrow\ f\text{ is convex}}
$$
(Strictly convex exactly when $A$ has independent columns.) Verified in SymPy for a general $2\times3$ $A$.
:::

### Problem 5 · Two factories (2 marks, In scope)

:::orig Fall 2025 final, Part II, Problem 5 (2 pts)
Two factories A and B supply components. 55% come from A and 45% from B. A component works beyond a specified lifetime with probability $P(H\mid A)=0.97$ if made by A and $P(H\mid B)=0.92$ if made by B, where $H$ is the event "works beyond the lifetime".
(a) Compute $P(H)$.
(b) Compute $P(A\mid H)$.
:::

:::steps
(a) Total probability over the factories
$$
P(H)=0.97(0.55)+0.92(0.45)=0.5335+0.414=0.9475
$$
(b) Bayes
$$
P(A\mid H)=\frac{P(H\mid A)P(A)}{P(H)}=\frac{0.5335}{0.9475}\approx0.563
$$
:::

### Problem 6 · State the hard and soft SVM (2 marks, In scope)

:::orig Fall 2025 final, Part II, Problem 6 (2 pts)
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

### Problem 7 · Hard SVM by hand (4 marks, In scope)

:::orig Fall 2025 final, Part II, Problem 7 (4 pts)
Consider the following 2D dataset with two classes where each point is labeled either $+1$ or $-1$: Class $-1$: $(1,1),(2,2),(2,4),(1,3)$. Class $+1$: $(4,6),(6,7),(7,6)$.
(a) Plot the dataset on the $x_1$–$x_2$ plane (using different marking symbols) for the two classes. Using the plot and the geometric interpretation of maximum-margin separation, identify the support vectors (the closest points to the separating hyperplane from each class).
(b) Find the weight vector $w$ and bias parameter $\theta$ for the decision boundary $w^\top x-\theta=0$ that maximizes the classification margin. Also compute the classification margin.
:::

:::figs
d-f25-svm|The plot for part (a): support vectors circled, street shaded
:::

:::steps
(a) The closest cross-class pair (distance $\sqrt{(4-2)^2+(6-4)^2}=2\sqrt2$, smaller than any other pair)
$$
x_-=(2,4),\qquad x_+=(4,6)
$$
(b) With only these two active, $w$ is parallel to their difference, and both lie on the margins
$$
w=\alpha\begin{bmatrix}2\\2\end{bmatrix},\qquad w^\top x_+-\theta=1,\qquad w^\top x_--\theta=-1
$$
Subtract the two margin equations
$$
w^\top(x_+-x_-)=2\ \Rightarrow\ \alpha\cdot8=2\ \Rightarrow\ \alpha=\tfrac14,\qquad w=\begin{bmatrix}1/2\\1/2\end{bmatrix}
$$
Bias from $x_+$
$$
\tfrac12(4)+\tfrac12(6)-\theta=1\ \Rightarrow\ \theta=4
$$
Feasibility check on all seven points: $w^\top x-4$ equals $-3,-2,-1,-2$ for class $-1$ (all $\le-1$) and $1,\ 2.5,\ 2.5$ for class $+1$ (all $\ge1$) ✓
$$
\text{boundary: }\tfrac12x_1+\tfrac12x_2-4=0\ \Longleftrightarrow\ x_1+x_2=8
$$
Margin
$$
\frac{2}{\lVert w\rVert}=\frac{2}{\sqrt{1/4+1/4}}=\frac{2}{1/\sqrt2}=2\sqrt2\approx2.83
$$
:::

:::note Why this is optimal, not just feasible
The KKT conditions hold with multipliers $\alpha_+=\alpha_-=\tfrac14$ on the two support vectors: $w=\sum\alpha_iy_ix_i=\tfrac14\big[(4,6)-(2,4)\big]=(\tfrac12,\tfrac12)$ and $\sum\alpha_iy_i=0$. The distance from the boundary to each support vector is $1/\lVert w\rVert=\sqrt2$, half the margin width.
:::

### Problem 8 · Polynomial kernel feature map (2 marks, In scope)

:::orig Fall 2025 final, Part II, Problem 8 (2 pts)
Let $x=[x_1,x_2]^\top\in\mathbb R^2$ and consider the polynomial kernel $k(x,z)=(x^\top z+1)^2$.
(a) Construct an explicit feature map $\phi:\mathbb R^2\to\mathbb R^6$ such that $k(x,z)=\phi(x)^\top\phi(z)$.
(b) State the dimension of the corresponding feature space for $(x^\top z+1)^p$ in $\mathbb R^2$ (general $p$).
:::

:::steps
(a) Expand the square
$$
(x_1z_1+x_2z_2+1)^2=x_1^2z_1^2+x_2^2z_2^2+1+2x_1x_2z_1z_2+2x_1z_1+2x_2z_2
$$
Split each term into (something of $x$) × (the same thing of $z$)
$$
\phi(x)=\begin{bmatrix}x_1^2\\\sqrt2\,x_1x_2\\x_2^2\\\sqrt2\,x_1\\\sqrt2\,x_2\\1\end{bmatrix}\in\mathbb R^6
$$
(b) The features are all monomials in two variables of total degree $\le p$
$$
\dim=\binom{2+p}{p}=\frac{(p+1)(p+2)}{2}\qquad(p=2:\ 6)
$$
:::

### Problem 9 · Two SGD steps (4 marks, In scope)

:::orig Fall 2025 final, Part II, Problem 9 (4 pts)
Assume the MSE loss $L(w)=\frac1N\sum_{i=1}^N(y_i-x_i^\top w)^2$, with $N=4$ samples and $d=2$ features: $X=\begin{bmatrix}1&0\\0&1\\1&1\\2&1\end{bmatrix}$, $y=\begin{bmatrix}1\\2\\3\\4\end{bmatrix}$, $w^{(0)}=\begin{bmatrix}0\\0\end{bmatrix}$. Use SGD (batch size 1) with learning rate $\eta=0.1$ and the update $w\leftarrow w-\eta\,\frac{dL}{dw}$. Perform two SGD updates using samples in the order $i=4$ then $i=2$. Report $w^{(1)}$ and $w^{(2)}$.
:::

:::steps
Per-sample gradient of $\frac1N(y_i-x_i^\top w)^2$, with $\frac2N=\frac12$
$$
g_i=\frac2Nx_i\big(x_i^\top w-y_i\big)=\tfrac12x_i\big(x_i^\top w-y_i\big)
$$
Update 1, sample 4: $x_4=(2,1)$, $y_4=4$, residual $x_4^\top w^{(0)}-y_4=-4$
$$
g_4=\tfrac12\begin{bmatrix}2\\1\end{bmatrix}(-4)=\begin{bmatrix}-4\\-2\end{bmatrix},\qquad w^{(1)}=\begin{bmatrix}0\\0\end{bmatrix}-0.1\begin{bmatrix}-4\\-2\end{bmatrix}=\begin{bmatrix}0.4\\0.2\end{bmatrix}
$$
Update 2, sample 2: $x_2=(0,1)$, $y_2=2$, residual $0.2-2=-1.8$
$$
g_2=\tfrac12\begin{bmatrix}0\\1\end{bmatrix}(-1.8)=\begin{bmatrix}0\\-0.9\end{bmatrix},\qquad w^{(2)}=\begin{bmatrix}0.4\\0.2\end{bmatrix}-0.1\begin{bmatrix}0\\-0.9\end{bmatrix}=\begin{bmatrix}0.4\\0.29\end{bmatrix}
$$
:::
:::result
$$
\boxed{w^{(1)}=\begin{bmatrix}0.4\\0.2\end{bmatrix},\qquad w^{(2)}=\begin{bmatrix}0.4\\0.29\end{bmatrix}}
$$
Notice update 2 leaves the first weight alone: $x_2$ has a 0 in that feature, so its gradient has no first component.
:::

## 2025 Quiz 4 — gradient, Hessian, GD, convexity (In scope)

:::orig 2025 Quiz 4, Question 1 (3 marks)
Consider the bivariate function $f(x,y)=2x^2+3xy+y^2$.
(a) Find the gradient of the function, $\nabla f(x,y)$. [1 mark]
(b) Find the Hessian matrix of the function, $H_f(x,y)$. [2 marks]
:::

:::steps
Gradient
$$
\nabla f=\begin{bmatrix}4x+3y\\3x+2y\end{bmatrix}
$$
Hessian (constant)
$$
H=\begin{bmatrix}4&3\\3&2\end{bmatrix}
$$
:::

:::warn Extra mark you can pick up
$\det H=8-9=-1<0$, so $H$ is **indefinite** (eigenvalues $3\pm\sqrt{10}$): $f$ is not convex and its critical point $(0,0)$ is a **saddle**, even though both diagonal entries are positive.
:::

:::orig 2025 Quiz 4, Question 2 (5 marks)
This question assesses the batch gradient descent update rule for linear regression.
(a) [1 mark] Write down the update rule for a single parameter $\theta_j$ in a linear regression model.
(b) [4 marks] Consider a single data point $(x_1,y_1)=((2),5)$ for a model $h(x)=\theta_0+\theta_1x_1$. Given initial parameters $\theta_0=1$, $\theta_1=1$ and a learning rate $\alpha=0.1$, compute the updated values for $\theta_0$ and $\theta_1$ after one step of gradient descent.
:::

:::steps
(a) Batch rule (simultaneous update for all $j$, with $x_{i0}=1$)
$$
\theta_j\leftarrow\theta_j-\alpha\,\frac1n\sum_{i=1}^n\big(h_\theta(x_i)-y_i\big)x_{ij}
$$
(b) Prediction error
$$
e=\theta_0+\theta_1\cdot2-5=-2
$$
Gradients ($n=1$)
$$
\frac{\partial L}{\partial\theta_0}=e\cdot1=-2,\qquad\frac{\partial L}{\partial\theta_1}=e\cdot x_1=-4
$$
Update
$$
\theta_0=1-0.1(-2)=1.2,\qquad\theta_1=1-0.1(-4)=1.4
$$
:::

:::orig 2025 Quiz 4, Question 3 (2 marks)
Using Jensen's inequality, $f(\theta x+(1-\theta)y)\le\theta f(x)+(1-\theta)f(y)$, prove that the linear function $f(x)=a^\top x+b$ is convex.
:::

:::steps
Substitute and split $b=\theta b+(1-\theta)b$
$$
f\big(\theta x+(1-\theta)y\big)=\theta a^\top x+(1-\theta)a^\top y+\theta b+(1-\theta)b=\theta f(x)+(1-\theta)f(y)
$$
:::
Equality holds, so "$\le$" holds: $f$ is convex (and, by the same equality, concave).

## 2025 Quiz 5 — soft SVM and kernels (In scope)

:::orig 2025 Quiz 5, Question 1 (3 marks)
Consider Soft SVM objective:
$$\min\ \frac12\|w\|^2+C\sum_i\xi_i\qquad\text{subject to}\qquad y_i(w^\top x_i+b)\ge1-\xi_i,\quad\xi_i\ge0$$
Given data points $x_1=(0,0)$, $y_1=+1$, and $x_2=(2,0)$, $y_2=-1$.
(a) Show that no perfectly separating linear classifier exists with margin 1.
(b) Compute minimal slack $\xi_1$ and $\xi_2$ for classifier $w=(1,0)$, $b=-0.5$.
(c) For $C=10$ compute the cost.
:::

:::note Read (a) carefully
The quiz's own solution derives $b\ge1$ and $b\le-1-2w_1$ and calls them incompatible, but $w_1=-1$ satisfies both (for example $w=(-1,0)$, $b=1$ separates the points with margin constraints met). Two points of different classes can **always** be separated. What is true is that no classifier with $w_1\ge-1$ (in particular none pointing the wrong way like $w=(1,0)$) can do it; part (b) then measures how badly the given wrong-way classifier does. If this appears in your exam, state the correct fact and show the counterexample.
:::

:::steps
(b) Minimal slack $\xi_i=\max\big(0,\ 1-y_i(w^\top x_i+b)\big)$. Point 1
$$
y_1(w^\top x_1+b)=1\cdot(0-0.5)=-0.5\ \Rightarrow\ \xi_1=1.5
$$
Point 2
$$
y_2(w^\top x_2+b)=-1\cdot(2-0.5)=-1.5\ \Rightarrow\ \xi_2=2.5
$$
(c) Cost
$$
\tfrac12\lVert w\rVert^2+C(\xi_1+\xi_2)=\tfrac12(1)+10(4)=40.5
$$
:::

Both slacks exceed 1: both points are misclassified by this classifier.

:::orig 2025 Quiz 5, Question 2 (3 marks)
Consider the polynomial kernel of degree 2 defined as $K(x,z)=(1+x^\top z)^2$, for input vectors $x,z\in\mathbb{R}^2$.
(a) Derive an explicit feature mapping $\phi(x)$ such that $K(x,z)=\phi(x)^\top\phi(z)$.
(b) For $x=(1,2)^\top$ and $z=(2,1)^\top$, compute $K(x,z)$ directly from the kernel definition.
(c) Using your mapping $\phi(\cdot)$ from part (a), compute $\phi(x)^\top\phi(z)$ for the same $x$ and $z$, and verify that it matches the result from part (b).
:::

:::steps
(a) Same map as the final's Problem 8 (order does not matter)
$$
\phi(x)=\begin{bmatrix}1&\sqrt2x_1&\sqrt2x_2&x_1^2&\sqrt2x_1x_2&x_2^2\end{bmatrix}^\top
$$
(b) Directly
$$
x^\top z=2+2=4,\qquad K=(1+4)^2=25
$$
(c) Through the features: $\phi(x)=(1,\sqrt2,2\sqrt2,1,2\sqrt2,4)$, $\phi(z)=(1,2\sqrt2,\sqrt2,4,2\sqrt2,1)$
$$
\phi(x)^\top\phi(z)=1+4+4+4+8+4=25\ \checkmark
$$
:::

:::orig 2025 Quiz 5, Question 3 (MCQs, multiple correct)
Multiple options can be correct.
MCQ1: Hard SVM fails when: (a) Data is normalized (b) The margin becomes too large (c) Data is not linearly separable due to noise or outliers (d) Number of features is small
MCQ2: Gaussian (RBF) kernel corresponds to mapping into: (a) 2D space (b) Finite polynomial space (c) Infinite-dimensional space (d) 1D space only
MCQ3: The decision function for SVM is: (a) $y=w+x$ (b) $y=\operatorname{sign}(w^\top x+b)$ (c) $y=x^\top x$ (d) $y=\operatorname{hinge}(x)$
MCQ4: Which of the following interpretations of the SVM weight vector $w$ is correct? (a) Magnitude of $w$ controls number of support vectors (b) $w$ determines bias adjustment (c) $w$ determines the orientation (normal vector) of the separating hyperplane (d) magnitude of $w$ determines the classification margin
:::

:::solution Answers: MCQ1 (c) · MCQ2 (c) · MCQ3 (b) · MCQ4 (c), (d)
Infeasible when not separable; RBF is infinite-dimensional; classify by the sign of the affine score; $w$ is the normal (orientation) and $2/\lVert w\rVert$ is the margin.
:::

## Not on the 2026 final (answered briefly, for completeness)

These test logistic regression, softmax, MLE, MAP, naive Bayes and Bayesian inference. Dr. Zubair excluded the logistic regression notes, and the rest is not in your slides. Do not spend revision time here.

:::question Q5 · Sigmoid (logistic regression: excluded)
:::orig Fall 2025 final, Part I, Q5
The logistic (sigmoid) function $\sigma(z)$ satisfies: (a) $\sigma(z)\in(0,1)$ for all $z\in\mathbb R$ (b) It is differentiable everywhere (c) It is linear (d) $\sigma(z)=\sigma(-z)$
:::
:::solution Answer: (a), (b)
$e^{-z}>0$ puts $\sigma$ strictly between 0 and 1; $\sigma'=\sigma(1-\sigma)$ exists everywhere. It is S-shaped (not linear), and $\sigma(-z)=1-\sigma(z)$, not $\sigma(z)$.
:::
:::

:::question Q7 · Softmax versus sigmoid (softmax: excluded)
:::orig Fall 2025 final, Part I, Q7
Softmax function differs from sigmoid because it: (a) Outputs a probability distribution over classes (b) Is used for binary classification only (c) Normalizes exponentials across all classes (d) Is non-differentiable
:::
:::solution Answer: (a), (c)
$\operatorname{softmax}(z)_k=e^{z_k}/\sum_je^{z_j}$: positive entries that sum to 1 over **all** classes. It is for $M\ge2$ classes (sigmoid is the two-class case) and is smooth.
:::
:::

### Part II Problem 4 · A circular logistic boundary (2 marks, excluded)

:::orig Fall 2025 final, Part II, Problem 4
You are asked to learn a circular decision boundary in $\mathbb R^2$ of radius $r>0$ centered at the origin. Consider the feature map $\phi(x)=\big(1,\ x_1,\ x_2,\ x_1^2,\ x_2^2\big)^\top$ and $h_\theta(x)=\sigma(\theta^\top\phi(x))$. Find a parameter vector $\theta$ for the decision boundary.
:::

Worked in the [L13 notes](l13-notes.html#6-non-linear-decision-boundaries): $\theta=(-r^2,0,0,1,1)^\top$ makes $\theta^\top\phi(x)=x_1^2+x_2^2-r^2$, whose zero set is the circle of radius $r$.

:::solution Part I Q6, Q9–Q13, Q15 — answers
- **Q6** (cross-entropy for logistic regression): (a), (b), (d).
- **Q9** (MLE): (a), (c). **Q10** (uniform prior): (a), (d). **Q11** (Bayesian inference challenge): (b), (c).
- **Q12** (variational inference): (a), (b). **Q13** (regression as ML): (a), (c). **Q15** (naïve Bayes prediction): (a), (c).
:::

:::solution Part II Problem 2 (naïve Bayes spam) and Problem 3 (MAP and Laplace approximation)
**Problem 2.** Add-1 smoothing, $P(w\mid c)=\frac{\text{count}+1}{N_c+5}$. Spam: $0.4\cdot\frac4{15}\cdot\frac2{15}\cdot\frac3{15}=\frac{16}{5625}\approx0.00284$. Ham: $0.6\cdot\frac1{13}\cdot\frac2{13}\cdot\frac1{13}=\frac{6}{10985}\approx0.00055$. Classify as **spam**. (The arithmetic is just products of probabilities; the model is outside your scope.)

**Problem 3.** $\ell(\theta)=-\tfrac12(\theta-1)^2-0.1(\theta-1)^4$; $\ell'=-(\theta-1)\big(1+0.4(\theta-1)^2\big)=0$ gives $\theta_{\text{MAP}}=1$; $\ell''(1)=-1$, so $H=1$, $\sigma^2=1$: $N(1,1)$. (Calculus you know; the Laplace approximation is not in your notes.)
:::
