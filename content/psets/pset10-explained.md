# Problem Set 10 explained — probability, all 13 problems

Problem Set 10 is the probability set: counting, Bayes, independence, binomial and Poisson, joint pmfs, expectation, pdf and CDF, the Gaussian, entropy, KL and softmax. Each problem shows the original question first, then the method in one line, then every step. All numbers were re-computed in SymPy and agree with the official solutions.

<div class="pdf-links">
<a href="pdfs/psets/PSet-10-with-Solutions.pdf">PSet 10 with official solutions (PDF)</a>
<a href="l12-notes.html">L12 probability notes</a>
<a href="quiz9-prep.html">Quiz 9 prep (method for each problem type)</a>
</div>

:::exam What to practise for the final
**Do:** P1–P6, P7(a)–(c) with the two means, P9, P10, P11. **Excluded:** the covariance in P7(f) (slides 133–134). **Not in the current slides, so last priority:** conditional expectation in P7(d)–(e), P8, P12, P13.
:::

| Problem | Topic | Method |
|---|---|---|
| 1 | Birthdays, poker hands | count ordered or unordered outcomes; complement |
| 2 | Radar | total probability, Bayes |
| 3 | Three coin types | prior × likelihood → posterior table |
| 4 | Dice events | pairwise vs mutual independence |
| 5 | Hidden coin | total probability over the coin; conditional independence |
| 6 | Modems | binomial and its Poisson approximation |
| 7 | Joint pmf table | normalise, marginals, conditional, $\mathbb E$, var, cov |
| 8 | Trapped miner | law of total expectation |
| 9 | pdf $C(4x-2x^2)$ | normalise, CDF, mean, variance |
| 10 | $N(3,9)$ | standardise |
| 11 | Laplace | symmetry, $\int x^ne^{-\lambda x}$ |
| 12 | Entropy, KL | definitions; KL not symmetric |
| 13 | Softmax | categorical pmf, cross-entropy, expectation under two distributions |

## P1 · Counting: birthdays and poker hands

:::orig Problem Set 10, Problem 1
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

## P2 · The radar (Bayes)

:::orig Problem Set 10, Problem 2
An aircraft is present in an area with probability 0.05. If it is present, the radar detects it with probability 0.99. If it is not present, the radar raises a false alarm with probability 0.10.
(a) Find the probability of a false alarm (no aircraft, but a detection) and of a missed detection (aircraft present, but no detection).
(b) Find the probability that the radar registers a detection.
(c) Given that the radar registers a detection, find the probability that an aircraft is actually present.
:::

Let $A$ = aircraft present, $B$ = detection: $P(A)=0.05$, $P(B\mid A)=0.99$, $P(B\mid A^c)=0.10$.

:::steps
(a) Product rule for each joint event
$$
P(A^c\cap B)=0.95\times0.10=0.095,\qquad P(A\cap B^c)=0.05\times0.01=0.0005
$$
(b) Total probability over the partition $\{A,A^c\}$
$$
P(B)=0.05(0.99)+0.95(0.10)=0.0495+0.095=0.1445
$$
(c) Bayes
$$
P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}=\frac{0.0495}{0.1445}\approx0.343
$$
:::

About two thirds of detections are false alarms: aircraft are rare, so the many empty skies produce more false alarms than the few aircraft produce true detections.

## P3 · Prior, likelihood, evidence, posterior

:::orig Problem Set 10, Problem 3
A drawer contains 2 type-A coins ($P(\text{heads})=0.5$), 2 type-B coins ($P(\text{heads})=0.6$) and 1 type-C coin ($P(\text{heads})=0.9$). You pick a coin at random, toss it once, and get heads.
(a) Identify the prior, the likelihood and the evidence in this problem.
(b) Find the posterior probability of each coin type.
:::

