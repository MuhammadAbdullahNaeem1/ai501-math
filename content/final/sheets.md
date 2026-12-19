=== SIDE 1 | Sheet 1 front · Definite matrices & SVD (Notes 07)

## Definite matrices ($A=A^\top$)
- $A\succ0$: $x^\top Ax>0\ \forall x\ne0$ ⇔ all $\lambda_i>0$. $A\succeq0$: $\ge0$ ⇔ all $\lambda_i\ge0$. Indefinite: mixed signs (saddle).
- 2×2 $\begin{bmatrix}a&b\\b&c\end{bmatrix}$: PD ⇔ $a>0$ and $ac-b^2>0$. ND ⇔ $a<0$ and $\det>0$. $\det<0$ ⇒ indefinite.
- **Why:** $A=Q\Lambda Q^\top$, $y=Q^\top x$ ⇒ $x^\top Ax=\sum\lambda_iy_i^2$.
- **Gram:** $x^\top A^\top Ax=\lVert Ax\rVert^2\ge0$ ⇒ $A^\top A\succeq0$ always; $\succ0$ ⇔ independent columns.
- Traps: positive entries ≠ PD ($\begin{bmatrix}1&2\\2&1\end{bmatrix}$: $\lambda=3,-1$). $\begin{bmatrix}4&3\\3&2\end{bmatrix}$: $\det=-1$ ⇒ indefinite. $\begin{bmatrix}4&2\\2&1\end{bmatrix}$: $\lambda=5,0$ PSD not PD.

## SVD — exists for EVERY $A\in\mathbb R^{m\times n}$
$$A=U\Sigma V^\top=\sum_{i=1}^r\sigma_iu_iv_i^\top,\quad U_{m\times m},\ \Sigma_{m\times n},\ V_{n\times n},\ \ U^\top U=I,\ V^\top V=I$$
- $\sigma_1\ge\sigma_2\ge\dots\ge0$; $Av_i=\sigma_iu_i$, $A^\top u_i=\sigma_iv_i$.
- $A^\top A=V\Sigma^\top\Sigma V^\top$ ⇒ $v_i$ = eigvecs of $A^\top A$, $\sigma_i=\sqrt{\lambda_i(A^\top A)}$. $AA^\top=U\Sigma\Sigma^\top U^\top$.
- **Recipe:** (1) $A^\top A$ (2) $\det(A^\top A-\lambda I)=0$ (3) $\sigma=\sqrt\lambda$ (4) unit $v_i$ (5) $u_i=Av_i/\sigma_i$ (fixes signs!) (6) extra $u$'s: complete an orthonormal basis.
- Geometry: $V^\top$ rotate → $\Sigma$ stretch → $U$ rotate. Circle → ellipse, semi-axes $\sigma_i$ along $u_i$.
- **Rank** $=\#\{\sigma_i>0\}$. Noisy data: rank = number of $\sigma$ before the big gap.
- **Eckart–Young:** $A_k=\sum_{i\le k}\sigma_iu_iv_i^\top$ is the best rank-$k$; $\lVert A-A_k\rVert_2=\sigma_{k+1}$, $\lVert A-A_k\rVert_F=\sqrt{\sigma_{k+1}^2+\dots+\sigma_r^2}$. Storage $k(m+n+1)$ vs $mn$.
- $\lVert A\rVert_F^2=\sum\sigma_i^2$, $\lVert A\rVert_2=\sigma_1$. Symmetric PSD ⇒ SVD = eigen-decomposition. Symmetric ⇒ $\sigma_i=|\lambda_i|$.
- Spaces: $u_1..u_r$ basis of $\mathcal C(A)$; $v_{r+1}..v_n$ basis of $\mathcal N(A)$.

## Worked: $A=\begin{bmatrix}3&0\\4&5\end{bmatrix}$
$$A^\top A=\begin{bmatrix}25&20\\20&25\end{bmatrix},\ \lambda=45,5\ \Rightarrow\ \sigma_1=3\sqrt5,\ \sigma_2=\sqrt5$$
$$v_1=\tfrac1{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix},\ v_2=\tfrac1{\sqrt2}\begin{bmatrix}1\\-1\end{bmatrix},\quad u_1=\tfrac{Av_1}{\sigma_1}=\tfrac1{\sqrt{10}}\begin{bmatrix}1\\3\end{bmatrix},\ u_2=\tfrac1{\sqrt{10}}\begin{bmatrix}3\\-1\end{bmatrix}$$
$$A_1=\sigma_1u_1v_1^\top=\begin{bmatrix}1.5&1.5\\4.5&4.5\end{bmatrix},\quad\lVert A-A_1\rVert_F=\sigma_2=\sqrt5$$

## Worked: $A=\begin{bmatrix}1&1\\0&1\\1&0\end{bmatrix}$ (3×2)
$$A^\top A=\begin{bmatrix}2&1\\1&2\end{bmatrix},\ \lambda=3,1;\ \sigma=\sqrt3,1;\ u_1=\tfrac1{\sqrt6}\begin{bmatrix}2\\1\\1\end{bmatrix},\ u_2=\tfrac1{\sqrt2}\begin{bmatrix}0\\-1\\1\end{bmatrix},\ u_3=\tfrac1{\sqrt3}\begin{bmatrix}1\\-1\\-1\end{bmatrix}$$

