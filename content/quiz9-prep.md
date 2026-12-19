# Quiz 9 prep — Probability

**Syllabus:** L12 Probability slides — foundations and axioms, conditional probability and Bayes, independence, counting and the binomial, discrete and continuous random variables, joint pmfs, and expectation (LOTUS, variance, covariance, conditional expectation, entropy, KL). Last year's probability quiz (2025 Quiz 6) is solved below, with a method for every problem type and two mock quizzes.

<div class="pdf-links">
<a href="l12-notes.html">L12 Probability notes</a>
<a href="pdfs/lectures/L12-Probability.pdf">Probability slides (PDF)</a>
<a href="pdfs/past/Quiz-2025-6.pdf">2025 Quiz 6 (probability) with solutions</a>
</div>

:::warn Using this page for the final
Not on the final: LOTUS (slides 116–120), covariance, $\operatorname{var}(X+Y)$, correlation, Jensen and the mean/variance summary table (slides 131–136). Total expectation, entropy, cross-entropy and KL are not in the current slides either. Skip those rows and questions below. The [one-page final review](final-review.html) has only what is included.
:::

## One-page formula sheet

| topic | formula |
|---|---|
| equally likely | $P(A)=\lvert A\rvert/\lvert\Omega\rvert$ |
| complement · union | $P(A^c)=1-P(A)$ · $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ · $P(\cup A_n)\le\sum P(A_n)$ |
| conditional | $P(A\mid B)=P(A\cap B)/P(B)$ · product rule $P(A\cap B)=P(A\mid B)P(B)$ |
| total probability | $P(A)=\sum_nP(A\mid B_n)P(B_n)$ over a partition |
| Bayes | $P(B_k\mid A)=\dfrac{P(A\mid B_k)P(B_k)}{\sum_nP(A\mid B_n)P(B_n)}$ |
| independence | $P(A\cap B)=P(A)P(B)$; mutual: every sub-collection multiplies |
| counting | $n^k$ · $\dfrac{n!}{(n-k)!}$ · $\dbinom nk$ |
| binomial | $\dbinom nkp^k(1-p)^{n-k}$, mean $np$, var $np(1-p)$ |
| Poisson | $\dfrac{\lambda^ke^{-\lambda}}{k!}$, mean = var = $\lambda$; $P(X\ge1)=1-e^{-\lambda}$ |
| pdf / CDF | $P(a\le X\le b)=\int_a^bf=F(b)-F(a)$; $f=F'$; $P(X=x)=0$ |
| uniform$[a,b]$ | $f=\tfrac1{b-a}$, mean $\tfrac{a+b}2$, var $\tfrac{(b-a)^2}{12}$ |
| exponential$(\lambda)$ | $f=\lambda e^{-\lambda x}$, $P(X>t)=e^{-\lambda t}$, mean $\tfrac1\lambda$, var $\tfrac1{\lambda^2}$ |
| Laplace$(\lambda)$ | $f=\tfrac\lambda2e^{-\lambda\lvert x\rvert}$, mean 0, var $\tfrac2{\lambda^2}$ |
| Gaussian | $Z=(X-m)/\sigma\sim N(0,1)$; 68 / 95 / 99.7 within 1 / 2 / 3 σ |
| expectation · LOTUS | $\mathbb E[X]=\sum x\,p(x)$ or $\int xf$; $\mathbb E[g(X)]=\sum g(x)p(x)$ or $\int g f$ |
| linearity | $\mathbb E[aX+bY+c]=a\mathbb EX+b\mathbb EY+c$ (always) |
| variance | $\operatorname{var}X=\mathbb E[X^2]-(\mathbb EX)^2$; $\operatorname{var}(aX+b)=a^2\operatorname{var}X$ |
| covariance | $\operatorname{cov}=\mathbb E[XY]-\mathbb EX\,\mathbb EY$; $\rho=\operatorname{cov}/(\sigma_X\sigma_Y)$; indep ⇒ cov 0 (not ⇐) |
| sums | $\operatorname{var}(X+Y)=\operatorname{var}X+\operatorname{var}Y+2\operatorname{cov}(X,Y)$ |
| total expectation | $\mathbb E[Y]=\sum_x\mathbb E[Y\mid X=x]\,p_X(x)$ |
| Jensen | convex $g$: $g(\mathbb EX)\le\mathbb E g(X)$ |
| entropy · CE · KL | $H(p)=-\sum p\log p$ · $H(p,q)=-\sum p\log q$ · $\mathrm{KL}(p\|q)=H(p,q)-H(p)\ge0$ |

