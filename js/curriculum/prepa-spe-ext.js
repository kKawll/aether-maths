// Extension CPGE Spé (MP, PC, PSI) : 21 chapitres complets alignés sur MP4 et Demeslay PC/PSI
window.CurriculumExt_PrepaSpe = [
  // =========================================================================
  // MP (7 chapitres)
  // =========================================================================
  {
    yearId: "mp",
    themeId: "mp-algebre",
    chapter: {
      id: "mp-algebre-generale",
      title: {
        fr: "Structures algébriques, idéaux de $\\mathbb{Z}$ et $\\mathbb{K}[X]$",
        en: "Algebraic Structures, Ideals of $\\mathbb{Z}$ and $\\mathbb{K}[X]$"
      },
      subtitle: {
        fr: "Groupes, théorème de Lagrange, idéaux principaux, Bézout et théorème chinois",
        en: "Groups, Lagrange's theorem, principal ideals, Bézout & Chinese Remainder Theorem"
      },
      sections: [
        {
          title: {
            fr: "1. Groupes, anneaux, idéaux de $\\mathbb{Z}$ et $\\mathbb{K}[X]$, théorème chinois",
            en: "1. Groups, Rings, Ideals of $\\mathbb{Z}$ and $\\mathbb{K}[X]$, Chinese Remainder Theorem"
          },
          content: {
            fr: "**Groupes finis et théorème de Lagrange :**\nSi $G$ est un groupe fini et $H$ un sous-groupe de $G$, alors $|H|$ divise $|G|$. En particulier, l'ordre $d$ de tout élément $x \\in G$ divise $|G|$, et $x^{|G|} = e$. Dans $(\\mathbb{Z}/n\\mathbb{Z}, +)$, l'ordre de $\\overline{k}$ vaut $\\frac{n}{\\gcd(k, n)}$, et les sous-groupes sont en bijection avec les diviseurs positifs de $n$.\n\n**Anneaux principaux $\\mathbb{Z}$ et $\\mathbb{K}[X]$ :**\nUn idéal $I$ d'un anneau commutatif $A$ est un sous-groupe additif absorbant ($a \\in A, x \\in I \\implies ax \\in I$). Le noyau de tout morphisme d'anneaux est un idéal.\n- Les idéaux de $\\mathbb{Z}$ sont les $d\\mathbb{Z}$ ($d \\in \\mathbb{N}$), avec $a\\mathbb{Z} + b\\mathbb{Z} = \\gcd(a,b)\\mathbb{Z}$ et $a\\mathbb{Z} \\cap b\\mathbb{Z} = \\text{ppcm}(a,b)\\mathbb{Z}$.\n- Les idéaux de $\\mathbb{K}[X]$ sont principaux : $(P) = P\\mathbb{K}[X]$, et $(P, Q) = (\\gcd(P, Q))$.\n\n**Anneau $\\mathbb{Z}/n\\mathbb{Z}$, indicateur d'Euler et théorème chinois :**\nLe groupe des inversibles $(\\mathbb{Z}/n\\mathbb{Z})^{\\times}$ a pour cardinal $\\varphi(n) = n \\prod_{p \\mid n} \\left(1 - \\frac{1}{p}\\right)$ (Euler : $a^{\\varphi(n)} \\equiv 1 \\pmod{n}$ si $\\gcd(a, n) = 1$, Fermat si $n = p$ premier). Si $\\gcd(m, n) = 1$, l'anneau $\\mathbb{Z}/mn\\mathbb{Z}$ est isomorphe à $\\mathbb{Z}/m\\mathbb{Z} \\times \\mathbb{Z}/n\\mathbb{Z}$.",
            en: "**Finite groups & Lagrange's theorem:**\nIf $H$ is a subgroup of a finite group $G$, then $|H|$ divides $|G|$. Hence the order of every $x \\in G$ divides $|G|$ and $x^{|G|} = e$. In $(\\mathbb{Z}/n\\mathbb{Z}, +)$, the order of $\\overline{k}$ is $\\frac{n}{\\gcd(k, n)}$ and subgroups correspond bijectively to positive divisors of $n$.\n\n**Principal ideal domains $\\mathbb{Z}$ and $\\mathbb{K}[X]$:**\nEvery ideal of $\\mathbb{Z}$ has the form $d\\mathbb{Z}$, with $a\\mathbb{Z} + b\\mathbb{Z} = \\gcd(a,b)\\mathbb{Z}$ and $a\\mathbb{Z} \\cap b\\mathbb{Z} = \\text{lcm}(a,b)\\mathbb{Z}$. Every ideal of $\\mathbb{K}[X]$ is principal $(P)$, and $(P, Q) = (\\gcd(P, Q))$.\n\n**Euler's totient & Chinese Remainder Theorem:**\nThe unit group $(\\mathbb{Z}/n\\mathbb{Z})^{\\times}$ has order $\\varphi(n) = n \\prod_{p \\mid n} (1 - 1/p)$, giving Euler's theorem $a^{\\varphi(n)} \\equiv 1 \\pmod{n}$ for $\\gcd(a, n) = 1$. When $\\gcd(m, n) = 1$, $\\mathbb{Z}/mn\\mathbb{Z} \\cong \\mathbb{Z}/m\\mathbb{Z} \\times \\mathbb{Z}/n\\mathbb{Z}$."
          },
          tip: {
            fr: "Pour calculer $a^N \\pmod{p}$ ($p$ premier ne divisant pas $a$), réduis d'abord l'exposant $N$ modulo $p - 1$ grâce au petit théorème de Fermat !",
            en: "To compute $a^N \\pmod{p}$ for prime $p \\nmid a$, reduce the exponent $N$ modulo $p - 1$ first using Fermat's Little Theorem!"
          },
          formula: "$$|H| \\mid |G| \\quad ; \\quad a\\mathbb{Z} + b\\mathbb{Z} = \\gcd(a,b)\\mathbb{Z} \\quad ; \\quad \\mathbb{Z}/mn\\mathbb{Z} \\cong \\mathbb{Z}/m\\mathbb{Z} \\times \\mathbb{Z}/n\\mathbb{Z} \\; (\\gcd(m,n)=1)$$",
          example: {
            problem: {
              fr: "Trouver le plus petit entier $x \\ge 1$ tel que $x \\equiv 2 \\pmod{3}$ et $x \\equiv 3 \\pmod{5}$.",
              en: "Find the smallest integer $x \\ge 1$ such that $x \\equiv 2 \\pmod{3}$ and $x \\equiv 3 \\pmod{5}$."
            },
            steps: [
              {
                title: { fr: "Vérifier l'hypothèse du théorème chinois", en: "Check coprimality for CRT" },
                detail: { fr: "$\\gcd(3, 5) = 1$, donc le système possède une unique solution modulo $3 \\times 5 = 15$.", en: "$\\gcd(3, 5) = 1$, so there is a unique solution modulo $3 \\times 5 = 15$." }
              },
              {
                title: { fr: "Exprimer la seconde congruence", en: "Parametrize the second congruence" },
                detail: { fr: "$x \\equiv 3 \\pmod{5} \\iff x = 5k + 3$ ($k \\in \\mathbb{Z}$). En injectant modulo $3$ : $5k + 3 \\equiv 2k \\equiv 2 \\pmod{3}$.", en: "$x = 5k + 3$ gives $5k + 3 \\equiv 2k \\equiv 2 \\pmod{3}$." }
              },
              {
                title: { fr: "Résoudre en $k$ et conclure", en: "Solve for $k$ and conclude" },
                detail: { fr: "$2k \\equiv 2 \\pmod{3} \\iff k \\equiv 1 \\pmod{3}$. Pour $k = 1$, $x = 5(1) + 3 = 8$.", en: "$k \\equiv 1 \\pmod{3}$, so for $k = 1$ we get $x = 8$." }
              }
            ],
            conclusion: {
              fr: "Les solutions sont $x \\equiv 8 \\pmod{15}$ ; le plus petit entier strictement positif est $x = 8$.",
              en: "Solutions are $x \\equiv 8 \\pmod{15}$; the smallest positive solution is $x = 8$."
            }
          },
          exercises: [
            { question: { fr: "Cardinal du groupe des inversibles $(\\mathbb{Z}/12\\mathbb{Z})^{\\times}$ (c'est-à-dire $\\varphi(12)$) ?", en: "Order of the unit group $(\\mathbb{Z}/12\\mathbb{Z})^{\\times}$, i.e. $\\varphi(12)$?" }, answers: ["4"], hint: { fr: "$12 = 2^2 \\times 3$, donc $\\varphi(12) = 12(1-1/2)(1-1/3)$.", en: "$12(1-1/2)(1-1/3) = 4$." }, solution: { fr: "$4$ (les inversibles sont $\\overline{1}, \\overline{5}, \\overline{7}, \\overline{11}$).", en: "$4$." } },
            { question: { fr: "Ordre de $\\overline{4}$ dans le groupe additif $(\\mathbb{Z}/10\\mathbb{Z}, +)$ ?", en: "Order of $\\overline{4}$ in the additive group $(\\mathbb{Z}/10\\mathbb{Z}, +)$?" }, answers: ["5"], hint: { fr: "$\\frac{10}{\\gcd(4, 10)}$.", en: "$10 / \\gcd(4, 10) = 5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Ordre de $\\overline{2}$ dans le groupe multiplicatif $(\\mathbb{Z}/7\\mathbb{Z})^{\\times}$ ?", en: "Order of $\\overline{2}$ in the multiplicative group $(\\mathbb{Z}/7\\mathbb{Z})^{\\times}$?" }, answers: ["3"], hint: { fr: "Calculer $2^1, 2^2, 2^3 \\pmod{7}$.", en: "$2^3 = 8 \\equiv 1 \\pmod{7}$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Reste de la division euclidienne de $3^{100}$ par $7$ ?", en: "Remainder of $3^{100}$ upon division by $7$?" }, answers: ["4"], hint: { fr: "$3^6 \\equiv 1 \\pmod{7}$ et $100 = 6 \\times 16 + 4$, donc $3^{100} \\equiv 3^4 = 81 \\pmod{7}$.", en: "$3^{100} \\equiv 3^4 = 81 \\equiv 4 \\pmod{7}$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Inverse de $\\overline{3}$ dans $(\\mathbb{Z}/11\\mathbb{Z})^{\\times}$ (entier entre $0$ et $10$) ?", en: "Inverse of $\\overline{3}$ in $(\\mathbb{Z}/11\\mathbb{Z})^{\\times}$ (integer in $0..10$)?" }, answers: ["4"], hint: { fr: "Chercher $k$ tel que $3k \\equiv 1 \\pmod{11}$.", en: "$3 \\times 4 = 12 \\equiv 1 \\pmod{11}$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Plus petit entier $x \\ge 1$ tel que $x \\equiv 1 \\pmod{4}$ et $x \\equiv 2 \\pmod{5}$ ?", en: "Smallest integer $x \\ge 1$ with $x \\equiv 1 \\pmod{4}$ and $x \\equiv 2 \\pmod{5}$?" }, answers: ["17"], hint: { fr: "Tester $x = 5k + 2$ pour $k = 0, 1, 2, 3$.", en: "$17 = 4\\times 4 + 1 = 5\\times 3 + 2$." }, solution: { fr: "$17$.", en: "$17$." } },
            { question: { fr: "Nombre total de sous-groupes de $(\\mathbb{Z}/12\\mathbb{Z}, +)$ ?", en: "Total number of subgroups of $(\\mathbb{Z}/12\\mathbb{Z}, +)$?" }, answers: ["6"], hint: { fr: "Nombre de diviseurs positifs de $12$ : $1, 2, 3, 4, 6, 12$.", en: "Divisors of $12$: $1, 2, 3, 4, 6, 12$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Dans $\\mathbb{Z}$, on écrit $18\\mathbb{Z} + 24\\mathbb{Z} = d\\mathbb{Z}$ avec $d > 0$. Que vaut $d$ ?", en: "In $\\mathbb{Z}$, write $18\\mathbb{Z} + 24\\mathbb{Z} = d\\mathbb{Z}$ with $d > 0$. Find $d$." }, answers: ["6"], hint: { fr: "$d = \\gcd(18, 24)$.", en: "$\\gcd(18, 24) = 6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Dans $\\mathbb{Z}$, on écrit $6\\mathbb{Z} \\cap 10\\mathbb{Z} = m\\mathbb{Z}$ avec $m > 0$. Que vaut $m$ ?", en: "In $\\mathbb{Z}$, write $6\\mathbb{Z} \\cap 10\\mathbb{Z} = m\\mathbb{Z}$ with $m > 0$. Find $m$." }, answers: ["30"], hint: { fr: "$m = \\text{ppcm}(6, 10)$.", en: "$\\text{lcm}(6, 10) = 30$." }, solution: { fr: "$30$.", en: "$30$." } },
            { question: { fr: "Dans $\\mathbb{R}[X]$, degré du polynôme unitaire $D$ engendrant l'idéal $(X^3 - 1, X^2 - 1)$ ?", en: "In $\\mathbb{R}[X]$, degree of the monic generator $D$ of $(X^3 - 1, X^2 - 1)$?" }, answers: ["1"], hint: { fr: "$D = \\gcd(X^3 - 1, X^2 - 1) = X - 1$.", en: "$D = X - 1$ has degree $1$." }, solution: { fr: "$1$.", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Calculer l'indicateur d'Euler $\\varphi(15)$.", en: "Compute Euler's totient $\\varphi(15)$." }, answers: ["8"], hint: { fr: "$(3 - 1)(5 - 1)$.", en: "$(3-1)(5-1) = 8$." }, solution: { fr: "$8$.", en: "$8$." } },
        { question: { fr: "Ordre de $\\overline{3}$ dans $(\\mathbb{Z}/15\\mathbb{Z}, +)$ ?", en: "Order of $\\overline{3}$ in $(\\mathbb{Z}/15\\mathbb{Z}, +)$?" }, answers: ["5"], hint: { fr: "$15 / \\gcd(3, 15)$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Reste de $2^{20}$ modulo $5$ ?", en: "Remainder of $2^{20}$ modulo $5$?" }, answers: ["1"], hint: { fr: "$2^4 \\equiv 1 \\pmod{5}$ et $20 = 4 \\times 5$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Nombre d'éléments inversibles dans l'anneau $\\mathbb{Z}/14\\mathbb{Z}$ ?", en: "Number of units in the ring $\\mathbb{Z}/14\\mathbb{Z}$?" }, answers: ["6"], hint: { fr: "$\\varphi(14) = \\varphi(2)\\varphi(7)$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
        { question: { fr: "Si $G$ est un groupe d'ordre $15$, quel est l'ordre maximal d'un sous-groupe strict de $G$ ?", en: "If $|G| = 15$, what is the maximum order of a proper subgroup of $G$?" }, answers: ["5"], hint: { fr: "Plus grand diviseur propre de $15$ (Lagrange).", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } }
      ]
    }
  },

  {
    yearId: "mp",
    themeId: "mp-analyse",
    chapter: {
      id: "mp-topologie-evn",
      title: {
        fr: "Espaces vectoriels normés et topologie",
        en: "Normed Vector Spaces & Topology"
      },
      subtitle: {
        fr: "Normes équivalentes, ouverts/fermés, compacité séquentielle et normes subordonnées",
        en: "Equivalent norms, open/closed sets, compactness & operator norms"
      },
      sections: [
        {
          title: {
            fr: "1. Normes, topologie des EVN, compacité et applications linéaires continues",
            en: "1. Norms, Topology of NVS, Compactness & Continuous Linear Maps"
          },
          content: {
            fr: "**Normes usuelles sur $\\mathbb{K}^n$ et équivalence :**\nOn manipule $\|x\|_1 = \\sum |x_i|$, $\|x\|_2 = \\sqrt{\\sum |x_i|^2}$ et $\|x\|_{\\infty} = \\max |x_i|$, liées par $\|x\|_{\\infty} \\le \|x\|_2 \\le \|x\|_1 \\le n \|x\|_{\\infty}$. En **dimension finie**, toutes les normes sont **équivalentes** (elles induisent la même topologie et les mêmes suites convergentes).\n\n**Topologie et compacité (Bolzano-Weierstrass) :**\nUn ensemble $F$ est fermé ssi toute suite convergente d'éléments de $F$ a sa limite dans $F$. Un ensemble $K$ est **compact** ssi toute suite de $K$ admet une sous-suite convergeant dans $K$. En dimension finie, les compacts sont exactement les **fermés bornés** (et toute fonction continue sur un compact est bornée et atteint ses bornes).\n\n**Applications linéaires continues et norme subordonnée :**\nUne application linéaire $u : E \\to F$ est continue ssi $\\exists C \\ge 0, \\forall x \\in E, \\|u(x)\\|_F \\le C \\|x\\|_E$. Sa norme d'opérateur vaut $\\|u\\| = \\sup_{\\|x\\|=1} \\|u(x)\\|_F$. Pour $A = (a_{i,j}) \\in \\mathcal{M}_n(\\mathbb{K})$, $\\|A\\|_{\\infty} = \\max_i \\sum_j |a_{i,j}|$ et $\\|A\\|_1 = \\max_j \\sum_i |a_{i,j}|$.",
            en: "**Standard norms on $\\mathbb{K}^n$ & equivalence:**\nWe use $\\|x\\|_1 = \\sum |x_i|$, $\\|x\\|_2 = \\sqrt{\\sum |x_i|^2}$, and $\\|x\\|_{\\infty} = \\max |x_i|$, satisfying $\\|x\\|_{\\infty} \\le \\|x\\|_2 \\le \\|x\\|_1 \\le n \\|x\\|_{\\infty}$. In **finite dimension**, all norms are **equivalent**.\n\n**Topology & compactness:**\nA set $F$ is closed iff limits of convergent sequences in $F$ stay in $F$. A set $K$ is **compact** iff every sequence in $K$ has a convergent subsequence with limit in $K$. In finite dimension, compact $\\iff$ **closed and bounded**.\n\n**Continuous linear maps & operator norm:**\nA linear map $u : E \\to F$ is continuous iff $\\|u(x)\\|_F \\le C\\|x\\|_E$ for some $C \\ge 0$, with operator norm $\\|u\\| = \\sup_{\\|x\\|=1} \\|u(x)\\|_F$. For matrices, $\\|A\\|_{\\infty} = \\max_i \\sum_j |a_{i,j}|$ (max row sum) and $\\|A\\|_1 = \\max_j \\sum_i |a_{i,j}|$ (max column sum)."
          },
          tip: {
            fr: "Pour prouver qu'un ensemble est ouvert ou fermé, écris-le comme image réciproque $f^{-1}(U)$ ou $f^{-1}(F)$ par une application continue $f$ : c'est souvent 2 lignes !",
            en: "To prove a set is open or closed, express it as $f^{-1}(U)$ or $f^{-1}(F)$ for a continuous map $f$: it usually takes just 2 lines!"
          },
          formula: "$$\\|x\\|_{\\infty} \\le \\|x\\|_2 \\le \\|x\\|_1 \\le n\\|x\\|_{\\infty} \\quad ; \\quad \\|u\\| = \\sup_{\\|x\\|=1} \\|u(x)\\|$$",
          example: {
            problem: {
              fr: "Calculer $\\|x\\|_1$, $\\|x\\|_2$ et $\\|x\\|_{\\infty}$ pour $x = (3, -4) \\in \\mathbb{R}^2$ et vérifier les inégalités d'équivalence.",
              en: "Compute $\\|x\\|_1$, $\\|x\\|_2$, and $\\|x\\|_{\\infty}$ for $x = (3, -4) \\in \\mathbb{R}^2$ and check the equivalence bounds."
            },
            steps: [
              {
                title: { fr: "Calculer les trois normes", en: "Compute the three norms" },
                detail: { fr: "$\\|x\\|_{\\infty} = \\max(3, 4) = 4$, $\\|x\\|_2 = \\sqrt{3^2 + (-4)^2} = 5$, $\\|x\\|_1 = |3| + |-4| = 7$.", en: "$\\|x\\|_{\\infty} = 4$, $\\|x\\|_2 = 5$, $\\|x\\|_1 = 7$." }
              },
              {
                title: { fr: "Vérifier l'encadrement en dimension $n = 2$", en: "Verify the bounds in dim $n = 2$" },
                detail: { fr: "On a bien $4 \\le 5 \\le 7 \\le 2 \\times 4 = 8$.", en: "Indeed $4 \\le 5 \\le 7 \\le 2 \\times 4 = 8$." }
              }
            ],
            conclusion: {
              fr: "$\\|x\\|_{\\infty} = 4$, $\\|x\\|_2 = 5$ et $\\|x\\|_1 = 7$.",
              en: "$\\|x\\|_{\\infty} = 4$, $\\|x\\|_2 = 5$, and $\\|x\\|_1 = 7$."
            }
          },
          exercises: [
            { question: { fr: "Pour $x = (3, -4, 0) \\in \\mathbb{R}^3$, calculer $\\|x\\|_2$.", en: "For $x = (3, -4, 0) \\in \\mathbb{R}^3$, compute $\\|x\\|_2$." }, answers: ["5"], hint: { fr: "$\\sqrt{9 + 16 + 0}$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Pour $x = (2, -5, 3) \\in \\mathbb{R}^3$, calculer $\\|x\\|_1$.", en: "For $x = (2, -5, 3) \\in \\mathbb{R}^3$, compute $\\|x\\|_1$." }, answers: ["10"], hint: { fr: "$2 + 5 + 3$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } },
            { question: { fr: "Pour $x = (2, -5, 3) \\in \\mathbb{R}^3$, calculer $\\|x\\|_{\\infty}$.", en: "For $x = (2, -5, 3) \\in \\mathbb{R}^3$, compute $\\|x\\|_{\\infty}$." }, answers: ["5"], hint: { fr: "$\\max(|2|, |-5|, |3|)$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Pour $f(t) = t^2 - 4t$ sur $[0, 2]$, calculer $\\|f\\|_{\\infty} = \\sup_{t \\in [0, 2]} |f(t)|$.", en: "For $f(t) = t^2 - 4t$ on $[0, 2]$, compute $\\|f\\|_{\\infty}$." }, answers: ["4"], hint: { fr: "$f$ décroît de $0$ à $-4$ sur $[0, 2]$.", en: "$|f(2)| = 4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Norme subordonnée $\\|A\\|_{\\infty}$ de $A = \\begin{pmatrix} 2 & -3 \\\\ 1 & 4 \\end{pmatrix}$ ?", en: "Operator norm $\\|A\\|_{\\infty}$ of $A = \\begin{pmatrix} 2 & -3 \\\\ 1 & 4 \\end{pmatrix}$?" }, answers: ["5"], hint: { fr: "$\\max(|2|+|-3|, |1|+|4|)$.", en: "$\\max(5, 5) = 5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Norme subordonnée $\\|A\\|_1$ de $A = \\begin{pmatrix} 2 & -3 \\\\ 1 & 4 \\end{pmatrix}$ ?", en: "Operator norm $\\|A\\|_1$ of $A = \\begin{pmatrix} 2 & -3 \\\\ 1 & 4 \\end{pmatrix}$?" }, answers: ["7"], hint: { fr: "$\\max(|2|+|1|, |-3|+|4|)$.", en: "$\\max(3, 7) = 7$." }, solution: { fr: "$7$.", en: "$7$." } },
            { question: { fr: "Norme euclidienne subordonnée $\\|D\\|_2$ de $D = \\text{diag}(3, -7, 5)$ ?", en: "Euclidean operator norm $\\|D\\|_2$ of $D = \\text{diag}(3, -7, 5)$?" }, answers: ["7"], hint: { fr: "$\\max(|3|, |-7|, |5|)$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
            { question: { fr: "Dans $\\mathbb{R}^4$, meilleure constante $C$ telle que $\\forall x, \\|x\\|_1 \\le C \\|x\\|_{\\infty}$ ?", en: "In $\\mathbb{R}^4$, optimal constant $C$ such that $\\|x\\|_1 \\le C\\|x\\|_{\\infty}$?" }, answers: ["4"], hint: { fr: "Égalité atteinte pour $x = (1, 1, 1, 1)$.", en: "$C = 4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Dans $\\mathbb{R}$, l'intervalle $[0, 1[$ est-il compact ? (0 = non, 1 = oui)", en: "In $\\mathbb{R}$, is $[0, 1)$ compact? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "Il n'est pas fermé dans $\\mathbb{R}$.", en: "Not closed ($0$)." }, solution: { fr: "Non ($0$).", en: "$0$." } },
            { question: { fr: "Norme d'opérateur de $\\varphi : f \\mapsto \\int_0^1 3f(t)\\,dt$ sur $(\\mathcal{C}([0, 1]), \\|\\cdot\\|_{\\infty})$ ?", en: "Operator norm of $\\varphi(f) = \\int_0^1 3f(t)\\,dt$ on $(\\mathcal{C}([0, 1]), \\|\\cdot\\|_{\\infty})$?" }, answers: ["3"], hint: { fr: "$|\\varphi(f)| \\le 3\\|f\\|_{\\infty}$, égalité pour $f \\equiv 1$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Pour $x = (-1, 2, -2) \\in \\mathbb{R}^3$, calculer $\\|x\\|_2$.", en: "For $x = (-1, 2, -2)$, compute $\\|x\\|_2$." }, answers: ["3"], hint: { fr: "$\\sqrt{1 + 4 + 4}$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
        { question: { fr: "Pour $x = (-1, 2, -2) \\in \\mathbb{R}^3$, calculer $\\|x\\|_1$.", en: "For $x = (-1, 2, -2)$, compute $\\|x\\|_1$." }, answers: ["5"], hint: { fr: "$1 + 2 + 2$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Norme subordonnée $\\|A\\|_{\\infty}$ de $A = \\begin{pmatrix} 4 & -2 \\\\ -1 & 7 \\end{pmatrix}$ ?", en: "Operator norm $\\|A\\|_{\\infty}$ of $\\begin{pmatrix} 4 & -2 \\\\ -1 & 7 \\end{pmatrix}$?" }, answers: ["8"], hint: { fr: "$\\max(4 + 2, 1 + 7)$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
        { question: { fr: "En dimension finie, toutes les normes sont-elles équivalentes ? (0 = non, 1 = oui)", en: "In finite dimension, are all norms equivalent? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "Théorème fondamental des EVN de dimension finie.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
        { question: { fr: "Norme d'opérateur de $L(f) = f(1) - f(0)$ sur $(\\mathcal{C}([0, 1]), \\|\\cdot\\|_{\\infty})$ ?", en: "Operator norm of $L(f) = f(1) - f(0)$ on $(\\mathcal{C}([0, 1]), \\|\\cdot\\|_{\\infty})$?" }, answers: ["2"], hint: { fr: "$|f(1) - f(0)| \\le 2\\|f\\|_{\\infty}$, atteint pour $f(t) = 2t - 1$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } }
      ]
    }
  },

  {
    yearId: "mp",
    themeId: "mp-analyse",
    chapter: {
      id: "mp-series-numeriques",
      title: {
        fr: "Séries numériques et familles sommables",
        en: "Numerical Series & Summable Families"
      },
      subtitle: {
        fr: "Critères de comparaison, séries alternées, produit de Cauchy et théorème de Fubini",
        en: "Comparison tests, alternating series, Cauchy product & Fubini's theorem"
      },
      sections: [
        {
          title: {
            fr: "1. Séries à termes positifs, CSSA, produit de Cauchy et familles sommables",
            en: "1. Positive Series, Alternating Series, Cauchy Product & Summable Families"
          },
          content: {
            fr: "**Séries à termes positifs et séries de référence :**\nSi $u_n \\sim v_n$ avec $v_n \\ge 0$, $\\sum u_n$ et $\\sum v_n$ sont de même nature. Les séries de **Bertrand** $\\sum_{n \\ge 2} \\frac{1}{n^{\\alpha}(\\ln n)^{\\beta}}$ convergent ssi $\\alpha > 1$ ou ($\\alpha = 1$ et $\\beta > 1$). La comparaison série-intégrale encadre les sommes partielles et les restes.\n\n**Séries alternées (CSSA) et produit de Cauchy :**\nSi $(a_n)$ est décroissante de limite $0$, alors $\\sum (-1)^n a_n$ converge et son reste $R_N = \\sum_{n=N+1}^{+\\infty} (-1)^n a_n$ vérifie $|R_N| \\le a_{N+1}$. Si $\\sum u_n$ et $\\sum v_n$ convergent **absolument**, leur produit de Cauchy $w_n = \\sum_{k=0}^n u_k v_{n-k}$ converge absolument et $\\sum w_n = \\left(\\sum u_n\\right)\\left(\\sum v_n\\right)$.\n\n**Familles sommables et théorème de Fubini :**\nUne famille $(u_i)_{i \\in I}$ indexée par un ensemble dénombrable $I$ est sommable ssi $\\sup_{F \\text{ fini}} \\sum_{i \\in F} |u_i| < +\\infty$. En cas de sommabilité (ou de termes positifs), le **théorème de Fubini** autorise l'interversion $\\sum_{p} \\sum_{q} u_{p,q} = \\sum_{q} \\sum_{p} u_{p,q}$.",
            en: "**Positive & reference series:**\nIf $u_n \\sim v_n \\ge 0$, $\\sum u_n$ and $\\sum v_n$ have the same nature. Bertrand series $\\sum n^{-\\alpha}(\\ln n)^{-\\beta}$ converge iff $\\alpha > 1$ or ($\\alpha = 1, \\beta > 1$).\n\n**Alternating series & Cauchy product:**\nIf $(a_n)$ decreases to $0$, then $\\sum (-1)^n a_n$ converges with remainder $|R_N| \\le a_{N+1}$. For two absolutely convergent series, their Cauchy product $w_n = \\sum_{k=0}^n u_k v_{n-k}$ satisfies $\\sum w_n = (\\sum u_n)(\\sum v_n)$.\n\n**Summable families & Fubini's theorem:**\nA countable family $(u_i)_{i \\in I}$ is summable iff finite sums of $|u_i|$ are bounded. Then sums can be grouped or swapped arbitrarily: $\\sum_p \\sum_q u_{p,q} = \\sum_q \\sum_p u_{p,q}$."
          },
          tip: {
            fr: "Avant d'intervertir deux sommes $\\sum_p \\sum_q u_{p,q}$, commence TOUJOURS par vérifier la sommabilité en passant aux valeurs absolues $|u_{p,q}|$ !",
            en: "Before swapping $\\sum_p \\sum_q u_{p,q}$, ALWAYS verify summability with $|u_{p,q}|$ first!"
          },
          formula: "$$|R_N| \\le a_{N+1} \\; (\\text{CSSA}) \\quad ; \\quad \\sum_{(p,q) \\in \\mathbb{N}^2} u_{p,q} = \\sum_{p=0}^{+\\infty} \\left(\\sum_{q=0}^{+\\infty} u_{p,q}\\right)$$",
          example: {
            problem: {
              fr: "Montrer la sommabilité et calculer $S = \\sum_{(p,q) \\in \\mathbb{N}^2} \\frac{1}{2^p 3^q}$.",
              en: "Show summability and compute $S = \\sum_{(p,q) \\in \\mathbb{N}^2} \\frac{1}{2^p 3^q}$."
            },
            steps: [
              {
                title: { fr: "Vérifier la positivité et appliquer Fubini", en: "Check positivity and apply Fubini" },
                detail: { fr: "Les termes $\\frac{1}{2^p 3^q} > 0$ sont positifs et factorisés : pour chaque $p$, $\\sum_{q=0}^{+\\infty} \\frac{1}{2^p 3^q} = \\frac{1}{2^p} \\cdot \\frac{1}{1 - 1/3} = \\frac{3}{2} \\cdot \\frac{1}{2^p}$.", en: "Terms are positive: $\\sum_{q=0}^{+\\infty} 2^{-p} 3^{-q} = \\frac{3}{2} \\cdot 2^{-p}$." }
              },
              {
                title: { fr: "Sommer sur $p$", en: "Sum over $p$" },
                detail: { fr: "$\\sum_{p=0}^{+\\infty} \\frac{3}{2} \\cdot \\frac{1}{2^p} = \\frac{3}{2} \\times \\frac{1}{1 - 1/2} = \\frac{3}{2} \\times 2 = 3 < +\\infty$.", en: "$\\frac{3}{2} \\times 2 = 3 < +\\infty$." }
              }
            ],
            conclusion: {
              fr: "La famille est sommable et sa somme vaut $S = 3$.",
              en: "The family is summable and its sum is $S = 3$."
            }
          },
          exercises: [
            { question: { fr: "Calculer $\\sum_{n=1}^{+\\infty} \\frac{1}{n(n+1)}$.", en: "Compute $\\sum_{n=1}^{+\\infty} \\frac{1}{n(n+1)}$." }, answers: ["1"], hint: { fr: "Télescopage : $\\frac{1}{n} - \\frac{1}{n+1}$.", en: "Telescoping sum $= 1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\frac{(-1)^n}{2^n}$ (fraction).", en: "Compute $\\sum_{n=0}^{+\\infty} (-1)^n / 2^n$ (fraction)." }, answers: ["2/3"], hint: { fr: "$\\frac{1}{1 - (-1/2)}$.", en: "$2/3$." }, solution: { fr: "$2/3$.", en: "$2/3$." } },
            { question: { fr: "Calculer $\\sum_{p=0}^{+\\infty} \\sum_{q=0}^{+\\infty} \\frac{1}{2^p 4^q}$ (fraction).", en: "Compute $\\sum_{p=0}^{+\\infty} \\sum_{q=0}^{+\\infty} \\frac{1}{2^p 4^q}$ (fraction)." }, answers: ["8/3"], hint: { fr: "$2 \\times \\frac{4}{3}$.", en: "$8/3$." }, solution: { fr: "$8/3$.", en: "$8/3$." } },
            { question: { fr: "Calculer $\\sum_{n=1}^{+\\infty} \\frac{n}{2^n}$.", en: "Compute $\\sum_{n=1}^{+\\infty} \\frac{n}{2^n}$." }, answers: ["2"], hint: { fr: "$\\sum_{n \\ge 1} n x^n = \\frac{x}{(1-x)^2}$ pour $x = 1/2$.", en: "$\\frac{1/2}{(1/2)^2} = 2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\frac{n+1}{3^n}$ (produit de Cauchy de $\\sum 3^{-n}$ par elle-même).", en: "Compute $\\sum_{n=0}^{+\\infty} \\frac{n+1}{3^n}$." }, answers: ["9/4", "2.25"], hint: { fr: "$\\left(\\frac{1}{1 - 1/3}\\right)^2 = (3/2)^2$.", en: "$9/4 = 2.25$." }, solution: { fr: "$9/4 = 2{,}25$.", en: "$9/4 = 2.25$." } },
            { question: { fr: "Pour $\\sum_{n=1}^{+\\infty} \\frac{(-1)^{n-1}}{n}$, majorant classique de $|R_3|$ par le CSSA ?", en: "For $\\sum_{n=1}^{+\\infty} \\frac{(-1)^{n-1}}{n}$, standard CSSA bound on $|R_3|$?" }, answers: ["0.25", "1/4"], hint: { fr: "$|R_3| \\le a_4 = 1/4$.", en: "$1/4 = 0.25$." }, solution: { fr: "$1/4 = 0{,}25$.", en: "$0.25$." } },
            { question: { fr: "La série de Bertrand $\\sum_{n \\ge 2} \\frac{1}{n (\\ln n)^2}$ converge-t-elle ? (0 = non, 1 = oui)", en: "Does $\\sum_{n \\ge 2} \\frac{1}{n(\\ln n)^2}$ converge? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "$\\alpha = 1$ et $\\beta = 2 > 1$.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
            { question: { fr: "La série $\\sum_{n \\ge 1} \\frac{(-1)^n}{\\sqrt{n}}$ est-elle absolument convergente ? (0 = non, 1 = oui)", en: "Is $\\sum_{n \\ge 1} \\frac{(-1)^n}{\\sqrt{n}}$ absolutely convergent? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "$\\sum \\frac{1}{\\sqrt{n}}$ diverge ($\\alpha = 1/2 \\le 1$).", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } },
            { question: { fr: "Calculer $\\sum_{n=1}^{+\\infty} \\frac{2}{n(n+2)}$.", en: "Compute $\\sum_{n=1}^{+\\infty} \\frac{2}{n(n+2)}$." }, answers: ["1.5", "3/2"], hint: { fr: "$\\frac{2}{n(n+2)} = \\frac{1}{n} - \\frac{1}{n+2}$, il reste $1 + 1/2$.", en: "$1 + 1/2 = 3/2$." }, solution: { fr: "$3/2 = 1{,}5$.", en: "$1.5$." } },
            { question: { fr: "Calculer $\\sum_{p=1}^{+\\infty} \\sum_{q=1}^{+\\infty} \\frac{1}{2^p 3^q}$.", en: "Compute $\\sum_{p=1}^{+\\infty} \\sum_{q=1}^{+\\infty} \\frac{1}{2^p 3^q}$." }, answers: ["0.5", "1/2"], hint: { fr: "$\\left(\\sum_{p\\ge 1} 2^{-p}\\right)\\left(\\sum_{q\\ge 1} 3^{-q}\\right) = 1 \\times \\frac{1}{2}$.", en: "$1 \\times 1/2 = 0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Calculer $\\sum_{n=1}^{+\\infty} \\frac{1}{n(n+1)}$.", en: "Compute $\\sum_{n=1}^{+\\infty} \\frac{1}{n(n+1)}$." }, answers: ["1"], hint: { fr: "Télescopage.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Calculer $\\sum_{p=0}^{+\\infty} \\sum_{q=0}^{+\\infty} \\frac{1}{3^p 3^q}$.", en: "Compute $\\sum_{p=0}^{+\\infty} \\sum_{q=0}^{+\\infty} \\frac{1}{3^p 3^q}$." }, answers: ["9/4", "2.25"], hint: { fr: "$(3/2)^2$.", en: "$9/4 = 2.25$." }, solution: { fr: "$9/4 = 2{,}25$.", en: "$2.25$." } },
        { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\frac{(-1)^n}{3^n}$.", en: "Compute $\\sum_{n=0}^{+\\infty} (-1)^n / 3^n$." }, answers: ["0.75", "3/4"], hint: { fr: "$\\frac{1}{1 + 1/3}$.", en: "$3/4 = 0.75$." }, solution: { fr: "$3/4 = 0{,}75$.", en: "$0.75$." } },
        { question: { fr: "La série $\\sum_{n \\ge 2} \\frac{1}{n \\ln n}$ converge-t-elle ? (0 = non, 1 = oui)", en: "Does $\\sum_{n \\ge 2} \\frac{1}{n \\ln n}$ converge? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "Bertrand avec $\\alpha = 1, \\beta = 1 \\le 1$.", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } },
        { question: { fr: "Calculer $\\sum_{n=1}^{+\\infty} \\frac{n}{3^n}$.", en: "Compute $\\sum_{n=1}^{+\\infty} \\frac{n}{3^n}$." }, answers: ["0.75", "3/4"], hint: { fr: "$\\frac{1/3}{(1 - 1/3)^2} = \\frac{1/3}{4/9}$.", en: "$3/4 = 0.75$." }, solution: { fr: "$3/4 = 0{,}75$.", en: "$0.75$." } }
      ]
    }
  },

  {
    yearId: "mp",
    themeId: "mp-analyse",
    chapter: {
      id: "mp-suites-series-fonctions",
      title: {
        fr: "Suites et séries de fonctions (convergence uniforme et normale)",
        en: "Sequences & Series of Functions (Uniform & Normal Convergence)"
      },
      subtitle: {
        fr: "CVS, CVU, CVN, continuité, intégration sur un segment et dérivation terme à terme",
        en: "Pointwise, uniform & normal convergence, continuity, integration & differentiation"
      },
      sections: [
        {
          title: {
            fr: "1. Modes de convergence et théorèmes d'interversion",
            en: "1. Modes of Convergence & Interchange Theorems"
          },
          content: {
            fr: "**Hiérarchie des convergences sur un intervalle $I$ :**\n- **Convergence simple (CVS)** : pour chaque $x \\in I$, $f_n(x) \\to f(x)$.\n- **Convergence uniforme (CVU)** : $\\|f_n - f\\|_{\\infty, I} = \\sup_{x \\in I} |f_n(x) - f(x)| \\to 0$.\n- **Convergence normale (CVN)** d'une série $\\sum u_n$ : $\\sum \\|u_n\\|_{\\infty, I} < +\\infty$. On a toujours **CVN $\\implies$ CVU $\\implies$ CVS**.\n\n**Théorèmes fondamentaux :**\n1. **Continuité** : si les $f_n$ sont continues et $f_n \\xrightarrow{\\text{CVU}} f$ (sur tout segment de $I$), alors $f$ est continue.\n2. **Intégration sur un segment $[a, b]$** : si $f_n \\xrightarrow{\\text{CVU}} f$ sur $[a, b]$, alors $\\int_a^b f_n(t)\\,dt \\to \\int_a^b f(t)\\,dt$.\n3. **Dérivation ($\\mathcal{C}^1$)** : si les $f_n$ sont $\\mathcal{C}^1$, $(f_n)$ converge simplement (en au moins un point) et $(f_n')$ converge **uniformément** sur tout segment vers $g$, alors $f$ est $\\mathcal{C}^1$ et $f' = g$.\n4. **Double limite** : si $f_n \\xrightarrow{\\text{CVU}} f$ et $f_n(x) \\to \\ell_n$ en $a$, alors $\\lim_{x \\to a} f(x) = \\lim_{n \\to +\\infty} \\ell_n$.",
            en: "**Hierarchy of convergence on $I$:**\n- **Pointwise (CVS):** $f_n(x) \\to f(x)$ for each $x \\in I$.\n- **Uniform (CVU):** $\\|f_n - f\\|_{\\infty, I} = \\sup_{x \\in I} |f_n(x) - f(x)| \\to 0$.\n- **Normal (CVN)** for $\\sum u_n$: $\\sum \\|u_n\\|_{\\infty, I} < +\\infty$. Always **CVN $\\implies$ CVU $\\implies$ CVS**.\n\n**Key theorems:**\n1. **Continuity:** Uniform limit of continuous functions is continuous.\n2. **Integration on $[a, b]$:** Uniform convergence allows $\\lim \\int_a^b f_n = \\int_a^b \\lim f_n$.\n3. **Term-by-term differentiation:** If $f_n \\in \\mathcal{C}^1$, $(f_n)$ converges at a point, and $f_n' \\xrightarrow{\\text{CVU}} g$ on every compact subinterval, then $f \\in \\mathcal{C}^1$ and $f' = g$."
          },
          tip: {
            fr: "Pour réfuter une convergence uniforme sans calculer $\\sup |f_n - f|$, cherche soit une discontinuité de la limite simple $f$, soit une suite $(x_n)$ telle que $|f_n(x_n) - f(x_n)| \\nrightarrow 0$ !",
            en: "To disprove uniform convergence quickly, either spot a discontinuity of the pointwise limit $f$, or exhibit a sequence $(x_n)$ where $|f_n(x_n) - f(x_n)| \\nrightarrow 0$!"
          },
          formula: "$$\\sum \\|u_n\\|_{\\infty} < +\\infty \\implies \\text{CVU} \\implies \\lim_{n \\to +\\infty} \\int_a^b f_n = \\int_a^b \\left(\\lim_{n \\to +\\infty} f_n\\right)$$",
          example: {
            problem: {
              fr: "Étudier la convergence simple puis uniforme de $f_n(x) = x^n$ sur $[0, 1]$ et sur $[0, a]$ avec $0 < a < 1$.",
              en: "Study pointwise and uniform convergence of $f_n(x) = x^n$ on $[0, 1]$ and on $[0, a]$ ($0 < a < 1$)."
            },
            steps: [
              {
                title: { fr: "Déterminer la limite simple $f$", en: "Find the pointwise limit $f$" },
                detail: { fr: "Pour $x \\in [0, 1[$, $x^n \\to 0$ ; pour $x = 1$, $1^n = 1$. Donc $f(x) = 0$ si $x < 1$ et $f(1) = 1$.", en: "$f(x) = 0$ for $x \\in [0, 1)$ and $f(1) = 1$." }
              },
              {
                title: { fr: "Tester la CVU sur $[0, 1]$", en: "Test CVU on $[0, 1]$" },
                detail: { fr: "Chaque $f_n$ est continue sur $[0, 1]$, mais $f$ est discontinue en $1$ : il n'y a donc PAS CVU sur $[0, 1]$.", en: "Each $f_n$ is continuous, but $f$ is discontinuous at $1$: NO uniform convergence on $[0, 1]$." }
              },
              {
                title: { fr: "Tester la CVU sur $[0, a]$ ($a < 1$)", en: "Test CVU on $[0, a]$ ($a < 1$)" },
                detail: { fr: "$\\sup_{x \\in [0, a]} |x^n - 0| = a^n \\to 0$, donc $(f_n)$ converge uniformément vers $0$ sur $[0, a]$.", en: "$\\sup_{[0, a]} |x^n| = a^n \\to 0$, so $f_n \\to 0$ uniformly on $[0, a]$." }
              }
            ],
            conclusion: {
              fr: "CVS sur $[0, 1]$, pas de CVU sur $[0, 1]$, mais CVU vers $0$ sur tout $[0, a]$ ($0 < a < 1$).",
              en: "Pointwise on $[0, 1]$, not uniform on $[0, 1]$, uniform to $0$ on every $[0, a]$ ($a < 1$)."
            }
          },
          exercises: [
            { question: { fr: "Pour $f_n(x) = x^n$ sur $[0, 1]$, quelle est la limite simple $f(1)$ ?", en: "For $f_n(x) = x^n$ on $[0, 1]$, what is the pointwise limit $f(1)$?" }, answers: ["1"], hint: { fr: "$1^n = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Pour $f_n(x) = \\frac{x}{n}$ sur $[0, 3]$, calculer $\\|f_n\\|_{\\infty}$ pour $n = 6$.", en: "For $f_n(x) = x/n$ on $[0, 3]$, compute $\\|f_n\\|_{\\infty}$ when $n = 6$." }, answers: ["0.5", "1/2"], hint: { fr: "$3 / 6$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "Pour $u_n(x) = \\frac{\\sin(nx)}{2^n}$ sur $\\mathbb{R}$, calculer $\\sum_{n=1}^{+\\infty} \\|u_n\\|_{\\infty}$.", en: "For $u_n(x) = \\frac{\\sin(nx)}{2^n}$ on $\\mathbb{R}$, compute $\\sum_{n=1}^{+\\infty} \\|u_n\\|_{\\infty}$." }, answers: ["1"], hint: { fr: "$\\|u_n\\|_{\\infty} = 2^{-n}$ et $\\sum_{n=1}^{+\\infty} 2^{-n} = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Pour $f_n(x) = n x e^{-nx}$ sur $[0, +\\infty[$, on a $\\|f_n\\|_{\\infty} = e^{-1}$. Y a-t-il CVU vers $0$ sur $[0, +\\infty[$ ? (0 = non, 1 = oui)", en: "For $f_n(x) = n x e^{-nx}$ on $[0, +\\infty)$, $\\|f_n\\|_{\\infty} = e^{-1}$. Does it converge uniformly to $0$? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "$\\|f_n - 0\\|_{\\infty} = e^{-1} \\neq 0$.", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } },
            { question: { fr: "Calculer $\\lim_{n \\to +\\infty} \\int_0^1 \\frac{n x^2}{n + x}\\,dx$ par CVU sur $[0, 1]$ (fraction).", en: "Compute $\\lim_{n \\to +\\infty} \\int_0^1 \\frac{n x^2}{n + x}\\,dx$ via CVU on $[0, 1]$ (fraction)." }, answers: ["1/3"], hint: { fr: "Limite uniforme $= x^2$, puis $\\int_0^1 x^2\\,dx$.", en: "$1/3$." }, solution: { fr: "$1/3$.", en: "$1/3$." } },
            { question: { fr: "Pour $u_n(x) = \\frac{x^n}{n^2}$ sur $[-1, 1]$, calculer $\\|u_n\\|_{\\infty}$ pour $n = 2$.", en: "For $u_n(x) = x^n / n^2$ on $[-1, 1]$, compute $\\|u_n\\|_{\\infty}$ for $n = 2$." }, answers: ["0.25", "1/4"], hint: { fr: "$1 / 2^2 = 1/4$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
            { question: { fr: "Soit $S(x) = \\sum_{n=0}^{+\\infty} \\left(\\frac{x}{2}\\right)^n$ sur $]-2, 2[$. Calculer $S'(0)$.", en: "Let $S(x) = \\sum_{n=0}^{+\\infty} (x/2)^n$ on $(-2, 2)$. Compute $S'(0)$." }, answers: ["0.5", "1/2"], hint: { fr: "Dérivation terme à terme : $S'(0) = 1/2$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "Pour $f_n(x) = \\frac{1}{1 + n x^2}$ sur $[0, 1]$, la limite simple $f$ est-elle continue en $0$ ? (0 = non, 1 = oui)", en: "For $f_n(x) = (1 + nx^2)^{-1}$ on $[0, 1]$, is the pointwise limit continuous at $0$? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "$f(0) = 1$ mais $f(x) = 0$ pour $x > 0$.", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } },
            { question: { fr: "La convergence normale d'une série de fonctions entraîne-t-elle sa convergence uniforme ? (0 = non, 1 = oui)", en: "Does normal convergence always imply uniform convergence? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "CVN $\\implies$ CVU.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
            { question: { fr: "Pour $S(x) = \\sum_{n=1}^{+\\infty} n x^{n-1}$ sur $[0, 1/2]$, calculer $\\int_0^{1/2} S(x)\\,dx$.", en: "For $S(x) = \\sum_{n=1}^{+\\infty} n x^{n-1}$ on $[0, 1/2]$, compute $\\int_0^{1/2} S(x)\\,dx$." }, answers: ["1"], hint: { fr: "Intégration terme à terme : $\\sum_{n=1}^{+\\infty} (1/2)^n = 1$.", en: "$\\sum_{n=1}^{+\\infty} (1/2)^n = 1$." }, solution: { fr: "$1$.", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Pour $f_n(x) = \\frac{x^2}{n}$ sur $[0, 2]$, calculer $\\|f_n\\|_{\\infty}$ pour $n = 8$.", en: "For $f_n(x) = x^2 / n$ on $[0, 2]$, compute $\\|f_n\\|_{\\infty}$ at $n = 8$." }, answers: ["0.5", "1/2"], hint: { fr: "$2^2 / 8$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
        { question: { fr: "Pour $u_n(x) = \\frac{\\cos(nx)}{3^n}$ sur $\\mathbb{R}$, calculer $\\sum_{n=0}^{+\\infty} \\|u_n\\|_{\\infty}$.", en: "For $u_n(x) = \\cos(nx)/3^n$, compute $\\sum_{n=0}^{+\\infty} \\|u_n\\|_{\\infty}$." }, answers: ["1.5", "3/2"], hint: { fr: "$\\frac{1}{1 - 1/3}$.", en: "$1.5$." }, solution: { fr: "$1{,}5$.", en: "$1.5$." } },
        { question: { fr: "Calculer $\\lim_{n \\to +\\infty} \\int_0^2 \\frac{n x}{n + 1}\\,dx$.", en: "Compute $\\lim_{n \\to +\\infty} \\int_0^2 \\frac{n x}{n + 1}\\,dx$." }, answers: ["2"], hint: { fr: "$\\int_0^2 x\\,dx = 2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "La limite uniforme d'une suite de fonctions continues sur $[0, 1]$ est-elle toujours continue ? (0 = non, 1 = oui)", en: "Is a uniform limit of continuous functions on $[0, 1]$ always continuous? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "Théorème de continuité sous CVU.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
        { question: { fr: "La suite $f_n(x) = x^n$ converge-t-elle uniformément sur $[0, 1]$ ? (0 = non, 1 = oui)", en: "Does $f_n(x) = x^n$ converge uniformly on $[0, 1]$? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "Limite simple discontinue en $1$.", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } }
      ]
    }
  },

  {
    yearId: "mp",
    themeId: "mp-analyse",
    chapter: {
      id: "mp-integration-parametres",
      title: {
        fr: "Intégrales généralisées, convergence dominée et intégrales à paramètre",
        en: "Improper Integrals, Dominated Convergence & Parametric Integrals"
      },
      subtitle: {
        fr: "Critères de Riemann, intégrabilité, TCD, intégration terme à terme et règle de Leibniz",
        en: "Riemann tests, integrability, DCT, term-by-term integration & Leibniz rule"
      },
      sections: [
        {
          title: {
            fr: "1. Intégrales généralisées, TCD et théorèmes de régularité sous le signe $\\int$",
            en: "1. Improper Integrals, Dominated Convergence & Differentiation under $\\int$"
          },
          content: {
            fr: "**Intégrales généralisées et critères de Riemann :**\n- En $+\\infty$ : $\\int_1^{+\\infty} \\frac{dt}{t^{\\alpha}}$ converge ssi **$\\alpha > 1$**, et $\\int_0^{+\\infty} e^{-\\lambda t}\\,dt = \\frac{1}{\\lambda}$ ($\\lambda > 0$).\n- En $0^+$ : $\\int_0^1 \\frac{dt}{t^{\\alpha}}$ converge ssi **$\\alpha < 1$**.\n- Fonction Gamma : $\\Gamma(x) = \\int_0^{+\\infty} t^{x-1} e^{-t}\\,dt$ vérifie $\\Gamma(n+1) = n!$.\n\n**Théorème de convergence dominée (TCD) :**\nSi $(f_n)$ converge simplement vers $f$ sur $I$ et s'il existe une fonction intégrable $\\varphi \\ge 0$ (indépendante de $n$) telle que $\\forall n, |f_n| \\le \\varphi$, alors $\\lim_{n \\to +\\infty} \\int_I f_n(t)\\,dt = \\int_I f(t)\\,dt$.\n\n**Intégrales à paramètre $F(x) = \\int_I f(x, t)\\,dt$ :**\n- **Continuité** : $x \\mapsto f(x, t)$ continue et domination $|f(x, t)| \\le \\varphi(t)$ intégrable $\\implies F$ continue.\n- **Dérivation (Leibniz)** : $x \\mapsto f(x, t)$ de classe $\\mathcal{C}^1$ et domination $|\\frac{\\partial f}{\\partial x}(x, t)| \\le \\psi(t)$ intégrable $\\implies F$ est $\\mathcal{C}^1$ et $F'(x) = \\int_I \\frac{\\partial f}{\\partial x}(x, t)\\,dt$.",
            en: "**Improper integrals & Riemann criteria:**\n- At $+\\infty$: $\\int_1^{+\\infty} t^{-\\alpha}\\,dt$ converges iff **$\\alpha > 1$**; $\\int_0^{+\\infty} e^{-\\lambda t}\\,dt = 1/\\lambda$ ($\\lambda > 0$).\n- At $0^+$: $\\int_0^1 t^{-\\alpha}\\,dt$ converges iff **$\\alpha < 1$**.\n- Gamma function: $\\Gamma(n+1) = \\int_0^{+\\infty} t^n e^{-t}\\,dt = n!$.\n\n**Dominated Convergence Theorem (DCT):**\nIf $f_n \\to f$ pointwise on $I$ and $|f_n(t)| \\le \\varphi(t)$ with $\\varphi$ integrable on $I$, then $\\lim \\int_I f_n = \\int_I f$.\n\n**Parametric integrals $F(x) = \\int_I f(x, t)\\,dt$:**\nDominating $|f(x,t)| \\le \\varphi(t)$ gives continuity of $F$; dominating $|\\partial_x f(x,t)| \\le \\psi(t)$ gives $F \\in \\mathcal{C}^1$ with $F'(x) = \\int_I \\partial_x f(x,t)\\,dt$."
          },
          tip: {
            fr: "Pour une intégrale à paramètre, on ne demande souvent une domination que sur tout segment $[a, b] \\subset J$ : cela suffit pour obtenir la continuité ou la classe $\\mathcal{C}^1$ sur l'ouvert $J$ !",
            en: "For parametric integrals, dominating on every compact subinterval $[a, b] \\subset J$ is enough to prove continuity or $\\mathcal{C}^1$ regularity on all of $J$!"
          },
          formula: "$$|f_n(t)| \\le \\varphi(t) \\in L^1(I) \\implies \\lim_{n\\to+\\infty} \\int_I f_n = \\int_I f \\quad ; \\quad F'(x) = \\int_I \\frac{\\partial f}{\\partial x}(x, t)\\,dt$$",
          example: {
            problem: {
              fr: "En dérivant $F(x) = \\int_0^{+\\infty} e^{-xt}\\,dt = \\frac{1}{x}$ sur $]0, +\\infty[$, calculer $\\int_0^{+\\infty} t e^{-xt}\\,dt$.",
              en: "By differentiating $F(x) = \\int_0^{+\\infty} e^{-xt}\\,dt = \\frac{1}{x}$ on $(0, +\\infty)$, compute $\\int_0^{+\\infty} t e^{-xt}\\,dt$."
            },
            steps: [
              {
                title: { fr: "Dominer la dérivée partielle sur $[a, +\\infty[$ ($a > 0$)", en: "Dominate the partial derivative on $[a, +\\infty)$" },
                detail: { fr: "$\\left|\\frac{\\partial}{\\partial x}(e^{-xt})\\right| = t e^{-xt} \\le t e^{-at}$, qui est intégrable sur $[0, +\\infty[$ car $t e^{-at} = o(1/t^2)$ en $+\\infty$.", en: "$|\\partial_x(e^{-xt})| = t e^{-xt} \\le t e^{-at} \\in L^1([0, +\\infty))$." }
              },
              {
                title: { fr: "Appliquer le théorème de dérivation sous $\\int$", en: "Differentiate under the integral sign" },
                detail: { fr: "$F'(x) = -\\int_0^{+\\infty} t e^{-xt}\\,dt$. Or $F(x) = \\frac{1}{x} \\implies F'(x) = -\\frac{1}{x^2}$.", en: "$F'(x) = -\\int_0^{+\\infty} t e^{-xt}\\,dt = -\\frac{1}{x^2}$." }
              }
            ],
            conclusion: {
              fr: "Pour tout $x > 0$, $\\int_0^{+\\infty} t e^{-xt}\\,dt = \\frac{1}{x^2}$.",
              en: "For every $x > 0$, $\\int_0^{+\\infty} t e^{-xt}\\,dt = \\frac{1}{x^2}$."
            }
          },
          exercises: [
            { question: { fr: "Calculer $\\int_0^{+\\infty} e^{-2t}\\,dt$.", en: "Compute $\\int_0^{+\\infty} e^{-2t}\\,dt$." }, answers: ["0.5", "1/2"], hint: { fr: "$\\left[-\\frac{1}{2} e^{-2t}\\right]_0^{+\\infty}$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "Calculer $\\int_1^{+\\infty} \\frac{dt}{t^3}$.", en: "Compute $\\int_1^{+\\infty} t^{-3}\\,dt$." }, answers: ["0.5", "1/2"], hint: { fr: "$\\left[-\\frac{1}{2t^2}\\right]_1^{+\\infty}$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "Calculer $\\int_0^1 \\frac{dt}{\\sqrt{t}}$.", en: "Compute $\\int_0^1 \\frac{dt}{\\sqrt{t}}$." }, answers: ["2"], hint: { fr: "$[2\\sqrt{t}]_0^1$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Calculer $\\Gamma(3) = \\int_0^{+\\infty} t^2 e^{-t}\\,dt$.", en: "Compute $\\Gamma(3) = \\int_0^{+\\infty} t^2 e^{-t}\\,dt$." }, answers: ["2"], hint: { fr: "$\\Gamma(n+1) = n!$.", en: "$2! = 2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Calculer $\\Gamma(4) = \\int_0^{+\\infty} t^3 e^{-t}\\,dt$.", en: "Compute $\\Gamma(4) = \\int_0^{+\\infty} t^3 e^{-t}\\,dt$." }, answers: ["6"], hint: { fr: "$3! = 6$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "L'intégrale $\\int_0^1 \\frac{dt}{t^{3/2}}$ converge-t-elle ? (0 = non, 1 = oui)", en: "Does $\\int_0^1 t^{-3/2}\\,dt$ converge? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "En $0^+$, Riemann converge ssi $\\alpha < 1$.", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } },
            { question: { fr: "Par le TCD, calculer $\\lim_{n \\to +\\infty} \\int_0^{+\\infty} \\frac{e^{-t}}{1 + t/n}\\,dt$.", en: "By DCT, compute $\\lim_{n \\to +\\infty} \\int_0^{+\\infty} \\frac{e^{-t}}{1 + t/n}\\,dt$." }, answers: ["1"], hint: { fr: "Dominée par $e^{-t}$, limite $= \\int_0^{+\\infty} e^{-t}\\,dt$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Soit $F(x) = \\int_0^{+\\infty} e^{-xt}\\,dt$ pour $x > 0$. Calculer $F'(1)$.", en: "Let $F(x) = \\int_0^{+\\infty} e^{-xt}\\,dt$ ($x > 0$). Compute $F'(1)$." }, answers: ["-1"], hint: { fr: "$F(x) = 1/x \\implies F'(x) = -1/x^2$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } },
            { question: { fr: "Soit $F(x) = \\int_0^{+\\infty} e^{-xt}\\,dt$ pour $x > 0$. Calculer $F''(1)$.", en: "Let $F(x) = \\int_0^{+\\infty} e^{-xt}\\,dt$ ($x > 0$). Compute $F''(1)$." }, answers: ["2"], hint: { fr: "$F''(x) = 2/x^3$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Calculer $\\int_0^{+\\infty} t e^{-3t}\\,dt$ (fraction).", en: "Compute $\\int_0^{+\\infty} t e^{-3t}\\,dt$ (fraction)." }, answers: ["1/9"], hint: { fr: "$1/x^2$ pour $x = 3$.", en: "$1/9$." }, solution: { fr: "$1/9$.", en: "$1/9$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Calculer $\\int_0^{+\\infty} e^{-5t}\\,dt$.", en: "Compute $\\int_0^{+\\infty} e^{-5t}\\,dt$." }, answers: ["0.2", "1/5"], hint: { fr: "$1/5$.", en: "$0.2$." }, solution: { fr: "$0{,}2$.", en: "$0.2$." } },
        { question: { fr: "Calculer $\\int_1^{+\\infty} \\frac{dt}{t^2}$.", en: "Compute $\\int_1^{+\\infty} t^{-2}\\,dt$." }, answers: ["1"], hint: { fr: "$[-1/t]_1^{+\\infty}$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Calculer $\\Gamma(5) = \\int_0^{+\\infty} t^4 e^{-t}\\,dt$.", en: "Compute $\\Gamma(5) = \\int_0^{+\\infty} t^4 e^{-t}\\,dt$." }, answers: ["24"], hint: { fr: "$4! = 24$.", en: "$24$." }, solution: { fr: "$24$.", en: "$24$." } },
        { question: { fr: "L'intégrale $\\int_1^{+\\infty} \\frac{dt}{\\sqrt{t}}$ converge-t-elle ? (0 = non, 1 = oui)", en: "Does $\\int_1^{+\\infty} t^{-1/2}\\,dt$ converge? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "En $+\\infty$, $\\alpha = 1/2 \\le 1$.", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } },
        { question: { fr: "Par le TCD, calculer $\\lim_{n \\to +\\infty} \\int_0^{+\\infty} \\frac{2 e^{-t}}{1 + t^2/n}\\,dt$.", en: "By DCT, compute $\\lim_{n \\to +\\infty} \\int_0^{+\\infty} \\frac{2 e^{-t}}{1 + t^2/n}\\,dt$." }, answers: ["2"], hint: { fr: "Dominée par $2e^{-t}$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } }
      ]
    }
  },

  {
    yearId: "mp",
    themeId: "mp-analyse",
    chapter: {
      id: "mp-equa-diff-lin",
      title: {
        fr: "Équations différentielles linéaires et systèmes $X' = AX$",
        en: "Linear Differential Equations & Systems $X' = AX$"
      },
      subtitle: {
        fr: "Cauchy-Lipschitz linéaire, exponentielle de matrice, wronskien et variation des constantes",
        en: "Linear Cauchy-Lipschitz, matrix exponential, Wronskian & variation of parameters"
      },
      sections: [
        {
          title: {
            fr: "1. Systèmes différentiels linéaires, exponentielle $e^{tA}$ et équations scalaires",
            en: "1. Linear Differential Systems, Matrix Exponential $e^{tA}$ & Scalar ODEs"
          },
          content: {
            fr: "**Théorème de Cauchy-Lipschitz linéaire :**\nSi $A : I \\to \\mathcal{M}_n(\\mathbb{K})$ et $B : I \\to \\mathbb{K}^n$ sont continues, pour tout $(t_0, X_0) \\in I \\times \\mathbb{K}^n$, le problème de Cauchy $X' = A(t)X + B(t)$, $X(t_0) = X_0$ possède une **unique solution** sur $I$. L'espace des solutions homogènes est de dimension **$n$**.\n\n**Systèmes à coefficients constants $X' = AX$ :**\nL'unique solution valant $X_0$ en $0$ est $X(t) = e^{tA} X_0$, où $e^M = \\sum_{k=0}^{+\\infty} \\frac{M^k}{k!}$.\n- Si $A = P D P^{-1}$, alors $e^{tA} = P e^{tD} P^{-1}$ avec $e^{t\\,\\text{diag}(\\lambda_i)} = \\text{diag}(e^{\\lambda_i t})$.\n- Formule de Liouville : $\\det(e^{tA}) = e^{t\\,\\text{Tr}(A)}$.\n- Si $A$ est nilpotente ($A^p = 0$), la série $e^{tA}$ est un polynôme en $t$ de degré $< p$.\n\n**Équations scalaires d'ordre $n$ et wronskien :**\nL'équation $y^{(n)} + a_{n-1}(t)y^{(n-1)} + \\dots + a_0(t)y = 0$ se ramène à un système $n \\times n$ ; le wronskien $W(t) = \\det(Y_1(t), \\dots, Y_n(t))$ ne s'annule jamais ssi $(y_1, \\dots, y_n)$ est une base de solutions.",
            en: "**Linear Cauchy-Lipschitz theorem:**\nFor continuous $A(t) \\in \\mathcal{M}_n(\\mathbb{K})$ and $B(t) \\in \\mathbb{K}^n$, the IVP $X' = A(t)X + B(t)$, $X(t_0) = X_0$ has a **unique solution** on $I$. The homogeneous solution space has dimension **$n$**.\n\n**Constant-coefficient systems $X' = AX$:**\nThe solution with $X(0) = X_0$ is $X(t) = e^{tA} X_0$, where $e^M = \\sum_{k=0}^{+\\infty} \\frac{M^k}{k!}$. If $A = PDP^{-1}$, then $e^{tA} = P e^{tD} P^{-1}$. Also $\\det(e^{tA}) = e^{t\\,\\text{Tr}(A)}$.\n\n**Scalar ODEs & Wronskian:**\nAn $n$-th order linear ODE converts to an $n \\times n$ system; its Wronskian $W(t)$ is nowhere zero iff $(y_1, \\dots, y_n)$ is a basis of solutions."
          },
          tip: {
            fr: "Retiens l'identité magique $\\det(e^{tA}) = e^{t\\,\\text{Tr}(A)}$ : elle tombe très souvent à l'oral et évite tout calcul de $e^{tA}$ !",
            en: "Remember the identity $\\det(e^{tA}) = e^{t\\,\\text{Tr}(A)}$: it frequently appears in exams and avoids computing $e^{tA}$ explicitly!"
          },
          formula: "$$X'(t) = A X(t), \\; X(0) = X_0 \\iff X(t) = e^{tA} X_0 \\quad ; \\quad \\det(e^{tA}) = e^{t\\,\\text{Tr}(A)}$$",
          example: {
            problem: {
              fr: "Résoudre $X'(t) = \\begin{pmatrix} 2 & 0 \\\\ 0 & -1 \\end{pmatrix} X(t)$ avec $X(0) = \\begin{pmatrix} 3 \\\\ 5 \\end{pmatrix}$.",
              en: "Solve $X'(t) = \\begin{pmatrix} 2 & 0 \\\\ 0 & -1 \\end{pmatrix} X(t)$ with $X(0) = \\begin{pmatrix} 3 \\\\ 5 \\end{pmatrix}$."
            },
            steps: [
              {
                title: { fr: "Calculer l'exponentielle de la matrice diagonale", en: "Compute the matrix exponential" },
                detail: { fr: "$A = \\text{diag}(2, -1) \\implies e^{tA} = \\begin{pmatrix} e^{2t} & 0 \\\\ 0 & e^{-t} \\end{pmatrix}$.", en: "$e^{tA} = \\text{diag}(e^{2t}, e^{-t})$." }
              },
              {
                title: { fr: "Appliquer à la condition initiale $X(0)$", en: "Apply initial condition $X(0)$" },
                detail: { fr: "$X(t) = e^{tA} X(0) = \\begin{pmatrix} 3 e^{2t} \\\\ 5 e^{-t} \\end{pmatrix}$.", en: "$X(t) = (3e^{2t}, 5e^{-t})^T$." }
              }
            ],
            conclusion: {
              fr: "L'unique solution est $X(t) = \\begin{pmatrix} 3 e^{2t} \\\\ 5 e^{-t} \\end{pmatrix}$ pour tout $t \\in \\mathbb{R}$.",
              en: "The unique solution is $X(t) = \\begin{pmatrix} 3 e^{2t} \\\\ 5 e^{-t} \\end{pmatrix}$ for all $t \\in \\mathbb{R}$."
            }
          },
          exercises: [
            { question: { fr: "Dimension de l'espace des solutions sur $\\mathbb{R}$ de $X' = A(t) X$ pour $A(t) \\in \\mathcal{M}_4(\\mathbb{R})$ continue ?", en: "Dimension of the solution space of $X' = A(t)X$ with $A(t) \\in \\mathcal{M}_4(\\mathbb{R})$?" }, answers: ["4"], hint: { fr: "Cauchy-Lipschitz linéaire : dimension $n = 4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Dimension de l'espace des solutions de $y''' - 2y' + y = 0$ ?", en: "Dimension of the solution space of $y''' - 2y' + y = 0$?" }, answers: ["3"], hint: { fr: "Ordre $3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Pour $A = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$, quel est le coefficient $(1, 2)$ de $e^{3A}$ ?", en: "For $A = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$, what is the $(1, 2)$ entry of $e^{3A}$?" }, answers: ["3"], hint: { fr: "$A^2 = 0$, donc $e^{3A} = I_2 + 3A$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Pour $A = \\begin{pmatrix} 3 & 1 \\\\ 2 & -3 \\end{pmatrix}$, calculer $\\det(e^{tA})$ pour tout $t \\in \\mathbb{R}$.", en: "For $A = \\begin{pmatrix} 3 & 1 \\\\ 2 & -3 \\end{pmatrix}$, compute $\\det(e^{tA})$ for any $t \\in \\mathbb{R}$." }, answers: ["1"], hint: { fr: "$\\text{Tr}(A) = 3 - 3 = 0$, donc $e^{0} = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Soit $y(t) = c_1 e^t + c_2 e^{2t}$ solution de $y'' - 3y' + 2y = 0$ avec $y(0) = 2$ et $y'(0) = 3$. Que vaut $c_1$ ?", en: "Let $y(t) = c_1 e^t + c_2 e^{2t}$ satisfy $y(0) = 2, y'(0) = 3$. Find $c_1$." }, answers: ["1"], hint: { fr: "$c_1 + c_2 = 2$ et $c_1 + 2c_2 = 3$.", en: "$c_2 = 1, c_1 = 1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Soit $y$ solution de $y'' + 4y = 0$ avec $y(0) = 3$ et $y'(0) = 0$. Calculer $y(\\pi)$.", en: "Let $y'' + 4y = 0$ with $y(0) = 3, y'(0) = 0$. Compute $y(\\pi)$." }, answers: ["3"], hint: { fr: "$y(t) = 3\\cos(2t)$, donc $y(\\pi) = 3\\cos(2\\pi)$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Unique solution constante de $y' + 2y = 6$ ?", en: "Unique constant solution of $y' + 2y = 6$?" }, answers: ["3"], hint: { fr: "$2 y_p = 6$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Pour $X' = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix} X$ avec $X(0) = \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$, que vaut $\\|X(t)\\|_2$ (constante) ?", en: "For $X' = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix} X$ with $X(0) = (1, 0)^T$, find the constant $\\|X(t)\\|_2$." }, answers: ["1"], hint: { fr: "$X(t) = (\\cos t, \\sin t)^T$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Wronskien en $t = 0$ de $y_1(t) = e^t$ et $y_2(t) = e^{3t}$ ?", en: "Wronskian at $t = 0$ of $y_1(t) = e^t$ and $y_2(t) = e^{3t}$?" }, answers: ["2"], hint: { fr: "$\\det \\begin{pmatrix} 1 & 1 \\\\ 1 & 3 \\end{pmatrix}$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Si $A$ est diagonalisable de valeurs propres $-2$ et $-5$, toute solution de $X' = AX$ tend-elle vers $0$ en $+\\infty$ ? (0 = non, 1 = oui)", en: "If $A$ is diagonalizable with eigenvalues $-2, -5$, does every solution of $X'=AX$ tend to $0$ as $t \\to +\\infty$? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "Toutes les valeurs propres sont $< 0$.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Pour $A = \\begin{pmatrix} 5 & 2 \\\\ 1 & -5 \\end{pmatrix}$, calculer $\\det(e^{2A})$.", en: "For $A = \\begin{pmatrix} 5 & 2 \\\\ 1 & -5 \\end{pmatrix}$, compute $\\det(e^{2A})$." }, answers: ["1"], hint: { fr: "$\\text{Tr}(A) = 0$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Dimension de l'espace des solutions de $y^{(4)} + y = 0$ ?", en: "Dimension of the solution space of $y^{(4)} + y = 0$?" }, answers: ["4"], hint: { fr: "Ordre $4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
        { question: { fr: "Solution constante de $y'' + 3y' + 5y = 15$ ?", en: "Constant solution of $y'' + 3y' + 5y = 15$?" }, answers: ["3"], hint: { fr: "$5 y_p = 15$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
        { question: { fr: "Soit $y'' + 9y = 0$ avec $y(0) = 1$ et $y'(0) = 0$. Calculer $y(\\pi/3)$.", en: "Let $y'' + 9y = 0$ with $y(0) = 1, y'(0) = 0$. Compute $y(\\pi/3)$." }, answers: ["-1"], hint: { fr: "$y(t) = \\cos(3t)$, donc $\\cos(\\pi) = -1$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } },
        { question: { fr: "Wronskien en $t = 0$ de $y_1(t) = 1$ et $y_2(t) = e^{4t}$ ?", en: "Wronskian at $t = 0$ of $y_1(t) = 1$ and $y_2(t) = e^{4t}$?" }, answers: ["4"], hint: { fr: "$\\det \\begin{pmatrix} 1 & 1 \\\\ 0 & 4 \\end{pmatrix}$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } }
      ]
    }
  },

  {
    yearId: "mp",
    themeId: "mp-analyse",
    chapter: {
      id: "mp-proba-calcdiff",
      title: {
        fr: "Probabilités discrètes infinies, fonctions génératrices et calcul différentiel",
        en: "Discrete Infinite Probability, Generating Functions & Differential Calculus"
      },
      subtitle: {
        fr: "Lois $\\mathcal{G}(p)$ et $\\mathcal{P}(\\lambda)$, $G_X(t)$, inégalités de concentration, gradient et hessienne",
        en: "Geometric & Poisson laws, PGF $G_X(t)$, concentration bounds, gradient & Hessian"
      },
      sections: [
        {
          title: {
            fr: "1. Probabilités dénombrables, $G_X(t)$ et différentielle des fonctions de plusieurs variables",
            en: "1. Countable Probability, Generating Functions $G_X(t)$ & Multivariable Calculus"
          },
          content: {
            fr: "**Lois discrètes infinies et fonctions génératrices :**\n- **Loi géométrique** $X \\sim \\mathcal{G}(p)$ sur $\\mathbb{N}^*$ : $P(X = k) = p(1-p)^{k-1}$, $\\mathbb{E}[X] = \\frac{1}{p}$, $V(X) = \\frac{1-p}{p^2}$.\n- **Loi de Poisson** $X \\sim \\mathcal{P}(\\lambda)$ sur $\\mathbb{N}$ : $P(X = k) = e^{-\\lambda} \\frac{\\lambda^k}{k!}$, $\\mathbb{E}[X] = V(X) = \\lambda$.\n- **Fonction génératrice** : $G_X(t) = \\mathbb{E}[t^X] = \\sum_{n=0}^{+\\infty} P(X=n)t^n$ ($R \\ge 1$). On a $G_X(1) = 1$, $G_X'(1) = \\mathbb{E}[X]$, $G_X''(1) = \\mathbb{E}[X(X-1)]$, et $G_{X+Y} = G_X G_Y$ si $X \\perp Y$.\n- **Markov & Bienaymé-Tchebychev** : $P(X \\ge a) \\le \\frac{\\mathbb{E}[X]}{a}$ ($X \\ge 0$) et $P(|X - \\mathbb{E}[X]| \\ge \\varepsilon) \\le \\frac{V(X)}{\\varepsilon^2}$.\n\n**Calcul différentiel sur $\\mathbb{R}^n$ :**\nSi $f : U \\subset \\mathbb{R}^n \\to \\mathbb{R}$ est différentiable en $a$, $df(a) \\cdot h = \\langle \\nabla f(a), h \\rangle = \\sum_{i=1}^n \\frac{\\partial f}{\\partial x_i}(a) h_i$. Si $f \\in \\mathcal{C}^2$, le **théorème de Schwarz** assure que la matrice hessienne $H_f(a) = \\left(\\frac{\\partial^2 f}{\\partial x_i \\partial x_j}(a)\\right)$ est symétrique.",
            en: "**Infinite discrete laws & generating functions:**\n- **Geometric** $X \\sim \\mathcal{G}(p)$ on $\\mathbb{N}^*$: $\\mathbb{E}[X] = 1/p$, $V(X) = (1-p)/p^2$.\n- **Poisson** $X \\sim \\mathcal{P}(\\lambda)$ on $\\mathbb{N}$: $\\mathbb{E}[X] = V(X) = \\lambda$.\n- **PGF:** $G_X(t) = \\sum_{n=0}^{+\\infty} P(X=n)t^n$ satisfies $G_X(1) = 1$, $G_X'(1) = \\mathbb{E}[X]$, and $G_{X+Y} = G_X G_Y$ for independent $X, Y$.\n- **Markov & Chebyshev:** $P(X \\ge a) \\le \\mathbb{E}[X]/a$ ($X \\ge 0$) and $P(|X - \\mathbb{E}[X]| \\ge \\varepsilon) \\le V(X)/\\varepsilon^2$.\n\n**Multivariable differential calculus:**\n$df(a)\\cdot h = \\langle \\nabla f(a), h \\rangle$. For $f \\in \\mathcal{C}^2$, **Schwarz's theorem** guarantees that the Hessian matrix $H_f(a)$ is symmetric."
          },
          tip: {
            fr: "Si $X \\sim \\mathcal{P}(\\lambda)$ et $Y \\sim \\mathcal{P}(\\mu)$ sont indépendantes, multiplie leurs fonctions génératrices : $G_{X+Y}(t) = e^{\\lambda(t-1)} e^{\\mu(t-1)} = e^{(\\lambda+\\mu)(t-1)}$, donc $X + Y \\sim \\mathcal{P}(\\lambda + \\mu)$ en 1 ligne !",
            en: "For independent $X \\sim \\mathcal{P}(\\lambda)$ and $Y \\sim \\mathcal{P}(\\mu)$, multiply their PGFs: $G_{X+Y}(t) = e^{(\\lambda+\\mu)(t-1)}$, proving $X+Y \\sim \\mathcal{P}(\\lambda+\\mu)$ in one line!"
          },
          formula: "$$G_X(t) = \\sum_{n=0}^{+\\infty} P(X=n)t^n, \\; G_X'(1) = \\mathbb{E}[X] \\quad ; \\quad df(a)\\cdot h = \\langle \\nabla f(a), h \\rangle$$",
          example: {
            problem: {
              fr: "Pour $X \\sim \\mathcal{P}(\\lambda)$, calculer $G_X(t)$ et retrouver $\\mathbb{E}[X]$. Puis calculer $\\nabla f(1, 2)$ pour $f(x, y) = x^2 + 3xy - y^2$.",
              en: "For $X \\sim \\mathcal{P}(\\lambda)$, compute $G_X(t)$ and $\\mathbb{E}[X]$. Then compute $\\nabla f(1, 2)$ for $f(x, y) = x^2 + 3xy - y^2$."
            },
            steps: [
              {
                title: { fr: "Calculer la fonction génératrice de $\\mathcal{P}(\\lambda)$", en: "Compute PGF of $\\mathcal{P}(\\lambda)$" },
                detail: { fr: "$G_X(t) = \\sum_{k=0}^{+\\infty} e^{-\\lambda} \\frac{(\\lambda t)^k}{k!} = e^{-\\lambda} e^{\\lambda t} = e^{\\lambda(t-1)}$.", en: "$G_X(t) = e^{\\lambda(t-1)}$." }
              },
              {
                title: { fr: "Dériver en $t = 1$", en: "Differentiate at $t = 1$" },
                detail: { fr: "$G_X'(t) = \\lambda e^{\\lambda(t-1)}$, d'où $\\mathbb{E}[X] = G_X'(1) = \\lambda$.", en: "$\\mathbb{E}[X] = G_X'(1) = \\lambda$." }
              },
              {
                title: { fr: "Calculer le gradient de $f$", en: "Compute the gradient of $f$" },
                detail: { fr: "$\\frac{\\partial f}{\\partial x} = 2x + 3y$ et $\\frac{\\partial f}{\\partial y} = 3x - 2y$, donc $\\nabla f(1, 2) = (2 + 6, 3 - 4) = (8, -1)$.", en: "$\\nabla f(1, 2) = (8, -1)$." }
              }
            ],
            conclusion: {
              fr: "$G_X(t) = e^{\\lambda(t-1)}$, $\\mathbb{E}[X] = \\lambda$ et $\\nabla f(1, 2) = (8, -1)$.",
              en: "$G_X(t) = e^{\\lambda(t-1)}$, $\\mathbb{E}[X] = \\lambda$, and $\\nabla f(1, 2) = (8, -1)$."
            }
          },
          exercises: [
            { question: { fr: "Si $X \\sim \\mathcal{G}(1/4)$ sur $\\mathbb{N}^*$, calculer $\\mathbb{E}[X]$.", en: "If $X \\sim \\mathcal{G}(1/4)$ on $\\mathbb{N}^*$, compute $\\mathbb{E}[X]$." }, answers: ["4"], hint: { fr: "$1 / p = 4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Si $X \\sim \\mathcal{P}(3)$, calculer sa variance $V(X)$.", en: "If $X \\sim \\mathcal{P}(3)$, compute $V(X)$." }, answers: ["3"], hint: { fr: "Pour une loi de Poisson, $V(X) = \\lambda$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Si $G_X(t) = \\frac{1 + 2t + t^2}{4}$, calculer $\\mathbb{E}[X] = G_X'(1)$.", en: "If $G_X(t) = (1 + 2t + t^2)/4$, compute $\\mathbb{E}[X] = G_X'(1)$." }, answers: ["1"], hint: { fr: "$G_X'(t) = \\frac{2 + 2t}{4}$, évalué en $1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Si $X \\sim \\mathcal{P}(2)$ et $Y \\sim \\mathcal{P}(5)$ sont indépendantes, calculer $\\mathbb{E}[X + Y]$.", en: "If $X \\sim \\mathcal{P}(2)$ and $Y \\sim \\mathcal{P}(5)$ are independent, compute $\\mathbb{E}[X+Y]$." }, answers: ["7"], hint: { fr: "$2 + 5$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
            { question: { fr: "Si $X \\ge 0$ et $\\mathbb{E}[X] = 3$, quel majorant de $P(X \\ge 12)$ donne l'inégalité de Markov ?", en: "If $X \\ge 0$ and $\\mathbb{E}[X] = 3$, what bound on $P(X \\ge 12)$ does Markov's inequality give?" }, answers: ["0.25", "1/4"], hint: { fr: "$3 / 12 = 1/4$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
            { question: { fr: "Si $G_X(t) = \\left(\\frac{1 + t}{2}\\right)^6$, calculer $\\mathbb{E}[X]$.", en: "If $G_X(t) = ((1+t)/2)^6$, compute $\\mathbb{E}[X]$." }, answers: ["3"], hint: { fr: "$G_X'(1) = 6 \\times \\frac{1}{2}$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Pour $f(x, y) = x^3 + 2xy^2$, calculer $\\frac{\\partial f}{\\partial x}(1, 2)$.", en: "For $f(x, y) = x^3 + 2xy^2$, compute $\\frac{\\partial f}{\\partial x}(1, 2)$." }, answers: ["11"], hint: { fr: "$3x^2 + 2y^2$ en $(1, 2)$.", en: "$3 + 8 = 11$." }, solution: { fr: "$11$.", en: "$11$." } },
            { question: { fr: "Pour $f(x, y) = x^3 + 2xy^2$, calculer $\\frac{\\partial f}{\\partial y}(1, 2)$.", en: "For $f(x, y) = x^3 + 2xy^2$, compute $\\frac{\\partial f}{\\partial y}(1, 2)$." }, answers: ["8"], hint: { fr: "$4xy$ en $(1, 2)$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
            { question: { fr: "Pour $f(x, y) = x^2 + 4xy + 5y^2$, calculer $\\det(H_f(0, 0))$.", en: "For $f(x, y) = x^2 + 4xy + 5y^2$, compute $\\det(H_f(0, 0))$." }, answers: ["4"], hint: { fr: "$H_f = \\begin{pmatrix} 2 & 4 \\\\ 4 & 10 \\end{pmatrix}$.", en: "$20 - 16 = 4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Pour $f(x, y) = 2x^2 + 3y^2$, calculer $df(1, 1) \\cdot (1, -1)$.", en: "For $f(x, y) = 2x^2 + 3y^2$, compute $df(1, 1) \\cdot (1, -1)$." }, answers: ["-2"], hint: { fr: "$\\nabla f(1, 1) = (4, 6)$, puis produit scalaire avec $(1, -1)$.", en: "$4 - 6 = -2$." }, solution: { fr: "$-2$.", en: "$-2$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Si $X \\sim \\mathcal{G}(1/5)$, calculer $\\mathbb{E}[X]$.", en: "If $X \\sim \\mathcal{G}(1/5)$, compute $\\mathbb{E}[X]$." }, answers: ["5"], hint: { fr: "$1 / (1/5)$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Pour toute variable aléatoire $X$ à valeurs dans $\\mathbb{N}$, que vaut $G_X(1)$ ?", en: "For any $\\mathbb{N}$-valued random variable $X$, what is $G_X(1)$?" }, answers: ["1"], hint: { fr: "$\\sum_{n=0}^{+\\infty} P(X = n) = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Si $V(X) = 4$, quel majorant de $P(|X - \\mathbb{E}[X]| \\ge 4)$ donne Bienaymé-Tchebychev ?", en: "If $V(X) = 4$, what bound on $P(|X - \\mathbb{E}[X]| \\ge 4)$ does Chebyshev give?" }, answers: ["0.25", "1/4"], hint: { fr: "$4 / 4^2 = 1/4$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
        { question: { fr: "Pour $f(x, y) = 3x^2 y + y^3$, calculer $\\frac{\\partial^2 f}{\\partial x \\partial y}(1, 2)$.", en: "For $f(x, y) = 3x^2 y + y^3$, compute $\\frac{\\partial^2 f}{\\partial x \\partial y}(1, 2)$." }, answers: ["6"], hint: { fr: "$\\frac{\\partial}{\\partial y}(6xy) = 6x$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
        { question: { fr: "Si $X \\sim \\mathcal{P}(4)$, calculer $\\mathbb{E}[X^2]$.", en: "If $X \\sim \\mathcal{P}(4)$, compute $\\mathbb{E}[X^2]$." }, answers: ["20"], hint: { fr: "$V(X) + (\\mathbb{E}[X])^2 = 4 + 16$.", en: "$20$." }, solution: { fr: "$20$.", en: "$20$." } }
      ]
    }
  },

  // =========================================================================
  // PC (7 chapitres)
  // =========================================================================
  {
    yearId: "pc",
    themeId: "pc-algebre",
    chapter: {
      id: "pc-reduction",
      title: {
        fr: "Algèbre linéaire avancée et réduction des matrices",
        en: "Advanced Linear Algebra & Matrix Reduction"
      },
      subtitle: {
        fr: "Polynôme caractéristique, sous-espaces propres, polynômes annulateurs et trigonalisation",
        en: "Characteristic polynomial, eigenspaces, annihilating polynomials & trigonalization"
      },
      sections: [
        {
          title: {
            fr: "1. Réduction, critères de diagonalisation et polynômes annulateurs",
            en: "1. Reduction, Diagonalizability Criteria & Annihilating Polynomials"
          },
          content: {
            fr: "**Éléments propres et espaces propres :**\nPour $A \\in \\mathcal{M}_n(\\mathbb{K})$, $\\lambda \\in \\text{Sp}(A) \\iff \\chi_A(\\lambda) = \\det(\\lambda I_n - A) = 0$. La dimension du sous-espace propre $E_{\\lambda} = \\ker(A - \\lambda I_n)$ vérifie toujours $1 \\le \\dim E_{\\lambda} \\le m_{\\lambda}$ (multiplicité algébrique).\n\n**Critères de diagonalisation :**\n- $A$ est diagonalisable ssi $\\chi_A$ est scindé sur $\\mathbb{K}$ et $\\dim E_{\\lambda} = m_{\\lambda}$ pour toute valeur propre $\\lambda$.\n- **Critère des polynômes annulateurs** : $A$ est diagonalisable ssi $A$ annule un polynôme **scindé à racines simples** (par exemple $A^2 = A$ pour un projecteur, ou $A^2 = I_n$ pour une symétrie). Si $P(A) = 0$, alors toute valeur propre de $A$ est racine de $P$.\n\n**Trigonalisation et invariants spectraux :**\n$A$ est trigonalisable sur $\\mathbb{K}$ ssi $\\chi_A$ est scindé sur $\\mathbb{K}$ (toujours vrai sur $\\mathbb{C}$). On a alors $\\text{Tr}(A^k) = \\sum \\lambda_i^k$ et $\\det(A + cI_n) = \\prod (\\lambda_i + c)$.",
            en: "**Eigenvalues & eigenspaces:**\nFor $A \\in \\mathcal{M}_n(\\mathbb{K})$, $\\lambda \\in \\text{Sp}(A) \\iff \\chi_A(\\lambda) = \\det(\\lambda I_n - A) = 0$, with $1 \\le \\dim \\ker(A - \\lambda I_n) \\le m_{\\lambda}$.\n\n**Diagonalizability criteria:**\n- $A$ is diagonalizable iff $\\chi_A$ splits over $\\mathbb{K}$ and geometric multiplicity equals algebraic multiplicity for every eigenvalue.\n- **Annihilating polynomial criterion:** $A$ is diagonalizable iff $P(A) = 0$ for some polynomial $P$ that **splits with simple roots** (e.g. projections $A^2 = A$ or reflections $A^2 = I_n$). Every eigenvalue of $A$ is a root of $P$.\n\n**Trigonalization & spectral invariants:**\nOver $\\mathbb{C}$ (or whenever $\\chi_A$ splits), $A$ is trigonalizable, giving $\\text{Tr}(A^k) = \\sum \\lambda_i^k$ and $\\det(A + cI_n) = \\prod (\\lambda_i + c)$."
          },
          tip: {
            fr: "Pour un projecteur ($A^2 = A$), retiens le réflexe : $\\text{Tr}(A) = \\text{rg}(A)$, car $A$ est diagonalisable avec uniquement $1$ (répété $\\text{rg}(A)$ fois) et $0$ comme valeurs propres !",
            en: "For a projection ($A^2 = A$), remember $\\text{Tr}(A) = \\text{rank}(A)$: it is diagonalizable with eigenvalues $1$ (multiplicity $\\text{rank}(A)$) and $0$!"
          },
          formula: "$$1 \\le \\dim \\ker(A - \\lambda I_n) \\le m_{\\lambda} \\quad ; \\quad P(A) = 0 \\implies \\forall \\lambda \\in \\text{Sp}(A),\\; P(\\lambda) = 0$$",
          example: {
            problem: {
              fr: "Déterminer le spectre de $A = \\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix}$ et dire si $A$ est diagonalisable.",
              en: "Find the spectrum of $A = \\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix}$ and determine if $A$ is diagonalizable."
            },
            steps: [
              {
                title: { fr: "Calculer $\\text{Tr}(A)$ et $\\det(A)$", en: "Compute $\\text{Tr}(A)$ and $\\det(A)$" },
                detail: { fr: "$\\text{Tr}(A) = 5 + 4 = 9$ et $\\det(A) = 20 - 6 = 14$.", en: "$\\text{Tr}(A) = 9$ and $\\det(A) = 14$." }
              },
              {
                title: { fr: "Factoriser $\\chi_A(\\lambda)$", en: "Factor $\\chi_A(\\lambda)$" },
                detail: { fr: "$\\chi_A(\\lambda) = \\lambda^2 - 9\\lambda + 14 = (\\lambda - 2)(\\lambda - 7)$.", en: "$\\chi_A(\\lambda) = (\\lambda - 2)(\\lambda - 7)$." }
              },
              {
                title: { fr: "Conclure sur la diagonalisabilité", en: "Conclude on diagonalizability" },
                detail: { fr: "$A$ possède $2$ valeurs propres distinctes en dimension $2$, donc elle est diagonalisable.", en: "$2$ distinct eigenvalues in dimension $2 \\implies$ diagonalizable." }
              }
            ],
            conclusion: {
              fr: "$\\text{Sp}(A) = \\{2, 7\\}$ et $A$ est diagonalisable dans $\\mathcal{M}_2(\\mathbb{R})$.",
              en: "$\\text{Sp}(A) = \\{2, 7\\}$ and $A$ is diagonalizable."
            }
          },
          exercises: [
            { question: { fr: "Plus grande valeur propre de $A = \\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix}$ ?", en: "Largest eigenvalue of $A = \\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix}$?" }, answers: ["7"], hint: { fr: "$\\lambda^2 - 9\\lambda + 14 = 0$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
            { question: { fr: "Si $A^2 - 5A + 6I = 0$, quelle est la somme des deux valeurs propres possibles de $A$ ?", en: "If $A^2 - 5A + 6I = 0$, what is the sum of the two possible eigenvalues of $A$?" }, answers: ["5"], hint: { fr: "Racines de $X^2 - 5X + 6$ : $2$ et $3$.", en: "$2 + 3 = 5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Si $(A - I)(A - 4I) = 0$, la matrice $A$ est-elle toujours diagonalisable ? (0 = non, 1 = oui)", en: "If $(A - I)(A - 4I) = 0$, is $A$ always diagonalizable? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "Polynôme annulateur scindé à racines simples.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
            { question: { fr: "Si $A \\in \\mathcal{M}_3(\\mathbb{R})$ est un projecteur ($A^2 = A$) de rang $2$, calculer $\\text{Tr}(A)$.", en: "If $A \\in \\mathcal{M}_3(\\mathbb{R})$ is a projection ($A^2 = A$) of rank $2$, compute $\\text{Tr}(A)$." }, answers: ["2"], hint: { fr: "$\\text{Tr}(A) = \\text{rg}(A)$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Si $S \\in \\mathcal{M}_3(\\mathbb{R})$ vérifie $S^2 = I_3$ et $\\dim \\ker(S - I_3) = 2$, calculer $\\det(S)$.", en: "If $S \\in \\mathcal{M}_3(\\mathbb{R})$ satisfies $S^2 = I_3$ and $\\dim \\ker(S - I_3) = 2$, compute $\\det(S)$." }, answers: ["-1"], hint: { fr: "Valeurs propres $1, 1, -1$.", en: "$1 \\cdot 1 \\cdot (-1) = -1$." }, solution: { fr: "$-1$.", en: "$-1$." } },
            { question: { fr: "Si $A \\in \\mathcal{M}_3(\\mathbb{R})$ a pour spectre $\\{1, 2, -1\\}$, calculer $\\text{Tr}(A^3)$.", en: "If $A \\in \\mathcal{M}_3(\\mathbb{R})$ has spectrum $\\{1, 2, -1\\}$, compute $\\text{Tr}(A^3)$." }, answers: ["8"], hint: { fr: "$1^3 + 2^3 + (-1)^3$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
            { question: { fr: "Si $A \\in \\mathcal{M}_2(\\mathbb{R})$ a pour valeurs propres $2$ et $5$, calculer $\\det(A + I_2)$.", en: "If $A \\in \\mathcal{M}_2(\\mathbb{R})$ has eigenvalues $2$ and $5$, compute $\\det(A + I_2)$." }, answers: ["18"], hint: { fr: "$(2 + 1)(5 + 1)$.", en: "$18$." }, solution: { fr: "$18$.", en: "$18$." } },
            { question: { fr: "Pour $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$, que vaut $\\dim \\ker(A - 2I_2)$ ?", en: "For $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$, what is $\\dim \\ker(A - 2I_2)$?" }, answers: ["1"], hint: { fr: "$A - 2I_2$ est de rang $1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "La matrice $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$ est-elle diagonalisable ? (0 = non, 1 = oui)", en: "Is $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$ diagonalizable? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "$\\dim E_2 = 1 < m_2 = 2$.", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } },
            { question: { fr: "Si $A \\in \\mathcal{M}_4(\\mathbb{C})$ a pour valeurs propres $1, 1, 2, 3$ (avec multiplicités), calculer $\\det(A)$.", en: "If $A \\in \\mathcal{M}_4(\\mathbb{C})$ has eigenvalues $1, 1, 2, 3$ with multiplicities, compute $\\det(A)$." }, answers: ["6"], hint: { fr: "$1 \\times 1 \\times 2 \\times 3$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Plus petite valeur propre de $\\begin{pmatrix} 4 & 2 \\\\ 1 & 5 \\end{pmatrix}$ ?", en: "Smallest eigenvalue of $\\begin{pmatrix} 4 & 2 \\\\ 1 & 5 \\end{pmatrix}$?" }, answers: ["3"], hint: { fr: "$\\lambda^2 - 9\\lambda + 18 = (\\lambda - 3)(\\lambda - 6)$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
        { question: { fr: "Si $A \\in \\mathcal{M}_3(\\mathbb{R})$ vérifie $A^2 = 4A$ et $\\text{rg}(A) = 2$, calculer $\\text{Tr}(A)$.", en: "If $A \\in \\mathcal{M}_3(\\mathbb{R})$ satisfies $A^2 = 4A$ and $\\text{rank}(A) = 2$, compute $\\text{Tr}(A)$." }, answers: ["8"], hint: { fr: "Valeurs propres $4, 4, 0$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
        { question: { fr: "Si $\\text{Sp}(A) = \\{1, -2, 3\\}$, calculer $\\det(A^2)$.", en: "If $\\text{Sp}(A) = \\{1, -2, 3\\}$, compute $\\det(A^2)$." }, answers: ["36"], hint: { fr: "$(\\det A)^2 = (-6)^2$.", en: "$36$." }, solution: { fr: "$36$.", en: "$36$." } },
        { question: { fr: "Une matrice triangulaire $3 \\times 3$ de diagonale $(2, 2, 5)$ a-t-elle toujours pour déterminant $20$ ? (0 = non, 1 = oui)", en: "Does a $3 \\times 3$ triangular matrix with diagonal $(2, 2, 5)$ always have determinant $20$? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "$2 \\times 2 \\times 5 = 20$.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
        { question: { fr: "Si $A \\in \\mathcal{M}_3(\\mathbb{C})$ est nilpotente, calculer $\\text{Tr}(A)$.", en: "If $A \\in \\mathcal{M}_3(\\mathbb{C})$ is nilpotent, compute $\\text{Tr}(A)$." }, answers: ["0"], hint: { fr: "Seule valeur propre : $0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } }
      ]
    }
  },

  {
    yearId: "pc",
    themeId: "pc-analyse",
    chapter: {
      id: "pc-evn-topologie",
      title: {
        fr: "Espaces vectoriels normés en dimension finie et topologie",
        en: "Finite-Dimensional Normed Vector Spaces & Topology"
      },
      subtitle: {
        fr: "Normes $\\|\\cdot\\|_1, \\|\\cdot\\|_2, \\|\\cdot\\|_{\\infty}$, ouverts, fermés, compacts et continuité",
        en: "Norms $\\|\\cdot\\|_1, \\|\\cdot\\|_2, \\|\\cdot\\|_{\\infty}$, open/closed sets, compacts & continuity"
      },
      sections: [
        {
          title: {
            fr: "1. Normes en dimension finie, boules, compacité et continuité",
            en: "1. Norms in Finite Dimension, Balls, Compactness & Continuity"
          },
          content: {
            fr: "**Normes usuelles et équivalence en dimension finie :**\nSur $\\mathbb{R}^n$, les normes $\\|x\\|_1 = \\sum |x_i|$, $\\|x\\|_2 = \\sqrt{\\sum x_i^2}$ et $\\|x\\|_{\\infty} = \\max |x_i|$ vérifient $\\|x\\|_{\\infty} \\le \\|x\\|_2 \\le \\sqrt{n}\\|x\\|_{\\infty}$ et $\\|x\\|_2 \\le \\|x\\|_1 \\le \\sqrt{n}\\|x\\|_2$. En dimension finie, **toutes les normes sont équivalentes** : convergence, ouverts, fermés et continuité ne dépendent pas de la norme choisie.\n\n**Ouverts, fermés et compacts :**\nUne partie $F$ est fermée ssi elle contient les limites de ses suites convergentes. Une partie $K$ d'un EVN de **dimension finie** est **compacte** ssi elle est **fermée et bornée**.\n\n**Continuité :**\nEn dimension finie, toute application linéaire ou multilinéaire (et donc toute fonction polynomiale) est continue. Toute fonction continue $f : K \\to \\mathbb{R}$ sur un compact non vide $K$ est bornée, atteint ses bornes (min et max), et est uniformément continue (théorème de Heine).",
            en: "**Standard norms & equivalence:**\nOn $\\mathbb{R}^n$, $\\|x\\|_{\\infty} \\le \\|x\\|_2 \\le \\sqrt{n}\\|x\\|_{\\infty}$ and $\\|x\\|_2 \\le \\|x\\|_1 \\le \\sqrt{n}\\|x\\|_2$. In finite dimension, **all norms are equivalent**.\n\n**Open, closed & compact sets:**\nA subset $K$ of a finite-dimensional NVS is **compact** iff it is **closed and bounded**.\n\n**Continuity:**\nEvery linear or multilinear map on a finite-dimensional space is continuous. Every continuous real function on a nonempty compact set is bounded, attains its min and max, and is uniformly continuous (Heine's theorem)."
          },
          tip: {
            fr: "En dimension finie, une suite $(x_k)$ converge vers $a$ ssi chacune de ses coordonnées $x_k^{(i)}$ converge vers $a^{(i)}$ : ramène-toi toujours aux coordonnées !",
            en: "In finite dimension, a sequence $(x_k)$ converges to $a$ iff every coordinate converges to $a^{(i)}$: always work coordinate-wise!"
          },
          formula: "$$\\|x\\|_{\\infty} \\le \\|x\\|_2 \\le \\sqrt{n}\\|x\\|_{\\infty} \\quad ; \\quad K \\text{ compact en dim finie} \\iff K \\text{ fermé et borné}$$",
          example: {
            problem: {
              fr: "Montrer que le cercle unité $S = \\{(x, y) \\in \\mathbb{R}^2 : x^2 + y^2 = 1\\}$ est compact dans $\\mathbb{R}^2$.",
              en: "Show that the unit circle $S = \\{(x, y) \\in \\mathbb{R}^2 : x^2 + y^2 = 1\\}$ is compact in $\\mathbb{R}^2$."
            },
            steps: [
              {
                title: { fr: "Montrer que $S$ est fermé", en: "Show $S$ is closed" },
                detail: { fr: "$f(x, y) = x^2 + y^2$ est continue (polynomiale) et $S = f^{-1}(\\{1\\})$ est l'image réciproque du fermé $\\{1\\}$, donc $S$ est fermé.", en: "$S = f^{-1}(\\{1\\})$ for continuous $f(x, y) = x^2 + y^2$, hence closed." }
              },
              {
                title: { fr: "Montrer que $S$ est borné et conclure", en: "Show $S$ is bounded and conclude" },
                detail: { fr: "Pour tout $(x, y) \\in S$, $\\|(x, y)\\|_2 = 1 \\le 1$, donc $S$ est borné. En dimension finie ($\\mathbb{R}^2$), fermé borné $\\iff$ compact.", en: "$\\|(x, y)\\|_2 = 1$, so $S$ is bounded; in $\\mathbb{R}^2$, closed + bounded $\\implies$ compact." }
              }
            ],
            conclusion: {
              fr: "$S$ est fermé et borné dans $\\mathbb{R}^2$, donc $S$ est compact.",
              en: "$S$ is closed and bounded in $\\mathbb{R}^2$, hence compact."
            }
          },
          exercises: [
            { question: { fr: "Pour $x = (-3, 4) \\in \\mathbb{R}^2$, calculer $\\|x\\|_1$.", en: "For $x = (-3, 4) \\in \\mathbb{R}^2$, compute $\\|x\\|_1$." }, answers: ["7"], hint: { fr: "$|-3| + |4|$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
            { question: { fr: "Pour $x = (6, -8) \\in \\mathbb{R}^2$, calculer $\\|x\\|_2$.", en: "For $x = (6, -8) \\in \\mathbb{R}^2$, compute $\\|x\\|_2$." }, answers: ["10"], hint: { fr: "$\\sqrt{36 + 64}$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } },
            { question: { fr: "Pour $x = (-7, 2, 5) \\in \\mathbb{R}^3$, calculer $\\|x\\|_{\\infty}$.", en: "For $x = (-7, 2, 5) \\in \\mathbb{R}^3$, compute $\\|x\\|_{\\infty}$." }, answers: ["7"], hint: { fr: "$\\max(7, 2, 5)$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
            { question: { fr: "Distance euclidienne $\\|u - v\\|_2$ entre $u = (1, 2)$ et $v = (4, 6)$ ?", en: "Euclidean distance $\\|u - v\\|_2$ between $u = (1, 2)$ and $v = (4, 6)$?" }, answers: ["5"], hint: { fr: "$\\sqrt{3^2 + 4^2}$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Dans $\\mathbb{R}^4$, meilleure constante $C$ telle que $\\forall x, \\|x\\|_2 \\le C \\|x\\|_{\\infty}$ ?", en: "In $\\mathbb{R}^4$, optimal constant $C$ such that $\\|x\\|_2 \\le C\\|x\\|_{\\infty}$?" }, answers: ["2"], hint: { fr: "$C = \\sqrt{4} = 2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Dans $\\mathbb{R}^2$, aire de la boule unité fermée pour $\\|\\cdot\\|_{\\infty}$ ($[-1, 1]^2$) ?", en: "In $\\mathbb{R}^2$, area of the closed unit ball for $\\|\\cdot\\|_{\\infty}$ ($[-1, 1]^2$)?" }, answers: ["4"], hint: { fr: "Carré de côté $2$.", en: "$2 \\times 2 = 4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Dans $\\mathbb{R}^2$, aire de la boule unité fermée pour $\\|\\cdot\\|_1$ ($|x| + |y| \\le 1$) ?", en: "In $\\mathbb{R}^2$, area of the closed unit ball for $\\|\\cdot\\|_1$ ($|x| + |y| \\le 1$)?" }, answers: ["2"], hint: { fr: "Losange de diagonales $2$ et $2$.", en: "$(2 \\times 2)/2 = 2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "En dimension finie, toute application linéaire est-elle continue ? (0 = non, 1 = oui)", en: "In finite dimension, is every linear map continuous? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "Théorème fondamental en dimension finie.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
            { question: { fr: "Maximum de $f(x, y) = 2x + y$ sur le compact $[0, 3] \\times [0, 2]$ ?", en: "Maximum of $f(x, y) = 2x + y$ on the compact set $[0, 3] \\times [0, 2]$?" }, answers: ["8"], hint: { fr: "Atteint en $(3, 2)$.", en: "$2(3) + 2 = 8$." }, solution: { fr: "$8$.", en: "$8$." } },
            { question: { fr: "La boule ouverte $\\{(x, y) \\in \\mathbb{R}^2 : x^2 + y^2 < 1\\}$ est-elle compacte ? (0 = non, 1 = oui)", en: "Is the open unit disk $\\{x^2 + y^2 < 1\\}$ compact? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "Elle n'est pas fermée.", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Distance $\\|u - v\\|_1$ entre $u = (1, -2, 3)$ et $v = (4, 2, 1)$ ?", en: "Distance $\\|u - v\\|_1$ between $u = (1, -2, 3)$ and $v = (4, 2, 1)$?" }, answers: ["9"], hint: { fr: "$3 + 4 + 2$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
        { question: { fr: "Distance $\\|u - v\\|_{\\infty}$ entre $u = (1, -2, 3)$ et $v = (4, 2, 1)$ ?", en: "Distance $\\|u - v\\|_{\\infty}$ between $u = (1, -2, 3)$ and $v = (4, 2, 1)$?" }, answers: ["4"], hint: { fr: "$\\max(3, 4, 2)$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
        { question: { fr: "Dans $\\mathbb{R}^9$, meilleure constante $C$ telle que $\\|x\\|_2 \\le C \\|x\\|_{\\infty}$ ?", en: "In $\\mathbb{R}^9$, optimal constant $C$ such that $\\|x\\|_2 \\le C\\|x\\|_{\\infty}$?" }, answers: ["3"], hint: { fr: "$\\sqrt{9} = 3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
        { question: { fr: "Minimum de $f(x, y) = x^2 + y^2 + 5$ sur $[-2, 2]^2$ ?", en: "Minimum of $f(x, y) = x^2 + y^2 + 5$ on $[-2, 2]^2$?" }, answers: ["5"], hint: { fr: "Atteint en $(0, 0)$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Toute fonction continue sur un compact non vide $K \\subset \\mathbb{R}^n$ atteint-elle son maximum ? (0 = non, 1 = oui)", en: "Does every continuous function on a nonempty compact $K \\subset \\mathbb{R}^n$ attain its maximum? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "Théorème des bornes atteintes.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } }
      ]
    }
  },

  {
    yearId: "pc",
    themeId: "pc-analyse",
    chapter: {
      id: "pc-series-numeriques",
      title: {
        fr: "Séries numériques et critères de convergence",
        en: "Numerical Series & Convergence Tests"
      },
      subtitle: {
        fr: "Divergence grossière, Riemann, d'Alembert, équivalents, CSSA et comparaison série-intégrale",
        en: "Divergence test, Riemann, ratio test, equivalents, alternating series & integral test"
      },
      sections: [
        {
          title: {
            fr: "1. Critères de convergence et calcul des sommes usuelles",
            en: "1. Convergence Criteria & Classical Sums"
          },
          content: {
            fr: "**Condition nécessaire et sommes usuelles :**\nSi $\\sum u_n$ converge, alors $u_n \\to 0$ (sinon, **divergence grossière**).\n- Géométrique : $\\sum_{n=0}^{+\\infty} q^n = \\frac{1}{1 - q}$ pour $|q| < 1$.\n- Exponentielle : $\\sum_{n=0}^{+\\infty} \\frac{x^n}{n!} = e^x$.\n- Télescopique : $\\sum (a_n - a_{n+1})$ converge ssi $(a_n)$ converge.\n\n**Séries à termes positifs :**\n- **Riemann** : $\\sum \\frac{1}{n^{\\alpha}}$ converge ssi $\\alpha > 1$.\n- **Équivalents et domination** : si $0 \\le u_n \\le v_n$ ou $u_n \\sim v_n \\ge 0$, on conclut par comparaison (souvent $n^2 u_n \\to 0 \\implies \\sum u_n$ CV).\n- **Règle de d'Alembert** : si $\\frac{u_{n+1}}{u_n} \\to \\ell$, convergence si $\\ell < 1$, divergence si $\\ell > 1$.\n\n**Séries à termes quelconques :**\nLa **convergence absolue** ($\\sum |u_n|$ CV) entraîne la convergence. Pour les séries alternées $\\sum (-1)^n a_n$ avec $(a_n)$ décroissante vers $0$, le **CSSA** garantit la convergence et $|R_N| \\le a_{N+1}$.",
            en: "**Necessary condition & classical sums:**\nIf $\\sum u_n$ converges, then $u_n \\to 0$. Standard sums: $\\sum_{n=0}^{+\\infty} q^n = (1-q)^{-1}$ ($|q|<1$), $\\sum_{n=0}^{+\\infty} x^n/n! = e^x$, and telescoping sums.\n\n**Positive series tests:**\n- **Riemann:** $\\sum n^{-\\alpha}$ converges iff $\\alpha > 1$.\n- **Comparison & equivalents:** $u_n \\sim v_n \\ge 0$ share the same convergence.\n- **Ratio test (d'Alembert):** $u_{n+1}/u_n \\to \\ell < 1$ implies convergence; $\\ell > 1$ implies divergence.\n\n**General series:**\nAbsolute convergence implies convergence. Alternating series $\\sum (-1)^n a_n$ with $a_n \\downarrow 0$ converge with $|R_N| \\le a_{N+1}$."
          },
          tip: {
            fr: "Avant d'utiliser un équivalent $u_n \\sim v_n$ pour une série, vérifie TOUJOURS que $v_n$ garde un signe constant à partir d'un certain rang !",
            en: "Before applying an equivalent $u_n \\sim v_n$ to a series, ALWAYS verify that $v_n$ has a constant sign for large $n$!"
          },
          formula: "$$\\sum_{n=1}^{+\\infty} \\frac{1}{n^{\\alpha}} \\text{ CV} \\iff \\alpha > 1 \\quad ; \\quad \\lim \\frac{u_{n+1}}{u_n} = \\ell < 1 \\implies \\sum u_n \\text{ CV}$$",
          example: {
            problem: {
              fr: "Étudier la convergence de la série $\\sum_{n \\ge 1} \\frac{n^2}{2^n}$ par la règle de d'Alembert.",
              en: "Test the convergence of $\\sum_{n \\ge 1} \\frac{n^2}{2^n}$ using the ratio test."
            },
            steps: [
              {
                title: { fr: "Former le quotient $\\frac{u_{n+1}}{u_n}$", en: "Form the ratio $u_{n+1}/u_n$" },
                detail: { fr: "Pour $u_n = \\frac{n^2}{2^n} > 0$, $\\frac{u_{n+1}}{u_n} = \\frac{(n+1)^2}{2^{n+1}} \\cdot \\frac{2^n}{n^2} = \\frac{1}{2} \\left(1 + \\frac{1}{n}\\right)^2$.", en: "$\\frac{u_{n+1}}{u_n} = \\frac{1}{2}(1 + 1/n)^2$." }
              },
              {
                title: { fr: "Passer à la limite et conclure", en: "Take the limit and conclude" },
                detail: { fr: "$\\lim_{n \\to +\\infty} \\frac{u_{n+1}}{u_n} = \\frac{1}{2} < 1$, donc la série converge par la règle de d'Alembert.", en: "The limit is $1/2 < 1$, so the series converges." }
              }
            ],
            conclusion: {
              fr: "La série $\\sum_{n \\ge 1} \\frac{n^2}{2^n}$ est convergente.",
              en: "The series $\\sum_{n \\ge 1} \\frac{n^2}{2^n}$ converges."
            }
          },
          exercises: [
            { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\frac{1}{4^n}$ (fraction).", en: "Compute $\\sum_{n=0}^{+\\infty} 4^{-n}$ (fraction)." }, answers: ["4/3"], hint: { fr: "$\\frac{1}{1 - 1/4}$.", en: "$4/3$." }, solution: { fr: "$4/3$.", en: "$4/3$." } },
            { question: { fr: "Calculer $\\sum_{n=1}^{+\\infty} \\frac{1}{3^n}$.", en: "Compute $\\sum_{n=1}^{+\\infty} 3^{-n}$." }, answers: ["0.5", "1/2"], hint: { fr: "$\\frac{1/3}{1 - 1/3}$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "Pour $u_n = \\frac{3^n}{n!}$, calculer $\\lim_{n \\to +\\infty} \\frac{u_{n+1}}{u_n}$.", en: "For $u_n = 3^n / n!$, compute $\\lim_{n \\to +\\infty} u_{n+1}/u_n$." }, answers: ["0"], hint: { fr: "$\\frac{3}{n+1} \\to 0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\frac{(\\ln 3)^n}{n!}$.", en: "Compute $\\sum_{n=0}^{+\\infty} (\\ln 3)^n / n!$." }, answers: ["3"], hint: { fr: "$e^{\\ln 3}$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Calculer $\\sum_{n=2}^{+\\infty} \\frac{1}{n(n-1)}$.", en: "Compute $\\sum_{n=2}^{+\\infty} \\frac{1}{n(n-1)}$." }, answers: ["1"], hint: { fr: "$\\frac{1}{n-1} - \\frac{1}{n}$ télescope vers $1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "La série $\\sum_{n \\ge 1} \\frac{1}{n^{3/2}}$ converge-t-elle ? (0 = non, 1 = oui)", en: "Does $\\sum_{n \\ge 1} n^{-3/2}$ converge? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "Riemann avec $\\alpha = 3/2 > 1$.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
            { question: { fr: "La série $\\sum_{n \\ge 1} \\frac{n}{2n + 1}$ converge-t-elle ? (0 = non, 1 = oui)", en: "Does $\\sum_{n \\ge 1} \\frac{n}{2n+1}$ converge? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "$u_n \\to 1/2 \\neq 0$ (divergence grossière).", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } },
            { question: { fr: "Pour $\\sum_{n=1}^{+\\infty} \\frac{(-1)^n}{n^2}$, majorant $|R_2|$ par le CSSA (fraction) ?", en: "For $\\sum_{n=1}^{+\\infty} (-1)^n / n^2$, CSSA bound on $|R_2|$ (fraction)?" }, answers: ["1/9"], hint: { fr: "$a_3 = 1/3^2$.", en: "$1/9$." }, solution: { fr: "$1/9$.", en: "$1/9$." } },
            { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\frac{(-1)^n}{4^n}$.", en: "Compute $\\sum_{n=0}^{+\\infty} (-1)^n / 4^n$." }, answers: ["0.8", "4/5"], hint: { fr: "$\\frac{1}{1 + 1/4} = 4/5$.", en: "$0.8$." }, solution: { fr: "$0{,}8$.", en: "$0.8$." } },
            { question: { fr: "Si $u_n \\sim \\frac{5}{n^2}$ en $+\\infty$, la série $\\sum u_n$ converge-t-elle ? (0 = non, 1 = oui)", en: "If $u_n \\sim 5/n^2$, does $\\sum u_n$ converge? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "Signe positif et $\\sum 5/n^2$ converge.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\left(\\frac{4}{5}\\right)^n$.", en: "Compute $\\sum_{n=0}^{+\\infty} (4/5)^n$." }, answers: ["5"], hint: { fr: "$\\frac{1}{1 - 4/5}$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\frac{(\\ln 4)^n}{n!}$.", en: "Compute $\\sum_{n=0}^{+\\infty} (\\ln 4)^n / n!$." }, answers: ["4"], hint: { fr: "$e^{\\ln 4}$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
        { question: { fr: "La série $\\sum_{n \\ge 1} \\frac{1}{\\sqrt{n^3}}$ converge-t-elle ? (0 = non, 1 = oui)", en: "Does $\\sum_{n \\ge 1} 1/\\sqrt{n^3}$ converge? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "$\\alpha = 3/2 > 1$.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
        { question: { fr: "Pour $\\sum_{n=1}^{+\\infty} \\frac{(-1)^{n-1}}{2n - 1}$, majorant $|R_2|$ par le CSSA ?", en: "For $\\sum_{n=1}^{+\\infty} \\frac{(-1)^{n-1}}{2n - 1}$, CSSA bound on $|R_2|$?" }, answers: ["0.2", "1/5"], hint: { fr: "$a_3 = 1/5$.", en: "$0.2$." }, solution: { fr: "$0{,}2$.", en: "$0.2$." } },
        { question: { fr: "Calculer $\\sum_{n=1}^{+\\infty} \\frac{3}{n(n+1)}$.", en: "Compute $\\sum_{n=1}^{+\\infty} \\frac{3}{n(n+1)}$." }, answers: ["3"], hint: { fr: "$3 \\times 1$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } }
      ]
    }
  },

  {
    yearId: "pc",
    themeId: "pc-analyse",
    chapter: {
      id: "pc-suites-series-fn",
      title: {
        fr: "Suites et séries de fonctions",
        en: "Sequences & Series of Functions"
      },
      subtitle: {
        fr: "Convergence simple, uniforme et normale, régularité de la somme et séries alternées de fonctions",
        en: "Pointwise, uniform & normal convergence, regularity of sums & alternating function series"
      },
      sections: [
        {
          title: {
            fr: "1. CVU, CVN, continuité, intégration sur un segment et dérivation terme à terme",
            en: "1. Uniform & Normal Convergence, Continuity, Integration & Differentiation"
          },
          content: {
            fr: "**Convergence uniforme (CVU) et normale (CVN) :**\nPour une suite $(f_n)$ sur $I$, la CVU vers $f$ signifie $\\|f_n - f\\|_{\\infty, I} \\to 0$. Pour une série $\\sum u_n$, la **convergence normale** ($\\sum \\|u_n\\|_{\\infty, I} < +\\infty$) est le critère pratique le plus puissant : elle implique la CVU (donc la continuité de la somme si chaque $u_n$ est continue).\n\n**Séries alternées de fonctions :**\nQuand il n'y a pas CVN, le CSSA donne un majorant direct du reste : $|R_N(x)| \\le a_{N+1}(x)$, d'où $\\|R_N\\|_{\\infty, I} \\le \\|a_{N+1}\\|_{\\infty, I} \\to 0$, ce qui prouve directement la CVU !\n\n**Interversions sur $[a, b]$ et dérivation $\\mathcal{C}^1$ :**\nSous CVU sur $[a, b]$, $\\lim \\int_a^b f_n = \\int_a^b \\lim f_n$ (et $\\int_a^b \\sum u_n = \\sum \\int_a^b u_n$). Si $\\sum u_n$ converge simplement et $\\sum u_n'$ converge uniformément sur tout segment, alors $\\left(\\sum u_n\\right)' = \\sum u_n'$.",
            en: "**Uniform (CVU) & normal (CVN) convergence:**\nFor a sequence $(f_n)$ on $I$, CVU to $f$ means $\\|f_n - f\\|_{\\infty, I} \\to 0$. For a series $\\sum u_n$, **normal convergence** ($\\sum \\|u_n\\|_{\\infty, I} < +\\infty$) implies CVU and continuity of the sum.\n\n**Alternating series of functions:**\nEven without CVN, Leibniz's test gives $\\|R_N\\|_{\\infty, I} \\le \\|a_{N+1}\\|_{\\infty, I} \\to 0$, proving CVU directly.\n\n**Integration & differentiation:**\nUnder CVU on $[a, b]$, limit/sum and integral commute. If $\\sum u_n$ converges pointwise and $\\sum u_n'$ converges uniformly on every compact subinterval, then $(\\sum u_n)' = \\sum u_n'$."
          },
          tip: {
            fr: "Pour montrer que $S(x) = \\sum u_n(x)$ est $\\mathcal{C}^1$ sur un ouvert $]a, b[$, il suffit de prouver la CVN de $\\sum u_n'$ sur tout segment $[\\alpha, \\beta] \\subset ]a, b[$ !",
            en: "To prove $S(x) = \\sum u_n(x)$ is $\\mathcal{C}^1$ on $(a, b)$, proving normal convergence of $\\sum u_n'$ on every compact $[\alpha, \beta] \subset (a, b)$ is sufficient!"
          },
          formula: "$$\\|f_n - f\\|_{\\infty, I} = \\sup_{x \\in I} |f_n(x) - f(x)| \\to 0 \\quad ; \\quad \\left(\\sum u_n\\right)' = \\sum u_n'$$",
          example: {
            problem: {
              fr: "Montrer que $S(x) = \\sum_{n=1}^{+\\infty} \\frac{\\cos(nx)}{n^2}$ est définie et continue sur $\\mathbb{R}$.",
              en: "Show that $S(x) = \\sum_{n=1}^{+\\infty} \\frac{\\cos(nx)}{n^2}$ is defined and continuous on $\\mathbb{R}$."
            },
            steps: [
              {
                title: { fr: "Calculer $\\|u_n\\|_{\\infty, \\mathbb{R}}$", en: "Compute $\\|u_n\\|_{\\infty, \\mathbb{R}}$" },
                detail: { fr: "Pour tout $x \\in \\mathbb{R}$, $|u_n(x)| = \\frac{|\\cos(nx)|}{n^2} \\le \\frac{1}{n^2}$, donc $\\|u_n\\|_{\\infty, \\mathbb{R}} = \\frac{1}{n^2}$.", en: "$\\|u_n\\|_{\\infty, \\mathbb{R}} = 1/n^2$." }
              },
              {
                title: { fr: "Conclure par convergence normale", en: "Conclude by normal convergence" },
                detail: { fr: "$\\sum \\frac{1}{n^2}$ converge (Riemann, $\\alpha = 2 > 1$), donc $\\sum u_n$ converge normalement (et uniformément) sur $\\mathbb{R}$. Les $u_n$ étant continues, $S$ est continue sur $\\mathbb{R}$.", en: "$\\sum 1/n^2$ converges $\\implies$ CVN $\\implies$ CVU $\\implies S$ is continuous on $\\mathbb{R}$." }
              }
            ],
            conclusion: {
              fr: "La série converge normalement sur $\\mathbb{R}$ et sa somme $S$ est continue sur $\\mathbb{R}$.",
              en: "The series converges normally on $\\mathbb{R}$, so $S$ is continuous on $\\mathbb{R}$."
            }
          },
          exercises: [
            { question: { fr: "Pour $f_n(x) = \\frac{x}{n + 1}$ sur $[0, 5]$, calculer $\\|f_n\\|_{\\infty}$ pour $n = 9$.", en: "For $f_n(x) = x/(n+1)$ on $[0, 5]$, compute $\\|f_n\\|_{\\infty}$ for $n = 9$." }, answers: ["0.5", "1/2"], hint: { fr: "$5 / 10$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "Pour $u_n(x) = \\frac{\\sin(nx)}{3^n}$ sur $\\mathbb{R}$, calculer $\\|u_n\\|_{\\infty}$ pour $n = 2$ (fraction).", en: "For $u_n(x) = \\sin(nx)/3^n$ on $\\mathbb{R}$, compute $\\|u_n\\|_{\\infty}$ for $n = 2$ (fraction)." }, answers: ["1/9"], hint: { fr: "$1 / 3^2$.", en: "$1/9$." }, solution: { fr: "$1/9$.", en: "$1/9$." } },
            { question: { fr: "Pour $u_n(x) = \\frac{x^n}{2^n}$ sur $[-1, 1]$, calculer $\\sum_{n=0}^{+\\infty} \\|u_n\\|_{\\infty}$.", en: "For $u_n(x) = x^n / 2^n$ on $[-1, 1]$, compute $\\sum_{n=0}^{+\\infty} \\|u_n\\|_{\\infty}$." }, answers: ["2"], hint: { fr: "$\\sum_{n=0}^{+\\infty} 2^{-n} = 2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Calculer $\\lim_{n \\to +\\infty} \\int_0^1 \\frac{x^3}{1 + x/n}\\,dx$ par CVU sur $[0, 1]$.", en: "Compute $\\lim_{n \\to +\\infty} \\int_0^1 \\frac{x^3}{1 + x/n}\\,dx$ via CVU on $[0, 1]$." }, answers: ["0.25", "1/4"], hint: { fr: "$\\int_0^1 x^3\\,dx = 1/4$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
            { question: { fr: "Pour $f_n(x) = \\frac{nx}{1 + n^2 x^2}$ sur $[0, 1]$, le max est atteint en $x = 1/n$. Que vaut $\\|f_n\\|_{\\infty}$ ?", en: "For $f_n(x) = \\frac{nx}{1 + n^2 x^2}$ on $[0, 1]$, the max occurs at $x = 1/n$. What is $\\|f_n\\|_{\\infty}$?" }, answers: ["0.5", "1/2"], hint: { fr: "$f_n(1/n) = \\frac{1}{1 + 1}$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "La suite $f_n(x) = \\frac{nx}{1 + n^2 x^2}$ converge-t-elle uniformément vers $0$ sur $[0, 1]$ ? (0 = non, 1 = oui)", en: "Does $f_n(x) = \\frac{nx}{1 + n^2 x^2}$ converge uniformly to $0$ on $[0, 1]$? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "$\\|f_n\\|_{\\infty} = 0{,}5 \\nrightarrow 0$.", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } },
            { question: { fr: "Soit $S(x) = \\sum_{n=0}^{+\\infty} \\frac{x^n}{n!}$. Que vaut $S'(0)$ par dérivation terme à terme ?", en: "Let $S(x) = \\sum_{n=0}^{+\\infty} x^n / n!$. Compute $S'(0)$." }, answers: ["1"], hint: { fr: "$S'(x) = S(x)$, donc $S'(0) = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Pour $\\sum_{n=1}^{+\\infty} \\frac{(-1)^{n-1}}{n + x}$ sur $[0, +\\infty[$, majorant uniforme de $|R_4(x)|$ par le CSSA ?", en: "For $\\sum_{n=1}^{+\\infty} \\frac{(-1)^{n-1}}{n + x}$ on $[0, +\\infty)$, uniform CSSA bound on $|R_4(x)|$?" }, answers: ["0.2", "1/5"], hint: { fr: "$\\sup_{x \\ge 0} \\frac{1}{5 + x} = 1/5$.", en: "$0.2$." }, solution: { fr: "$0{,}2$.", en: "$0.2$." } },
            { question: { fr: "Si $\\sum u_n$ converge normalement sur $[a, b]$ avec $u_n$ continues, alors $\\int_a^b \\sum u_n = \\sum \\int_a^b u_n$ : vrai (1) ou faux (0) ?", en: "If $\\sum u_n$ converges normally on $[a, b]$ with $u_n$ continuous, does $\\int_a^b \\sum u_n = \\sum \\int_a^b u_n$? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "CVN $\\implies$ CVU sur le segment $[a, b]$.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
            { question: { fr: "Calculer $\\lim_{n \\to +\\infty} \\int_0^3 \\frac{2 n x}{n + 2}\\,dx$.", en: "Compute $\\lim_{n \\to +\\infty} \\int_0^3 \\frac{2nx}{n+2}\\,dx$." }, answers: ["9"], hint: { fr: "$\\int_0^3 2x\\,dx = [x^2]_0^3$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Pour $f_n(x) = \\frac{2x}{n}$ sur $[0, 4]$, calculer $\\|f_n\\|_{\\infty}$ pour $n = 4$.", en: "For $f_n(x) = 2x/n$ on $[0, 4]$, compute $\\|f_n\\|_{\\infty}$ at $n = 4$." }, answers: ["2"], hint: { fr: "$2(4)/4$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "Pour $u_n(x) = \\frac{\\cos(nx)}{4^n}$ sur $\\mathbb{R}$, calculer $\\sum_{n=0}^{+\\infty} \\|u_n\\|_{\\infty}$ (fraction).", en: "For $u_n(x) = \\cos(nx)/4^n$, compute $\\sum_{n=0}^{+\\infty} \\|u_n\\|_{\\infty}$ (fraction)." }, answers: ["4/3"], hint: { fr: "$\\frac{1}{1 - 1/4}$.", en: "$4/3$." }, solution: { fr: "$4/3$.", en: "$4/3$." } },
        { question: { fr: "Calculer $\\lim_{n \\to +\\infty} \\int_0^1 \\frac{3 n x^2}{n + 1}\\,dx$.", en: "Compute $\\lim_{n \\to +\\infty} \\int_0^1 \\frac{3nx^2}{n+1}\\,dx$." }, answers: ["1"], hint: { fr: "$\\int_0^1 3x^2\\,dx$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Pour $\\sum_{n=1}^{+\\infty} \\frac{(-1)^n}{n^2 + x^2}$ sur $\\mathbb{R}$, majorant uniforme de $|R_1(x)|$ par le CSSA ?", en: "For $\\sum_{n=1}^{+\\infty} \\frac{(-1)^n}{n^2 + x^2}$ on $\\mathbb{R}$, uniform CSSA bound on $|R_1(x)|$?" }, answers: ["0.25", "1/4"], hint: { fr: "$\\sup \\frac{1}{4 + x^2} = 1/4$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
        { question: { fr: "La convergence simple d'une suite de fonctions continues sur $[0, 1]$ assure-t-elle la continuité de la limite ? (0 = non, 1 = oui)", en: "Does pointwise convergence of continuous functions on $[0, 1]$ guarantee a continuous limit? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "Contre-exemple : $f_n(x) = x^n$.", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } }
      ]
    }
  },

  {
    yearId: "pc",
    themeId: "pc-analyse",
    chapter: {
      id: "pc-series-entieres",
      title: {
        fr: "Séries entières et développements classiques",
        en: "Power Series & Classical Expansions"
      },
      subtitle: {
        fr: "Rayon de convergence $R$, opérations, dérivation terme à terme et DSE usuels",
        en: "Radius of convergence $R$, operations, term-by-term differentiation & Maclaurin series"
      },
      sections: [
        {
          title: {
            fr: "1. Rayon de convergence, régularité $\\mathcal{C}^{\\infty}$ et DSE usuels",
            en: "1. Radius of Convergence, $\\mathcal{C}^{\\infty}$ Regularity & Classical Expansions"
          },
          content: {
            fr: "**Rayon de convergence $R$ :**\nPour $\\sum a_n z^n$, il existe $R \\in [0, +\\infty]$ tel que la série converge absolument pour $|z| < R$ et diverge grossièrement pour $|z| > R$.\n- Somme : $R_{a+b} \\ge \\min(R_a, R_b)$, avec **égalité** dès que $R_a \\neq R_b$.\n- Dérivation et intégration terme à terme conservent le **même rayon $R$** : la somme $f(x) = \\sum_{n=0}^{+\\infty} a_n x^n$ est $\\mathcal{C}^{\\infty}$ sur $]-R, R[$ et $a_n = \\frac{f^{(n)}(0)}{n!}$.\n\n**Développements en série entière (DSE) à connaître par cœur :**\n- $e^z = \\sum_{n=0}^{+\\infty} \\frac{z^n}{n!}$ ($R = +\\infty$) ; $\\cos x = \\sum_{n=0}^{+\\infty} \\frac{(-1)^n x^{2n}}{(2n)!}$ ; $\\sin x = \\sum_{n=0}^{+\\infty} \\frac{(-1)^n x^{2n+1}}{(2n+1)!}$.\n- $\\frac{1}{1 - x} = \\sum_{n=0}^{+\\infty} x^n$ ($R = 1$) ; $\\ln(1 + x) = \\sum_{n=1}^{+\\infty} \\frac{(-1)^{n-1} x^n}{n}$ ($R = 1$) ; $\\arctan x = \\sum_{n=0}^{+\\infty} \\frac{(-1)^n x^{2n+1}}{2n+1}$ ($R = 1$).",
            en: "**Radius of convergence $R$:**\nFor $\\sum a_n z^n$, the series converges absolutely for $|z| < R$ and diverges for $|z| > R$. For sums, $R_{a+b} \\ge \\min(R_a, R_b)$ with equality when $R_a \\neq R_b$. Differentiation and integration preserve $R$, so $f(x) = \\sum a_n x^n$ is $\\mathcal{C}^{\\infty}$ on $(-R, R)$ with $a_n = f^{(n)}(0)/n!$.\n\n**Essential power series:**\n- $e^z = \\sum z^n/n!$ ($R = +\\infty$), $\\cos x = \\sum (-1)^n x^{2n}/(2n)!$, $\\sin x = \\sum (-1)^n x^{2n+1}/(2n+1)!$.\n- $(1-x)^{-1} = \\sum x^n$, $\\ln(1+x) = \\sum_{n\\ge 1} (-1)^{n-1} x^n/n$, $\\arctan x = \\sum (-1)^n x^{2n+1}/(2n+1)$ ($R = 1$)."
          },
          tip: {
            fr: "Pour calculer la somme d'une série entière comme $\\sum n x^n$ ou $\\sum \\frac{x^n}{n}$, dérive ou intègre terme à terme sur $]-R, R[$ pour te ramener à la série géométrique $\\frac{1}{1-x}$ !",
            en: "To sum a power series like $\\sum n x^n$ or $\\sum x^n/n$, differentiate or integrate term by term on $(-R, R)$ to reduce it to $\\frac{1}{1-x}$!"
          },
          formula: "$$f(x) = \\sum_{n=0}^{+\\infty} \\frac{f^{(n)}(0)}{n!} x^n \\quad ; \\quad \\ln(1 + x) = \\sum_{n=1}^{+\\infty} \\frac{(-1)^{n-1}}{n} x^n \\; (|x| < 1)$$",
          example: {
            problem: {
              fr: "Déterminer le rayon de convergence $R$ et la somme $S(x) = \\sum_{n=1}^{+\\infty} \\frac{x^n}{n}$ sur $]-R, R[$.",
              en: "Find the radius of convergence $R$ and closed form of $S(x) = \\sum_{n=1}^{+\\infty} \\frac{x^n}{n}$ on $(-R, R)$."
            },
            steps: [
              {
                title: { fr: "Calculer le rayon $R$", en: "Find the radius $R$" },
                detail: { fr: "$\\frac{a_{n+1}}{a_n} = \\frac{n}{n+1} \\to 1$, donc $R = 1$.", en: "$a_{n+1}/a_n = n/(n+1) \\to 1 \\implies R = 1$." }
              },
              {
                title: { fr: "Dériver terme à terme sur $]-1, 1[$", en: "Differentiate term by term on $(-1, 1)$" },
                detail: { fr: "$S'(x) = \\sum_{n=1}^{+\\infty} x^{n-1} = \\sum_{k=0}^{+\\infty} x^k = \\frac{1}{1 - x}$.", en: "$S'(x) = \\sum_{k=0}^{+\\infty} x^k = (1-x)^{-1}$." }
              },
              {
                title: { fr: "Intégrer avec $S(0) = 0$", en: "Integrate using $S(0) = 0$" },
                detail: { fr: "$S(x) = \\int_0^x \\frac{dt}{1 - t} = -\\ln(1 - x)$ pour tout $x \\in ]-1, 1[$.", en: "$S(x) = -\\ln(1 - x)$ on $(-1, 1)$." }
              }
            ],
            conclusion: {
              fr: "$R = 1$ et $\\forall x \\in ]-1, 1[$, $\\sum_{n=1}^{+\\infty} \\frac{x^n}{n} = -\\ln(1 - x)$.",
              en: "$R = 1$ and $\\sum_{n=1}^{+\\infty} \\frac{x^n}{n} = -\\ln(1 - x)$ for $|x| < 1$."
            }
          },
          exercises: [
            { question: { fr: "Rayon de convergence $R$ de $\\sum_{n \\ge 0} 5^n z^n$ ?", en: "Radius of convergence $R$ of $\\sum_{n \\ge 0} 5^n z^n$?" }, answers: ["0.2", "1/5"], hint: { fr: "$|5z| < 1 \\iff |z| < 1/5$.", en: "$0.2$." }, solution: { fr: "$0{,}2$.", en: "$0.2$." } },
            { question: { fr: "Rayon de convergence $R$ de $\\sum_{n \\ge 0} \\frac{z^n}{2^n}$ ?", en: "Radius $R$ of $\\sum_{n \\ge 0} z^n / 2^n$?" }, answers: ["2"], hint: { fr: "$|z/2| < 1$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Rayon de convergence $R$ de $\\sum_{n \\ge 0} 16^n z^{2n}$ ?", en: "Radius $R$ of $\\sum_{n \\ge 0} 16^n z^{2n}$?" }, answers: ["0.25", "1/4"], hint: { fr: "$16|z|^2 < 1 \\iff |z| < 1/4$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
            { question: { fr: "Dans le DSE de $e^{2x} = \\sum_{n=0}^{+\\infty} a_n x^n$, que vaut $a_3$ (fraction) ?", en: "In the power series $e^{2x} = \\sum a_n x^n$, what is $a_3$ (fraction)?" }, answers: ["4/3"], hint: { fr: "$2^3 / 3! = 8/6 = 4/3$.", en: "$4/3$." }, solution: { fr: "$4/3$.", en: "$4/3$." } },
            { question: { fr: "Dans le DSE de $\\frac{1}{1 - 3x} = \\sum_{n=0}^{+\\infty} a_n x^n$, que vaut $a_2$ ?", en: "In $(1 - 3x)^{-1} = \\sum a_n x^n$, what is $a_2$?" }, answers: ["9"], hint: { fr: "$a_n = 3^n$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
            { question: { fr: "Dans le DSE de $\\cos(x) = \\sum_{n=0}^{+\\infty} a_n x^n$, que vaut $a_2$ ?", en: "In $\\cos(x) = \\sum a_n x^n$, what is $a_2$?" }, answers: ["-0.5", "-1/2"], hint: { fr: "$-1 / 2!$.", en: "$-0.5$." }, solution: { fr: "$-0{,}5$.", en: "$-0.5$." } },
            { question: { fr: "Dans le DSE de $\\ln(1 + x) = \\sum_{n=1}^{+\\infty} a_n x^n$, que vaut $a_4$ ?", en: "In $\\ln(1 + x) = \\sum_{n \\ge 1} a_n x^n$, what is $a_4$?" }, answers: ["-0.25", "-1/4"], hint: { fr: "$(-1)^3 / 4 = -1/4$.", en: "$-0.25$." }, solution: { fr: "$-0{,}25$.", en: "$-0.25$." } },
            { question: { fr: "Pour $f(x) = \\sum_{n=0}^{+\\infty} \\frac{x^n}{2^n}$, calculer $f''(0)$.", en: "For $f(x) = \\sum_{n=0}^{+\\infty} x^n / 2^n$, compute $f''(0)$." }, answers: ["0.5", "1/2"], hint: { fr: "$f''(0) = 2! \\cdot a_2 = 2 / 4$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "Si $\\sum a_n z^n$ a pour rayon $2$ et $\\sum b_n z^n$ a pour rayon $5$, rayon de $\\sum (a_n + b_n) z^n$ ?", en: "If $\\sum a_n z^n$ has radius $2$ and $\\sum b_n z^n$ has radius $5$, what is the radius of $\\sum (a_n + b_n) z^n$?" }, answers: ["2"], hint: { fr: "$\\min(2, 5)$ car les rayons sont distincts.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Calculer $\\sum_{n=1}^{+\\infty} \\frac{n}{4^n}$ (fraction).", en: "Compute $\\sum_{n=1}^{+\\infty} n / 4^n$ (fraction)." }, answers: ["4/9"], hint: { fr: "$\\frac{x}{(1-x)^2}$ en $x = 1/4$.", en: "$(1/4)/(9/16) = 4/9$." }, solution: { fr: "$4/9$.", en: "$4/9$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Rayon de convergence $R$ de $\\sum_{n \\ge 0} \\frac{z^n}{7^n}$ ?", en: "Radius $R$ of $\\sum z^n / 7^n$?" }, answers: ["7"], hint: { fr: "$7$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
        { question: { fr: "Rayon de convergence $R$ de $\\sum_{n \\ge 0} 25^n z^{2n}$ ?", en: "Radius $R$ of $\\sum 25^n z^{2n}$?" }, answers: ["0.2", "1/5"], hint: { fr: "$1 / \\sqrt{25}$.", en: "$0.2$." }, solution: { fr: "$0{,}2$.", en: "$0.2$." } },
        { question: { fr: "Dans le DSE de $\\sin(x) = \\sum_{n=0}^{+\\infty} a_n x^n$, que vaut $a_3$ (fraction) ?", en: "In $\\sin(x) = \\sum a_n x^n$, what is $a_3$ (fraction)?" }, answers: ["-1/6"], hint: { fr: "$-1 / 3!$.", en: "$-1/6$." }, solution: { fr: "$-1/6$.", en: "$-1/6$." } },
        { question: { fr: "Pour $f(x) = \\sum_{n=0}^{+\\infty} n x^n$, calculer $f'''(0)$.", en: "For $f(x) = \\sum_{n=0}^{+\\infty} n x^n$, compute $f'''(0)$." }, answers: ["18"], hint: { fr: "$3! \\cdot a_3 = 6 \\times 3$.", en: "$18$." }, solution: { fr: "$18$.", en: "$18$." } },
        { question: { fr: "Si $R_a = 3$ et $R_b = 8$, rayon de convergence de $\\sum (a_n + b_n) z^n$ ?", en: "If $R_a = 3$ and $R_b = 8$, radius of $\\sum (a_n + b_n) z^n$?" }, answers: ["3"], hint: { fr: "$\\min(3, 8)$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } }
      ]
    }
  },

  {
    yearId: "pc",
    themeId: "pc-analyse",
    chapter: {
      id: "pc-edo-systemes",
      title: {
        fr: "Équations différentielles linéaires scalaires et systèmes",
        en: "Linear Scalar Differential Equations & Systems"
      },
      subtitle: {
        fr: "EDO linéaires d'ordre 1 et 2, variation des constantes et systèmes $X' = AX$",
        en: "1st & 2nd-order linear ODEs, variation of parameters & systems $X' = AX$"
      },
      sections: [
        {
          title: {
            fr: "1. Équations différentielles linéaires scalaires et systèmes différentiels",
            en: "1. Scalar Linear ODEs & Linear Differential Systems"
          },
          content: {
            fr: "**Structure des solutions (Cauchy-Lipschitz linéaire) :**\nPour $y'' + a(t)y' + b(t)y = c(t)$ ($a, b, c$ continues sur $I$), l'ensemble des solutions est un espace affine de dimension **$2$** : $y = y_H + y_p$. Pour un système $X' = A(t)X + B(t)$ de taille $n$, la dimension vaut **$n$** et une condition initiale $X(t_0) = X_0$ fixe une unique solution.\n\n**Coefficients constants d'ordre 2 ($ay'' + by' + cy = 0$) :**\nOn résout l'équation caractéristique $ar^2 + br + c = 0$ :\n- $\\Delta > 0$ (racines $r_1, r_2$) : $y(t) = c_1 e^{r_1 t} + c_2 e^{r_2 t}$.\n- $\\Delta = 0$ (racine double $r_0$) : $y(t) = (c_1 + c_2 t)e^{r_0 t}$.\n- $\\Delta < 0$ ($\\alpha \\pm i\\omega$) : $y(t) = e^{\\alpha t}(c_1 \\cos(\\omega t) + c_2 \\sin(\\omega t))$.\n\n**Systèmes $X' = AX$ :**\nSi $A = P D P^{-1}$ avec $D = \\text{diag}(\\lambda_1, \\dots, \\lambda_n)$, le changement $Y = P^{-1}X$ découple le système en $Y' = DY$, d'où $X(t) = \\sum_{k=1}^n c_k e^{\\lambda_k t} V_k$ où les $V_k$ sont les vecteurs propres de $A$.",
            en: "**Structure of solutions (Linear Cauchy-Lipschitz):**\nFor $y'' + a(t)y' + b(t)y = c(t)$ on $I$, the solution set is an affine space of dimension **$2$**. For an $n \\times n$ system $X' = A(t)X + B(t)$, the dimension is **$n$**, with a unique solution for any $X(t_0) = X_0$.\n\n**Constant-coefficient 2nd-order ODEs:**\nSolve $ar^2 + br + c = 0$: two distinct real roots give $c_1 e^{r_1 t} + c_2 e^{r_2 t}$; a double root $r_0$ gives $(c_1 + c_2 t)e^{r_0 t}$; complex roots $\\alpha \\pm i\\omega$ give $e^{\\alpha t}(c_1 \\cos \\omega t + c_2 \\sin \\omega t)$.\n\n**Systems $X' = AX$:**\nWhen $A = PDP^{-1}$ with eigenvectors $V_k$ and eigenvalues $\\lambda_k$, setting $Y = P^{-1}X$ decouples the system into $X(t) = \\sum c_k e^{\\lambda_k t} V_k$."
          },
          tip: {
            fr: "Pour passer d'une EDO d'ordre 2 $y'' + ay' + by = 0$ à un système $2 \\times 2$, pose $X = \\begin{pmatrix} y \\\\ y' \\end{pmatrix}$ : tu obtiens $X' = \\begin{pmatrix} 0 & 1 \\\\ -b & -a \\end{pmatrix} X$ !",
            en: "To turn $y'' + ay' + by = 0$ into a $2 \\times 2$ system, set $X = (y, y')^T$, giving $X' = \\begin{pmatrix} 0 & 1 \\\\ -b & -a \\end{pmatrix} X$!"
          },
          formula: "$$X' = A X, \\; A = P D P^{-1} \\implies X(t) = \\sum_{k=1}^n c_k e^{\\lambda_k t} V_k$$",
          example: {
            problem: {
              fr: "Résoudre le système différentiel $X'(t) = \\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix} X(t)$.",
              en: "Solve the differential system $X'(t) = \\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix} X(t)$."
            },
            steps: [
              {
                title: { fr: "Diagonaliser $A$", en: "Diagonalize $A$" },
                detail: { fr: "$\\chi_A(\\lambda) = (\\lambda - 1)^2 - 4 = (\\lambda - 3)(\\lambda + 1)$, donc $\\text{Sp}(A) = \\{3, -1\\}$.", en: "$\\text{Sp}(A) = \\{3, -1\\}$." }
              },
              {
                title: { fr: "Déterminer les vecteurs propres", en: "Find eigenvectors" },
                detail: { fr: "Pour $\\lambda_1 = 3$, $V_1 = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ ; pour $\\lambda_2 = -1$, $V_2 = \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$.", en: "$V_1 = (1, 1)^T$ for $\\lambda_1 = 3$, $V_2 = (1, -1)^T$ for $\\lambda_2 = -1$." }
              },
              {
                title: { fr: "Écrire la solution générale", en: "Write the general solution" },
                detail: { fr: "$X(t) = c_1 e^{3t} \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix} + c_2 e^{-t} \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$ avec $(c_1, c_2) \\in \\mathbb{R}^2$.", en: "$X(t) = c_1 e^{3t}(1, 1)^T + c_2 e^{-t}(1, -1)^T$." }
              }
            ],
            conclusion: {
              fr: "$x_1(t) = c_1 e^{3t} + c_2 e^{-t}$ et $x_2(t) = c_1 e^{3t} - c_2 e^{-t}$.",
              en: "$x_1(t) = c_1 e^{3t} + c_2 e^{-t}$ and $x_2(t) = c_1 e^{3t} - c_2 e^{-t}$."
            }
          },
          exercises: [
            { question: { fr: "Dimension de l'espace des solutions de $y'' + a(t)y' + b(t)y = 0$ ($a, b$ continues) ?", en: "Dimension of the solution space of $y'' + a(t)y' + b(t)y = 0$?" }, answers: ["2"], hint: { fr: "Ordre $2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Dimension de l'espace des solutions de $X' = AX$ pour $A \\in \\mathcal{M}_3(\\mathbb{R})$ ?", en: "Dimension of the solution space of $X' = AX$ for $A \\in \\mathcal{M}_3(\\mathbb{R})$?" }, answers: ["3"], hint: { fr: "Taille $3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Plus grande racine de l'équation caractéristique de $y'' - 5y' + 6y = 0$ ?", en: "Largest characteristic root of $y'' - 5y' + 6y = 0$?" }, answers: ["3"], hint: { fr: "$(r - 2)(r - 3) = 0$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Unique solution constante de $y'' + 4y' + 2y = 10$ ?", en: "Unique constant solution of $y'' + 4y' + 2y = 10$?" }, answers: ["5"], hint: { fr: "$2 y_p = 10$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Si $y' + 3y = 0$ et $y(0) = 4$, calculer $y'(0)$.", en: "If $y' + 3y = 0$ and $y(0) = 4$, compute $y'(0)$." }, answers: ["-12"], hint: { fr: "$y'(0) = -3 y(0)$.", en: "$-12$." }, solution: { fr: "$-12$.", en: "$-12$." } },
            { question: { fr: "Si $y'' + y = 0$ avec $y(0) = 0$ et $y'(0) = 5$, calculer $y(\\pi/2)$.", en: "If $y'' + y = 0$ with $y(0) = 0, y'(0) = 5$, compute $y(\\pi/2)$." }, answers: ["5"], hint: { fr: "$y(t) = 5\\sin t$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Pour $X' = \\begin{pmatrix} 4 & 0 \\\\ 0 & -2 \\end{pmatrix} X$ avec $X(0) = \\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$, calculer $x_1'(0)$.", en: "For $X' = \\text{diag}(4, -2)X$ with $X(0) = (2, 3)^T$, compute $x_1'(0)$." }, answers: ["8"], hint: { fr: "$x_1'(0) = 4 x_1(0)$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
            { question: { fr: "Pour $y'' - 4y' + 4y = 0$, que vaut la racine caractéristique double $r_0$ ?", en: "For $y'' - 4y' + 4y = 0$, what is the double characteristic root $r_0$?" }, answers: ["2"], hint: { fr: "$(r - 2)^2 = 0$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Soit $y(t) = c_1 e^{-t} + c_2 e^{2t}$ avec $y(0) = 3$ et $y'(0) = 0$. Que vaut $c_1$ ?", en: "Let $y(t) = c_1 e^{-t} + c_2 e^{2t}$ with $y(0) = 3, y'(0) = 0$. Find $c_1$." }, answers: ["2"], hint: { fr: "$c_1 + c_2 = 3$ et $-c_1 + 2c_2 = 0$.", en: "$c_1 = 2, c_2 = 1$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Le système $X' = \\begin{pmatrix} 0 & 1 \\\\ -4 & 0 \\end{pmatrix} X$ équivaut à $x'' + \\omega^2 x = 0$ ($\\omega > 0$). Que vaut $\\omega$ ?", en: "The system $X' = \\begin{pmatrix} 0 & 1 \\\\ -4 & 0 \\end{pmatrix} X$ corresponds to $x'' + \\omega^2 x = 0$ ($\\omega > 0$). Find $\\omega$." }, answers: ["2"], hint: { fr: "$x'' = -4x$, donc $\\omega^2 = 4$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Plus grande racine caractéristique de $y'' - y' - 6y = 0$ ?", en: "Largest characteristic root of $y'' - y' - 6y = 0$?" }, answers: ["3"], hint: { fr: "$(r - 3)(r + 2) = 0$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
        { question: { fr: "Solution constante de $y' + 4y = 20$ ?", en: "Constant solution of $y' + 4y = 20$?" }, answers: ["5"], hint: { fr: "$4 y_p = 20$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Si $y'' + 16y = 0$ avec $y(0) = 2$ et $y'(0) = 0$, calculer $y(\\pi/4)$.", en: "If $y'' + 16y = 0$ with $y(0) = 2, y'(0) = 0$, compute $y(\\pi/4)$." }, answers: ["-2"], hint: { fr: "$y(t) = 2\\cos(4t)$, donc $2\\cos(\\pi)$.", en: "$-2$." }, solution: { fr: "$-2$.", en: "$-2$." } },
        { question: { fr: "Si $y' - 2y = 0$ avec $y(0) = 3$, calculer $y''(0)$.", en: "If $y' - 2y = 0$ with $y(0) = 3$, compute $y''(0)$." }, answers: ["12"], hint: { fr: "$y'' = 2y' = 4y$, donc $4 \\times 3$.", en: "$12$." }, solution: { fr: "$12$.", en: "$12$." } },
        { question: { fr: "Dimension de l'espace des solutions de $X' = AX$ pour $A \\in \\mathcal{M}_5(\\mathbb{R})$ ?", en: "Dimension of the solution space of $X' = AX$ for $A \\in \\mathcal{M}_5(\\mathbb{R})$?" }, answers: ["5"], hint: { fr: "$n = 5$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } }
      ]
    }
  },

  {
    yearId: "pc",
    themeId: "pc-analyse",
    chapter: {
      id: "pc-calcul-diff",
      title: {
        fr: "Calcul différentiel (gradient, différentielle et extrema)",
        en: "Differential Calculus (Gradient, Differential & Extrema)"
      },
      subtitle: {
        fr: "Dérivées partielles, règle de la chaîne, Schwarz, points critiques et matrice hessienne",
        en: "Partial derivatives, chain rule, Schwarz's theorem, critical points & Hessian matrix"
      },
      sections: [
        {
          title: {
            fr: "1. Gradient, règle de la chaîne et recherche d'extrema dans $\\mathbb{R}^2$",
            en: "1. Gradient, Chain Rule & Extrema Classification in $\\mathbb{R}^2$"
          },
          content: {
            fr: "**Différentielle, gradient et règle de la chaîne :**\nPour $f : U \\subset \\mathbb{R}^n \\to \\mathbb{R}$ de classe $\\mathcal{C}^1$, $df(a) \\cdot h = \\langle \\nabla f(a), h \\rangle$, où $\\nabla f(a) = \\left(\\frac{\\partial f}{\\partial x_1}(a), \\dots, \\frac{\\partial f}{\\partial x_n}(a)\\right)$ indique la direction de plus grande pente. Le long d'une courbe $\\gamma(t)$, $(f \\circ \\gamma)'(t) = \\langle \\nabla f(\\gamma(t)), \\gamma'(t) \\rangle$.\n\n**Théorème de Schwarz et points critiques :**\nSi $f \\in \\mathcal{C}^2$, alors $\\frac{\\partial^2 f}{\\partial x_i \\partial x_j} = \\frac{\\partial^2 f}{\\partial x_j \\partial x_i}$ (la hessienne $H_f(a)$ est symétrique). Tout extremum local sur un **ouvert** $U$ est un **point critique** : $\\nabla f(a) = 0$.\n\n**Critère de Monge en dimension $2$ :**\nEn un point critique $a$ de $f(x, y)$, on note $r = \\partial_{xx}^2 f(a)$, $s = \\partial_{xy}^2 f(a)$, $t = \\partial_{yy}^2 f(a)$ et $\\det H_f(a) = rt - s^2$ :\n- $rt - s^2 > 0$ et $r > 0 \\implies$ **minimum local strict** ;\n- $rt - s^2 > 0$ et $r < 0 \\implies$ **maximum local strict** ;\n- $rt - s^2 < 0 \\implies$ **point col** (pas d'extremum).",
            en: "**Differential, gradient & chain rule:**\nFor $f \\in \\mathcal{C}^1(U, \\mathbb{R})$, $df(a)\\cdot h = \\langle \\nabla f(a), h \\rangle$. Along a curve $\\gamma(t)$, $(f \\circ \\gamma)'(t) = \\langle \\nabla f(\\gamma(t)), \\gamma'(t) \\rangle$.\n\n**Schwarz's theorem & critical points:**\nFor $f \\in \\mathcal{C}^2$, mixed partials commute, so the Hessian $H_f(a)$ is symmetric. Every local extremum on an open set satisfies $\\nabla f(a) = 0$.\n\n**2D Hessian test:**\nAt a critical point $a$ with $r = f_{xx}(a)$, $s = f_{xy}(a)$, $t = f_{yy}(a)$: $rt - s^2 > 0$ and $r > 0 \\implies$ strict local minimum; $rt - s^2 > 0$ and $r < 0 \\implies$ strict local maximum; $rt - s^2 < 0 \\implies$ saddle point."
          },
          tip: {
            fr: "Lorsque $rt - s^2 = 0$, la hessienne ne permet PAS de conclure : étudie directement le signe de $f(a + h) - f(a)$ selon différents chemins (par exemple $y = 0$, $x = 0$, $y = x$) !",
            en: "When $rt - s^2 = 0$, the Hessian test is inconclusive: test the sign of $f(a + h) - f(a)$ directly along different paths!"
          },
          formula: "$$\\nabla f(a) = 0 \\quad ; \\quad \\det H_f(a) = rt - s^2 > 0 \\; \\text{et} \\; r > 0 \\implies \\text{minimum local strict}$$",
          example: {
            problem: {
              fr: "Déterminer et classifier le point critique de $f(x, y) = x^2 + y^2 - 2x - 4y + 7$ sur $\\mathbb{R}^2$.",
              en: "Find and classify the critical point of $f(x, y) = x^2 + y^2 - 2x - 4y + 7$ on $\\mathbb{R}^2$."
            },
            steps: [
              {
                title: { fr: "Annuler le gradient", en: "Set gradient to zero" },
                detail: { fr: "$\\nabla f(x, y) = (2x - 2, 2y - 4) = (0, 0) \\iff (x, y) = (1, 2)$.", en: "$\\nabla f = (2x - 2, 2y - 4) = 0 \\iff (x, y) = (1, 2)$." }
              },
              {
                title: { fr: "Calculer la matrice hessienne", en: "Compute the Hessian matrix" },
                detail: { fr: "$r = 2$, $s = 0$, $t = 2$, donc $rt - s^2 = 4 > 0$ et $r = 2 > 0$ : c'est un minimum local strict (en fait global).", en: "$H_f = \\text{diag}(2, 2)$, so $rt - s^2 = 4 > 0$ and $r > 0 \\implies$ strict local minimum." }
              },
              {
                title: { fr: "Évaluer la valeur minimale", en: "Evaluate the minimum value" },
                detail: { fr: "$f(1, 2) = 1 + 4 - 2 - 8 + 7 = 2$ (car $f(x, y) = (x - 1)^2 + (y - 2)^2 + 2$).", en: "$f(1, 2) = 2$." }
              }
            ],
            conclusion: {
              fr: "Unique point critique $(1, 2)$, qui est un minimum global strict égal à $2$.",
              en: "Unique critical point $(1, 2)$, a strict global minimum with value $2$."
            }
          },
          exercises: [
            { question: { fr: "Pour $f(x, y) = 3x^2 + 2xy - y^2$, calculer $\\frac{\\partial f}{\\partial x}(2, 1)$.", en: "For $f(x, y) = 3x^2 + 2xy - y^2$, compute $\\frac{\\partial f}{\\partial x}(2, 1)$." }, answers: ["14"], hint: { fr: "$6x + 2y$ en $(2, 1)$.", en: "$12 + 2 = 14$." }, solution: { fr: "$14$.", en: "$14$." } },
            { question: { fr: "Pour $f(x, y) = 3x^2 + 2xy - y^2$, calculer $\\frac{\\partial f}{\\partial y}(2, 1)$.", en: "For $f(x, y) = 3x^2 + 2xy - y^2$, compute $\\frac{\\partial f}{\\partial y}(2, 1)$." }, answers: ["2"], hint: { fr: "$2x - 2y$ en $(2, 1)$.", en: "$4 - 2 = 2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Pour $f(x, y) = x^2 + y^2 - 6x - 8y$, abscisse $x_0$ de l'unique point critique ?", en: "For $f(x, y) = x^2 + y^2 - 6x - 8y$, $x$-coordinate $x_0$ of the critical point?" }, answers: ["3"], hint: { fr: "$2x - 6 = 0$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Pour $f(x, y) = x^2 + y^2 - 6x - 8y$, ordonnée $y_0$ de l'unique point critique ?", en: "For $f(x, y) = x^2 + y^2 - 6x - 8y$, $y$-coordinate $y_0$ of the critical point?" }, answers: ["4"], hint: { fr: "$2y - 8 = 0$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Pour $f(x, y) = x^2 - y^2$, calculer $\\det H_f(0, 0) = rt - s^2$.", en: "For $f(x, y) = x^2 - y^2$, compute $\\det H_f(0, 0) = rt - s^2$." }, answers: ["-4"], hint: { fr: "$r = 2, t = -2, s = 0$.", en: "$-4$." }, solution: { fr: "$-4$.", en: "$-4$." } },
            { question: { fr: "L'origine $(0, 0)$ est-elle un extremum local de $f(x, y) = x^2 - y^2$ ? (0 = non, 1 = oui)", en: "Is $(0, 0)$ a local extremum of $f(x, y) = x^2 - y^2$? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "$rt - s^2 = -4 < 0$ : point col.", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } },
            { question: { fr: "Minimum global de $f(x, y) = x^2 + 3y^2 + 5$ sur $\\mathbb{R}^2$ ?", en: "Global minimum of $f(x, y) = x^2 + 3y^2 + 5$ on $\\mathbb{R}^2$?" }, answers: ["5"], hint: { fr: "Atteint en $(0, 0)$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Si $f(x, y) = x^2 + y^2$ et $\\gamma(t) = (t, 2t)$, calculer $(f \\circ \\gamma)'(1)$.", en: "If $f(x, y) = x^2 + y^2$ and $\\gamma(t) = (t, 2t)$, compute $(f \\circ \\gamma)'(1)$." }, answers: ["10"], hint: { fr: "$(f \\circ \\gamma)(t) = 5t^2$, dérivée $10t$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } },
            { question: { fr: "Pour $f(x, y) = x^2 y^3$, calculer $\\frac{\\partial^2 f}{\\partial x \\partial y}(1, 1)$.", en: "For $f(x, y) = x^2 y^3$, compute $\\frac{\\partial^2 f}{\\partial x \\partial y}(1, 1)$." }, answers: ["6"], hint: { fr: "$\\frac{\\partial}{\\partial y}(2xy^3) = 6xy^2$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Norme euclidienne $\\|\\nabla f(1, 2)\\|_2$ du gradient de $f(x, y) = \\frac{3}{2}x^2 + y^2$ ?", en: "Euclidean norm $\\|\\nabla f(1, 2)\\|_2$ for $f(x, y) = \\frac{3}{2}x^2 + y^2$?" }, answers: ["5"], hint: { fr: "$\\nabla f(1, 2) = (3, 4)$.", en: "$\\sqrt{9 + 16} = 5$." }, solution: { fr: "$5$.", en: "$5$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Pour $f(x, y) = x^2 + 4xy + 2y^2$, calculer $\\frac{\\partial f}{\\partial x}(1, 3)$.", en: "For $f(x, y) = x^2 + 4xy + 2y^2$, compute $\\frac{\\partial f}{\\partial x}(1, 3)$." }, answers: ["14"], hint: { fr: "$2(1) + 4(3)$.", en: "$14$." }, solution: { fr: "$14$.", en: "$14$." } },
        { question: { fr: "Pour $f(x, y) = x^2 + y^2 - 10x + 2y + 30$, abscisse $x_0$ du point critique ?", en: "For $f(x, y) = x^2 + y^2 - 10x + 2y + 30$, $x$-coordinate of the critical point?" }, answers: ["5"], hint: { fr: "$2x - 10 = 0$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Pour $f(x, y) = x^2 + 2xy + 3y^2$, calculer $\\det H_f(0, 0)$.", en: "For $f(x, y) = x^2 + 2xy + 3y^2$, compute $\\det H_f(0, 0)$." }, answers: ["8"], hint: { fr: "$r = 2, s = 2, t = 6 \\implies 12 - 4$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
        { question: { fr: "Si $f(x, y) = xy$ et $\\gamma(t) = (t^2, t)$, calculer $(f \\circ \\gamma)'(2)$.", en: "If $f(x, y) = xy$ and $\\gamma(t) = (t^2, t)$, compute $(f \\circ \\gamma)'(2)$." }, answers: ["12"], hint: { fr: "$(t^3)' = 3t^2$ en $t = 2$.", en: "$12$." }, solution: { fr: "$12$.", en: "$12$." } },
        { question: { fr: "Minimum global de $f(x, y) = (x - 2)^2 + (y + 3)^2 + 4$ sur $\\mathbb{R}^2$ ?", en: "Global minimum of $f(x, y) = (x - 2)^2 + (y + 3)^2 + 4$ on $\\mathbb{R}^2$?" }, answers: ["4"], hint: { fr: "Atteint en $(2, -3)$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } }
      ]
    }
  },

  // =========================================================================
  // PSI (7 chapitres)
  // =========================================================================
  {
    yearId: "psi",
    themeId: "psi-algebre",
    chapter: {
      id: "psi-reduction",
      title: {
        fr: "Algèbre linéaire et réduction des endomorphismes",
        en: "Linear Algebra & Endomorphism Reduction"
      },
      subtitle: {
        fr: "Sous-espaces stables, polynômes annulateur et minimal, diagonalisation et puissances $A^n$",
        en: "Invariant subspaces, annihilating & minimal polynomials, diagonalization & powers $A^n$"
      },
      sections: [
        {
          title: {
            fr: "1. Diagonalisation, polynôme minimal, Cayley-Hamilton et calcul de $A^n$",
            en: "1. Diagonalization, Minimal Polynomial, Cayley-Hamilton & Computing $A^n$"
          },
          content: {
            fr: "**Réduction des endomorphismes et polynômes annulateurs :**\nUn endomorphisme $u$ en dimension finie $n$ est **diagonalisable** ssi $E = \\bigoplus_{\\lambda \\in \\text{Sp}(u)} E_{\\lambda}$, ce qui équivaut à $\\sum_{\\lambda} \\dim E_{\\lambda} = n$, ou encore à l'existence d'un polynôme annulateur **scindé à racines simples** (en particulier, son **polynôme minimal** $\\mu_u$ est scindé à racines simples).\n\n**Théorème de Cayley-Hamilton :**\nToute matrice $A \\in \\mathcal{M}_n(\\mathbb{K})$ est annulée par son propre polynôme caractéristique : $\\chi_A(A) = 0$. On en déduit immédiatement l'inverse $A^{-1}$ (si $\\det A \\neq 0$) comme polynôme en $A$, ainsi que les puissances $A^k$ par division euclidienne de $X^k$ par un polynôme annulateur $P(X)$.\n\n**Sous-espaces stables et invariants :**\nSi $u(F) \\subset F$, la matrice de $u$ dans une base adaptée est triangulaire par blocs. Si $A$ est trigonalisable (toujours sur $\\mathbb{C}$), $\\text{Tr}(A^k) = \\sum \\lambda_i^k$ et $\\det(A) = (-1)^n \\chi_A(0)$.",
            en: "**Endomorphism reduction & annihilating polynomials:**\nAn endomorphism $u$ on an $n$-dimensional space is **diagonalizable** iff $\\sum_{\\lambda} \\dim E_{\\lambda} = n$, equivalently iff its **minimal polynomial** $\\mu_u$ splits into distinct linear factors.\n\n**Cayley-Hamilton theorem:**\nEvery $A \\in \\mathcal{M}_n(\\mathbb{K})$ satisfies $\\chi_A(A) = 0$, allowing direct computation of $A^{-1}$ (when $\\det A \\neq 0$) and powers $A^k$ via Euclidean division of $X^k$ by an annihilating polynomial.\n\n**Invariant subspaces & spectral invariants:**\nFor any matrix over $\\mathbb{C}$ (or split $\\chi_A$), $\\text{Tr}(A^k) = \\sum \\lambda_i^k$ and $\\det(A) = (-1)^n \\chi_A(0)$."
          },
          tip: {
            fr: "Pour calculer $A^n$ sans même trouver les vecteurs propres, effectue la division euclidienne de $X^n$ par $\\chi_A(X)$ et évalue le reste $R_n(X)$ aux valeurs propres de $A$ !",
            en: "To compute $A^n$ without even finding eigenvectors, divide $X^n$ by $\\chi_A(X)$ and evaluate the remainder $R_n(X)$ at the eigenvalues of $A$!"
          },
          formula: "$$\\chi_A(A) = 0 \\quad ; \\quad u \\text{ diagonalisable} \\iff \\mu_u \\text{ scindé à racines simples}$$",
          example: {
            problem: {
              fr: "En utilisant Cayley-Hamilton, exprimer $A^n$ en fonction de $A$ et $I_2$ pour $A = \\begin{pmatrix} 3 & -2 \\\\ 1 & 0 \\end{pmatrix}$.",
              en: "Using Cayley-Hamilton, express $A^n$ in terms of $A$ and $I_2$ for $A = \\begin{pmatrix} 3 & -2 \\\\ 1 & 0 \\end{pmatrix}$."
            },
            steps: [
              {
                title: { fr: "Calculer $\\chi_A(X)$", en: "Compute $\\chi_A(X)$" },
                detail: { fr: "$\\text{Tr}(A) = 3$ et $\\det(A) = 2$, donc $\\chi_A(X) = X^2 - 3X + 2 = (X - 1)(X - 2)$.", en: "$\\chi_A(X) = X^2 - 3X + 2 = (X - 1)(X - 2)$." }
              },
              {
                title: { fr: "Diviser $X^n$ par $(X - 1)(X - 2)$", en: "Divide $X^n$ by $(X - 1)(X - 2)$" },
                detail: { fr: "$X^n = Q(X)(X - 1)(X - 2) + a_n X + b_n$. En $X = 1$ : $a_n + b_n = 1$ ; en $X = 2$ : $2a_n + b_n = 2^n$.", en: "Evaluating at $1$ and $2$: $a_n + b_n = 1$ and $2a_n + b_n = 2^n$." }
              },
              {
                title: { fr: "Résoudre et substituer $A$", en: "Solve and substitute $A$" },
                detail: { fr: "$a_n = 2^n - 1$ et $b_n = 2 - 2^n$. Par Cayley-Hamilton, $(A - I)(A - 2I) = 0$, donc $A^n = (2^n - 1)A + (2 - 2^n)I_2$.", en: "$a_n = 2^n - 1, b_n = 2 - 2^n \\implies A^n = (2^n - 1)A + (2 - 2^n)I_2$." }
              }
            ],
            conclusion: {
              fr: "Pour tout $n \\in \\mathbb{N}$, $A^n = (2^n - 1)A + (2 - 2^n)I_2$.",
              en: "For all $n \\in \\mathbb{N}$, $A^n = (2^n - 1)A + (2 - 2^n)I_2$."
            }
          },
          exercises: [
            { question: { fr: "Plus grande valeur propre de $A = \\begin{pmatrix} 3 & -2 \\\\ 1 & 0 \\end{pmatrix}$ ?", en: "Largest eigenvalue of $A = \\begin{pmatrix} 3 & -2 \\\\ 1 & 0 \\end{pmatrix}$?" }, answers: ["2"], hint: { fr: "$(X - 1)(X - 2) = 0$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Si $u \\in \\mathcal{L}(\\mathbb{R}^4)$ vérifie $u^2 = 3u$ et $\\text{rg}(u) = 3$, calculer $\\text{Tr}(u)$.", en: "If $u \\in \\mathcal{L}(\\mathbb{R}^4)$ satisfies $u^2 = 3u$ and $\\text{rank}(u) = 3$, compute $\\text{Tr}(u)$." }, answers: ["9"], hint: { fr: "Valeurs propres $3, 3, 3, 0$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
            { question: { fr: "Pour $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 2 \\end{pmatrix}$, somme des valeurs propres ?", en: "For $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 2 \\end{pmatrix}$, sum of eigenvalues?" }, answers: ["3"], hint: { fr: "$\\text{Tr}(A) = 1 + 2$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Pour $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 2 \\end{pmatrix}$, plus grande valeur propre ?", en: "For $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 2 \\end{pmatrix}$, largest eigenvalue?" }, answers: ["4"], hint: { fr: "$\\lambda^2 - 3\\lambda - 4 = (\\lambda - 4)(\\lambda + 1)$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Si le polynôme minimal de $A \\in \\mathcal{M}_3(\\mathbb{R})$ est $(X - 1)(X - 5)$, $A$ est-elle diagonalisable ? (0 = non, 1 = oui)", en: "If the minimal polynomial of $A$ is $(X - 1)(X - 5)$, is $A$ diagonalizable? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "Scindé à racines simples.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
            { question: { fr: "Si $A \\in \\mathcal{M}_3(\\mathbb{R})$ est diagonalisable avec $\\text{Sp}(A) = \\{2, -3\\}$ et $\\dim E_2 = 2$, calculer $\\text{Tr}(A)$.", en: "If $A \\in \\mathcal{M}_3(\\mathbb{R})$ is diagonalizable with $\\text{Sp}(A) = \\{2, -3\\}$ and $\\dim E_2 = 2$, compute $\\text{Tr}(A)$." }, answers: ["1"], hint: { fr: "$2 + 2 - 3$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Avec les mêmes hypothèses ($\\text{Sp}(A) = \\{2, -3\\}$, $\\dim E_2 = 2$ en dim $3$), calculer $\\det(A)$.", en: "Under the same assumptions, compute $\\det(A)$." }, answers: ["-12"], hint: { fr: "$2 \\times 2 \\times (-3)$.", en: "$-12$." }, solution: { fr: "$-12$.", en: "$-12$." } },
            { question: { fr: "Si $A \\in \\mathcal{M}_2(\\mathbb{R})$ a pour valeurs propres $2$ et $-1$, calculer $\\text{Tr}(A^4)$.", en: "If $A \\in \\mathcal{M}_2(\\mathbb{R})$ has eigenvalues $2$ and $-1$, compute $\\text{Tr}(A^4)$." }, answers: ["17"], hint: { fr: "$2^4 + (-1)^4 = 16 + 1$.", en: "$17$." }, solution: { fr: "$17$.", en: "$17$." } },
            { question: { fr: "Si $A$ est nilpotente d'indice $3$ ($A^3 = 0, A^2 \\neq 0$), degré de son polynôme minimal ?", en: "If $A$ is nilpotent of index $3$ ($A^3 = 0, A^2 \\neq 0$), degree of its minimal polynomial?" }, answers: ["3"], hint: { fr: "$\\mu_A(X) = X^3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Si $A \\in \\mathcal{M}_3(\\mathbb{R})$ vérifie $\\chi_A(X) = X^3 - 6X^2 + 11X - 6$, calculer $\\det(A)$.", en: "If $A \\in \\mathcal{M}_3(\\mathbb{R})$ has $\\chi_A(X) = X^3 - 6X^2 + 11X - 6$, compute $\\det(A)$." }, answers: ["6"], hint: { fr: "$\\det(A) = (-1)^3 \\chi_A(0) = 6$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Plus grande valeur propre de $\\begin{pmatrix} 6 & -2 \\\\ 2 & 2 \\end{pmatrix}$ ?", en: "Largest eigenvalue of $\\begin{pmatrix} 6 & -2 \\\\ 2 & 2 \\end{pmatrix}$?" }, answers: ["4"], hint: { fr: "$(\\lambda - 4)^2 = 0$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
        { question: { fr: "Si $\\chi_A(X) = (X - 2)^2(X + 3)$, calculer $\\text{Tr}(A)$.", en: "If $\\chi_A(X) = (X - 2)^2(X + 3)$, compute $\\text{Tr}(A)$." }, answers: ["1"], hint: { fr: "$2 + 2 - 3$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Si $\\chi_A(X) = (X - 2)^2(X + 3)$, calculer $\\det(A)$.", en: "If $\\chi_A(X) = (X - 2)^2(X + 3)$, compute $\\det(A)$." }, answers: ["-12"], hint: { fr: "$2 \\times 2 \\times (-3)$.", en: "$-12$." }, solution: { fr: "$-12$.", en: "$-12$." } },
        { question: { fr: "Si $A^2 - 5A + 6I = 0$, alors $A^{-1} = \\frac{1}{6}(cI - A)$. Que vaut $c$ ?", en: "If $A^2 - 5A + 6I = 0$, then $A^{-1} = \\frac{1}{6}(cI - A)$. Find $c$." }, answers: ["5"], hint: { fr: "$A(5I - A) = 6I$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Une matrice nilpotente non nulle est-elle diagonalisable ? (0 = non, 1 = oui)", en: "Is a nonzero nilpotent matrix diagonalizable? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "Seule valeur propre $0$, donc semblable à $0$ si diagonalisable.", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } }
      ]
    }
  },

  {
    yearId: "psi",
    themeId: "psi-analyse",
    chapter: {
      id: "psi-evn",
      title: {
        fr: "Espaces vectoriels normés et topologie",
        en: "Normed Vector Spaces & Topology"
      },
      subtitle: {
        fr: "Normes, ouverts, fermés, compacité en dimension finie, continuité et applications lipschitziennes",
        en: "Norms, open/closed sets, compactness in finite dim, continuity & Lipschitz maps"
      },
      sections: [
        {
          title: {
            fr: "1. Espaces vectoriels normés, topologie et continuité des opérateurs",
            en: "1. Normed Vector Spaces, Topology & Continuity of Operators"
          },
          content: {
            fr: "**Normes, boules et équivalence :**\nUne norme $N$ sur $E$ vérifie séparation ($N(x) = 0 \\implies x = 0$), homogénéité ($N(\\lambda x) = |\\lambda| N(x)$) et inégalité triangulaire. En dimension finie, **toutes les normes sont équivalentes** : il existe $\\alpha, \\beta > 0$ tels que $\\alpha N_1 \\le N_2 \\le \\beta N_1$.\n\n**Topologie et compacité :**\nUn ensemble $O$ est ouvert ssi son complémentaire est fermé. En dimension finie, une partie $K$ est **compacte** ssi elle est **fermée et bornée** (toute suite dans $K$ admet une sous-suite convergente dans $K$).\n\n**Continuité et applications lipschitziennes :**\nSi $\\|f(x) - f(y)\\|_F \\le k \\|x - y\\|_E$, $f$ est $k$-lipschitzienne, donc uniformément continue. Une application linéaire $u : E \\to F$ est continue ssi elle est lipschitzienne, de meilleure constante $\\|u\\| = \\sup_{\\|x\\| = 1} \\|u(x)\\|$. Pour une forme linéaire $u(x, y) = ax + by$ : $\\|u\\|_{\\infty \\to \\mathbb{R}} = |a| + |b|$ et $\\|u\\|_{1 \\to \\mathbb{R}} = \\max(|a|, |b|)$.",
            en: "**Norms & equivalence:**\nA norm satisfies definiteness, absolute homogeneity, and the triangle inequality. In finite dimension, **all norms are equivalent**.\n\n**Topology & compactness:**\nA set is open iff its complement is closed. In finite dimension, compact $\\iff$ **closed and bounded**.\n\n**Continuity & Lipschitz maps:**\nA $k$-Lipschitz map is uniformly continuous. A linear map $u$ is continuous iff it is bounded, with operator norm $\\|u\\| = \\sup_{\\|x\\|=1} \\|u(x)\\|$. For $u(x, y) = ax + by$, $\\|u\\|_{\\infty} = |a| + |b|$ and $\\|u\\|_1 = \\max(|a|, |b|)$."
          },
          tip: {
            fr: "Pour calculer une norme d'opérateur $\\|u\\|$, procède toujours en 2 étapes : 1) majore $\\|u(x)\\| \\le C\\|x\\|$ (donc $\\|u\\| \\le C$), puis 2) exhibe un vecteur $x_0 \\neq 0$ où $\\|u(x_0)\\| = C\\|x_0\\|$ !",
            en: "To compute an operator norm $\\|u\\|$, always do 2 steps: 1) bound $\\|u(x)\\| \\le C\\|x\\|$, and 2) exhibit a nonzero $x_0$ achieving equality!"
          },
          formula: "$$\\|f(x) - f(y)\\| \\le k\\|x - y\\| \\quad ; \\quad \\|u\\| = \\sup_{\\|x\\|=1} \\|u(x)\\|$$",
          example: {
            problem: {
              fr: "Montrer que $f(x, y) = \\frac{1}{2}x + \\frac{1}{3}y$ est $\\frac{5}{6}$-lipschitzienne de $(\\mathbb{R}^2, \\|\\cdot\\|_{\\infty})$ dans $\\mathbb{R}$ et que $\\frac{5}{6}$ est optimale.",
              en: "Show that $f(x, y) = \\frac{1}{2}x + \\frac{1}{3}y$ is $\\frac{5}{6}$-Lipschitz from $(\\mathbb{R}^2, \\|\\cdot\\|_{\\infty})$ to $\\mathbb{R}$ and that $\\frac{5}{6}$ is sharp."
            },
            steps: [
              {
                title: { fr: "Majorer $|f(x, y) - f(x', y')|$", en: "Bound $|f(x, y) - f(x', y')|$" },
                detail: { fr: "$|f(x,y) - f(x',y')| \\le \\frac{1}{2}|x - x'| + \\frac{1}{3}|y - y'| \\le \\left(\\frac{1}{2} + \\frac{1}{3}\\right)\\|(x-x', y-y')\\|_{\\infty} = \\frac{5}{6}\\|(x,y)-(x',y')\\|_{\\infty}$.", en: "By triangle inequality, $|f(u) - f(v)| \\le (1/2 + 1/3)\\|u - v\\|_{\\infty} = \\frac{5}{6}\\|u - v\\|_{\\infty}$." }
              },
              {
                title: { fr: "Vérifier l'optimalité", en: "Check sharpness" },
                detail: { fr: "Pour $u = (1, 1)$ et $v = (0, 0)$, $\\|u - v\\|_{\\infty} = 1$ et $|f(1, 1) - f(0, 0)| = \\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6}$.", en: "At $(1, 1)$, $\\|(1, 1)\\|_{\\infty} = 1$ and $f(1, 1) = 5/6$." }
              }
            ],
            conclusion: {
              fr: "$f$ est linéaire continue de norme subordonnée $\\|f\\| = \\frac{5}{6}$.",
              en: "$f$ is continuous linear with operator norm $\\|f\\| = \\frac{5}{6}$."
            }
          },
          exercises: [
            { question: { fr: "Pour $x = (4, -3, 12) \\in \\mathbb{R}^3$, calculer $\\|x\\|_2$.", en: "For $x = (4, -3, 12) \\in \\mathbb{R}^3$, compute $\\|x\\|_2$." }, answers: ["13"], hint: { fr: "$\\sqrt{16 + 9 + 144} = \\sqrt{169}$.", en: "$13$." }, solution: { fr: "$13$.", en: "$13$." } },
            { question: { fr: "Pour $x = (4, -3, 12) \\in \\mathbb{R}^3$, calculer $\\|x\\|_1$.", en: "For $x = (4, -3, 12) \\in \\mathbb{R}^3$, compute $\\|x\\|_1$." }, answers: ["19"], hint: { fr: "$4 + 3 + 12$.", en: "$19$." }, solution: { fr: "$19$.", en: "$19$." } },
            { question: { fr: "Pour $x = (4, -3, 12) \\in \\mathbb{R}^3$, calculer $\\|x\\|_{\\infty}$.", en: "For $x = (4, -3, 12) \\in \\mathbb{R}^3$, compute $\\|x\\|_{\\infty}$." }, answers: ["12"], hint: { fr: "$\\max(4, 3, 12)$.", en: "$12$." }, solution: { fr: "$12$.", en: "$12$." } },
            { question: { fr: "Dans $\\mathbb{R}^3$, meilleure constante $C$ telle que $\\|x\\|_1 \\le C \\|x\\|_{\\infty}$ ?", en: "In $\\mathbb{R}^3$, optimal constant $C$ such that $\\|x\\|_1 \\le C\\|x\\|_{\\infty}$?" }, answers: ["3"], hint: { fr: "Atteinte pour $x = (1, 1, 1)$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Norme d'opérateur de $u(x, y) = 3x - 5y$ de $(\\mathbb{R}^2, \\|\\cdot\\|_{\\infty})$ dans $\\mathbb{R}$ ?", en: "Operator norm of $u(x, y) = 3x - 5y$ from $(\\mathbb{R}^2, \\|\\cdot\\|_{\\infty})$ to $\\mathbb{R}$?" }, answers: ["8"], hint: { fr: "$|3| + |-5| = 8$, atteint en $(1, -1)$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
            { question: { fr: "Norme d'opérateur de $u(x, y) = 3x - 5y$ de $(\\mathbb{R}^2, \\|\\cdot\\|_1)$ dans $\\mathbb{R}$ ?", en: "Operator norm of $u(x, y) = 3x - 5y$ from $(\\mathbb{R}^2, \\|\\cdot\\|_1)$ to $\\mathbb{R}$?" }, answers: ["5"], hint: { fr: "$\\max(|3|, |-5|) = 5$, atteint en $(0, 1)$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Distance $\\|A - B\\|_{\\infty} = \\max_{i,j} |a_{ij} - b_{ij}|$ entre $A = \\begin{pmatrix} 1 & 4 \\\\ -2 & 3 \\end{pmatrix}$ et $B = \\begin{pmatrix} 3 & -1 \\\\ -2 & 5 \\end{pmatrix}$ ?", en: "Max-entry distance $\\|A - B\\|_{\\infty}$ between $A = \\begin{pmatrix} 1 & 4 \\\\ -2 & 3 \\end{pmatrix}$ and $B = \\begin{pmatrix} 3 & -1 \\\\ -2 & 5 \\end{pmatrix}$?" }, answers: ["5"], hint: { fr: "$\\max(|1-3|, |4-(-1)|, |-2+2|, |3-5|)$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Dans $(\\mathcal{C}([0, 1]), \\|\\cdot\\|_{\\infty})$, calculer $\\|f\\|_{\\infty}$ pour $f(t) = 3t - 7$.", en: "In $(\\mathcal{C}([0, 1]), \\|\\cdot\\|_{\\infty})$, compute $\\|f\\|_{\\infty}$ for $f(t) = 3t - 7$." }, answers: ["7"], hint: { fr: "$|f(0)| = 7$ et $|f(1)| = 4$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
            { question: { fr: "Dans un EVN, le complémentaire d'un fermé est-il toujours un ouvert ? (0 = non, 1 = oui)", en: "In any NVS, is the complement of a closed set always open? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "Définition même d'un fermé.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
            { question: { fr: "Dans $\\mathbb{R}^2$, le disque fermé $\\{(x, y) : x^2 + y^2 \\le 9\\}$ est-il compact ? (0 = non, 1 = oui)", en: "In $\\mathbb{R}^2$, is the closed disk $\\{x^2 + y^2 \\le 9\\}$ compact? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "Fermé et borné en dimension finie.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Pour $x = (0, 5, -12) \\in \\mathbb{R}^3$, calculer $\\|x\\|_2$.", en: "For $x = (0, 5, -12)$, compute $\\|x\\|_2$." }, answers: ["13"], hint: { fr: "$\\sqrt{25 + 144}$.", en: "$13$." }, solution: { fr: "$13$.", en: "$13$." } },
        { question: { fr: "Norme d'opérateur de $u(x, y) = 2x + 7y$ sur $(\\mathbb{R}^2, \\|\\cdot\\|_{\\infty})$ ?", en: "Operator norm of $u(x, y) = 2x + 7y$ on $(\\mathbb{R}^2, \\|\\cdot\\|_{\\infty})$?" }, answers: ["9"], hint: { fr: "$2 + 7$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
        { question: { fr: "Norme d'opérateur de $u(x, y) = 2x + 7y$ sur $(\\mathbb{R}^2, \\|\\cdot\\|_1)$ ?", en: "Operator norm of $u(x, y) = 2x + 7y$ on $(\\mathbb{R}^2, \\|\\cdot\\|_1)$?" }, answers: ["7"], hint: { fr: "$\\max(2, 7)$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
        { question: { fr: "Dans $\\mathbb{R}$, l'intervalle $[1, +\\infty[$ est-il compact ? (0 = non, 1 = oui)", en: "In $\\mathbb{R}$, is $[1, +\\infty)$ compact? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "Non borné.", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } },
        { question: { fr: "Maximum de $f(x, y) = 4x - y$ sur $[0, 2] \\times [1, 5]$ ?", en: "Maximum of $f(x, y) = 4x - y$ on $[0, 2] \\times [1, 5]$?" }, answers: ["7"], hint: { fr: "Atteint en $(2, 1)$ : $4(2) - 1$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } }
      ]
    }
  },

  {
    yearId: "psi",
    themeId: "psi-analyse",
    chapter: {
      id: "psi-series-fonctions",
      title: {
        fr: "Séries numériques et séries de fonctions",
        en: "Numerical Series & Series of Functions"
      },
      subtitle: {
        fr: "Critères de convergence, CVN, CVU, continuité et dérivation terme à terme",
        en: "Convergence tests, normal & uniform convergence, continuity & term-by-term differentiation"
      },
      sections: [
        {
          title: {
            fr: "1. Séries numériques, convergence normale/uniforme et théorèmes d'interversion",
            en: "1. Numerical Series, Normal/Uniform Convergence & Interchange Theorems"
          },
          content: {
            fr: "**Séries numériques :**\nOn s'appuie sur les séries de référence (géométrique $\\sum q^n$, Riemann $\\sum n^{-\\alpha}$ CV ssi $\\alpha > 1$, exponentielle $\\sum x^n/n!$), les équivalents à termes positifs, la convergence absolue ($\\sum |u_n|$ CV $\\implies \\sum u_n$ CV) et le critère spécial des séries alternées (CSSA).\n\n**Séries de fonctions $\\sum u_n$ sur un intervalle $I$ :**\n- **Convergence normale (CVN)** : $\\sum \\|u_n\\|_{\\infty, I} < +\\infty$. Elle entraîne la **convergence uniforme (CVU)** ($\\|R_N\\|_{\\infty, I} \\to 0$).\n- **Continuité** : si les $u_n$ sont continues et $\\sum u_n$ converge uniformément sur tout segment de $I$, alors $S = \\sum u_n$ est continue sur $I$.\n- **Intégration et dérivation** : sous CVU sur $[a, b]$, $\\int_a^b \\sum u_n = \\sum \\int_a^b u_n$. Si $\\sum u_n$ converge simplement et $\\sum u_n'$ converge uniformément sur tout segment, alors $S$ est $\\mathcal{C}^1$ et $S' = \\sum u_n'$.",
            en: "**Numerical series:**\nKey tools: geometric, Riemann ($\\alpha > 1$), and exponential series, positive-term equivalents, absolute convergence, and Leibniz's alternating series test.\n\n**Series of functions $\\sum u_n$ on $I$:**\n- **Normal convergence (CVN):** $\\sum \\|u_n\\|_{\\infty, I} < +\\infty$, which implies **uniform convergence (CVU)**.\n- **Continuity, integration, differentiation:** CVU on compact subintervals preserves continuity and allows term-by-term integration; CVU of $\\sum u_n'$ (with pointwise convergence of $\\sum u_n$) yields $S \\in \\mathcal{C}^1$ and $S' = \\sum u_n'$."
          },
          tip: {
            fr: "Pour étudier $\\sum u_n(x)$ sur $[0, +\\infty[$, si la CVN échoue près de $0$, teste la CVN sur $[a, +\\infty[$ pour tout $a > 0$ : cela suffit pour la régularité sur $]0, +\\infty[$ !",
            en: "When normal convergence of $\\sum u_n(x)$ fails near $0$ on $[0, +\\infty)$, check CVN on $[a, +\\infty)$ for every $a > 0$: that proves regularity on $(0, +\\infty)$!"
          },
          formula: "$$\\sum_{n=0}^{+\\infty} \\|u_n\\|_{\\infty, I} < +\\infty \\implies \\text{CVU} \\implies \\int_a^b \\sum u_n = \\sum \\int_a^b u_n$$",
          example: {
            problem: {
              fr: "Montrer que $S(x) = \\sum_{n=1}^{+\\infty} \\frac{e^{-nx}}{n^2}$ est continue sur $[0, +\\infty[$ et de classe $\\mathcal{C}^1$ sur $]0, +\\infty[$.",
              en: "Show that $S(x) = \\sum_{n=1}^{+\\infty} \\frac{e^{-nx}}{n^2}$ is continuous on $[0, +\\infty)$ and $\\mathcal{C}^1$ on $(0, +\\infty)$."
            },
            steps: [
              {
                title: { fr: "Continuité sur $[0, +\\infty[$ par CVN", en: "Continuity on $[0, +\\infty)$ via CVN" },
                detail: { fr: "Pour tout $x \\ge 0$, $|u_n(x)| \\le \\frac{1}{n^2}$ et $\\sum \\frac{1}{n^2}$ converge : il y a CVN sur $[0, +\\infty[$, donc $S$ est continue sur $[0, +\\infty[$.", en: "$\\|u_n\\|_{\\infty} = 1/n^2$ is summable $\\implies$ CVN $\\implies S$ is continuous on $[0, +\\infty)$." }
              },
              {
                title: { fr: "Dérivation sur $[a, +\\infty[$ ($a > 0$)", en: "Differentiation on $[a, +\\infty)$ ($a > 0$)" },
                detail: { fr: "$u_n'(x) = -\\frac{e^{-nx}}{n}$, donc sur $[a, +\\infty[$, $|u_n'(x)| \\le e^{-na}$ dont la série géométrique ($e^{-a} < 1$) converge.", en: "On $[a, +\\infty)$, $|u_n'(x)| \\le e^{-na}$, a convergent geometric series." }
              },
              {
                title: { fr: "Conclure sur $]0, +\\infty[$", en: "Conclude on $(0, +\\infty)$" },
                detail: { fr: "$\\sum u_n'$ converge normalement sur tout $[a, +\\infty[$ ($a > 0$), donc $S$ est $\\mathcal{C}^1$ sur $]0, +\\infty[$ et $S'(x) = -\\sum_{n=1}^{+\\infty} \\frac{e^{-nx}}{n}$.", en: "CVN on every $[a, +\\infty)$ implies $S \\in \\mathcal{C}^1((0, +\\infty))$." }
              }
            ],
            conclusion: {
              fr: "$S$ est continue sur $[0, +\\infty[$ et de classe $\\mathcal{C}^1$ sur $]0, +\\infty[$.",
              en: "$S$ is continuous on $[0, +\\infty)$ and $\\mathcal{C}^1$ on $(0, +\\infty)$."
            }
          },
          exercises: [
            { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\frac{2^n}{5^n}$ (fraction).", en: "Compute $\\sum_{n=0}^{+\\infty} (2/5)^n$ (fraction)." }, answers: ["5/3"], hint: { fr: "$\\frac{1}{1 - 2/5}$.", en: "$5/3$." }, solution: { fr: "$5/3$.", en: "$5/3$." } },
            { question: { fr: "Calculer $\\sum_{n=1}^{+\\infty} \\frac{4}{n(n+1)}$.", en: "Compute $\\sum_{n=1}^{+\\infty} \\frac{4}{n(n+1)}$." }, answers: ["4"], hint: { fr: "$4 \\times 1$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "La série $\\sum_{n \\ge 1} \\frac{\\sin n}{n^2}$ est-elle absolument convergente ? (0 = non, 1 = oui)", en: "Is $\\sum_{n \\ge 1} \\frac{\\sin n}{n^2}$ absolutely convergent? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "$\\left|\\frac{\\sin n}{n^2}\\right| \\le \\frac{1}{n^2}$.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
            { question: { fr: "Pour $u_n(x) = \\frac{e^{-nx}}{2^n}$ sur $[0, +\\infty[$, calculer $\\|u_n\\|_{\\infty}$ pour $n = 3$.", en: "For $u_n(x) = e^{-nx}/2^n$ on $[0, +\\infty)$, compute $\\|u_n\\|_{\\infty}$ at $n = 3$." }, answers: ["0.125", "1/8"], hint: { fr: "$1 / 2^3 = 1/8$.", en: "$0.125$." }, solution: { fr: "$1/8 = 0{,}125$.", en: "$0.125$." } },
            { question: { fr: "Pour $u_n(x) = \\frac{e^{-nx}}{2^n}$ sur $[0, +\\infty[$, calculer $\\sum_{n=0}^{+\\infty} \\|u_n\\|_{\\infty}$.", en: "For $u_n(x) = e^{-nx}/2^n$ on $[0, +\\infty)$, compute $\\sum_{n=0}^{+\\infty} \\|u_n\\|_{\\infty}$." }, answers: ["2"], hint: { fr: "$\\sum_{n=0}^{+\\infty} 2^{-n}$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Pour $f_n(x) = \\frac{x}{n + x}$ sur $[0, 1]$, calculer $\\lim_{n \\to +\\infty} \\|f_n\\|_{\\infty}$.", en: "For $f_n(x) = \\frac{x}{n+x}$ on $[0, 1]$, compute $\\lim_{n \\to +\\infty} \\|f_n\\|_{\\infty}$." }, answers: ["0"], hint: { fr: "$\\|f_n\\|_{\\infty} = \\frac{1}{n+1} \\to 0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Calculer $\\lim_{n \\to +\\infty} \\int_0^1 \\frac{n + x^2}{n}\\,dx$ par CVU sur $[0, 1]$.", en: "Compute $\\lim_{n \\to +\\infty} \\int_0^1 \\frac{n + x^2}{n}\\,dx$ via CVU on $[0, 1]$." }, answers: ["1"], hint: { fr: "Limite uniforme $= 1$, donc $\\int_0^1 1\\,dx = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Soit $S(x) = \\sum_{n=0}^{+\\infty} \\left(\\frac{x}{3}\\right)^n$ sur $]-3, 3[$. Calculer $S(1)$.", en: "Let $S(x) = \\sum_{n=0}^{+\\infty} (x/3)^n$ on $(-3, 3)$. Compute $S(1)$." }, answers: ["1.5", "3/2"], hint: { fr: "$\\frac{1}{1 - 1/3}$.", en: "$1.5$." }, solution: { fr: "$1{,}5$.", en: "$1.5$." } },
            { question: { fr: "Pour $S(x) = \\sum_{n=0}^{+\\infty} \\frac{x^n}{3^n}$, calculer $S'(0)$ (fraction).", en: "For $S(x) = \\sum_{n=0}^{+\\infty} x^n / 3^n$, compute $S'(0)$ (fraction)." }, answers: ["1/3"], hint: { fr: "Coefficient de $x^1$ : $1/3$.", en: "$1/3$." }, solution: { fr: "$1/3$.", en: "$1/3$." } },
            { question: { fr: "La série harmonique alternée $\\sum_{n=1}^{+\\infty} \\frac{(-1)^n}{n}$ converge-t-elle ? (0 = non, 1 = oui)", en: "Does the alternating harmonic series $\\sum_{n=1}^{+\\infty} (-1)^n / n$ converge? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "Critère spécial des séries alternées (CSSA).", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\left(\\frac{1}{5}\\right)^n$.", en: "Compute $\\sum_{n=0}^{+\\infty} (1/5)^n$." }, answers: ["1.25", "5/4"], hint: { fr: "$\\frac{1}{1 - 1/5} = 5/4$.", en: "$1.25$." }, solution: { fr: "$1{,}25$.", en: "$1.25$." } },
        { question: { fr: "Pour $u_n(x) = \\frac{\\sin(nx)}{5^n}$ sur $\\mathbb{R}$, calculer $\\sum_{n=1}^{+\\infty} \\|u_n\\|_{\\infty}$.", en: "For $u_n(x) = \\sin(nx)/5^n$, compute $\\sum_{n=1}^{+\\infty} \\|u_n\\|_{\\infty}$." }, answers: ["0.25", "1/4"], hint: { fr: "$\\frac{1/5}{1 - 1/5} = 1/4$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
        { question: { fr: "Calculer $\\lim_{n \\to +\\infty} \\int_0^2 \\frac{n x^2}{n + 3}\\,dx$ (fraction).", en: "Compute $\\lim_{n \\to +\\infty} \\int_0^2 \\frac{nx^2}{n+3}\\,dx$ (fraction)." }, answers: ["8/3"], hint: { fr: "$\\int_0^2 x^2\\,dx = 8/3$.", en: "$8/3$." }, solution: { fr: "$8/3$.", en: "$8/3$." } },
        { question: { fr: "La série $\\sum_{n \\ge 1} \\frac{1}{\\sqrt{n}}$ converge-t-elle ? (0 = non, 1 = oui)", en: "Does $\\sum_{n \\ge 1} 1/\\sqrt{n}$ converge? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "Riemann avec $\\alpha = 1/2 \\le 1$.", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } },
        { question: { fr: "Si $\\sum \\|u_n\\|_{\\infty, I} < +\\infty$, alors $\\sum u_n$ converge uniformément sur $I$ : vrai (1) ou faux (0) ?", en: "Does $\\sum \\|u_n\\|_{\\infty, I} < +\\infty$ imply uniform convergence on $I$? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "CVN $\\implies$ CVU.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } }
      ]
    }
  },

  {
    yearId: "psi",
    themeId: "psi-analyse",
    chapter: {
      id: "psi-integrales-param",
      title: {
        fr: "Intégrales généralisées et intégrales à paramètre",
        en: "Improper Integrals & Parametric Integrals"
      },
      subtitle: {
        fr: "Intégrabilité, critères de Riemann, TCD, continuité et dérivation sous le signe $\\int$",
        en: "Integrability, Riemann criteria, DCT, continuity & differentiation under $\\int$"
      },
      sections: [
        {
          title: {
            fr: "1. Intégrales généralisées, convergence dominée et intégrales à paramètre",
            en: "1. Improper Integrals, Dominated Convergence & Parametric Integrals"
          },
          content: {
            fr: "**Intégrales de référence et intégrabilité :**\n- En $+\\infty$ : $\\int_1^{+\\infty} \\frac{dt}{t^{\\alpha}}$ CV $\\iff \\alpha > 1$ ; $\\int_0^{+\\infty} e^{-\\lambda t}\\,dt = \\frac{1}{\\lambda}$ ($\\lambda > 0$) ; $\\int_0^{+\\infty} t^n e^{-t}\\,dt = n!$.\n- En $0^+$ : $\\int_0^1 \\frac{dt}{t^{\\alpha}}$ CV $\\iff \\alpha < 1$.\n- Une fonction continue par morceaux $f$ est **intégrable** sur $I$ ssi $\\int_I |f(t)|\\,dt < +\\infty$ (la convergence absolue entraîne la convergence).\n\n**Convergence dominée (TCD) :**\nSi $f_n \\to f$ simplement sur $I$ et $|f_n(t)| \\le \\varphi(t)$ avec $\\varphi$ intégrable sur $I$, alors $\\lim_{n \\to +\\infty} \\int_I f_n(t)\\,dt = \\int_I f(t)\\,dt$.\n\n**Intégrales à paramètre $F(x) = \\int_I f(x, t)\\,dt$ :**\nUne hypothèse de domination intégrable $|f(x, t)| \\le \\varphi(t)$ assure la **continuité** de $F$ ; une domination $|\\partial_x f(x, t)| \\le \\psi(t)$ sur tout segment assure que $F$ est $\\mathcal{C}^1$ avec $F'(x) = \\int_I \\frac{\\partial f}{\\partial x}(x, t)\\,dt$.",
            en: "**Reference integrals & integrability:**\n- At $+\\infty$: $\\int_1^{+\\infty} t^{-\\alpha}\\,dt$ converges iff $\\alpha > 1$; $\\int_0^{+\\infty} e^{-\\lambda t}\\,dt = 1/\\lambda$ ($\\lambda > 0$); $\\int_0^{+\\infty} t^n e^{-t}\\,dt = n!$.\n- At $0^+$: $\\int_0^1 t^{-\\alpha}\\,dt$ converges iff $\\alpha < 1$.\n\n**Dominated Convergence & Parametric Integrals:**\nDominating $|f_n(t)| \\le \\varphi(t) \\in L^1(I)$ lets limits pass inside $\\int_I$. Dominating $|f(x,t)| \\le \\varphi(t)$ gives continuity of $F(x) = \\int_I f(x,t)\\,dt$, and dominating $|\\partial_x f(x,t)| \\le \\psi(t)$ gives $F'(x) = \\int_I \\partial_x f(x,t)\\,dt$."
          },
          tip: {
            fr: "Ne confonds jamais les deux bornes de Riemann : en $0^+$ il faut $\\alpha < 1$, tandis qu'en $+\\infty$ il faut $\\alpha > 1$ !",
            en: "Never mix up the two Riemann bounds: near $0^+$ you need $\\alpha < 1$, while near $+\\infty$ you need $\\alpha > 1$!"
          },
          formula: "$$\\int_0^1 \\frac{dt}{t^{\\alpha}} \\text{ CV} \\iff \\alpha < 1 \\quad ; \\quad \\int_1^{+\\infty} \\frac{dt}{t^{\\alpha}} \\text{ CV} \\iff \\alpha > 1$$",
          example: {
            problem: {
              fr: "Calculer $\\lim_{n \\to +\\infty} I_n$ où $I_n = \\int_0^{+\\infty} \\frac{e^{-t}}{1 + t^2/n}\\,dt$.",
              en: "Compute $\\lim_{n \\to +\\infty} I_n$ where $I_n = \\int_0^{+\\infty} \\frac{e^{-t}}{1 + t^2/n}\\,dt$."
            },
            steps: [
              {
                title: { fr: "Identifier la limite simple", en: "Find the pointwise limit" },
                detail: { fr: "Pour chaque $t \\ge 0$ fixé, $f_n(t) = \\frac{e^{-t}}{1 + t^2/n} \\xrightarrow[n \\to +\\infty]{} e^{-t}$, fonction continue sur $[0, +\\infty[$.", en: "For each $t \\ge 0$, $f_n(t) \\to e^{-t}$." }
              },
              {
                title: { fr: "Trouver une fonction dominante intégrable", en: "Exhibit an integrable dominating function" },
                detail: { fr: "Comme $1 + t^2/n \\ge 1$, on a $|f_n(t)| \\le e^{-t} = \\varphi(t)$ pour tout $n \\ge 1$, et $\\varphi$ est intégrable sur $[0, +\\infty[$.", en: "$|f_n(t)| \\le e^{-t}$, which is integrable on $[0, +\\infty)$." }
              },
              {
                title: { fr: "Conclure par le TCD", en: "Conclude by DCT" },
                detail: { fr: "$\\lim_{n \\to +\\infty} I_n = \\int_0^{+\\infty} e^{-t}\\,dt = [-e^{-t}]_0^{+\\infty} = 1$.", en: "$\\lim I_n = \\int_0^{+\\infty} e^{-t}\\,dt = 1$." }
              }
            ],
            conclusion: {
              fr: "Par le théorème de convergence dominée, $\\lim_{n \\to +\\infty} I_n = 1$.",
              en: "By the Dominated Convergence Theorem, $\\lim_{n \\to +\\infty} I_n = 1$."
            }
          },
          exercises: [
            { question: { fr: "Calculer $\\int_0^{+\\infty} e^{-4t}\\,dt$.", en: "Compute $\\int_0^{+\\infty} e^{-4t}\\,dt$." }, answers: ["0.25", "1/4"], hint: { fr: "$1 / 4$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
            { question: { fr: "Calculer $\\int_1^{+\\infty} \\frac{dt}{t^4}$ (fraction).", en: "Compute $\\int_1^{+\\infty} t^{-4}\\,dt$ (fraction)." }, answers: ["1/3"], hint: { fr: "$\\left[-\\frac{1}{3t^3}\\right]_1^{+\\infty}$.", en: "$1/3$." }, solution: { fr: "$1/3$.", en: "$1/3$." } },
            { question: { fr: "Calculer $\\int_0^1 \\frac{dt}{t^{2/3}}$.", en: "Compute $\\int_0^1 t^{-2/3}\\,dt$." }, answers: ["3"], hint: { fr: "$[3 t^{1/3}]_0^1$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "L'intégrale $\\int_1^{+\\infty} \\frac{dt}{t}$ converge-t-elle ? (0 = non, 1 = oui)", en: "Does $\\int_1^{+\\infty} dt/t$ converge? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "$\\alpha = 1 \\le 1$ en $+\\infty$.", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } },
            { question: { fr: "L'intégrale $\\int_0^1 \\frac{dt}{t^{1/3}}$ converge-t-elle ? (0 = non, 1 = oui)", en: "Does $\\int_0^1 t^{-1/3}\\,dt$ converge? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "$\\alpha = 1/3 < 1$ en $0^+$.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
            { question: { fr: "Calculer $\\int_0^{+\\infty} t e^{-t}\\,dt$.", en: "Compute $\\int_0^{+\\infty} t e^{-t}\\,dt$." }, answers: ["1"], hint: { fr: "$\\Gamma(2) = 1!$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Calculer $\\int_0^{+\\infty} t e^{-2t}\\,dt$.", en: "Compute $\\int_0^{+\\infty} t e^{-2t}\\,dt$." }, answers: ["0.25", "1/4"], hint: { fr: "$\\frac{1}{\\lambda^2}$ pour $\\lambda = 2$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
            { question: { fr: "Par le TCD, calculer $\\lim_{n \\to +\\infty} \\int_0^{+\\infty} \\frac{3 e^{-t}}{1 + t/n}\\,dt$.", en: "By DCT, compute $\\lim_{n \\to +\\infty} \\int_0^{+\\infty} \\frac{3 e^{-t}}{1 + t/n}\\,dt$." }, answers: ["3"], hint: { fr: "$\\int_0^{+\\infty} 3 e^{-t}\\,dt$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Soit $F(x) = \\int_0^1 e^{xt}\\,dt$. Par dérivation sous $\\int$, calculer $F'(0)$.", en: "Let $F(x) = \\int_0^1 e^{xt}\\,dt$. Compute $F'(0)$ by differentiating under $\\int$." }, answers: ["0.5", "1/2"], hint: { fr: "$F'(0) = \\int_0^1 t\\,dt = 1/2$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "Soit $G(x) = \\int_0^{+\\infty} \\frac{e^{-xt}}{1 + t}\\,dt$ ($x > 0$). Calculer $\\lim_{x \\to +\\infty} G(x)$ par le TCD.", en: "Let $G(x) = \\int_0^{+\\infty} \\frac{e^{-xt}}{1+t}\\,dt$. Compute $\\lim_{x \\to +\\infty} G(x)$ via DCT." }, answers: ["0"], hint: { fr: "Domination sur $[1, +\\infty[$ par $e^{-t}$ et limite simple nulle.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Calculer $\\int_0^{+\\infty} 6 e^{-3t}\\,dt$.", en: "Compute $\\int_0^{+\\infty} 6 e^{-3t}\\,dt$." }, answers: ["2"], hint: { fr: "$6 / 3$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "Calculer $\\int_0^1 \\frac{dt}{t^{3/4}}$.", en: "Compute $\\int_0^1 t^{-3/4}\\,dt$." }, answers: ["4"], hint: { fr: "$[4 t^{1/4}]_0^1$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
        { question: { fr: "Calculer $\\int_1^{+\\infty} \\frac{2\\,dt}{t^3}$.", en: "Compute $\\int_1^{+\\infty} 2 t^{-3}\\,dt$." }, answers: ["1"], hint: { fr: "$2 \\times \\frac{1}{2}$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Soit $F(x) = \\int_0^2 t e^{xt}\\,dt$. Calculer $F'(0)$ (fraction).", en: "Let $F(x) = \\int_0^2 t e^{xt}\\,dt$. Compute $F'(0)$ (fraction)." }, answers: ["8/3"], hint: { fr: "$\\int_0^2 t^2\\,dt = 8/3$.", en: "$8/3$." }, solution: { fr: "$8/3$.", en: "$8/3$." } },
        { question: { fr: "L'intégrale gaussienne $\\int_0^{+\\infty} e^{-t^2}\\,dt$ converge-t-elle ? (0 = non, 1 = oui)", en: "Does the Gaussian integral $\\int_0^{+\\infty} e^{-t^2}\\,dt$ converge? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "$e^{-t^2} \\le e^{-t}$ pour $t \\ge 1$.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } }
      ]
    }
  },

  {
    yearId: "psi",
    themeId: "psi-analyse",
    chapter: {
      id: "psi-calcul-diff",
      title: {
        fr: "Calcul différentiel (fonctions de plusieurs variables et extrema)",
        en: "Differential Calculus (Multivariable Functions & Extrema)"
      },
      subtitle: {
        fr: "Gradient, matrice jacobienne, règle de la chaîne, Schwarz, Taylor ordre 2 et extrema",
        en: "Gradient, Jacobian matrix, chain rule, Schwarz, 2nd-order Taylor & extrema"
      },
      sections: [
        {
          title: {
            fr: "1. Différentielle, jacobienne, règle de la chaîne et optimisation",
            en: "1. Differential, Jacobian, Chain Rule & Optimization"
          },
          content: {
            fr: "**Différentielle, gradient et matrice jacobienne :**\nUne fonction $f : U \\subset \\mathbb{R}^n \\to \\mathbb{R}$ de classe $\\mathcal{C}^1$ vérifie $f(a + h) = f(a) + \\langle \\nabla f(a), h \\rangle + o(\\|h\\|)$. Pour $g : U \\subset \\mathbb{R}^n \\to \\mathbb{R}^p$, la différentielle est représentée par la **matrice jacobienne** $J_g(a) = \\left(\\frac{\\partial g_i}{\\partial x_j}(a)\\right)$. En coordonnées polaires $g(r, \\theta) = (r\\cos\\theta, r\\sin\\theta)$, $\\det J_g(r, \\theta) = r$.\n\n**Règle de la chaîne et Schwarz :**\n$J_{f \\circ g}(a) = J_f(g(a)) \\cdot J_g(a)$. Pour $f \\in \\mathcal{C}^2$, le **théorème de Schwarz** assure la symétrie de la matrice hessienne $H_f(a)$.\n\n**Extrema d'une fonction $\\mathcal{C}^2$ sur un ouvert $U$ :**\nCondition nécessaire : $\\nabla f(a) = 0$ (point critique). Développement de Taylor-Young à l'ordre 2 : $f(a + h) = f(a) + \\frac{1}{2} \\langle H_f(a)h, h \\rangle + o(\\|h\\|^2)$. Si $H_f(a)$ a toutes ses valeurs propres $> 0$ (en dim 2 : $rt - s^2 > 0$ et $r > 0$), $a$ est un **minimum local strict** ; si toutes $< 0$, c'est un **maximum local strict**.",
            en: "**Differential, gradient & Jacobian:**\nFor $f \\in \\mathcal{C}^1(U, \\mathbb{R})$, $f(a + h) = f(a) + \\langle \\nabla f(a), h \\rangle + o(\\|h\\|)$. For $g : \\mathbb{R}^n \\to \\mathbb{R}^p$, the Jacobian is $J_g(a) = (\\partial g_i / \\partial x_j)$. For polar coordinates, $\\det J_g(r, \\theta) = r$.\n\n**Chain rule & Schwarz:**\n$J_{f \\circ g}(a) = J_f(g(a)) J_g(a)$, and $H_f(a)$ is symmetric for $f \\in \\mathcal{C}^2$.\n\n**Extrema via Hessian:**\nAt a critical point ($\\nabla f(a) = 0$), $f(a + h) = f(a) + \\frac{1}{2}\\langle H_f(a)h, h \\rangle + o(\\|h\\|^2)$. Positive-definite $H_f(a)$ gives a strict local minimum; negative-definite gives a strict local maximum."
          },
          tip: {
            fr: "Les vecteurs $\\nabla f(a)$ sont toujours **orthogonaux aux lignes de niveau** $f(x, y) = c$ : c'est un outil géométrique redoutable en physique et en maths !",
            en: "The gradient $\\nabla f(a)$ is always **orthogonal to the level set** $f(x, y) = c$: a key geometric insight in both math and physics!"
          },
          formula: "$$f(a + h) = f(a) + \\langle \\nabla f(a), h \\rangle + \\frac{1}{2}\\langle H_f(a)h, h \\rangle + o(\\|h\\|^2)$$",
          example: {
            problem: {
              fr: "Déterminer le minimum global de $f(x, y) = x^2 + 2y^2 - 4x + 8y + 15$ sur $\\mathbb{R}^2$.",
              en: "Find the global minimum of $f(x, y) = x^2 + 2y^2 - 4x + 8y + 15$ on $\\mathbb{R}^2$."
            },
            steps: [
              {
                title: { fr: "Rechercher les points critiques", en: "Find critical points" },
                detail: { fr: "$\\frac{\\partial f}{\\partial x} = 2x - 4 = 0 \\implies x = 2$ ; $\\frac{\\partial f}{\\partial y} = 4y + 8 = 0 \\implies y = -2$.", en: "$\\nabla f = (2x - 4, 4y + 8) = 0 \\iff (x, y) = (2, -2)$." }
              },
              {
                title: { fr: "Étudier la hessienne (ou compléter les carrés)", en: "Check Hessian (or complete squares)" },
                detail: { fr: "$H_f = \\begin{pmatrix} 2 & 0 \\\\ 0 & 4 \\end{pmatrix}$ : $rt - s^2 = 8 > 0$ et $r = 2 > 0$. De plus $f(x, y) = (x - 2)^2 + 2(y + 2)^2 + 3 \\ge 3$.", en: "$H_f = \\text{diag}(2, 4)$ is positive definite, and $f(x, y) = (x - 2)^2 + 2(y + 2)^2 + 3 \\ge 3$." }
              }
            ],
            conclusion: {
              fr: "Le minimum global vaut $3$, atteint uniquement en $(2, -2)$.",
              en: "The global minimum is $3$, attained uniquely at $(2, -2)$."
            }
          },
          exercises: [
            { question: { fr: "Pour $f(x, y) = 2x^3 - xy + 4y^2$, calculer $\\frac{\\partial f}{\\partial x}(1, 3)$.", en: "For $f(x, y) = 2x^3 - xy + 4y^2$, compute $\\frac{\\partial f}{\\partial x}(1, 3)$." }, answers: ["3"], hint: { fr: "$6x^2 - y$ en $(1, 3)$.", en: "$6 - 3 = 3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Pour $f(x, y) = 2x^3 - xy + 4y^2$, calculer $\\frac{\\partial f}{\\partial y}(1, 3)$.", en: "For $f(x, y) = 2x^3 - xy + 4y^2$, compute $\\frac{\\partial f}{\\partial y}(1, 3)$." }, answers: ["23"], hint: { fr: "$-x + 8y$ en $(1, 3)$.", en: "$-1 + 24 = 23$." }, solution: { fr: "$23$.", en: "$23$." } },
            { question: { fr: "Minimum global de $f(x, y) = x^2 + 2y^2 - 4x + 8y + 15$ sur $\\mathbb{R}^2$ ?", en: "Global minimum of $f(x, y) = x^2 + 2y^2 - 4x + 8y + 15$ on $\\mathbb{R}^2$?" }, answers: ["3"], hint: { fr: "$(x - 2)^2 + 2(y + 2)^2 + 3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Pour $f(x, y) = x^2 - 2xy + 5y^2$, calculer $\\det H_f(0, 0)$.", en: "For $f(x, y) = x^2 - 2xy + 5y^2$, compute $\\det H_f(0, 0)$." }, answers: ["16"], hint: { fr: "$r = 2, s = -2, t = 10 \\implies 20 - 4$.", en: "$16$." }, solution: { fr: "$16$.", en: "$16$." } },
            { question: { fr: "Pour $f(x, y) = x^2 - 2xy + 5y^2$, $(0, 0)$ est-il un minimum local strict ? (0 = non, 1 = oui)", en: "For $f(x, y) = x^2 - 2xy + 5y^2$, is $(0, 0)$ a strict local minimum? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "$rt - s^2 = 16 > 0$ et $r = 2 > 0$.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
            { question: { fr: "Pour $f(x, y) = xy$, calculer $\\det H_f(0, 0)$.", en: "For $f(x, y) = xy$, compute $\\det H_f(0, 0)$." }, answers: ["-1"], hint: { fr: "$r = 0, s = 1, t = 0 \\implies 0 - 1$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } },
            { question: { fr: "Si $f(x, y) = x^2 + 3y$ et $\\gamma(t) = (2t, t^2)$, calculer $(f \\circ \\gamma)'(1)$.", en: "If $f(x, y) = x^2 + 3y$ and $\\gamma(t) = (2t, t^2)$, compute $(f \\circ \\gamma)'(1)$." }, answers: ["14"], hint: { fr: "$(7t^2)' = 14t$ en $t = 1$.", en: "$14$." }, solution: { fr: "$14$.", en: "$14$." } },
            { question: { fr: "Pour $f(x, y, z) = x^2 + y^2 + z^2$, calculer $df(1, 2, 3) \\cdot (1, 1, -1)$.", en: "For $f(x, y, z) = x^2 + y^2 + z^2$, compute $df(1, 2, 3) \\cdot (1, 1, -1)$." }, answers: ["0"], hint: { fr: "$\\langle (2, 4, 6), (1, 1, -1) \\rangle = 2 + 4 - 6$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Pour $f(x, y) = 5x^2 y^2$, calculer $\\frac{\\partial^2 f}{\\partial x \\partial y}(1, 2)$.", en: "For $f(x, y) = 5x^2 y^2$, compute $\\frac{\\partial^2 f}{\\partial x \\partial y}(1, 2)$." }, answers: ["40"], hint: { fr: "$20xy$ en $(1, 2)$.", en: "$40$." }, solution: { fr: "$40$.", en: "$40$." } },
            { question: { fr: "Pour le passage en polaires $g(r, \\theta) = (r\\cos\\theta, r\\sin\\theta)$, que vaut $\\det J_g(5, \\theta)$ ?", en: "For polar coordinates $g(r, \\theta) = (r\\cos\\theta, r\\sin\\theta)$, what is $\\det J_g(5, \\theta)$?" }, answers: ["5"], hint: { fr: "$\\det J_g(r, \\theta) = r$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Pour $f(x, y) = x^2 y + 3y^2$, calculer $\\frac{\\partial f}{\\partial y}(2, 1)$.", en: "For $f(x, y) = x^2 y + 3y^2$, compute $\\frac{\\partial f}{\\partial y}(2, 1)$." }, answers: ["10"], hint: { fr: "$x^2 + 6y$ en $(2, 1)$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } },
        { question: { fr: "Pour $f(x, y) = x^2 + 4y^2 - 2x - 16y + 20$, abscisse $x_0$ du point critique ?", en: "For $f(x, y) = x^2 + 4y^2 - 2x - 16y + 20$, $x$-coordinate of the critical point?" }, answers: ["1"], hint: { fr: "$2x - 2 = 0$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Pour $f(x, y) = -x^2 - 3y^2$, calculer $\\det H_f(0, 0)$.", en: "For $f(x, y) = -x^2 - 3y^2$, compute $\\det H_f(0, 0)$." }, answers: ["12"], hint: { fr: "$(-2)(-6) = 12$.", en: "$12$." }, solution: { fr: "$12$.", en: "$12$." } },
        { question: { fr: "Pour $f(x, y) = -x^2 - 3y^2$, $(0, 0)$ est-il un maximum local strict ? (0 = non, 1 = oui)", en: "For $f(x, y) = -x^2 - 3y^2$, is $(0, 0)$ a strict local maximum? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "$rt - s^2 = 12 > 0$ et $r = -2 < 0$.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
        { question: { fr: "Si $f(x, y) = 2x + y^2$ et $\\gamma(t) = (t^3, 2t)$, calculer $(f \\circ \\gamma)'(1)$.", en: "If $f(x, y) = 2x + y^2$ and $\\gamma(t) = (t^3, 2t)$, compute $(f \\circ \\gamma)'(1)$." }, answers: ["14"], hint: { fr: "$(2t^3 + 4t^2)' = 6t^2 + 8t$ en $t = 1$.", en: "$14$." }, solution: { fr: "$14$.", en: "$14$." } }
      ]
    }
  },

  {
    yearId: "psi",
    themeId: "psi-analyse",
    chapter: {
      id: "psi-proba-discretes",
      title: {
        fr: "Probabilités discrètes infinies et fonctions génératrices",
        en: "Discrete Infinite Probability & Generating Functions"
      },
      subtitle: {
        fr: "Lois géométrique et de Poisson, espérance, variance, Markov, Bienaymé-Tchebychev et $G_X(t)$",
        en: "Geometric & Poisson laws, expectation, variance, Markov, Chebyshev & PGF $G_X(t)$"
      },
      sections: [
        {
          title: {
            fr: "1. Variables aléatoires discrètes, lois usuelles, inégalités et $G_X(t)$",
            en: "1. Discrete Random Variables, Classical Laws, Concentration Bounds & $G_X(t)$"
          },
          content: {
            fr: "**Lois discrètes infinies incontournables :**\n- **Loi géométrique** $X \\sim \\mathcal{G}(p)$ sur $\\mathbb{N}^*$ (rang du 1er succès) : $P(X = k) = p(1 - p)^{k-1}$, $P(X > k) = (1 - p)^k$, $\\mathbb{E}[X] = \\frac{1}{p}$, $V(X) = \\frac{1 - p}{p^2}$. Elle est **sans mémoire** : $P(X > n + k \\mid X > n) = P(X > k)$.\n- **Loi de Poisson** $X \\sim \\mathcal{P}(\\lambda)$ sur $\\mathbb{N}$ : $P(X = k) = e^{-\\lambda} \\frac{\\lambda^k}{k!}$, $\\mathbb{E}[X] = V(X) = \\lambda$.\n\n**Moments et inégalités de concentration :**\n$V(X) = \\mathbb{E}[X^2] - (\\mathbb{E}[X])^2$, $V(aX + b) = a^2 V(X)$, et si $X \\perp Y$, $V(X + Y) = V(X) + V(Y)$.\n- **Markov** ($X \\ge 0$) : $P(X \\ge a) \\le \\frac{\\mathbb{E}[X]}{a}$.\n- **Bienaymé-Tchebychev** : $P(|X - \\mathbb{E}[X]| \\ge \\varepsilon) \\le \\frac{V(X)}{\\varepsilon^2}$ (implique la loi faible des grands nombres).\n\n**Fonctions génératrices :**\nPour $X(\\Omega) \\subset \\mathbb{N}$, $G_X(t) = \\mathbb{E}[t^X] = \\sum_{n=0}^{+\\infty} P(X=n)t^n$ caractérise la loi de $X$, vérifie $G_X(1) = 1$, $G_X'(1) = \\mathbb{E}[X]$, et $G_{X+Y} = G_X G_Y$ si $X \\perp Y$.",
            en: "**Key infinite discrete laws:**\n- **Geometric** $X \\sim \\mathcal{G}(p)$ on $\\mathbb{N}^*$: $P(X > k) = (1 - p)^k$, $\\mathbb{E}[X] = 1/p$, $V(X) = (1-p)/p^2$, memoryless property $P(X > n+k \\mid X > n) = P(X > k)$.\n- **Poisson** $X \\sim \\mathcal{P}(\\lambda)$ on $\\mathbb{N}$: $\\mathbb{E}[X] = V(X) = \\lambda$.\n\n**Moments, bounds & generating functions:**\n$V(X) = \\mathbb{E}[X^2] - \\mathbb{E}[X]^2$, $V(aX + b) = a^2 V(X)$. Markov ($P(X \\ge a) \\le \\mathbb{E}[X]/a$) and Chebyshev ($P(|X - \\mathbb{E}[X]| \\ge \\varepsilon) \\le V(X)/\\varepsilon^2$). The PGF $G_X(t) = \\sum P(X=n)t^n$ satisfies $G_X(1) = 1$, $G_X'(1) = \\mathbb{E}[X]$, and $G_{X+Y} = G_X G_Y$ for independent $X, Y$."
          },
          tip: {
            fr: "Pour calculer $V(X)$ à partir de $G_X(t)$, utilise la formule $V(X) = G_X''(1) + G_X'(1) - (G_X'(1))^2$ car $G_X''(1) = \\mathbb{E}[X(X - 1)]$ !",
            en: "To get $V(X)$ from $G_X(t)$, use $V(X) = G_X''(1) + G_X'(1) - (G_X'(1))^2$, since $G_X''(1) = \\mathbb{E}[X(X - 1)]$!"
          },
          formula: "$$G_X(t) = \\mathbb{E}[t^X] \\quad ; \\quad P(|X - \\mathbb{E}[X]| \\ge \\varepsilon) \\le \\frac{V(X)}{\\varepsilon^2}$$",
          example: {
            problem: {
              fr: "Calculer la fonction génératrice $G_X(t)$ d'une variable aléatoire $X \\sim \\mathcal{G}(p)$ ($0 < p < 1$) et en déduire $\\mathbb{E}[X]$.",
              en: "Compute the generating function $G_X(t)$ of $X \\sim \\mathcal{G}(p)$ ($0 < p < 1$) and deduce $\\mathbb{E}[X]$."
            },
            steps: [
              {
                title: { fr: "Sommer la série géométrique", en: "Sum the geometric series" },
                detail: { fr: "Pour $|t| < \\frac{1}{1 - p}$, $G_X(t) = \\sum_{k=1}^{+\\infty} p(1 - p)^{k-1} t^k = pt \\sum_{j=0}^{+\\infty} ((1 - p)t)^j = \\frac{pt}{1 - (1 - p)t}$.", en: "$G_X(t) = \\frac{pt}{1 - (1-p)t}$ for $|t| < (1-p)^{-1}$." }
              },
              {
                title: { fr: "Dériver et évaluer en $t = 1$", en: "Differentiate and evaluate at $t = 1$" },
                detail: { fr: "$G_X'(t) = \\frac{p(1 - (1-p)t) + pt(1-p)}{(1 - (1-p)t)^2} = \\frac{p}{(1 - (1-p)t)^2}$, d'où $\\mathbb{E}[X] = G_X'(1) = \\frac{p}{p^2} = \\frac{1}{p}$.", en: "$G_X'(t) = \\frac{p}{(1-(1-p)t)^2}$, so $\\mathbb{E}[X] = G_X'(1) = \\frac{1}{p}$." }
              }
            ],
            conclusion: {
              fr: "$G_X(t) = \\frac{pt}{1 - (1 - p)t}$ et $\\mathbb{E}[X] = \\frac{1}{p}$.",
              en: "$G_X(t) = \\frac{pt}{1 - (1-p)t}$ and $\\mathbb{E}[X] = \\frac{1}{p}$."
            }
          },
          exercises: [
            { question: { fr: "Si $X \\sim \\mathcal{G}(1/3)$ sur $\\mathbb{N}^*$, calculer $\\mathbb{E}[X]$.", en: "If $X \\sim \\mathcal{G}(1/3)$ on $\\mathbb{N}^*$, compute $\\mathbb{E}[X]$." }, answers: ["3"], hint: { fr: "$1 / (1/3)$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Si $X \\sim \\mathcal{G}(1/2)$ sur $\\mathbb{N}^*$, calculer $V(X)$.", en: "If $X \\sim \\mathcal{G}(1/2)$ on $\\mathbb{N}^*$, compute $V(X)$." }, answers: ["2"], hint: { fr: "$\\frac{1 - 1/2}{(1/2)^2} = \\frac{1/2}{1/4}$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Si $X \\sim \\mathcal{G}(1/2)$, calculer $P(X > 5 \\mid X > 3)$ (sans mémoire).", en: "If $X \\sim \\mathcal{G}(1/2)$, compute $P(X > 5 \\mid X > 3)$." }, answers: ["0.25", "1/4"], hint: { fr: "$P(X > 2) = (1/2)^2$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
            { question: { fr: "Si $X \\sim \\mathcal{P}(6)$, calculer $\\mathbb{E}[X]$.", en: "If $X \\sim \\mathcal{P}(6)$, compute $\\mathbb{E}[X]$." }, answers: ["6"], hint: { fr: "$\\mathbb{E}[X] = \\lambda$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Si $X \\sim \\mathcal{P}(2)$, calculer $\\mathbb{E}[X^2]$.", en: "If $X \\sim \\mathcal{P}(2)$, compute $\\mathbb{E}[X^2]$." }, answers: ["6"], hint: { fr: "$V(X) + (\\mathbb{E}[X])^2 = 2 + 4$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Si $X \\sim \\mathcal{P}(3)$ et $Y \\sim \\mathcal{P}(4)$ sont indépendantes, calculer $V(X + Y)$.", en: "If $X \\sim \\mathcal{P}(3)$ and $Y \\sim \\mathcal{P}(4)$ are independent, compute $V(X + Y)$." }, answers: ["7"], hint: { fr: "$V(X) + V(Y) = 3 + 4$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
            { question: { fr: "Si $G_X(t) = \\frac{1 + 3t}{4}$, calculer $\\mathbb{E}[X]$.", en: "If $G_X(t) = (1 + 3t)/4$, compute $\\mathbb{E}[X]$." }, answers: ["0.75", "3/4"], hint: { fr: "$G_X'(1) = 3/4$.", en: "$0.75$." }, solution: { fr: "$0{,}75$.", en: "$0.75$." } },
            { question: { fr: "Si $G_X(t) = e^{5(t - 1)}$, calculer $V(X)$.", en: "If $G_X(t) = e^{5(t - 1)}$, compute $V(X)$." }, answers: ["5"], hint: { fr: "On reconnaît $X \\sim \\mathcal{P}(5)$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Si $X \\ge 0$ et $\\mathbb{E}[X] = 2$, majorant de $P(X \\ge 10)$ par Markov ?", en: "If $X \\ge 0$ and $\\mathbb{E}[X] = 2$, Markov bound on $P(X \\ge 10)$?" }, answers: ["0.2", "1/5"], hint: { fr: "$2 / 10$.", en: "$0.2$." }, solution: { fr: "$0{,}2$.", en: "$0.2$." } },
            { question: { fr: "Si $V(X) = 9$, majorant de $P(|X - \\mathbb{E}[X]| \\ge 6)$ par Bienaymé-Tchebychev ?", en: "If $V(X) = 9$, Chebyshev bound on $P(|X - \\mathbb{E}[X]| \\ge 6)$?" }, answers: ["0.25", "1/4"], hint: { fr: "$9 / 6^2 = 9 / 36$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Si $X \\sim \\mathcal{G}(1/6)$, calculer $\\mathbb{E}[X]$.", en: "If $X \\sim \\mathcal{G}(1/6)$, compute $\\mathbb{E}[X]$." }, answers: ["6"], hint: { fr: "$1 / (1/6)$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
        { question: { fr: "Si $X \\sim \\mathcal{P}(3)$, calculer $\\mathbb{E}[X^2]$.", en: "If $X \\sim \\mathcal{P}(3)$, compute $\\mathbb{E}[X^2]$." }, answers: ["12"], hint: { fr: "$3 + 3^2$.", en: "$12$." }, solution: { fr: "$12$.", en: "$12$." } },
        { question: { fr: "Si $G_X(t) = \\left(\\frac{1 + t}{2}\\right)^8$, calculer $\\mathbb{E}[X]$.", en: "If $G_X(t) = ((1+t)/2)^8$, compute $\\mathbb{E}[X]$." }, answers: ["4"], hint: { fr: "$G_X'(1) = 8 \\times \\frac{1}{2}$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
        { question: { fr: "Si $X \\sim \\mathcal{G}(1/3)$, calculer $P(X > 4 \\mid X > 3)$ (fraction).", en: "If $X \\sim \\mathcal{G}(1/3)$, compute $P(X > 4 \\mid X > 3)$ (fraction)." }, answers: ["2/3"], hint: { fr: "$P(X > 1) = 1 - 1/3$.", en: "$2/3$." }, solution: { fr: "$2/3$.", en: "$2/3$." } },
        { question: { fr: "Si $V(X) = 2$ et $Y = 3X + 5$, calculer $V(Y)$.", en: "If $V(X) = 2$ and $Y = 3X + 5$, compute $V(Y)$." }, answers: ["18"], hint: { fr: "$3^2 V(X) = 9 \\times 2$.", en: "$18$." }, solution: { fr: "$18$.", en: "$18$." } }
      ]
    }
  },

  {
    yearId: "psi",
    themeId: "psi-euclidiens",
    chapter: {
      id: "psi-symetriques",
      title: {
        fr: "Endomorphismes symétriques et réduction orthogonale",
        en: "Symmetric Endomorphisms & Orthogonal Reduction"
      },
      subtitle: {
        fr: "Théorème spectral, $A = P D P^T$, matrices symétriques positives et quotient de Rayleigh",
        en: "Spectral theorem, $A = P D P^T$, positive-definite matrices & Rayleigh quotient"
      },
      sections: [
        {
          title: {
            fr: "1. Théorème spectral, matrices symétriques positives et quotient de Rayleigh",
            en: "1. Spectral Theorem, Positive Symmetric Matrices & Rayleigh Quotient"
          },
          content: {
            fr: "**Endomorphismes symétriques et théorème spectral :**\nDans un espace euclidien $E$, un endomorphisme $u$ est **symétrique** (autoadjoint) ssi $\\forall x, y \\in E, \\langle u(x), y \\rangle = \\langle x, u(y) \\rangle$ (sa matrice dans toute BON vérifie $A^T = A$). Deux sous-espaces propres associés à des valeurs propres distinctes sont **orthogonaux**.\n- **Théorème spectral** : tout endomorphisme symétrique est diagonalisable dans une **base orthonormée** ; pour toute matrice $A \\in \\mathcal{S}_n(\\mathbb{R})$, il existe $P \\in O_n(\\mathbb{R})$ ($P^{-1} = P^T$) et $D$ diagonale réelle telles que **$A = P D P^T$**.\n\n**Matrices symétriques positives ($\\mathcal{S}_n^+(\\mathbb{R})$) et définies positives ($\\mathcal{S}_n^{++}(\\mathbb{R})$) :**\n- $A \\in \\mathcal{S}_n^+(\\mathbb{R}) \\iff \\forall x, \\langle Ax, x \\rangle \\ge 0 \\iff \\text{Sp}(A) \\subset [0, +\\infty[$ (admet une unique racine carrée $S \\in \\mathcal{S}_n^+(\\mathbb{R})$ avec $S^2 = A$).\n- $A \\in \\mathcal{S}_n^{++}(\\mathbb{R}) \\iff \\forall x \\neq 0, \\langle Ax, x \\rangle > 0 \\iff \\text{Sp}(A) \\subset ]0, +\\infty[$.\n\n**Quotient de Rayleigh :**\nPour $A \\in \\mathcal{S}_n(\\mathbb{R})$, $\\lambda_{\\min} \\|x\\|_2^2 \\le \\langle Ax, x \\rangle \\le \\lambda_{\\max} \\|x\\|_2^2$, et les bornes sont atteintes sur la sphère unité $\\|x\\|_2 = 1$ aux vecteurs propres associés.",
            en: "**Symmetric endomorphisms & Spectral Theorem:**\nIn a Euclidean space, $u$ is symmetric iff $\\langle u(x), y \\rangle = \\langle x, u(y) \\rangle$ (matrix $A^T = A$ in any orthonormal basis). Eigenspaces for distinct eigenvalues are **orthogonal**.\n- **Spectral Theorem:** Every $A \\in \\mathcal{S}_n(\\mathbb{R})$ decomposes as **$A = P D P^T$** with $P \\in O_n(\\mathbb{R})$ and real diagonal $D$.\n\n**Positive & positive-definite matrices:**\n$A \\in \\mathcal{S}_n^+(\\mathbb{R}) \\iff \\text{Sp}(A) \\subset [0, +\\infty)$ (unique positive square root $\\sqrt{A}$); $A \\in \\mathcal{S}_n^{++}(\\mathbb{R}) \\iff \\text{Sp}(A) \\subset (0, +\\infty)$.\n\n**Rayleigh quotient:**\n$\\lambda_{\\min} \\|x\\|_2^2 \\le \\langle Ax, x \\rangle \\le \\lambda_{\\max} \\|x\\|_2^2$, with extrema attained on $\\|x\\|_2 = 1$ at corresponding unit eigenvectors."
          },
          tip: {
            fr: "Pour diagonaliser orthogonalement une matrice symétrique : si les valeurs propres sont simples, les vecteurs propres sont AUTOMATIQUEMENT orthogonaux — il suffit juste de les normer !",
            en: "When orthogonally diagonalizing a symmetric matrix with simple eigenvalues, eigenvectors are AUTOMATICALLY orthogonal — you only need to normalize them!"
          },
          formula: "$$A^T = A \\implies A = P D P^T \\; (P \\in O_n(\\mathbb{R})) \\quad ; \\quad \\lambda_{\\min} \\|x\\|_2^2 \\le \\langle Ax, x \\rangle \\le \\lambda_{\\max} \\|x\\|_2^2$$",
          example: {
            problem: {
              fr: "Diagonaliser orthogonalement la matrice symétrique $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$.",
              en: "Orthogonally diagonalize the symmetric matrix $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$."
            },
            steps: [
              {
                title: { fr: "Calculer les valeurs propres", en: "Find the eigenvalues" },
                detail: { fr: "$\\chi_A(\\lambda) = (\\lambda - 2)^2 - 1 = (\\lambda - 3)(\\lambda - 1)$, donc $\\text{Sp}(A) = \\{3, 1\\}$.", en: "$\\text{Sp}(A) = \\{3, 1\\}$." }
              },
              {
                title: { fr: "Trouver et normer les vecteurs propres", en: "Find and normalize eigenvectors" },
                detail: { fr: "Pour $\\lambda_1 = 3$ : $v_1 = \\frac{1}{\\sqrt{2}} \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$. Pour $\\lambda_2 = 1$ : $v_2 = \\frac{1}{\\sqrt{2}} \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$. On a bien $\\langle v_1, v_2 \\rangle = 0$.", en: "$v_1 = \\frac{1}{\\sqrt{2}}(1, 1)^T$, $v_2 = \\frac{1}{\\sqrt{2}}(1, -1)^T$, orthonormal." }
              },
              {
                title: { fr: "Former $P \\in O_2(\\mathbb{R})$ et $D$", en: "Assemble $P \\in O_2(\\mathbb{R})$ and $D$" },
                detail: { fr: "$A = P D P^T$ avec $P = \\frac{1}{\\sqrt{2}} \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$ et $D = \\begin{pmatrix} 3 & 0 \\\\ 0 & 1 \\end{pmatrix}$.", en: "$A = P \\,\\text{diag}(3, 1)\\, P^T$ with $P \\in O_2(\\mathbb{R})$." }
              }
            ],
            conclusion: {
              fr: "$A = P \\,\\text{diag}(3, 1)\\, P^T$ avec $P = \\frac{1}{\\sqrt{2}} \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix} \\in O_2(\\mathbb{R})$.",
              en: "$A = P \\,\\text{diag}(3, 1)\\, P^T$ with orthogonal $P$."
            }
          },
          exercises: [
            { question: { fr: "Plus grande valeur propre de $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$ ?", en: "Largest eigenvalue of $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$?" }, answers: ["3"], hint: { fr: "$2 + 1$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Pour $A = \\begin{pmatrix} 5 & 2 \\\\ 2 & 5 \\end{pmatrix}$, calculer $\\max_{\\|x\\|_2 = 1} \\langle Ax, x \\rangle$.", en: "For $A = \\begin{pmatrix} 5 & 2 \\\\ 2 & 5 \\end{pmatrix}$, compute $\\max_{\\|x\\|_2 = 1} \\langle Ax, x \\rangle$." }, answers: ["7"], hint: { fr: "$\\lambda_{\\max} = 5 + 2$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
            { question: { fr: "Pour $A = \\begin{pmatrix} 5 & 2 \\\\ 2 & 5 \\end{pmatrix}$, calculer $\\min_{\\|x\\|_2 = 1} \\langle Ax, x \\rangle$.", en: "For $A = \\begin{pmatrix} 5 & 2 \\\\ 2 & 5 \\end{pmatrix}$, compute $\\min_{\\|x\\|_2 = 1} \\langle Ax, x \\rangle$." }, answers: ["3"], hint: { fr: "$\\lambda_{\\min} = 5 - 2$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Si $u, v$ sont vecteurs propres d'une matrice symétrique réelle pour $\\lambda_1 = 2$ et $\\lambda_2 = 5$, que vaut $\\langle u, v \\rangle$ ?", en: "If $u, v$ are eigenvectors of a real symmetric matrix for $\\lambda_1 = 2$ and $\\lambda_2 = 5$, what is $\\langle u, v \\rangle$?" }, answers: ["0"], hint: { fr: "Sous-espaces propres orthogonaux.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "La matrice $A = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$ est-elle symétrique définie positive ? (0 = non, 1 = oui)", en: "Is $A = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$ symmetric positive definite? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "Valeurs propres $4 > 0$ et $2 > 0$.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
            { question: { fr: "La matrice $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix}$ est-elle symétrique définie positive ? (0 = non, 1 = oui)", en: "Is $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix}$ symmetric positive definite? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "Valeurs propres $3$ et $-1 < 0$.", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } },
            { question: { fr: "Si $A \\in \\mathcal{S}_3^+(\\mathbb{R})$ a pour valeurs propres $1, 4, 9$, calculer $\\text{Tr}(\\sqrt{A})$.", en: "If $A \\in \\mathcal{S}_3^+(\\mathbb{R})$ has eigenvalues $1, 4, 9$, compute $\\text{Tr}(\\sqrt{A})$." }, answers: ["6"], hint: { fr: "$\\sqrt{1} + \\sqrt{4} + \\sqrt{9} = 1 + 2 + 3$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Si $A \\in \\mathcal{S}_3(\\mathbb{R})$ a pour valeurs propres $-3, 2, 5$, calculer $\\text{Tr}(A^2)$.", en: "If $A \\in \\mathcal{S}_3(\\mathbb{R})$ has eigenvalues $-3, 2, 5$, compute $\\text{Tr}(A^2)$." }, answers: ["38"], hint: { fr: "$(-3)^2 + 2^2 + 5^2 = 9 + 4 + 25$.", en: "$38$." }, solution: { fr: "$38$.", en: "$38$." } },
            { question: { fr: "Si $P \\in O_n(\\mathbb{R})$ est une matrice orthogonale, que vaut $(\\det P)^2$ ?", en: "If $P \\in O_n(\\mathbb{R})$ is orthogonal, what is $(\\det P)^2$?" }, answers: ["1"], hint: { fr: "$\\det P = \\pm 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Si $A \\in \\mathcal{S}_2(\\mathbb{R})$ vérifie $\\text{Tr}(A) = 6$ et $\\det(A) = 5$, plus petite valeur propre de $A$ ?", en: "If $A \\in \\mathcal{S}_2(\\mathbb{R})$ has $\\text{Tr}(A) = 6$ and $\\det(A) = 5$, smallest eigenvalue of $A$?" }, answers: ["1"], hint: { fr: "$(\\lambda - 1)(\\lambda - 5) = 0$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Plus grande valeur propre de $A = \\begin{pmatrix} 4 & 3 \\\\ 3 & 4 \\end{pmatrix}$ ?", en: "Largest eigenvalue of $A = \\begin{pmatrix} 4 & 3 \\\\ 3 & 4 \\end{pmatrix}$?" }, answers: ["7"], hint: { fr: "$4 + 3$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
        { question: { fr: "Pour $A = \\begin{pmatrix} 4 & 3 \\\\ 3 & 4 \\end{pmatrix}$, calculer $\\min_{\\|x\\|_2 = 1} \\langle Ax, x \\rangle$.", en: "For $A = \\begin{pmatrix} 4 & 3 \\\\ 3 & 4 \\end{pmatrix}$, compute $\\min_{\\|x\\|_2 = 1} \\langle Ax, x \\rangle$." }, answers: ["1"], hint: { fr: "$\\lambda_{\\min} = 4 - 3$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Toute matrice symétrique réelle est-elle diagonalisable en base orthonormée ? (0 = non, 1 = oui)", en: "Is every real symmetric matrix orthogonally diagonalizable? (0 = no, 1 = yes)" }, answers: ["1"], hint: { fr: "Théorème spectral.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
        { question: { fr: "Si $A \\in \\mathcal{S}_2^{++}(\\mathbb{R})$ a pour valeurs propres $4$ et $16$, calculer $\\text{Tr}(\\sqrt{A})$.", en: "If $A \\in \\mathcal{S}_2^{++}(\\mathbb{R})$ has eigenvalues $4$ and $16$, compute $\\text{Tr}(\\sqrt{A})$." }, answers: ["6"], hint: { fr: "$\\sqrt{4} + \\sqrt{16} = 2 + 4$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
        { question: { fr: "Si $A \\in \\mathcal{S}_3(\\mathbb{R})$ a pour valeurs propres $2, 2, -1$, appartient-elle à $\\mathcal{S}_3^+(\\mathbb{R})$ ? (0 = non, 1 = oui)", en: "If $A \\in \\mathcal{S}_3(\\mathbb{R})$ has eigenvalues $2, 2, -1$, is $A \\in \\mathcal{S}_3^+(\\mathbb{R})$? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "Une valeur propre est strictement négative ($-1$).", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } }
      ]
    }
  }
];