:::steps
Prior (before tossing): proportions in the drawer
$$
P(A)=0.4,\quad P(B)=0.4,\quad P(C)=0.2
$$
Likelihood of the data (heads) under each hypothesis
$$
P(H\mid A)=0.5,\quad P(H\mid B)=0.6,\quad P(H\mid C)=0.9
$$
Evidence = total probability of the data
$$
P(H)=0.4(0.5)+0.4(0.6)+0.2(0.9)=0.20+0.24+0.18=0.62
$$
:::

| type | prior | likelihood | prior × likelihood | posterior |
|---|---|---|---|---|
| A | 0.4 | 0.5 | 0.20 | $0.20/0.62\approx0.323$ |
| B | 0.4 | 0.6 | 0.24 | $0.24/0.62\approx0.387$ |
| C | 0.2 | 0.9 | 0.18 | $0.18/0.62\approx0.290$ |
| total | 1 | | 0.62 | 1 |

Heads moves belief away from the fair coin toward the heads-biased ones. The evidence is exactly the number that makes the posterior column add to 1.

## P4 · Pairwise versus mutual independence

:::orig Problem Set 10, Problem 4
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

## P5 · The hidden coin

:::orig Problem Set 10, Problem 5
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

## P6 · Binomial and Poisson (modems)

:::orig Problem Set 10, Problem 6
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

## P7 · A joint pmf table, start to finish

:::orig Problem Set 10, Problem 7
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

**(a)** Tabulate $x^2+y^2$; the pmf must sum to 1.

| | $x=1$ | $x=2$ | $x=4$ | row sum |
|---|---|---|---|---|
| $y=1$ | 2 | 5 | 17 | 24 |
| $y=3$ | 10 | 13 | 25 | 48 |
| column sum | 12 | 18 | 42 | **72** |

$c\cdot72=1$, so $c=\tfrac1{72}$: every probability is a table entry over 72.

:::steps
(b) Add the cells of each event; the three events partition the table ($47+23+2=72$)
$$
P(Y<X)=\frac{5+17+25}{72}=\frac{47}{72},\qquad P(Y>X)=\frac{10+13}{72}=\frac{23}{72},\qquad P(Y=X)=\frac{2}{72}
$$
(c) Marginals are column and row sums (total probability)
$$
p_X=\Big(\tfrac{12}{72},\tfrac{18}{72},\tfrac{42}{72}\Big),\qquad p_Y=\Big(\tfrac{24}{72},\tfrac{48}{72}\Big)
$$
One cell is enough to break independence
$$
p_{XY}(1,1)=\tfrac2{72}\neq p_X(1)\,p_Y(1)=\tfrac{12}{72}\cdot\tfrac{24}{72}=\tfrac4{72}
$$
(d) Condition on $X=4$: take that column and rescale it to sum to 1
$$
p_{Y\mid X}(1\mid4)=\tfrac{17}{42},\qquad p_{Y\mid X}(3\mid4)=\tfrac{25}{42}
$$
Conditional means, column by column
$$
\mathbb E[Y\mid X=1]=\frac{1\cdot2+3\cdot10}{12}=\frac83,\qquad\mathbb E[Y\mid X=2]=\frac{5+39}{18}=\frac{22}9,\qquad\mathbb E[Y\mid X=4]=\frac{17+75}{42}=\frac{46}{21}
$$
(e) Means from the marginals
$$
\mathbb E[X]=\frac{1\cdot12+2\cdot18+4\cdot42}{72}=\frac{216}{72}=3,\qquad\mathbb E[Y]=\frac{1\cdot24+3\cdot48}{72}=\frac{168}{72}=\frac73
$$
Law of total expectation
$$
\tfrac{12}{72}\cdot\tfrac83+\tfrac{18}{72}\cdot\tfrac{22}9+\tfrac{42}{72}\cdot\tfrac{46}{21}=\frac{32+44+92}{72}=\frac{168}{72}=\frac73\ \checkmark
$$
(f) $\mathbb E[XY]$ weights each product $xy$ by its cell
$$
\mathbb E[XY]=\frac{1\cdot2+3\cdot10+2\cdot5+6\cdot13+4\cdot17+12\cdot25}{72}=\frac{488}{72}=\frac{61}9
$$
Variances by $\mathbb E[X^2]-(\mathbb E X)^2$
$$
\mathbb E[X^2]=\frac{12+72+672}{72}=10.5\Rightarrow\operatorname{var}X=1.5,\qquad\mathbb E[Y^2]=\frac{24+432}{72}=\frac{19}3\Rightarrow\operatorname{var}Y=\frac{19}3-\frac{49}9=\frac89
$$
Covariance and the variance of the sum
$$
\operatorname{cov}(X,Y)=\frac{61}9-3\cdot\frac73=-\frac29,\qquad\operatorname{var}(X+Y)=\frac32+\frac89-\frac49=\frac{35}{18}
$$
:::