## Problem types and how to attack them

| type | method | worked in |
|---|---|---|
| unequal outcome weights | find $p(\omega)$ from "the rest share equally", then add the weights in the event | [Ex 1.10 unfair die](l12-notes.html#3-probability-models-and-the-axioms) |
| "given that…" with equally likely outcomes | count inside the new universe $B$ | [two dice, L12 §4](l12-notes.html#4-conditional-probability-and-bayes-39-rule) |
| a cause, then an effect | **tree**: multiply along branches; total probability = add the paths ending in the effect | packet routing, L12 §4 |
| "which cause, given the effect?" | Bayes = (one path) ÷ (all paths ending in the effect) | routing $P(L\mid D^c)=8/11$; medical test $0.16$ |
| are $A,B$ independent? | compute $P(A\cap B)$ and $P(A)P(B)$ and compare; disjoint ⇒ dependent | dice, coins, L12 §5 |
| "at least one" | $1-P(\text{none})$; with independence, $1-\prod(1-p_i)$ | three routers $0.73$ |
| counting | ordered? replacement? → $n^k$, $n!/(n-k)!$ or $\binom nk$ | lottery $0.0024$, L12 §6 |
| exactly $k$ of $n$ independent trials | binomial; "more than half", "at least" → add or use the complement | $0.227$; phones $0.377$ |
| counts per interval | Poisson; tails by complement | hits $0.865$, sensor $0.049$ |
| joint pmf table | marginals = row/column sums; conditional = row ÷ row sum; independence cell by cell | grade table, L12 §8 |
| continuous probability | area under the pdf; uniform = length ratio; Gaussian → standardise | phase $\tfrac12,\tfrac34$; Laplace $0.518$ |
| mean / variance | sum or integrate $x\,p$ and $x^2p$; var $=\mathbb E X^2-(\mathbb EX)^2$; use the table for named RVs | uniform, Bernoulli, exponential, L12 §10 |
| shifted / scaled RV | $\mathbb E[aX+b]=a\mathbb EX+b$, $\operatorname{var}=a^2\operatorname{var}X$, and the shape is the same | 2025 Quiz 6 Q2 below |

:::figs
l12-p37|Tree diagram: multiply along, add across
l12-p42|Medical test tree
:::

## Part 1 — last year's probability quiz (2025 Quiz 6), solved

:::figs
d-prob-tree|Q1 as a tree
:::

:::question 2025 Quiz 6 · Question 1 (4 marks)
:::orig [2025 Quiz 6 ↗](pdfs/past/Quiz-2025-6.pdf#page=1)
To ensure reliable IoT-enabled vending machines in Pakistan, manufacturers monitor machine defects through AI-based anomaly detection systems. Suppose three companies A, B, and C produce vending machines, and their market shares and defect rates are as follows:

- Company A: Produces 80% of all vending machines and has a defect rate of 4%.
- Company B: Produces 15% of all vending machines and has a defect rate of 6%.
- Company C: Produces 5% of all vending machines and has a defect rate of 9%.

An AI model has flagged a randomly selected vending machine as defective. We aim to determine the probability that this defective machine came from Company A
:::
:::steps
Joint probability of each path that ends in "defective"
$$
P(A)P(D\mid A)=0.80(0.04)=0.032,\quad P(B)P(D\mid B)=0.15(0.06)=0.009,\quad P(C)P(D\mid C)=0.05(0.09)=0.0045
$$
Total probability of a defect (add the paths)
$$
P(D)=0.032+0.009+0.0045=0.0455
$$
Bayes: the A-path divided by all defect paths
$$
P(A\mid D)=\frac{0.032}{0.0455}\approx0.703
$$
:::
Although A's machines are the most reliable, A makes so many of them that a defective machine still most likely came from A — the base rate again.
:::

:::question 2025 Quiz 6 · Question 2 (6 marks)
:::orig [2025 Quiz 6 ↗](pdfs/past/Quiz-2025-6.pdf#page=1)
In digital audio and image processing, a continuous-valued signal is often quantized to a finite set of levels. A common model for quantization error is uniform noise.
Let a single clean sample (e.g., a pixel or audio sample) be denoted by $x_0\in\mathbb{R}$. After uniform quantization with step size $\Delta>0$, we model the observed (noisy) value as $Y=x_0+U$, where $U$ represents the quantization error and follows a uniform distribution given by $U\sim\text{Unif}\big[-\tfrac\Delta2,\tfrac\Delta2\big]$.
For fixed $x_0$ and $\Delta$, view $Y$ as a random variable over the noise $U$. Find the mean and variance of $Y$. What is the pdf of $Y$?
:::
:::figs
d-prob-quant|Shifting a uniform keeps its shape and width
:::
:::steps
For $U\sim\text{Unif}[a,b]$ with $a=-\tfrac\Delta2$, $b=\tfrac\Delta2$
$$
\mathbb E[U]=\frac{a+b}{2}=0,\qquad\operatorname{var}(U)=\frac{(b-a)^2}{12}=\frac{\Delta^2}{12}
$$
Linearity ($x_0$ is a constant)
$$
\mathbb E[Y]=x_0+\mathbb E[U]=x_0
$$
Adding a constant does not change the spread
$$
\operatorname{var}(Y)=\operatorname{var}(U)=\frac{\Delta^2}{12}
$$
A shifted uniform is uniform on the shifted interval
$$
p_Y(y)=\begin{cases}\dfrac1\Delta, & x_0-\dfrac\Delta2\le y\le x_0+\dfrac\Delta2\\[4pt]0, & \text{otherwise}\end{cases}
$$
:::
*Why it matters:* quantisation adds zero-mean noise of power $\Delta^2/12$; halving the step cuts the noise variance by 4.
:::

## Part 2 — extra practice on each topic

:::question Practice 1 — Bayes for a spam filter
30% of emails are spam. The word "winner" appears in 60% of spam and 5% of legitimate emails. An email contains "winner". How likely is it to be spam?

:::solution
$P(W)=0.6(0.3)+0.05(0.7)=0.18+0.035=0.215$, so $P(S\mid W)=0.18/0.215\approx0.837$.
:::
:::

:::question Practice 2 — independence and "at least one"
(a) $P(A)=0.5$, $P(B)=0.4$, independent. Find $P(A\cup B)$ and $P(A\cap B^c)$. (b) $A$, $B$ disjoint with $P(A)=0.3$, $P(B)=0.2$: independent? (c) Three servers fail independently with probability $0.1$ each. $P(\text{at least one fails})$?

:::solution
(a) $P(A\cap B)=0.2$, so $P(A\cup B)=0.5+0.4-0.2=0.7$; $P(A\cap B^c)=P(A)P(B^c)=0.5(0.6)=0.3$. (b) No: $P(A\cap B)=0\neq0.06$. (c) $1-0.9^3=0.271$.
:::
:::

:::question Practice 3 — a joint pmf
$X,Y\in\{0,1\}$ with $p(0,0)=0.3$, $p(0,1)=0.2$, $p(1,0)=0.1$, $p(1,1)=0.4$. Find the marginals, $p_{Y\mid X}(\cdot\mid1)$, whether $X,Y$ are independent, and $\operatorname{cov}(X,Y)$.

:::solution
$p_X=(0.5,0.5)$, $p_Y=(0.4,0.6)$. Given $X=1$: $(0.1,0.4)/0.5=(0.2,0.8)$. $p(1,1)=0.4\neq0.5\times0.6=0.3$: dependent. $\mathbb E[XY]=p(1,1)=0.4$, $\mathbb EX=0.5$, $\mathbb EY=0.6$, so $\operatorname{cov}=0.4-0.3=0.1$.
:::
:::

:::question Practice 4 — entropy and cross-entropy
(a) Entropy in bits of $p=(\tfrac12,\tfrac14,\tfrac14)$. (b) A classifier outputs $q=(0.7,0.2,0.1)$ and the true class is the first; the cross-entropy loss (natural log)? What if the true class were the second?

:::solution
(a) $H=\tfrac12(1)+\tfrac14(2)+\tfrac14(2)=1.5$ bits. (b) $-\ln0.7\approx0.357$; $-\ln0.2\approx1.609$ — a confident wrong answer costs far more.
:::
:::

## Part 3 — mock quizzes

### Mock Quiz 9A (20 minutes, 10 marks)

:::question Question 1 (4 marks)
2% of transactions are fraudulent. A fraud detector flags 70% of fraudulent transactions and 5% of genuine ones. (a) What fraction of transactions is flagged? (b) Given a flag, what is the probability of fraud?

:::solution
(a) $P(F)=0.7(0.02)+0.05(0.98)=0.014+0.049=0.063$. (b) $P(\text{fraud}\mid F)=0.014/0.063\approx0.222$. Only about 22%: fraud is rare, so most flags are false alarms.
:::
:::

:::question Question 2 (3 marks)
$X\sim\text{Binomial}(4,\tfrac12)$. Find $P(X\ge3)$, $\mathbb E[X]$ and $\operatorname{var}(X)$, and $\mathbb E[3X+2]$, $\operatorname{var}(3X+2)$.

:::solution
$P(X\ge3)=\tfrac{\binom43+\binom44}{16}=\tfrac5{16}$. $\mathbb EX=np=2$, $\operatorname{var}X=np(1-p)=1$. $\mathbb E[3X+2]=8$, $\operatorname{var}(3X+2)=9$.
:::
:::

:::question Question 3 (3 marks)
$X\sim\text{uniform}[0,2]$. Use LOTUS to find $\mathbb E[X]$, $\mathbb E[X^2]$ and $\operatorname{var}X$, and check with the table.

:::solution
$f=\tfrac12$ on $[0,2]$. $\mathbb EX=\int_0^2\tfrac x2dx=1$, $\mathbb E X^2=\int_0^2\tfrac{x^2}2dx=\tfrac86=\tfrac43$, $\operatorname{var}=\tfrac43-1=\tfrac13$. Table: $(b-a)^2/12=4/12=\tfrac13$ ✓.
:::
:::

### Mock Quiz 9B (20 minutes, 10 marks)

:::question Question 1 (4 marks)
The waiting time $X$ (minutes) for the next customer is exponential with $\lambda=0.5$ per minute. Find (a) $\mathbb E[X]$ and $\operatorname{var}X$; (b) $P(X>3)$; (c) $P(1<X\le3)$.

:::solution
(a) $\mathbb EX=1/\lambda=2$ min, $\operatorname{var}X=1/\lambda^2=4$. (b) $P(X>3)=e^{-0.5\cdot3}=e^{-1.5}\approx0.223$. (c) $F(3)-F(1)=e^{-0.5}-e^{-1.5}\approx0.607-0.223=0.383$.
:::
:::

:::question Question 2 (3 marks)
Exam scores are $N(70,10^2)$. Use the 68–95–99.7 rule to estimate $P(60<X\le90)$.

:::solution
Standardise: $P(-1<Z\le2)=P(-1<Z\le0)+P(0<Z\le2)\approx\tfrac{68\%}2+\tfrac{95\%}2=34\%+47.5\%=81.5\%$ (exact $0.819$).
:::
:::

:::question Question 3 (3 marks)
True or false, with a reason. (a) If $\operatorname{cov}(X,Y)=0$, then $X$ and $Y$ are independent. (b) A pdf can never exceed 1. (c) $\mathrm{KL}(p\|q)=\mathrm{KL}(q\|p)$.

:::solution
(a) **False** — $X$ uniform on $\{-1,0,1\}$ and $Y=X^2$ are uncorrelated but dependent. (b) **False** — a pdf is probability per unit length; uniform on $[0,0.5]$ has $f=2$. (c) **False** — KL is not symmetric (the expectation is with respect to different distributions; e.g. $0.44$ vs $1.31$).
:::
:::

:::remember
Probability quiz checklist: draw the tree for Bayes · complement for "at least one" · independence = check the product, disjoint ≠ independent · pick the counting formula by ordered/replacement · binomial and Poisson pmfs and their means · areas for continuous RVs, standardise Gaussians · $\operatorname{var}=\mathbb E X^2-(\mathbb EX)^2$, $\operatorname{var}(aX+b)=a^2\operatorname{var}X$ · marginal = sum, conditional = divide · cov $=\mathbb E XY-\mathbb EX\mathbb EY$.
:::