## Traps
- $\sigma_i\ne$ eigenvalues of $A$ (they are $\sqrt{\lambda(A^\top A)}$). $\sigma_i\ge0$ always.
- Eigen-decomposition needs square + diagonalisable; SVD always exists.
- Shapes: $U$ is $m\times m$, $V$ is $n\times n$, $\Sigma$ is $m\times n$.

=== SIDE 2 | Sheet 1 back · Curse of dimensionality, PCA, vector calculus (Notes 08–09)

## Curse of dimensionality
- Shell fraction of unit cube/ball: $1-(1-\varepsilon)^d\to1$. $\varepsilon=0.1$: $d=1:0.1$, $2:0.19$, $10:0.65$, $50:0.995$. $\varepsilon=0.01$: $d=400:0.982$, $784:0.999$.
- $k$ bins per axis ⇒ $k^d$ cells ⇒ data needed grows exponentially. Points are never near each other (kNN breaks).
- Saving grace: real data lives near a low-dim subspace/manifold ⇒ dimensionality reduction. Feature extraction $z=f(x)$: PCA (min info loss, unsupervised), LDA (max class separation).

## PCA — 5 steps
$$\mu=\tfrac1n\sum x_i,\quad\tilde x_i=x_i-\mu,\quad S=\tfrac1n\sum\tilde x_i\tilde x_i^\top=\tfrac1nX_c^\top X_c\ (d\times d)$$
$$S=Q\Lambda Q^\top,\ \lambda_1\ge\dots\ge\lambda_d\ge0;\quad W=[q_1\cdots q_k]\in\mathbb R^{d\times k};\quad z=W^\top(x-\mu)\in\mathbb R^k$$
- $S_{jj}$ = variance of feature $j$; $S_{jk}$ = covariance. Divide by $n$ or $n-1$: same directions.
- Variance along unit $q$: $q^\top Sq$ ⇒ max is $\lambda_1$ at $q_1$. $\operatorname{cov}(z)=W^\top SW=\operatorname{diag}(\lambda_1..\lambda_k)$ ⇒ **uncorrelated**.
- Keep $k$: $T(k)=\dfrac{\lambda_1+\dots+\lambda_k}{\lambda_1+\dots+\lambda_d}$ (e.g. ≥ 0.8). $k=d$: $T=1$.
- Reconstruction $\hat x=\mu+Wz$; error = sum of dropped $\lambda$'s.
- **SVD link:** $X_c=U\Sigma V^\top$ ⇒ $S=\tfrac1nV\Sigma^2V^\top$: PCs = $V$, $\lambda_i=\sigma_i^2/n$.
- Size of $W$: plane for 4-D data $4\times2$; for 100-D data $100\times2$.
- Standardise features first (subtract mean, divide by std). Limitation: ignores labels; linear only.

## Worked PCA: $(1,2),(2,1),(3,4),(4,3)$
$$\mu=\begin{bmatrix}2.5\\2.5\end{bmatrix},\ S=\begin{bmatrix}1.25&0.75\\0.75&1.25\end{bmatrix},\ \lambda_1=2\text{ and }\lambda_2=0.5;\ q_1=\tfrac1{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix},\ T(1)=0.8,\ z=(-\sqrt2,-\sqrt2,\sqrt2,\sqrt2)$$
Pattern: $\begin{bmatrix}a&b\\b&a\end{bmatrix}$ ⇒ $\lambda=a\pm b$, vectors $(1,1),(1,-1)$.

## Derivatives
- $f:\mathbb R^n\to\mathbb R$: $\nabla f\in\mathbb R^n$ (column), $H=\nabla^2f\in\mathbb R^{n\times n}$ symmetric.
- $f:\mathbb R^n\to\mathbb R^m$: Jacobian $J_{ij}=\partial f_i/\partial x_j$, $m\times n$ (outputs × inputs). $J$ of $Ax$ is $A$.
- Gradient ⟂ contours, points to steepest ascent; directional derivative $\nabla f^\top u$.
- Chain rule: $\nabla_xf(g(x))=f'(g)\nabla g$; multiply along each path, add over paths.

## Identities
$$\nabla a^\top x=a,\quad\nabla x^\top Ax=(A+A^\top)x\ (=2Ax\text{ if sym}),\quad\nabla\lVert x\rVert^2=2x$$
$$\nabla\lVert Ax-b\rVert^2=2A^\top(Ax-b),\ \ \nabla^2=2A^\top A;\qquad\nabla\tfrac12x^\top Qx+c^\top x=Qx+c,\ \ \nabla^2=Q$$
$$\nabla\log(1+x^\top x)=\frac{2x}{1+x^\top x},\quad\nabla\operatorname{tr}(xx^\top+\sigma^2I)=2x,\quad\sigma'=\sigma(1-\sigma)$$
- F25 Q1: $f=\lVert Ax\rVert^2$: $\nabla=2A^\top Ax$, $\nabla^2=2A^\top A$, $z^\top(2A^\top A)z=2\lVert Az\rVert^2\ge0$ ⇒ convex.
- Quiz 4 ’25: $2x^2+3xy+y^2$: $\nabla=(4x+3y,\ 3x+2y)$, $H=\begin{bmatrix}4&3\\3&2\end{bmatrix}$ indefinite.