The negative covariance agrees with $\mathbb E[Y\mid X=x]$ falling ($\tfrac83\to\tfrac{22}9\to\tfrac{46}{21}$) as $x$ grows.

## P8 · The trapped miner (law of total expectation)

:::orig Problem Set 10, Problem 8
A miner is trapped in a mine with three doors. Door 1 leads to safety after 3 hours of travel. Door 2 leads back to the mine after 5 hours, and door 3 leads back to the mine after 7 hours. Each time he chooses, he is equally likely to pick any of the three doors. Find the expected time until he reaches safety.
:::

:::steps
Condition on the first door $Y$; after doors 2 or 3 the problem restarts
$$
\mathbb E[X\mid Y=1]=3,\qquad\mathbb E[X\mid Y=2]=5+\mathbb E[X],\qquad\mathbb E[X\mid Y=3]=7+\mathbb E[X]
$$
Average over the doors
$$
\mathbb E[X]=\tfrac13\cdot3+\tfrac13\big(5+\mathbb E[X]\big)+\tfrac13\big(7+\mathbb E[X]\big)
$$
Solve: multiply by 3
$$
3\,\mathbb E[X]=15+2\,\mathbb E[X]\quad\Longrightarrow\quad\mathbb E[X]=15
$$
:::
:::result
$$
\boxed{15\text{ hours}}
$$
:::

## P9 · pdf, CDF, mean and variance (the tutorial's core skill)

:::orig Problem Set 10, Problem 9
A continuous random variable $X$ has pdf
$$f(x)=\begin{cases}C(4x-2x^2),&0<x<2,\\0,&\text{otherwise.}\end{cases}$$
(a) Find $C$.
(b) Find $P(X>1)$.
(c) Find the CDF $F(x)$ for all $x$.
(d) Find $\mathbb E[X]$ and $\operatorname{var}(X)$.
:::

:::figs
d-pdf-cdf|Left: P(X > 1) is the shaded area. Right: the CDF reaches ½ at x = 1
:::

:::steps
(a) Total area 1
$$
\int_0^2(4x-2x^2)\,dx=\Big[2x^2-\tfrac23x^3\Big]_0^2=8-\tfrac{16}{3}=\tfrac83\quad\Longrightarrow\quad C=\tfrac38
$$
(b) Area to the right of 1
$$
P(X>1)=\tfrac38\int_1^2(4x-2x^2)\,dx=\tfrac38\Big(6-\tfrac{14}3\Big)=\tfrac38\cdot\tfrac43=\tfrac12
$$
(c) Running area from 0 to $x$
$$
F(x)=\tfrac38\int_0^x(4t-2t^2)\,dt=\tfrac34x^2-\tfrac14x^3\quad(0<x<2)
$$
(d) Mean: $4x-2x^2=2x(2-x)$ is symmetric about $x=1$
$$
\mathbb E[X]=1
$$
Second moment by LOTUS, then variance
$$
\mathbb E[X^2]=\tfrac38\int_0^2(4x^3-2x^4)\,dx=\tfrac38\Big(16-\tfrac{64}5\Big)=\tfrac65,\qquad\operatorname{var}(X)=\tfrac65-1=\tfrac15
$$
:::

