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

:::origc [PSet 9 · Problem 1 ↗](pdfs/psets/PSet-09-with-Solutions.pdf#page=1)
Spam ($+1$): $(2,2),(2,3),(3,2)$. Legitimate ($-1$): $(0,0),(1,0),(0,1)$. (a) Boundaries $H_1: x^{(1)}=1.5$ and $H_2: x^{(1)}+x^{(2)}=2.5$ both separate the data; a new legitimate email arrives at $(1.6,0.2)$ — which boundary gets it right, and why? (b) Find the hard SVM $(w,\theta)$ assuming $w=(a,a)$. (c) Support vectors, plus/minus planes, margin. (d) Which emails can be removed without changing the classifier? What if a new legitimate email at $(1.5,1)$ is added?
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

:::origc [PSet 9 · Problem 2 ↗](pdfs/psets/PSet-09-with-Solutions.pdf#page=2)
One feature, $f(x)=wx-\theta$, boundary $x=\theta/w$. Data: $x=-3,-1$ (label $-1$) and $x=2,4$ (label $+1$). (a) Hard SVM, boundary, margin. (b) Add $x=0$ with label $+1$: new solution; by what factor did the margin change? (c) Compare A = answer (a) and B = answer (b) under $w^2+C\sum\xi_i$; for which $C$ is A preferred? (d) Instead add $x=3$ with label $-1$: why does the hard SVM fail and the soft SVM not?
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

:::origc [PSet 9 · Problem 3 ↗](pdfs/psets/PSet-09-with-Solutions.pdf#page=3)
A soft SVM ($C=4$) gives $w=(1,1)$, $\theta=2$. Disease ($+1$): $(2,2),(2,1),(1,1.5),(0.5,1)$. Healthy ($-1$): $(0,0),(1,0),(0.2,1.5),(1.3,1)$. (a) $y_i(w^\top x_i-\theta)$ and $\xi_i$ for each. (b) Group into $\xi=0$, $0<\xi\le1$, $\xi>1$; count errors vs $\sum\xi_i$. (c) Which are support vectors?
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

:::origc [PSet 9 · Problem 4 ↗](pdfs/psets/PSet-09-with-Solutions.pdf#page=4)
$J(w,\theta)=\|w\|^2+C\sum_i\max(0,1-y_i(w^\top x_i-\theta))$. (a) Gradients of one hinge term when $m_i<1$ and $m_i>1$; the gradient of $J$. (b) $x_1=(1,2)$, $y_1=+1$; $x_2=(2,0)$, $y_2=-1$; $C=1$, start $w=0,\theta=0$, step $\eta=0.1$: two steps, record $w,\theta,J$. (c) Why can't the 0/1-loss version be minimised this way?
:::

**(a)** If $m_i<1$: $\nabla_w\ell_i=-y_ix_i$, $\partial\ell_i/\partial\theta=y_i$; if $m_i>1$: both $0$. With $\mathcal A=\{i:m_i<1\}$: $\nabla_wJ=2w-C\sum_{\mathcal A}y_ix_i$, $\partial J/\partial\theta=C\sum_{\mathcal A}y_i$.

**(b)**
:::steps
Start: $f=0$ at both points, both in $\mathcal A$
$$
J=0+1+1=2
$$
Step 1 gradient ($w=0$)
$$
\nabla_wJ=0-\big[(+1)(1,2)+(-1)(2,0)\big]=(1,-2),\qquad\partial_\theta J=1-1=0
$$
Update
$$
w=(0,0)-0.1(1,-2)=(-0.1,\,0.2),\quad\theta=0
$$
Now $f(x_1)=-0.1+0.4=0.3$, $f(x_2)=-0.2$; $y_1f=0.3$, $y_2f=0.2$ (both still in $\mathcal A$)
$$
J=\|w\|^2+0.7+0.8=0.05+1.5=1.55
$$
Step 2 gradient
$$
\nabla_wJ=2(-0.1,0.2)+(1,-2)=(0.8,-1.6),\qquad\partial_\theta J=0
$$
Update
$$
w=(-0.1,0.2)-0.1(0.8,-1.6)=(-0.18,\,0.36),\quad\theta=0
$$
Now $y_1f=-0.18+0.72=0.54$, $y_2f=0.36$
$$
J=0.162+0.46+0.64=1.262
$$
:::
Both points are classified correctly after step 1, and $J$ keeps falling as the scores grow towards 1.

**(c)** The number of mistakes is piecewise constant: its gradient is $0$ almost everywhere and undefined at the jumps, so gradient descent gets no direction. The hinge has a non-zero slope for every point inside the margin.

### P5 · A kernel SVM for an "XOR" pattern

:::origc [PSet 9 · Problem 5 ↗](pdfs/psets/PSet-09-with-Solutions.pdf#page=4)
Faults ($+1$): $(1,1),(-1,-1)$; fine ($-1$): $(1,-1),(-1,1)$. Kernel $K(x,z)=(1+x^\top z)^2$, all four are support vectors with $\alpha_i=\tfrac18$, $\theta=0$. (a) Why can no line separate them? (b) The $4\times4$ Gram matrix. (c) $f(x_j)$ at each training point. (d) Expand $f(x)$ and classify $(2,0.5)$ and $(-3,0.2)$.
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

:::origc [PSet 9 · Problem 6 ↗](pdfs/psets/PSet-09-with-Solutions.pdf#page=5)
(a) For $x=(1,2)$, $z=(3,-1)$ compute $K=(1+x^\top z)^2$ directly and via $\phi$. (b) For 784-pixel images and the cubic kernel ($\phi$ has ~81 million entries), compare the work. (c) If the number of training images doubles, how many more kernel values?
:::

**(a)** Directly: $x^\top z=3-2=1$, $K=(1+1)^2=4$. Via features: $\phi(x)=(1,1,2\sqrt2,4,\sqrt2,2\sqrt2)$, $\phi(z)=(1,9,-3\sqrt2,1,3\sqrt2,-\sqrt2)$, so $\phi(x)^\top\phi(z)=1+9-12+4+6-4=4$ ✓. The direct way needs one 2-D dot product instead of building two 6-D vectors.

**(b)** Explicit: ~81 million multiplications. Kernel: ~784 for $x^\top z$ plus two to cube, ~800 — about $10^5$ times fewer. The kernel trick lets the SVM use a huge set of polynomial features (curved boundaries) while only computing in 784 dimensions.

**(c)** Kernel values are needed for every **pair**, $\sim n^2$: doubling $n$ multiplies them by **4**. That is why kernel SVMs struggle on very large datasets.

### P7 · The Gaussian kernel as a similarity score

:::origc [PSet 9 · Problem 7 ↗](pdfs/psets/PSet-09-with-Solutions.pdf#page=6)
$K(x,z)=\exp(-\gamma\|x-z\|^2)$, points $x_1=(0,0)$, $x_2=(1,0)$, $x_3=(3,0)$. (a) With $\gamma=1$ compute $K(x_1,x_1)$, $K(x_1,x_2)$, $K(x_1,x_3)$. (b) $K(x_1,x_2)$ for $\gamma=0.01$ and $100$: underfit or overfit? (c) With very large $\gamma$, what is $f(x)$ far from all training points?
:::

:::figs
d-svm-rbf|K as a function of distance for three values of γ
:::

**(a)** $K(x_1,x_1)=e^0=1$, $K(x_1,x_2)=e^{-1}\approx0.368$, $K(x_1,x_3)=e^{-9}\approx0.0001$: $1$ for identical points, decaying towards $0$ with distance — a similarity score.

**(b)** $\gamma=0.01$: $e^{-0.01}\approx0.99$ — everything looks alike, very smooth boundary, **underfit**. $\gamma=100$: $e^{-100}\approx0$ — each point is similar only to itself, the boundary wraps around individual points, **overfit**.

**(c)** All kernel values $\approx0$, so $f(x)\approx-\theta$: the same answer everywhere except right next to training points — memorisation, not generalisation.

### P8 · Choosing $C$ and $\gamma$

:::origc [PSet 9 · Problem 8 ↗](pdfs/psets/PSet-09-with-Solutions.pdf#page=6)
Training/validation accuracy (%) for $C\in\{0.1,1,10,100\}$ and $\gamma\in\{0.001,0.01,0.1,1\}$ (table in the PSet). (a) Which $(C,\gamma)$, and why not one with 100% training accuracy? (b) Where does it underfit / overfit? (c) 9,000 support vectors out of 60,000: what must be stored, and what is computed for a new image?
:::

**(a)** $C=10$, $\gamma=0.01$: the highest **validation** accuracy (96.5%). Several settings reach 100% training accuracy but only 72–93% validation — memorisation.

**(b)** **Underfitting:** small $\gamma$ and small $C$ (top-left, both accuracies low) — wide bumps and cheap violations give an over-smooth boundary. **Overfitting:** the $\gamma=1$ column — ~100% training, ~70% validation — narrow bumps wrap individual images.

**(c)** Only the 9,000 support vectors, their $\alpha_i$ and labels, and $\theta$. For a new image $x$: compute $K(x_i,x)$ against each support vector and output the sign of $\sum_i\alpha_iy_iK(x_i,x)-\theta$.

## Part 2 — last year's SVM homework (2025 HW3)

### 2025 HW3 P9 · Where can the fourth point go?

:::origc [2025 HW3 · Problem 9 (16 marks) ↗](pdfs/past/HW3-2025.pdf#page=10) · [solution](pdfs/past/HW3-2025-Solution.pdf#page=10)
Positive class (circles): $(0,0)$ and $(2,0)$. Negative class (triangles): $(1,3)$ and a variable point $(x,y)$. (a) For which $(x,y)$ is the data linearly separable? (b) With $(x,y)=(1,1)$: draw the max-margin separator, label the support vectors, find $w_0$ and $w=[w_1,w_2]$. (c) The same with $(x,y)=(1,4)$.
:::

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

:::origc [2025 HW3 · Problem 10 (16 marks) ↗](pdfs/past/HW3-2025.pdf#page=11) · [solution](pdfs/past/HW3-2025-Solution.pdf#page=13)
Triangles ($+1$): $(0,1),(0,2),(2,0),(3,1),(2,3)$. Circles ($-1$): $(-1,0),(1,1),(1.5,1),(2,1),(1.5,2)$. (a) Fit $w^\top x+w_0$ by gradient descent on the average hinge loss; how many points are misclassified? (b) Map $\hat x=(x_1^2,\ x_2^2,\ \sqrt2x_1x_2)$ and fit a linear classifier on $\hat x$; how many are misclassified now?
:::

:::figs
d-svm-hw3p10|The posted 3-D weights give a curved (conic) boundary in the plane
:::

- **(a)** The circles sit in the middle of the triangles, so no line works. The posted gradient-descent solution ($w_0=-0.558$, $w=(0.443,0.227)$) gets only **4/10** right. The (sub)gradient of the average hinge loss is $\tfrac1N\sum_{m_i<1}(-y_ix_i)$ — the same rule as PSet 9 P4 without the $\|w\|^2$ term.
- **(b)** In the lifted space a plane $w^\top\hat x+w_0=0$ is, back in the original plane, the **conic** $w_1x_1^2+w_2x_2^2+\sqrt2w_3x_1x_2+w_0=0$. The posted weights $w_0=-1.569$, $w=(0.7025,1.053,-1.148)$ classify **9/10** correctly (only $(0,1)$ is still wrong) — the kernel idea in action: linear in $\hat x$, curved in $x$. Note this $\hat x$ is part of the $\phi$ for $(1+x^\top z)^2$ (without the constant and linear terms), i.e. the kernel $(x^\top z)^2$.

### 2025 HW3 P8 · Why smooth the hinge?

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