=== SIDE 3 | Sheet 2 front · Taylor, convexity, gradient descent, convex optimisation (Notes 09–10)

## Taylor & critical points
$$f(x_0+\delta)\approx f(x_0)+\nabla f(x_0)^\top\delta+\tfrac12\delta^\top H(x_0)\delta;\qquad T_n(x)=\sum_{k\le n}\tfrac{f^{(k)}(x_0)}{k!}(x-x_0)^k$$
- $\sin x+\cos x\approx1+x-\tfrac{x^2}2-\tfrac{x^3}6+\tfrac{x^4}{24}+\tfrac{x^5}{120}$ (signs $++--++$).
- PSet 8 P5: $x^2+2xy+y^3$ at $(1,2)$: $f=13$, $\nabla=(6,14)$, $H=\begin{bmatrix}2&2\\2&12\end{bmatrix}$.
- $\nabla f=0$ and: $H\succ0$ min · $H\prec0$ max · indefinite saddle · singular inconclusive.

## Convexity
- Set: segment stays inside. Function: $f(\theta x+(1-\theta)y)\le\theta f(x)+(1-\theta)f(y)$, $\theta\in[0,1]$ (chord above graph). Concave ⇔ $-f$ convex.
- Tests: $f''\ge0$; $\nabla^2f\succeq0\ \forall x$; $f(y)\ge f(x)+\nabla f(x)^\top(y-x)$ (tangent below).
- Convex: affine (also concave), $x^2$, $e^x$, $-\log x$, norms, $\lVert Ax-b\rVert^2$, $\max$ of convex. Not: $x^3$, $\sin x$.
- Kept by: $\sum w_if_i$ ($w_i\ge0$), $f(Ax+b)$, $\max(f,g)$. NOT kept: $f-g$, $fg$ ($x\cdot x^2$).
- Convex ⇒ every local min is a global min.
- Affine is convex (Quiz 4): $a^\top(\theta x+(1-\theta)y)+b=\theta f(x)+(1-\theta)f(y)$ — equality.

## Gradient descent
$$x_{k+1}=x_k-\gamma\nabla f(x_k)\qquad\text{quadratic: converges iff }0<\gamma<2/\lambda_{\max}(Q)$$
- Batch: all $N$ points, $O(ND)$/update. SGD: one random point, $O(D)$, noisy. Mini-batch $B$. Epoch = one pass. Simultaneous update!
- LR batch rule: $\theta_j\leftarrow\theta_j-\alpha\tfrac1n\sum_i(h_\theta(x_i)-y_i)x_{ij}$.
- Ridge (PSet 8 P8): $L=\tfrac1N\lVert y-X\theta\rVert^2+\lambda\lVert\theta\rVert^2$, $\nabla=\tfrac2NX^\top(X\theta-y)+2\lambda\theta$, $\theta^*=(X^\top X+N\lambda I)^{-1}X^\top y$.
- Why GD not closed form: $(X^\top X)^{-1}$ costs $O(D^3)$, big data.

## Worked GD
- $Q=\begin{bmatrix}2&1\\1&4\end{bmatrix}$, $c=\begin{bmatrix}5\\3\end{bmatrix}$: $\lambda=3\pm\sqrt2$; $x^*=-Q^{-1}c=(-\tfrac{17}7,-\tfrac17)$; $x_1=-0.1c=(-0.5,-0.3)$; $\gamma<0.453$.
- Quiz 4 ’25: $h=\theta_0+\theta_1x$, $(2,5)$, $\theta=(1,1)$, $\alpha=0.1$: $e=-2$ ⇒ $\theta=(1.2,\ 1.4)$.
- F25 Q9 SGD, $L=\tfrac1N\sum(y_i-x_i^\top w)^2$, $g_i=\tfrac2Nx_i(x_i^\top w-y_i)$: $i=4$: $w=(0.4,0.2)$; $i=2$: $w=(0.4,0.29)$.

## Convex optimisation
$$\min_xf_0(x)\ \text{ s.t. }f_i(x)\le0\ (\text{convex}),\ h_j(x)=0\ (\text{affine})$$
- $x$ = decision variables; constraints ⇒ feasible set $\mathcal C$ (intersection of convex sets ⇒ convex). $x^*$: lowest contour touching $\mathcal C$.
- **LP:** $\min c^\top x$ s.t. $Gx\preceq h$, $Ax=b$ ($c^\top$: $1\times n$, $G$: $m_{ineq}\times n$, $A$: $m_{eq}\times n$). Optimum at a **vertex**.
- Slide LP: $\min3x_1+5x_2$, $2x_1+x_2\le6$, $x_1+3x_2\le9$, $x\succeq0$: vertices $(0,0)$:0, $(3,0)$:9, $(0,3)$:15, $(1.8,2.4)$:17.4 ⇒ $x^*=(0,0)$.
- **QP:** $\min\tfrac12x^\top Px+q^\top x+r$, $P\in S^n_+$ ($P\succeq0$ ⇔ convex). Least squares = QP ($P=2A^\top A$); box $a\preceq x\preceq b$ pushes $x^*$ to the edge. **SVM is a QP.**
- Unconstrained 1-D: $(x-2)^2$ ⇒ $x^*=2$. Constrained: $\min x_1^2+x_2^2$ on $x_1+x_2=1$ ⇒ $x^*=(\tfrac12,\tfrac12)$.

