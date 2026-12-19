# Quiz 8 prep — Support Vector Machines

**Syllabus:** L11 SVM slides (hard SVM, soft SVM, hinge loss, kernel trick), with the L10 convex-optimisation vocabulary behind it, **Problem Set 9** (all eight problems, explained below) and last year's SVM homework problems (2025 HW3 P8–P10).

<div class="pdf-links">
<a href="l11-notes.html">L11 SVM notes</a>
<a href="l10-notes.html">L10 convex optimisation notes</a>
<a href="pdfs/lectures/L11-SVM.pdf">SVM slides (PDF)</a>
<a href="pdfs/psets/PSet-09-with-Solutions.pdf">Problem Set 9 with solutions</a>
<a href="pdfs/revision/R11-SVM.pdf">Revision notes 11</a>
<a href="pdfs/past/HW3-2025.pdf">2025 HW3</a>
<a href="pdfs/past/HW3-2025-Solution.pdf">2025 HW3 solutions</a>
</div>

## What you must be able to do

| skill | formula / move | where |
|---|---|---|
| distance of a point to the boundary | $(w^\top x-\theta)/\|w\|$ | [L11 §2](l11-notes.html#2-hyperplanes-the-normal-and-distances) |
| margin from $w$ | $\rho=2/\|w\|$ (derive it with $x^+=x^-+\beta w$) | L11 §3 |
| write the hard-SVM QP | $\min\|w\|^2$ s.t. $y_i(w^\top x_i-\theta)\ge1$ | L11 §3 |
| solve a small hard SVM by hand | write every constraint, keep the binding ones, make $\|w\|$ as small as possible | P1, P2, HW3 P9 |
| identify support vectors | points with $y_i(w^\top x_i-\theta)=1$ exactly | P1(c), P3(c) |
| slack and errors | $\xi_i=\max(0,1-m_i)$; $\xi>1$ ⇔ misclassified; $\sum\xi_i\ge$ #errors | P3 |
| role of $C$ | large $C$ → hard-like, narrow margin; small $C$ → wide margin, violations | P2(c), P8 |
| hinge-loss (sub)gradient and a GD step | $\nabla_w=2w-C\sum_{m_i<1}y_ix_i$, $\partial_\theta=C\sum_{m_i<1}y_i$ | P4 |
| kernel value two ways; Gram matrix; is it PSD? | $K=(1+x^\top z)^2=\phi(x)^\top\phi(z)$ | P5, P6 |
| Gaussian kernel and $\gamma$ | $e^{-\gamma\|x-z\|^2}$: small $\gamma$ underfits, large overfits | P7, P8 |

**Sign convention.** The 2026 slides and PSet 9 write $f(x)=w^\top x-\theta$. The 2025 homework writes $w^\top x+w_0$, so $w_0=-\theta$. Same thing.

## The recipe for "solve the hard SVM by hand"

:::steps
1 · Write one constraint per point
$$
y_i\big(w^\top x_i-\theta\big)\ge1
$$
2 · Use symmetry to cut the unknowns (e.g. $w=(a,a)$ if the data are symmetric about $x_1=x_2$; $w=(0,w_2)$ if the gap is horizontal)
$$
w^\top x=a\,(x^{(1)}+x^{(2)})
$$
3 · Add a positive and a negative constraint so that $\theta$ cancels — this gives a lower bound on $\|w\|$
$$
(\text{pos}) + (\text{neg})\ \Rightarrow\ c\,a\ge2
$$
4 · Take $a$ at that bound (smallest $\|w\|$ = widest margin), then squeeze $\theta$ between the two binding constraints
$$
\theta\le\dots,\quad\theta\ge\dots\ \Rightarrow\ \theta=\dots
$$
5 · Check every point, list the ones with score exactly 1 (support vectors), and report $\rho=2/\|w\|$
$$
\rho=\frac{2}{\|w\|}
$$
:::

Geometric shortcut: the max-margin boundary is the **perpendicular bisector of the closest pair** of points (or point and segment) from the two classes, and $\rho$ equals that closest distance.

## Part 1 — Problem Set 9, in depth

### P1 · Hard SVM for a spam filter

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

### P2 · When the hard SVM breaks, and what the soft SVM does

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

### P3 · Reading a soft SVM: slacks and errors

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

### P4 · Training a soft SVM by gradient descent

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

### P5 · A kernel SVM for an "XOR" pattern

:::orig [PSet 9 · Problem 5 ↗](pdfs/psets/PSet-09-with-Solutions.pdf#page=4)
**(A kernel SVM for an "XOR" pattern)** A machine-monitoring system reads two sensors, each measuring deviation from its normal value. A fault ($y=+1$) occurs when both deviate in the same direction; otherwise the machine is fine ($y=-1$). The training data are
$$\begin{aligned}x_1&=\begin{pmatrix}1\\1\end{pmatrix},&x_2&=\begin{pmatrix}-1\\-1\end{pmatrix}&&(y=+1),\\x_3&=\begin{pmatrix}1\\-1\end{pmatrix},&x_4&=\begin{pmatrix}-1\\1\end{pmatrix}&&(y=-1).\end{aligned}$$
An SVM with the polynomial kernel $K(x,z)=(1+x^\top z)^2$ is trained on these data. All four points are support vectors, with $\alpha_i=1/8$ for every $i$, and $\theta=0$.
(a) Sketch the data and explain why no linear classifier can separate them.
(b) Compute the $4\times4$ Gram matrix with entries $K(x_i,x_j)$.
(c) Use the Gram matrix to evaluate $f(x_j)=\sum_i\alpha_iy_iK(x_i,x_j)-\theta$ at each training point. Where do the training points lie relative to the plus and minus planes?
(d) Expand $f(x)$ for a general $x=[x^{(1)}\ x^{(2)}]^\top$ and simplify it. (Hint: write $a=x^{(1)}+x^{(2)}$ and $b=x^{(1)}-x^{(2)}$.) Describe the decision boundary, and classify the new readings $[2\ \ 0.5]^\top$ and $[-3\ \ 0.2]^\top$.
:::

:::figs
d-svm-xor|f(x) = x(1)x(2): fault in quadrants I and III
:::

**(a)** Any line with both faults on one side also has the segment between them on that side — including the centre $(0,0)$. The same holds for the healthy pair. The centre cannot be on both sides.

**(b)** $x_i^\top x_i=2\Rightarrow K=9$ on the diagonal; $x_1^\top x_2=x_3^\top x_4=-2\Rightarrow K=1$; all other pairs have $x_i^\top x_j=0\Rightarrow K=1$:
$$
K=\begin{bmatrix}9&1&1&1\\1&9&1&1\\1&1&9&1\\1&1&1&9\end{bmatrix}.
$$

**(c)** $f(x_j)=\sum_i\alpha_iy_iK(x_i,x_j)$ with $y=(+,+,-,-)$: $f(x_1)=\tfrac18(9+1-1-1)=1$, $f(x_2)=1$, $f(x_3)=\tfrac18(1+1-9-1)=-1$, $f(x_4)=-1$. Every $y_jf(x_j)=1$: all four sit exactly on their planes, as support vectors must.

**(d)** With $a=x^{(1)}+x^{(2)}$ and $b=x^{(1)}-x^{(2)}$: $x_1^\top x=a$, $x_2^\top x=-a$, $x_3^\top x=b$, $x_4^\top x=-b$.
:::steps
Sum the four kernel terms
$$
f(x)=\tfrac18\big[(1+a)^2+(1-a)^2-(1+b)^2-(1-b)^2\big]
$$
Cross terms cancel
$$
=\tfrac18(2a^2-2b^2)=\tfrac14(a-b)(a+b)
$$
$a-b=2x^{(2)}$, $a+b=2x^{(1)}$
$$
f(x)=x^{(1)}x^{(2)}
$$
:::
The boundary $x^{(1)}x^{(2)}=0$ is the pair of axes: fault when the two deviations have the same sign. $f(2,0.5)=1>0$: **fault**; $f(-3,0.2)=-0.6<0$: **fine**.

### P6 · What the kernel trick saves

:::orig [PSet 9 · Problem 6 ↗](pdfs/psets/PSet-09-with-Solutions.pdf#page=5)
**(What the kernel trick saves)** For $d=2$ the quadratic kernel $K(x,z)=(1+x^\top z)^2$ equals $\phi(x)^\top\phi(z)$ with
$$\phi(x)=\big[\,1\ \ (x^{(1)})^2\ \ \sqrt2\,x^{(1)}x^{(2)}\ \ (x^{(2)})^2\ \ \sqrt2\,x^{(1)}\ \ \sqrt2\,x^{(2)}\,\big]^\top.$$
(a) For $x=[1\ \ 2]^\top$ and $z=[3\ \ {-1}]^\top$, compute $K(x,z)$ in two ways: directly from the formula, and by forming $\phi(x)$ and $\phi(z)$ and taking their inner product. Which way is less work?
(b) A digit classifier works on $28\times28$ grayscale images, so $x\in\mathbb{R}^{784}$. For the cubic kernel $(1+x^\top z)^3$, the matching feature vectors $\phi(x)$ have about 81 million entries. Roughly how many multiplications does one inner product $\phi(x)^\top\phi(z)$ take, compared with computing $(1+x^\top z)^3$ directly? In one or two sentences, explain what the kernel trick lets the SVM do.
(c) Training needs the kernel value for every pair of training points. If the number of training images doubles, by what factor does the number of kernel values grow? What does this suggest about kernel SVMs on very large datasets?
:::

**(a)** Directly: $x^\top z=3-2=1$, $K=(1+1)^2=4$. Via features: $\phi(x)=(1,1,2\sqrt2,4,\sqrt2,2\sqrt2)$, $\phi(z)=(1,9,-3\sqrt2,1,3\sqrt2,-\sqrt2)$, so $\phi(x)^\top\phi(z)=1+9-12+4+6-4=4$ ✓. The direct way needs one 2-D dot product instead of building two 6-D vectors.

**(b)** Explicit: ~81 million multiplications. Kernel: ~784 for $x^\top z$ plus two to cube, ~800 — about $10^5$ times fewer. The kernel trick lets the SVM use a huge set of polynomial features (curved boundaries) while only computing in 784 dimensions.

**(c)** Kernel values are needed for every **pair**, $\sim n^2$: doubling $n$ multiplies them by **4**. That is why kernel SVMs struggle on very large datasets.

### P7 · The Gaussian kernel as a similarity score

:::orig [PSet 9 · Problem 7 ↗](pdfs/psets/PSet-09-with-Solutions.pdf#page=6)
**(The Gaussian kernel as a similarity score)** The Gaussian (radial basis function) kernel is $K(x,z)=\exp\big(-\|x-z\|^2/\sigma^2\big)=\exp\big(-\gamma\|x-z\|^2\big)$. Consider three training points $x_1=[0\ \ 0]^\top$, $x_2=[1\ \ 0]^\top$, $x_3=[3\ \ 0]^\top$.
(a) With $\gamma=1$, compute $K(x_1,x_1)$, $K(x_1,x_2)$ and $K(x_1,x_3)$. Explain why $K$ behaves like a similarity score between 0 and 1.
(b) What happens to $K(x_1,x_2)$ when $\gamma$ is very small (say 0.01) and when it is very large (say 100)? In each case, does the SVM see the training points as all alike or all unrelated, and is it more likely to underfit or overfit?
(c) The classifier is $f(x)=\sum_i\alpha_iy_iK(x_i,x)-\theta$. With a very large $\gamma$, what is $f(x)$ at a point far from every training point? What does this say about how the classifier behaves on new data?
:::

:::figs
d-svm-rbf|K as a function of distance for three values of γ
:::

**(a)** $K(x_1,x_1)=e^0=1$, $K(x_1,x_2)=e^{-1}\approx0.368$, $K(x_1,x_3)=e^{-9}\approx0.0001$: $1$ for identical points, decaying towards $0$ with distance — a similarity score.

**(b)** $\gamma=0.01$: $e^{-0.01}\approx0.99$ — everything looks alike, very smooth boundary, **underfit**. $\gamma=100$: $e^{-100}\approx0$ — each point is similar only to itself, the boundary wraps around individual points, **overfit**.

**(c)** All kernel values $\approx0$, so $f(x)\approx-\theta$: the same answer everywhere except right next to training points — memorisation, not generalisation.

### P8 · Choosing $C$ and $\gamma$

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

## Part 2 — last year's SVM homework (2025 HW3)

### 2025 HW3 P9 · Where can the fourth point go?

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

### 2025 HW3 P10 · A feature map makes it separable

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

### 2025 HW3 P8 · Why smooth the hinge?

:::orig [2025 HW3 · Problem 8 (12 marks) ↗](pdfs/past/HW3-2025.pdf#page=9)
The ML operations team at Cohere is training a large classification model using the hinge loss (the loss function used by support vector machines): $L(\alpha)=\max(0,1-\alpha)$
However, they want to apply gradient-based methods like L-BFGS that require smooth, differentiable objectives. The problem? The hinge loss has a kink at $\alpha=1$.
(a) Compute the convex conjugate of the hinge loss $L^*(\beta)$, where $\beta$ is the dual variable. Add a proximal term and compute the conjugate of: $L^*(\beta)+\frac\gamma2\beta^2$ where $\gamma$ is a given hyperparameter that controls smoothing strength.
(b) Explain how this transformation enables the use of subgradient-free methods while approximating the original hinge loss.
:::

The hinge $\max(0,1-\alpha)$ has a kink at $\alpha=1$, so it has no gradient there (a subgradient method is needed). The homework asked for its convex conjugate plus a proximal term $\tfrac\gamma2\beta^2$, which produces a **smoothed hinge** (quadratic near the kink, linear far away) that L-BFGS-type methods can use while staying close to the original as $\gamma\to0$. This conjugate machinery is beyond the 2026 slides — know the idea, not the algebra.

## Part 3 — mock quizzes

### Mock Quiz 8A (20 minutes, 10 marks)

:::question Question 1 (5 marks)
Positive: $(3,3)$, $(4,2)$. Negative: $(1,1)$, $(0,2)$. Use $f(x)=w^\top x-\theta$.

1. Find the closest positive–negative pair and use it to guess the direction of $w$. *(1 mark)*
2. Find the hard-SVM $w$, $\theta$ and margin $\rho$. *(3 marks)*
3. List the support vectors. *(1 mark)*

:::solution
1. Distances: $(3,3)$–$(1,1)$: $\sqrt8$; $(4,2)$–$(1,1)$: $\sqrt{10}$; $(3,3)$–$(0,2)$: $\sqrt{10}$; $(4,2)$–$(0,2)$: $4$. The closest pair is $(3,3)$ and $(1,1)$, so try $w\parallel(3,3)-(1,1)=(2,2)$, i.e. $w=(a,a)$.
2. With $s=x_1+x_2$: positives have $s=6,6$, negatives $s=2,2$. Constraints $6a-\theta\ge1$ and $\theta-2a\ge1$; adding, $4a\ge2\Rightarrow a=\tfrac12$, then $\theta\le2$ and $\theta\ge2$, so $\theta=2$. $w=(\tfrac12,\tfrac12)$, boundary $x_1+x_2=4$, $\rho=2/\|w\|=2/(1/\sqrt2)=2\sqrt2$. (Check: this equals the closest distance $\sqrt8=2\sqrt2$ ✓; every point scores exactly 1.)
3. All four points have score exactly 1: all four are support vectors.
:::
:::

:::question Question 2 (3 marks)
A soft SVM has $w=(2,0)$, $\theta=2$. For the points $A=(2,5)$ with $y=+1$, $B=(1.25,0)$ with $y=+1$, and $C=(1.2,3)$ with $y=-1$, compute the score $m$ and slack $\xi$, and say whether each is outside the street, inside it, or misclassified. What is the margin?

:::solution
$f=2x_1-2$. $A$: $f=2$, $m=2$, $\xi=0$ (outside). $B$: $f=0.5$, $m=0.5$, $\xi=0.5$ (inside, correct). $C$: $f=0.4$, $m=-0.4$, $\xi=1.4$ (misclassified). $\rho=2/\|w\|=2/2=1$.
:::
:::

:::question Question 3 (2 marks)
True or false, with a reason. (a) Increasing $C$ in a soft SVM can only widen the margin. (b) $K(x,z)=-x^\top z$ is a valid kernel.

:::solution
(a) **False** — a larger $C$ makes violations more expensive, so the optimiser shrinks the margin to avoid them (towards the hard SVM). (b) **False** — its Gram matrix is $-X X^\top$, which is negative semi-definite; e.g. one point $x=1$ gives $G=[-1]$, a negative eigenvalue. Valid kernels need PSD Gram matrices.
:::
:::

### Mock Quiz 8B (20 minutes, 10 marks)

:::question Question 1 (4 marks)
Derive the margin $\rho=2/\|w\|$ of the hard SVM, starting from a point $x^-$ on the minus plane.

:::solution
Let $x^+=x^-+\beta w$ be the closest point on the plus plane (move along the normal) *(1)*. Then $w^\top x^+-\theta=(w^\top x^--\theta)+\beta\|w\|^2=-1+\beta\|w\|^2=1$, so $\beta=2/\|w\|^2$ *(2)*. $\rho=\|x^+-x^-\|=\beta\|w\|=2/\|w\|$ *(1)*.
:::
:::

:::question Question 2 (3 marks)
For $x=(2,1)$ and $z=(1,-1)$, compute the quadratic kernel $(1+x^\top z)^2$ directly and via $\phi(x)=(1,x_1^2,\sqrt2x_1x_2,x_2^2,\sqrt2x_1,\sqrt2x_2)$.

:::solution
$x^\top z=2-1=1$, $K=(1+1)^2=4$. $\phi(x)=(1,4,2\sqrt2,1,2\sqrt2,\sqrt2)$, $\phi(z)=(1,1,-\sqrt2,1,\sqrt2,-\sqrt2)$; dot product $1+4-4+1+4-2=4$ ✓.
:::
:::

:::question Question 3 (3 marks)
One hinge-loss gradient step: $J=\|w\|^2+C\sum_i\max(0,1-y_i(w^\top x_i-\theta))$, $C=1$, $\eta=0.5$, one point $x=(1,1)$ with $y=+1$, starting at $w=(0,0)$, $\theta=0$. Find $w$, $\theta$ after one step, and the new score.

:::solution
$m=0<1$, so the point is active. $\nabla_wJ=2w-yx=(-1,-1)$, $\partial_\theta J=y=1$. Update: $w=(0,0)-0.5(-1,-1)=(0.5,0.5)$, $\theta=0-0.5(1)=-0.5$. New score $m=0.5+0.5+0.5=1.5\ge1$: the point is now outside the street.
:::
:::

:::remember
SVM quiz checklist: $\rho=2/\|w\|$ · hard SVM QP and its constraints · solve small cases by adding a positive and a negative constraint · SVs score exactly 1 · $\xi=\max(0,1-m)$ and its three regimes · $C$ large ≈ hard · hinge + L2 and its gradient $-y_ix_i$ · kernel = inner product of features, check it two ways · Gram matrix PSD · $\gamma$ small underfits, large overfits.
:::