:::result
$$
F(x)=\begin{cases}0,&x\le0\\[2pt]\tfrac34x^2-\tfrac14x^3,&0<x<2\\[2pt]1,&x\ge2\end{cases}
$$
Checks: $F(2)=3-2=1$, $F(1)=\tfrac12$ (matches (b)), $F'(x)=\tfrac32x-\tfrac34x^2=f(x)$ ✓.
:::

## P10 · The Gaussian by standardising

:::orig Problem Set 10, Problem 10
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

## P11 · The Laplace density

:::orig Problem Set 10, Problem 11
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

## P12 · Entropy and KL divergence

:::orig Problem Set 10, Problem 12
(a) A fair coin is flipped until the first head appears. Let $X$ be the number of flips required. Find the entropy $H(X)$ in bits. You may use $\sum_{n=0}^\infty nr^n=r/(1-r)^2$ for $|r|<1$.
(b) On $\{0,1\}$, let $p=(1/2,1/2)$ and $q=(3/4,1/4)$. Compute $D(p\Vert q)$ and $D(q\Vert p)$ in bits, and comment on the result.
:::

:::steps
(a) $X=n$ means $n-1$ tails then a head
$$
P(X=n)=2^{-n},\qquad -\log_2P(X=n)=n
$$
Entropy = expected surprise
$$
H(X)=\sum_{n=1}^\infty2^{-n}\cdot n=\frac{1/2}{(1-1/2)^2}=2\text{ bits}
$$
(b) KL in both directions
$$
D(p\Vert q)=\tfrac12\log_2\frac{1/2}{3/4}+\tfrac12\log_2\frac{1/2}{1/4}=1-\tfrac12\log_23\approx0.2075\text{ bits}
$$
$$
D(q\Vert p)=\tfrac34\log_2\frac{3/4}{1/2}+\tfrac14\log_2\frac{1/4}{1/2}=\tfrac34\log_23-1\approx0.1887\text{ bits}
$$
:::

Both are positive (Jensen) and they **differ**: KL is not symmetric, so it is not a distance.

## P13 · Softmax, cross-entropy, and "expectation with respect to which distribution?"

:::orig Problem Set 10, Problem 13
A classifier turns a score vector $z$ into class probabilities with $\operatorname{softmax}(z)_k=e^{z_k}/\sum_je^{z_j}$.
(a) Compute $\operatorname{softmax}([7,7,7,7])$ and explain the result.
(b) Compute $\operatorname{softmax}([1,3,0])$ to three decimal places.
(c) For the output in (b), find the cross-entropy loss $-\ln q(\text{true class})$ when the true class is class 1, and when it is class 2.
(d) Let $K\in\{1,2,3\}$ be the class index. Compute $\mathbb E[K]$ with respect to the softmax distribution from (b), and with respect to the uniform distribution on $\{1,2,3\}$.
:::

:::steps
(a) Equal scores
$$
\frac{e^7}{4e^7}=\frac14\ \text{ each: the uniform distribution (no preference)}
$$
(b) Denominator and probabilities
$$
e^1+e^3+e^0\approx2.718+20.086+1=23.804,\qquad\operatorname{softmax}([1,3,0])\approx(0.114,\ 0.844,\ 0.042)
$$
(c) One-hot label keeps one term of $-\sum_kp_k\ln q_k$
$$
\text{class 1: }-\ln0.114\approx2.170,\qquad\text{class 2: }-\ln0.844\approx0.170
$$
(d) Same variable $K$, two distributions
$$
\mathbb E_{\text{softmax}}[K]=1(0.114)+2(0.844)+3(0.042)\approx1.93,\qquad\mathbb E_{\text{uniform}}[K]=\frac{1+2+3}{3}=2
$$
:::

A confident correct prediction is cheap (0.17); a confident wrong one is expensive (2.17). Changing the distribution changes the expectation even for the same random variable.