=== SIDE 4 | Sheet 2 back · Support vector machines (Notes 11)

## Hyperplane geometry
- $w^\top x+b=0$; $w$ = normal. $\operatorname{dist}(x_0)=\dfrac{|w^\top x_0+b|}{\lVert w\rVert}$. Classify $\hat y=\operatorname{sign}(w^\top x+b)$.
- Canonical scaling: $y_i(w^\top x_i+b)=1$ on support vectors ⇒ margin width $\dfrac{2}{\lVert w\rVert}$ (each side $1/\lVert w\rVert$).
- Max margin ⇔ min $\lVert w\rVert$ ⇔ min $\tfrac12\lVert w\rVert^2$ (smooth, QP).

## Hard SVM
$$\min_{w,b}\tfrac12\lVert w\rVert^2\quad\text{s.t.}\quad y_i(w^\top x_i+b)\ge1\ \forall i$$
- Zero training error. Fails: not separable ⇒ infeasible; one outlier shifts boundary/shrinks margin ⇒ overfits.
- Support vectors: on the margin, closest to the boundary, they alone fix it.
- KKT: $w=\sum\alpha_iy_ix_i$, $\sum\alpha_iy_i=0$, $\alpha_i>0$ only on SVs.

## Soft SVM
$$\min_{w,b,\xi}\tfrac12\lVert w\rVert^2+C\sum\xi_i$$
$$\text{s.t.}\ \ y_i(w^\top x_i+b)\ge1-\xi_i,\ \ \xi_i\ge0$$
Equivalent unconstrained form (hinge loss + L2):
$$\min_{w,b}\tfrac12\lVert w\rVert^2+C\sum_i\max\big(0,1-y_i(w^\top x_i+b)\big)$$
- $\xi_i=\max(0,1-y_i(w^\top x_i+b))$. $\xi=0$ outside/on margin · $0<\xi\le1$ inside street, correct · $\xi>1$ misclassified.
- Large $C$: hate violations, narrow margin, → hard SVM, overfit risk. Small $C$: wide margin, more violations.
- Hinge ≥ 0/1 loss, convex, penalises near-boundary correct points too. Candidate 1 (0/1 count) is not a QP.
- Quiz 5 ’25: $w=(1,0)$, $b=-0.5$, $x_1=(0,0)$ +1, $x_2=(2,0)$ −1: $\xi_1=1.5$, $\xi_2=2.5$; cost $(C=10)$: $0.5+40=40.5$. (Note: $w=(-1,0),b=1$ DOES separate them.)

## Worked hard SVM (F25 Q7)
Class −1: $(1,1),(2,2),(2,4),(1,3)$; +1: $(4,6),(6,7),(7,6)$; boundary $w^\top x-\theta=0$.
$$x_-=(2,4),\ x_+=(4,6);\ w=\alpha(x_+-x_-)=\alpha(2,2);\ w^\top(x_+-x_-)=2\Rightarrow\alpha=\tfrac14,\ w=(\tfrac12,\tfrac12)$$
$$w^\top x_+-\theta=1\Rightarrow\theta=4;\quad x_1+x_2=8;\quad\text{margin }\tfrac2{\lVert w\rVert}=2\sqrt2\approx2.83$$
Check scores: −3, −2, −1, −2 (≤ −1) and 1, 2.5, 2.5 (≥ 1).

## Kernel trick
- Lift $\phi:\mathbb R^d\to\mathbb R^D$ so data become separable; linear in feature space = curved in input space.
- Dual & decision need only inner products ⇒ replace $x_i^\top x_j$ by $K(x_i,x_j)=\phi(x_i)^\top\phi(x_j)$ (never build $\phi$).
- Decision: $\operatorname{sign}\big(\sum_{i\in SV}\alpha_iy_iK(x_i,x)+b\big)$ — store only SVs and weights.
- Linear $x^\top z$. Polynomial $(x^\top z+1)^p$: $\dim=\binom{d+p}{p}$ ($\mathbb R^2$: $\tfrac{(p+1)(p+2)}2$, $p=2$: 6). RBF $e^{-\gamma\lVert x-z\rVert^2}\in(0,1]$, $=1$ at $x=z$, infinite-dim; big $\gamma$ wiggly.
- $(x^\top z+1)^2$: $\phi=(x_1^2,\sqrt2x_1x_2,x_2^2,\sqrt2x_1,\sqrt2x_2,1)$. Check $x=(1,2),z=(2,1)$: $x^\top z=4$, $K=25=4+8+4+4+4+1$.
- $(x^\top z)^2$: $\phi=(x_1^2,\sqrt2x_1x_2,x_2^2)$. XOR becomes separable with feature $x_1x_2$.
- Issues: choosing kernel, $C$, $\gamma$ (cross-validation); cost for big $N$.

=== SIDE 5 | Sheet 3 front · Probability I: rules, random variables, pdf & CDF (Notes 12)

## Rules
- Axioms: $P\ge0$, $P(\Omega)=1$, disjoint ⇒ add. $P(A^c)=1-P(A)$, $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.
$$P(A|B)=\frac{P(A\cap B)}{P(B)},\quad P(B)=\sum_iP(B|A_i)P(A_i),\quad P(A|B)=\frac{P(B|A)P(A)}{P(B)}$$
- Bayes words: prior $P(A)$, likelihood $P(B|A)$, evidence $P(B)$, posterior $P(A|B)$. Table: prior × likelihood, then divide by the column sum.
- Independent: $P(A\cap B)=P(A)P(B)$ ⇔ $P(A|B)=P(A)$. Mutual (3 events): all pairs AND triple. Neither implies the other (PSet 10 P4).
- Conditional independence given a hidden cause ≠ independence (hidden coin: $P(H_1H_2)=0.41\ne0.25$).
- Epistemic (model: params, structure; reducible) vs aleatoric (data noise; irreducible).

## Worked Bayes
- Radar: $P(A)=.05$, $P(B|A)=.99$, $P(B|A^c)=.1$: $P(B)=.1445$, $P(A|B)=.343$.
- Coins A,B,C: prior $.4,.4,.2$; $P(H|\cdot)=.5,.6,.9$; $P(H)=.62$; posterior $.323,.387,.290$.
- F25 factories: $P(H)=.97(.55)+.92(.45)=.9475$, $P(A|H)=.5335/.9475=.563$.
- Disease 1%, sens .95, FP .05: $P(+)=.059$, $P(D|+)=.161$.

## Counting
- Ordered with repl. $n^k$; ordered no repl. $n!/(n-k)!$; unordered $\binom nk$. Birthdays: $1-\frac{365\cdots(365-n+1)}{365^n}$, $n=23$ ⇒ $.507$.
- Full house $13\binom43\cdot12\binom42=3744$; two pair $\binom{13}2\binom42^2\cdot44=123552$; total $\binom{52}5=2598960$.

## Discrete RVs (pmf: sum to 1)
- Bernoulli $p^x(1-p)^{1-x}$; Binomial $\binom nkp^k(1-p)^{n-k}$; Poisson $e^{-\lambda}\lambda^k/k!$ ($n$ big, $p$ small, $\lambda=np$); Uniform $1/n$; Categorical $\pi_k$.
- Joint pmf table: marginals = row/column sums; conditional = row ÷ row sum; independent ⇔ every cell = product of marginals (one failure kills it).

## Continuous RVs: pdf and CDF
$$f\ge0,\ \int_{-\infty}^\infty f=1,\ P(a\le X\le b)=\int_a^bf,\ P(X=a)=0;\quad F(x)=P(X\le x)=\int_{-\infty}^xf,\ f=F'$$
- $f$ = probability per unit length (can be $>1$: U$[0,0.5]$ has $f=2$). $F$ non-decreasing, $0\to1$; $P(a<X\le b)=F(b)-F(a)$. Discrete CDF = staircase.
- Uniform$[a,b]$: $\tfrac1{b-a}$. Exp$(\lambda)$: $\lambda e^{-\lambda x}$, $F=1-e^{-\lambda x}$. Laplace: $\tfrac\lambda2e^{-\lambda|x|}$, $P(|X|>t)=e^{-\lambda t}$. Cauchy: $\frac{\lambda/\pi}{\lambda^2+x^2}$. Gaussian $\frac1{\sqrt{2\pi}\sigma}e^{-(x-m)^2/2\sigma^2}$.
- Standardise: $Z=\frac{X-m}\sigma\sim N(0,1)$, $\Phi(-z)=1-\Phi(z)$; 68/95/99.7 rule.
- $N(3,9)$ ($\sigma=3$!): $P(2<X<5)=\Phi(\tfrac23)+\Phi(\tfrac13)-1=.378$; $P(X>0)=\Phi(1)=.841$; $P(|X-3|>6)=2(1-\Phi(2))=.0456$.

## Worked pdf (PSet 10 P9)
$$f=C(4x-2x^2)\text{ on }(0,2):\ \int_0^2=\tfrac83\Rightarrow C=\tfrac38;\ P(X>1)=\tfrac12;\ F(x)=\tfrac34x^2-\tfrac14x^3;\ \mathbb EX=1,\ \mathbb EX^2=\tfrac65,\ \operatorname{var}=\tfrac15$$
$$f=\tfrac19x^2\text{ on }[0,3]:\ F=\tfrac{x^3}{27},\ P(1<X\le2)=\tfrac7{27},\ \mathbb EX=\tfrac94,\ \mathbb EX^2=\tfrac{27}5,\ \operatorname{var}=\tfrac{27}{80}$$

=== SIDE 6 | Sheet 3 back · Expectation, variance, moments, MCQ traps (Notes 12)

## Expectation (slides 111–115, 121)
$$\mathbb E[X]=\sum x\,p(x)\quad\text{or}\quad\int xf(x)dx;\qquad\mathbb E[X^2]=\sum x^2p(x)\quad\text{or}\quad\int x^2f(x)dx$$
- Long-run average = balance point of the pmf/pdf. Depends only on the distribution: ask "with respect to which one?"
- Three coins: $0\cdot\tfrac18+1\cdot\tfrac38+2\cdot\tfrac38+3\cdot\tfrac18=1.5$. Fair die: $3.5$.
- **Linear, always** (independent or not): $\mathbb E[aX+bY+c]=a\,\mathbb EX+b\,\mathbb EY+c$.

## Variance and moments (slides 122–126)
$$\operatorname{var}X=\mathbb E[(X-m)^2]=\mathbb E[X^2]-(\mathbb EX)^2,\qquad\operatorname{var}(aX+b)=a^2\operatorname{var}X,\qquad\sigma=\sqrt{\operatorname{var}X}$$
- **Proof:** $\mathbb E[X^2-2mX+m^2]=\mathbb E[X^2]-2m\cdot m+m^2$.
- $\operatorname{var}\ge0$; $=0$ only for a constant. Shift: no change. Scale by $a$: $\times a^2$.
- $n$-th moment $\mathbb E[X^n]$ (mean = 1st). $n$-th central $\mathbb E[(X-m)^n]$ (variance = 2nd central).
- Skewness $\mathbb E[(X-m)^3]/\sigma^3$: 0 if symmetric. Kurtosis $\mathbb E[(X-m)^4]/\sigma^4$: Gaussian 3.

## Derivations to know (slides 127–130)
- **Uniform$[a,b]$:** $\mathbb EX=\frac{b^2-a^2}{2(b-a)}=\frac{a+b}2$; $\mathbb EX^2=\frac{b^3-a^3}{3(b-a)}=\frac{a^2+ab+b^2}3$; $\operatorname{var}=\frac{(b-a)^2}{12}$.
- **Bernoulli$(p)$:** $X^2=X$ ⇒ $\mathbb EX=\mathbb EX^2=p$; $\operatorname{var}=p-p^2=p(1-p)$.
- **Exp$(\lambda)$:** use $\int_0^\infty x^ne^{-\lambda x}dx=\frac{n!}{\lambda^{n+1}}$: $\mathbb EX=\frac1\lambda$, $\mathbb EX^2=\frac2{\lambda^2}$, $\operatorname{var}=\frac1{\lambda^2}$.
- **Laplace (PSet 10 P11):** symmetric ⇒ $\mathbb EX=0$; $\mathbb EX^2=2\cdot\frac\lambda2\cdot\frac{2}{\lambda^3}=\frac2{\lambda^2}=\operatorname{var}$; $P(|X|>t)=e^{-\lambda t}$.

## Worked: quantisation noise (Quiz 6 ’25 Q2)
$Y=x_0+U$, $U\sim$ U$[-\frac\Delta2,\frac\Delta2]$:
$$\mathbb E[Y]=x_0+0=x_0,\qquad\operatorname{var}Y=\operatorname{var}U=\frac{\Delta^2}{12},\qquad f_Y=\frac1\Delta\text{ for }|y-x_0|\le\frac\Delta2$$

## Worked: joint pmf (PSet 10 P7)
$p=c(x^2+y^2)$, $x\in\{1,2,4\}$, $y\in\{1,3\}$: cells $2,10\,|\,5,13\,|\,17,25$ ⇒ $c=\frac1{72}$.
- $P(Y<X)=\frac{47}{72}$, $P(Y>X)=\frac{23}{72}$, $P(Y=X)=\frac2{72}$.
- $p_X=\frac{1}{72}(12,18,42)$, $p_Y=\frac1{72}(24,48)$. Dependent: $\frac2{72}\ne\frac{12}{72}\cdot\frac{24}{72}$.
- $p_{Y|X}(\cdot|4)=(\frac{17}{42},\frac{25}{42})$. $\mathbb EX=3$, $\mathbb EY=\frac73$.

## Recipe for any pdf question
- $\int f=1$ ⇒ constant. Probability = area.
- $F(x)=\int_{-\infty}^xf$: write all three pieces (0 before, 1 after).
- $\mathbb EX=\int xf$, then $\mathbb EX^2=\int x^2f$, then $\operatorname{var}=\mathbb EX^2-(\mathbb EX)^2$.
- Check: $F(\text{end})=1$, $F'=f$, $\operatorname{var}\ge0$.

## MCQ traps
- Max margin = min $\lVert w\rVert$ & min $\lVert w\rVert^2$. SVs closest, determine boundary. $C$: trade-off & violation penalty.
- Kernel = $\phi^\top\phi$ (inner product). Poly = finite expansion; RBF = infinite.
- Jacobian $m\times n$, not symmetric. Hessian → curvature & convexity. $\nabla\tfrac12\lVert X\theta-y\rVert^2=X^\top(X\theta-y)$, linear in θ.
- QP convex iff $P\succeq0$. $\mathcal C$ = constraints, $x$ = decision vars. SGD noisy, not always faster.
- var = 2nd central moment. pdf can be > 1. Disjoint ≠ independent. Divide by $\sigma$, not $\sigma^2$.
- $\sigma_i\ge0$, not eigenvalues of $A$. PCA: centre first, ignores labels.

=== SIDE 7 | Sheet 4 front · Worked past papers: SVD, PCA, calculus

## SVD: 2025 HW2 P4
$X=\begin{bmatrix}2&0\\0&2\\1&1\end{bmatrix}$: $X^\top X=\begin{bmatrix}5&1\\1&5\end{bmatrix}$, $\lambda=6,4$, $\sigma=\sqrt6,\,2$.
$$V=\tfrac1{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix},\qquad u_1=\tfrac1{\sqrt3}\begin{bmatrix}1\\1\\1\end{bmatrix},\quad u_2=\tfrac1{\sqrt2}\begin{bmatrix}1\\-1\\0\end{bmatrix},\quad u_3=\tfrac1{\sqrt6}\begin{bmatrix}1\\1\\-2\end{bmatrix}$$
$X_1$ = all ones $(3\times2)$; $\lVert X-X_1\rVert_F=2=\sigma_2$.

## SVD from clues: 2024 Mid P10
$A^\top A$: $\lambda=25,9$; $v_1=\frac1{\sqrt{10}}(3,1)$; $u_1=\frac1{\sqrt2}(1,1,0)$; $Av_2=(0,0,3)$.
- $A$ is $3\times2$; $\sigma=5,3$; $u_2=Av_2/3=(0,0,1)$; $u_3=\frac1{\sqrt2}(1,-1,0)$; $v_2=\frac1{\sqrt{10}}(-1,3)$.

## Short SVD questions
- 2025 Mid P10: $\Sigma=\operatorname{diag}(5,2)$, $V=I$, $u_1=\frac1{\sqrt2}(1,1,0)$: eigenvalues of $B^\top B$ are $25,4$; $B_1=5u_1v_1^\top$.
- $\det(A^\top A)=\prod\sigma_i^2$: $6,3,2$ ⇒ $1296$; $5,3,1$ ⇒ $225$.
- Storage $k(m+n+1)$: $2048\times1536$, $k=80$: $286{,}800$ of $3{,}145{,}728$, saves $90.88\%$. $1920\times1080$, $k=120$: $360{,}120$, saves $82.6\%$.
- Geometry: $V^\top$ rotate, $\Sigma$ scale, $U$ rotate. Ellipse semi-axes $\sigma_iu_i$; $Cv_i=\sigma_iu_i$.

## PCA: PSet 7 P5–P6
Points $(2,1),(0,-1),(1,2),(-1,0)$: $\mu=(\frac12,\frac12)$, $C=\frac14X_c^\top X_c=\begin{bmatrix}5/4&3/4\\3/4&5/4\end{bmatrix}$.
- $\lambda=2,\frac12$; $q_1=\frac1{\sqrt2}(1,1)$; scores $\sqrt2(1,-1,1,-1)$; kept $80\%$.
- Reconstruct $\hat x=\mu+zq_1$: $(1.5,1.5)$ and $(-0.5,-0.5)$.

## PCA: 2025 HW2 P5
Rows $(2,0),(0,2),(1,1),(-1,-1),(-2,0)$: $X^\top X=\begin{bmatrix}10&2\\2&6\end{bmatrix}$, $\div4$: $\lambda=2\pm\frac{\sqrt2}2=2.707,\,1.293$; $q_1=(.924,.383)$; kept $67.7\%$.

## PCA = SVD (PSet 7 P8)
$$C=\tfrac1nX_c^\top X_c=V\Big(\tfrac1n\Sigma^\top\Sigma\Big)V^\top$$
- Directions = columns of $V$; $\lambda_i=\sigma_i^2/n$.

## Calculus: 2025 final, quizzes, HW3
- F25 Q1: $f=\lVert Ax\rVert^2$: $\nabla=2A^\top Ax$, $H=2A^\top A$; $z^\top Hz=2\lVert Az\rVert^2\ge0$ ⇒ convex.
- Quiz 4 Q1: $2x^2+3xy+y^2$: $\nabla=(4x+3y,\ 3x+2y)$, $H=\begin{bmatrix}4&3\\3&2\end{bmatrix}$, $\det=-1$: saddle.
- $f=\sin(\log t^\top t)$: $\nabla=\frac{2\cos(\log t^\top t)}{t^\top t}t$. $\nabla_X\operatorname{tr}(AXB)=A^\top B^\top$.
- $f=\log(1+x^\top x)$: $\nabla=\frac{2x}{1+x^\top x}$. $\sin(Ax+b)$: $J=\operatorname{diag}(\cos(Ax+b))A$, $E\times D$.
- $e^{-\frac12(x-\mu)^\top S^{-1}(x-\mu)}$, $S$ symmetric: $\nabla=-f\cdot S^{-1}(x-\mu)$.
- $J$ of $\sin x_1\cos x_2$: $[\cos x_1\cos x_2,\ -\sin x_1\sin x_2]$ $(1\times2)$. $J$ of $x^\top y$: $[y^\top\ x^\top]$.
- $x^3+6x^2-3x-5$: $x=-2\pm\sqrt5$; $f''=6x+12=\pm6\sqrt5$: min at $-2+\sqrt5$, max at $-2-\sqrt5$.

## Convex sets and operations
- $A\cap B$ convex (segment in both). $A\cup B$ not ($[0,1]\cup[2,3]$, midpoint 1.5). $A\setminus B$ not (ring).
- $f+g$, $\max(f,g)$ convex. $f-g$ ($0-x^2$) and $fg$ ($x\cdot x^2$) not.

=== SIDE 8 | Sheet 4 back · Worked past papers: SVM and probability

## Hard SVM: spam (PSet 9 P1)
Spam $(2,2),(2,3),(3,2)$; legit $(0,0),(1,0),(0,1)$. Symmetric ⇒ $w=(a,a)$, $s=x_1+x_2$.
- $4a-\theta\ge1$ and $\theta-a\ge1$ ⇒ $3a\ge2$ ⇒ $a=\frac23$, $\theta=\frac53$.
- Boundary $x_1+x_2=2.5$; margin $\frac{3}{\sqrt2}\approx2.12$. SVs: $(2,2),(1,0),(0,1)$.

## Hard SVM in 1-D, and an outlier (PSet 9 P2)
$x=-3,-1$ (−), $2,4$ (+), $f=wx-\theta$: $w=\frac23$, $\theta=\frac13$, boundary $\frac12$, $\rho=\frac2w=3$.
- Add $x=0$ (+): $w=2$, $\theta=-1$, boundary $-\frac12$, $\rho=1$.
- Soft, $w^2+C\sum\xi$: $J_A=\frac49+\frac43C$, $J_B=4$ ⇒ A preferred for $C<\frac83$.
- Labels $-,-,+,-,+$ in 1-D: not separable ⇒ hard SVM infeasible; soft always feasible.

## Reading slacks (PSet 9 P3)
$w=(1,1)$, $\theta=2$; $yf$: $2,1,.5,-.5,2,1,.3,-.3$ ⇒ $\xi$: $0,0,.5,1.5,0,0,.7,1.3$.
- Misclassified ($\xi>1$): 2 points. $\sum\xi=4\ge$ #errors always. SVs: $yf\le1$.

## Hinge gradient descent (PSet 9 P4)
$J=\lVert w\rVert^2+C\sum\max(0,1-y_i(w^\top x_i-\theta))$. Margin $m=yf$; a point is **active** if $m<1$, and only active points push $w$ (by $+yx$):
$$\nabla_wJ=2w-C\sum_{act}y_ix_i,\qquad\partial_\theta J=C\sum_{act}y_i$$
$(1,2)+$, $(2,0)-$, $\eta=.1$: $w=(-.1,.2)$, $J=1.55$; then $(-.18,.36)$, $J=1.262$.

## XOR kernel (PSet 9 P5)
$K=(1+x^\top z)^2$, $\alpha_i=\frac18$, $\theta=0$: Gram 9 on the diagonal, 1 elsewhere; $f(x_j)=\pm1$; $f(x)=x_1x_2$: boundary = the axes.

## Kernels: numbers
- RBF $\gamma=1$: distance 1 ⇒ $e^{-1}=.368$, distance 3 ⇒ $e^{-9}$. $\gamma$ small: all alike, underfit. $\gamma$ large: all unrelated, overfit.
- $28\times28$ cubic kernel: 81 million features vs about 800 multiplications. Double $n$ ⇒ $4\times$ kernel values.
- Pick $C,\gamma$ by **validation** accuracy, never training accuracy.

## HW3 ’25 P9
$+$: $(0,0),(2,0)$; $-$: $(1,3),(x,y)$. Separable iff convex hulls do not meet.
- $(1,1)$: $w=(0,-2)$, $w_0=1$, $x_2=\frac12$, margin 1. $(1,4)$: $w=(0,-\frac23)$, $w_0=1$, $x_2=\frac32$, margin 3.

## State the primals (F25 Q6)
- Hard fails: not separable (infeasible); an outlier shrinks the margin. $\xi_i$ = size of violation; $C$ = its price.

## Probability: past papers
- Quiz 6 ’25: shares $.80,.15,.05$, defects $.04,.06,.09$: $P(D)=.0455$, $P(A|D)=.703$.
- Radar (PSet 10 P2): false alarm $.095$, missed $.0005$, $P(B)=.1445$, $P(A|B)=.343$.
- Dice (P4): sum 7, die 1 = 3, die 2 = 4: pairwise independent, triple $\frac1{36}\ne\frac1{216}$.
- Hidden coin (P5): $P(H_1)=.5$, $P(H_1H_2)=.41$, $P(H_{11}|\text{10 heads})\approx.9$.
- Modems (P6): Bin$(1000,.01)$ ≈ Pois$(10)$; at $k=10$: $.1257$ vs $.1251$.
- 6 binary features ⇒ $2^6=64$ joint values per class (F25 MCQ14).
