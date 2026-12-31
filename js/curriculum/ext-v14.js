// AetherMaths v1.4 — 10 Newly Separated Standalone Chapters (Zero Duplicates, Zero Coupled Topics)
window.CurriculumExt_V14 = [
  // 1. Terminale Spé — Fonctions trigonométriques (séparé de Continuité & TVI)
  {
    yearId: "terminale",
    themeId: "term-analysis",
    chapter: {
      id: "term-trigo-term",
      title: { fr: "Fonctions trigonométriques : cosinus et sinus", en: "Trigonometric Functions: Cosine & Sine" },
      subtitle: { fr: "Parité, périodicité $2\\pi$, dérivées $(\\cos u)'$, $(\\sin u)'$, équations et inéquations trigonométriques", en: "Parity, $2\\pi$-periodicity, derivatives of $\\cos u, \\sin u$ & trigonometric equations" },
      sections: [
        {
          title: { fr: "1. Propriétés, dérivées et équations trigonométriques", en: "1. Properties, Derivatives & Trigonometric Equations" },
          content: {
            fr: "**Propriétés fondamentales de $\\cos$ et $\\sin$ :**\n- **Périodicité** : $\\cos(x + 2\\pi) = \\cos x$ et $\\sin(x + 2\\pi) = \\sin x$ (il suffit d'étudier sur $[-\\pi, \\pi]$ ou $[0, 2\\pi]$).\n- **Parité** : $\\cos(-x) = \\cos x$ (paire) et $\\sin(-x) = -\\sin x$ (impaire). On a toujours $|\\cos x| \\le 1$ et $|\\sin x| \\le 1$.\n\n**Dérivées et composition :**\n$$(\\cos x)' = -\\sin x \\quad ; \\quad (\\sin x)' = \\cos x$$\n$$(\\cos(ax + b))' = -a\\sin(ax + b) \\quad ; \\quad (\\sin(ax + b))' = a\\cos(ax + b)$$\n\n**Équations de référence :**\n- $\\cos x = \\cos a \\iff x = a + 2k\\pi \\text{ ou } x = -a + 2k\\pi$ ($k \\in \\mathbb{Z}$).\n- $\\sin x = \\sin a \\iff x = a + 2k\\pi \\text{ ou } x = \\pi - a + 2k\\pi$ ($k \\in \\mathbb{Z}$).",
            en: "**Properties:** $2\\pi$-periodic, $\\cos$ even, $\\sin$ odd, bounded in $[-1,1]$. **Derivatives:** $(\\cos(ax+b))' = -a\\sin(ax+b)$, $(\\sin(ax+b))' = a\\cos(ax+b)$. **Equations:** $\\cos x = \\cos a \\iff x = \\pm a + 2k\\pi$; $\\sin x = \\sin a \\iff x = a + 2k\\pi$ or $\\pi - a + 2k\\pi$."
          },
          tip: { fr: "Pour ne jamais te tromper de signe en dérivant, trace le cercle trigonométrique : dériver $\\sin \\to \\cos \\to -\\sin \\to -\\cos$ tourne dans le sens **horaire** !", en: "Differentiating $\\sin \\to \\cos \\to -\\sin \\to -\\cos$ moves **clockwise** on the unit circle!" },
          formula: "$$(\\cos u)' = -u'\\sin u \\quad ; \\quad (\\sin u)' = u'\\cos u \\quad ; \\quad \\lim_{x\\to 0}\\frac{\\sin x}{x} = 1$$",
          example: {
            problem: { fr: "Calculer la dérivée de $f(x) = \\sin(3x - \\frac{\\pi}{4})$ et résoudre $\\cos(2x) = 0$ sur $[0, \\pi]$.", en: "Differentiate $f(x) = \\sin(3x - \\pi/4)$ and solve $\\cos(2x) = 0$ on $[0, \\pi]$." },
            steps: [
              { title: { fr: "Dériver par composition", en: "Apply the chain rule" }, detail: { fr: "$f'(x) = 3\\cos\\left(3x - \\frac{\\pi}{4}\\right)$.", en: "$f'(x) = 3\\cos(3x - \\pi/4)$." } },
              { title: { fr: "Résoudre $\\cos(2x) = 0$ sur $[0, \\pi]$", en: "Solve $\\cos(2x) = 0$ on $[0, \\pi]$" }, detail: { fr: "$2x \\in [0, 2\\pi]$ et $\\cos(2x) = 0 \\iff 2x = \\frac{\\pi}{2}$ ou $2x = \\frac{3\\pi}{2}$, soit $x = \\frac{\\pi}{4}$ ou $x = \\frac{3\\pi}{4}$.", en: "$x = \\pi/4$ or $x = 3\\pi/4$." } }
            ],
            conclusion: { fr: "$f'(x) = 3\\cos(3x - \\pi/4)$ et $S = \\{\\frac{\\pi}{4}, \\frac{3\\pi}{4}\\}$.", en: "$f'(x) = 3\\cos(3x - \\pi/4)$ and $S = \\{\\pi/4, 3\\pi/4\\}$." }
          },
          exercises: [
            { question: { fr: "Si $f(x) = \\sin(4x)$, que vaut $f'(0)$ ?", en: "If $f(x) = \\sin(4x)$, find $f'(0)$." }, answers: ["4"], hint: { fr: "$4\\cos(0) = 4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Si $g(x) = \\cos(5x)$, que vaut $g'(0)$ ?", en: "If $g(x) = \\cos(5x)$, find $g'(0)$." }, answers: ["0"], hint: { fr: "$-5\\sin(0) = 0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Nombre de solutions de $\\sin(x) = \\frac{1}{2}$ dans $[0, 2\\pi[$ ?", en: "Number of solutions to $\\sin(x) = 1/2$ in $[0, 2\\pi)$?" }, answers: ["2"], hint: { fr: "$\\pi/6$ et $5\\pi/6$.", en: "$2$." }, solution: { fr: "$2$ solutions.", en: "$2$." } },
            { question: { fr: "Calculer $\\lim_{x\\to 0} \\frac{\\sin(6x)}{x}$.", en: "Compute $\\lim_{x\\to 0} \\frac{\\sin(6x)}{x}$." }, answers: ["6"], hint: { fr: "$6 \\times \\frac{\\sin(6x)}{6x} \\to 6$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Pour $h(x) = \\cos(2x)$, calculer $h''(0)$.", en: "For $h(x) = \\cos(2x)$, find $h''(0)$." }, answers: ["-4"], hint: { fr: "$h''(x) = -4\\cos(2x)$.", en: "$-4$." }, solution: { fr: "$-4$.", en: "$-4$." } },
            { question: { fr: "Minimum global de la fonction $x \\mapsto 3\\cos(x) + 5$ sur $\\mathbb{R}$ ?", en: "Global minimum of $3\\cos(x) + 5$ on $\\mathbb{R}$?" }, answers: ["2"], hint: { fr: "$3(-1) + 5 = 2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Maximum global de $x \\mapsto 4\\sin(2x) - 1$ sur $\\mathbb{R}$ ?", en: "Global maximum of $4\\sin(2x) - 1$ on $\\mathbb{R}$?" }, answers: ["3"], hint: { fr: "$4(1) - 1 = 3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Calculer $\\int_0^{\\pi/2} \\cos(x)\\,dx$.", en: "Compute $\\int_0^{\\pi/2} \\cos(x)\\,dx$." }, answers: ["1"], hint: { fr: "$[\\sin x]_0^{\\pi/2}$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Calculer $\\int_0^{\\pi} \\sin(x)\\,dx$.", en: "Compute $\\int_0^{\\pi} \\sin(x)\\,dx$." }, answers: ["2"], hint: { fr: "$[-\\cos x]_0^\\pi = 1 - (-1)$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "La fonction $x \\mapsto \\cos(3x)$ est-elle paire (1) ou impaire (0) ?", en: "Is $x \\mapsto \\cos(3x)$ even (1) or odd (0)?" }, answers: ["1"], hint: { fr: "$\\cos(-3x) = \\cos(3x)$.", en: "Even (1)." }, solution: { fr: "$1$ (paire).", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Pour $f(x) = \\sin(7x)$, calculer $f'(0)$.", en: "For $f(x) = \\sin(7x)$, find $f'(0)$." }, answers: ["7"], hint: { fr: "$7\\cos(0)$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
        { question: { fr: "Calculer $\\lim_{x\\to 0} \\frac{\\sin(3x)}{2x}$ (décimal ou fraction).", en: "Compute $\\lim_{x\\to 0} \\frac{\\sin(3x)}{2x}$." }, answers: ["1.5", "3/2"], hint: { fr: "$3/2$.", en: "$1.5$." }, solution: { fr: "$3/2 = 1{,}5$.", en: "$1.5$." } },
        { question: { fr: "Nombre de solutions de $\\cos(2x) = 1$ dans $[0, 2\\pi[$ ?", en: "Number of solutions to $\\cos(2x) = 1$ in $[0, 2\\pi)$?" }, answers: ["2"], hint: { fr: "$x = 0$ et $x = \\pi$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "Valeur de $\\int_0^{\\pi/2} \\sin(2x)\\,dx$ ?", en: "Value of $\\int_0^{\\pi/2} \\sin(2x)\\,dx$?" }, answers: ["1"], hint: { fr: "$[-\\frac{1}{2}\\cos(2x)]_0^{\\pi/2} = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Dérivée seconde $f''(0)$ de $f(x) = 2\\cos(3x)$ ?", en: "Second derivative $f''(0)$ of $2\\cos(3x)$?" }, answers: ["-18"], hint: { fr: "$-2 \\times 9 \\cos(0)$.", en: "$-18$." }, solution: { fr: "$-18$.", en: "$-18$." } }
      ]
    }
  },

  // 2. Maths Expertes — Chaînes de Markov (séparé de Calcul matriciel)
  {
    yearId: "expertes",
    themeId: "exp-matrices",
    chapter: {
      id: "exp-chaines-markov",
      title: { fr: "Chaînes de Markov et distributions invariantes", en: "Markov Chains & Stationary Distributions" },
      subtitle: { fr: "Graphe probabiliste, matrice de transition $P$, évolution $\\pi_n = \\pi_0 P^n$ et état stable $\\pi P = \\pi$", en: "Transition graph, stochastic matrix $P$, evolution $\\pi_n = \\pi_0 P^n$ & steady state $\\pi P = \\pi$" },
      sections: [
        {
          title: { fr: "1. Matrice de transition, évolution probabiliste et état stable", en: "1. Transition Matrix, Evolution & Stationary Distribution" },
          content: {
            fr: "**Définition d'une chaîne de Markov à $m$ états :**\nUne suite de variables aléatoires $(X_n)$ évolue de façon markovienne lorsque la probabilité de passer à l'état $j$ ne dépend que de l'état présent $i$. Elle est codée par sa **matrice de transition** $P = (p_{ij})$ (stochastique : $p_{ij} \\ge 0$ et la **somme de chaque ligne vaut $1$**).\n\n**Évolution et distribution invariante :**\nSi $\\pi_n = (P(X_n=1), \\dots, P(X_n=m))$ est le vecteur ligne de la distribution à l'étape $n$ :\n$$\\pi_{n+1} = \\pi_n P \\implies \\pi_n = \\pi_0 P^n.$$\nUne **distribution invariante** (état stable) $\\pi$ vérifie :\n$$\\pi P = \\pi \\qquad \\text{et} \\qquad \\sum_{i=1}^m \\pi_i = 1.$$\nSi une puissance $P^k$ a tous ses coefficients strictement positifs, $\\pi_n$ converge vers l'unique état stable $\\pi$ indépendamment de $\\pi_0$.",
            en: "**Markov chain:** Transition matrix $P$ has non-negative entries with each row summing to $1$. State distribution satisfies $\\pi_n = \\pi_0 P^n$. Stationary distribution satisfies $\\pi P = \\pi$ and $\\sum \\pi_i = 1$."
          },
          tip: { fr: "Pour une chaîne à $2$ états de matrice $P = \\begin{pmatrix} 1-a & a \\\\ b & 1-b \\end{pmatrix}$ ($a,b > 0$), l'état stable est immédiatement $\\pi = \\left(\\frac{b}{a+b}, \\frac{a}{a+b}\\right)$ !", en: "For a 2-state chain with off-diagonal probabilities $a, b > 0$, the stationary distribution is immediately $(b/(a+b), a/(a+b))$!" },
          formula: "$$\\pi_n = \\pi_0 P^n \\quad ; \\quad \\pi P = \\pi, \\; \\sum \\pi_i = 1 \\quad ; \\quad P = \\begin{pmatrix}1-a&a\\\\b&1-b\\end{pmatrix} \\implies \\pi = \\left(\\frac{b}{a+b},\\frac{a}{a+b}\\right)$$",
          example: {
            problem: { fr: "Une chaîne à $2$ états $A, B$ a pour matrice $P = \\begin{pmatrix} 0{,}7 & 0{,}3 \\\\ 0{,}2 & 0{,}8 \\end{pmatrix}$. Déterminer la distribution invariante $\\pi = (x, y)$.", en: "Find the stationary distribution $\\pi = (x, y)$ for $P = \\begin{pmatrix} 0.7 & 0.3 \\\\ 0.2 & 0.8 \\end{pmatrix}$." },
            steps: [
              { title: { fr: "Écrire $\\pi P = \\pi$ et $x + y = 1$", en: "Solve $\\pi P = \\pi$ with $x + y = 1$" }, detail: { fr: "$0{,}7x + 0{,}2y = x \\iff 0{,}3x = 0{,}2y \\iff y = 1{,}5x$. Avec $x + 1{,}5x = 1$, on obtient $x = 0{,}4$ et $y = 0{,}6$.", en: "$0.3x = 0.2y$ and $x + y = 1 \\implies x = 0.4, y = 0.6$." } }
            ],
            conclusion: { fr: "L'état stable unique est $\\pi = (0{,}4 ; 0{,}6)$.", en: "The unique stationary distribution is $\\pi = (0.4, 0.6)$." }
          },
          exercises: [
            { question: { fr: "Dans une matrice stochastique $P$, que vaut toujours la somme des coefficients d'une ligne ?", en: "In a stochastic transition matrix $P$, what is every row sum?" }, answers: ["1"], hint: { fr: "Somme des probabilités de transition depuis un état.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Si la première ligne de $P$ est $(0{,}65 ; x)$, que vaut $x$ ?", en: "If row 1 of $P$ is $(0.65, x)$, find $x$." }, answers: ["0.35", "0,35"], hint: { fr: "$1 - 0{,}65$.", en: "$0.35$." }, solution: { fr: "$0{,}35$.", en: "$0.35$." } },
            { question: { fr: "Pour $P = \\begin{pmatrix} 0{,}8 & 0{,}2 \\\\ 0{,}3 & 0{,}7 \\end{pmatrix}$, que vaut la première composante $x$ de l'état stable $\\pi = (x, y)$ ?", en: "For $P = \\begin{pmatrix} 0.8 & 0.2 \\\\ 0.3 & 0.7 \\end{pmatrix}$, find $x$ in $\\pi = (x, y)$." }, answers: ["0.6", "0,6", "3/5"], hint: { fr: "$x = b/(a+b) = 0{,}3 / (0{,}2 + 0{,}3)$.", en: "$0.3 / 0.5 = 0.6$." }, solution: { fr: "$0{,}6$.", en: "$0.6$." } },
            { question: { fr: "Pour la même matrice $P = \\begin{pmatrix} 0{,}8 & 0{,}2 \\\\ 0{,}3 & 0{,}7 \\end{pmatrix}$, que vaut $y$ dans $\\pi = (x, y)$ ?", en: "For the same matrix, find $y$." }, answers: ["0.4", "0,4", "2/5"], hint: { fr: "$1 - 0{,}6$.", en: "$0.4$." }, solution: { fr: "$0{,}4$.", en: "$0.4$." } },
            { question: { fr: "Si $\\pi_0 = (1 ; 0)$ et $P = \\begin{pmatrix} 0{,}7 & 0{,}3 \\\\ 0{,}4 & 0{,}6 \\end{pmatrix}$, quelle est la première composante de $\\pi_1 = \\pi_0 P$ ?", en: "If $\\pi_0 = (1, 0)$, find the first component of $\\pi_1 = \\pi_0 P$." }, answers: ["0.7", "0,7"], hint: { fr: "Première ligne de $P$.", en: "$0.7$." }, solution: { fr: "$0{,}7$.", en: "$0.7$." } },
            { question: { fr: "Avec $\\pi_1 = (0{,}7 ; 0{,}3)$ et $P = \\begin{pmatrix} 0{,}7 & 0{,}3 \\\\ 0{,}4 & 0{,}6 \\end{pmatrix}$, quelle est la première composante de $\\pi_2 = \\pi_1 P$ ?", en: "Find the first component of $\\pi_2 = \\pi_1 P$." }, answers: ["0.61", "0,61"], hint: { fr: "$0{,}7 \\times 0{,}7 + 0{,}3 \\times 0{,}4 = 0{,}49 + 0{,}12$.", en: "$0.61$." }, solution: { fr: "$0{,}61$.", en: "$0.61$." } },
            { question: { fr: "Si $P = \\begin{pmatrix} 0{,}5 & 0{,}5 \\\\ 0{,}5 & 0{,}5 \\end{pmatrix}$, que vaut $x$ dans l'état stable $\\pi = (x, y)$ ?", en: "For $P = \\begin{pmatrix} 0.5 & 0.5 \\\\ 0.5 & 0.5 \\end{pmatrix}$, find $x$ in $\\pi = (x, y)$." }, answers: ["0.5", "0,5", "1/2"], hint: { fr: "Symétrie : $(0{,}5 ; 0{,}5)$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "Pour $P = \\begin{pmatrix} 0{,}9 & 0{,}1 \\\\ 0{,}4 & 0{,}6 \\end{pmatrix}$, calculer la probabilité limite d'être dans l'état 1.", en: "For $P = \\begin{pmatrix} 0.9 & 0.1 \\\\ 0.4 & 0.6 \\end{pmatrix}$, find the steady-state probability of state 1." }, answers: ["0.8", "0,8", "4/5"], hint: { fr: "$0{,}4 / (0{,}1 + 0{,}4) = 0{,}8$.", en: "$0.8$." }, solution: { fr: "$0{,}8$.", en: "$0.8$." } },
            { question: { fr: "Que vaut toujours le coefficient $(1,1)$ de $P^2$ si $P = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$ ?", en: "What is entry $(1,1)$ of $P^2$ for $P = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$?" }, answers: ["1"], hint: { fr: "$P^2 = I_2$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Dans une chaîne de Markov, la probabilité $P(X_{n+2}=j \\mid X_n=i)$ est le coefficient $(i, j)$ de $P^2$ : vrai (1) ou faux (0) ?", en: "Is $P(X_{n+2}=j \\mid X_n=i)$ equal to entry $(i,j)$ of $P^2$: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Propriété fondamentale des puissances de $P$.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "État stable $\\pi = (x, y)$ de $P = \\begin{pmatrix} 0{,}6 & 0{,}4 \\\\ 0{,}6 & 0{,}4 \\end{pmatrix}$ : que vaut $x$ ?", en: "Steady state $\\pi = (x,y)$ for $P = \\begin{pmatrix}0.6&0.4\\\\0.6&0.4\\end{pmatrix}$: find $x$." }, answers: ["0.6", "0,6"], hint: { fr: "$0{,}6 / (0{,}4 + 0{,}6)$.", en: "$0.6$." }, solution: { fr: "$0{,}6$.", en: "$0.6$." } },
        { question: { fr: "Pour $P = \\begin{pmatrix} 0{,}75 & 0{,}25 \\\\ 0{,}75 & 0{,}25 \\end{pmatrix}$, que vaut $y$ dans $\\pi = (x, y)$ ?", en: "Find $y$ for $P = \\begin{pmatrix}0.75&0.25\\\\0.75&0.25\\end{pmatrix}$." }, answers: ["0.25", "0,25", "1/4"], hint: { fr: "$0{,}25$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
        { question: { fr: "Pour $P = \\begin{pmatrix} 0{,}8 & 0{,}2 \\\\ 0{,}8 & 0{,}2 \\end{pmatrix}$ et $\\pi_0 = (0 ; 1)$, calculer la 1re composante de $\\pi_1$.", en: "Compute 1st entry of $\\pi_1 = \\pi_0 P$ for $\\pi_0 = (0,1)$." }, answers: ["0.8", "0,8"], hint: { fr: "2e ligne de $P$.", en: "$0.8$." }, solution: { fr: "$0{,}8$.", en: "$0.8$." } },
        { question: { fr: "Si une matrice $P$ de taille $3\\times 3$ est stochastique, quelle est la somme de ses $9$ coefficients ?", en: "What is the sum of all $9$ entries of a $3\\times 3$ stochastic matrix?" }, answers: ["3"], hint: { fr: "$3$ lignes de somme $1$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
        { question: { fr: "Le réel $\\lambda = 1$ est-il toujours valeur propre d'une matrice stochastique $P$ : oui (1) ou non (0) ?", en: "Is $\\lambda = 1$ always an eigenvalue of a stochastic matrix: yes (1) or no (0)?" }, answers: ["1"], hint: { fr: "$P \\cdot (1,\\dots,1)^T = (1,\\dots,1)^T$.", en: "Yes (1)." }, solution: { fr: "$1$ (oui).", en: "$1$." } }
      ]
    }
  },

  // 3. MPSI — Limites, continuité et dérivation (Rolle, TAF) (séparé de Suites)
  {
    yearId: "mpsi",
    themeId: "mpsi-analyse",
    chapter: {
      id: "mpsi-continuite-derivation",
      title: { fr: "Limites, continuité et dérivation (Rolle, TAF)", en: "Limits, Continuity & Differentiation (Rolle, MVT)" },
      subtitle: { fr: "Continuité sur un segment, théorème de Rolle, TAF, inégalité des AF et formule de Leibniz", en: "Continuity on $[a,b]$, Rolle, MVT, MVT inequality & Leibniz rule" },
      sections: [
        {
          title: { fr: "1. Continuité sur un segment, théorème de Rolle, TAF et formule de Leibniz", en: "1. Continuity on $[a,b]$, Rolle, MVT & Leibniz Rule" },
          content: {
            fr: "**Continuité sur un segment $[a, b]$ :**\nToute fonction continue sur $[a, b]$ est **bornée et atteint ses bornes** (théorème de Weierstrass) et y est **uniformément continue** (théorème de Heine).\n\n**Théorèmes fondamentaux de la dérivation :**\n- **Théorème de Rolle** : $f$ continue sur $[a,b]$, dérivable sur $]a,b[$ et $f(a) = f(b) \\implies \\exists c \\in ]a,b[,\\; f'(c) = 0$.\n- **Théorème des Accroissements Finis (TAF)** : $\\exists c \\in ]a,b[,\\; f(b) - f(a) = f'(c)(b - a)$.\n- **Inégalité des Accroissements Finis (IAF)** : si $|f'| \\le M$ sur $I$, alors $\\forall a, b \\in I,\\; |f(b) - f(a)| \\le M|b - a|$ (valable aussi pour $f : I \\to \\mathbb{C}$).\n- **Formule de Leibniz** : $(fg)^{(n)} = \\sum_{k=0}^n \\binom{n}{k} f^{(k)} g^{(n-k)}$.",
            en: "**Continuity:** Continuous on $[a,b]$ implies bounded, attains extrema, and uniformly continuous (Heine). **Differentiation:** Rolle, MVT ($f(b)-f(a)=f'(c)(b-a)$), MVT inequality ($|f'| \\le M \\implies |f(b)-f(a)| \\le M|b-a|$), and Leibniz rule."
          },
          tip: { fr: "Attention : Rolle et le TAF (avec égalité) sont **faux** pour les fonctions à valeurs complexes ($t \\mapsto e^{it}$ sur $[0, 2\\pi]$), seule l'IAF reste vraie dans $\\mathbb{C}$ !", en: "Rolle and MVT equality fail for complex-valued functions ($e^{it}$ on $[0, 2\\pi]$); only the MVT inequality holds in $\\mathbb{C}$!" },
          formula: "$$f(b) - f(a) = f'(c)(b - a) \\quad ; \\quad (fg)^{(n)} = \\sum_{k=0}^n \\binom{n}{k} f^{(k)} g^{(n-k)}$$",
          example: {
            problem: { fr: "Appliquer le TAF à $f(x) = \\ln(x)$ sur $[1, e]$ et trouver l'unique $c \\in ]1, e[$ tel que $f(e) - f(1) = f'(c)(e - 1)$.", en: "Apply MVT to $f(x) = \\ln x$ on $[1, e]$ and find $c$." },
            steps: [
              { title: { fr: "Résoudre l'équation du TAF", en: "Solve the MVT equation" }, detail: { fr: "$\\frac{\\ln e - \\ln 1}{e - 1} = \\frac{1}{e - 1} = \\frac{1}{c} \\implies c = e - 1 \\approx 1{,}718 \\in ]1, e[$.", en: "$1/(e-1) = 1/c \\implies c = e - 1$." } }
            ],
            conclusion: { fr: "$c = e - 1$.", en: "$c = e - 1$." }
          },
          exercises: [
            { question: { fr: "Pour $f(x) = x^2$ sur $[1, 5]$, quel réel $c \\in ]1, 5[$ vérifie le TAF $f(5) - f(1) = f'(c)(5 - 1)$ ?", en: "For $f(x)=x^2$ on $[1,5]$, find $c$ satisfying MVT." }, answers: ["3"], hint: { fr: "$2c = (25 - 1)/4 = 6$.", en: "$c = 3$." }, solution: { fr: "$c = 3$.", en: "$3$." } },
            { question: { fr: "Pour $f(x) = x^3 - 3x$ sur $[0, \\sqrt{3}]$ ($f(0)=f(\\sqrt{3})=0$), quel réel $c > 0$ vérifie $f'(c) = 0$ (Rolle) ?", en: "For $x^3 - 3x$ on $[0, \\sqrt{3}]$, find $c > 0$ with $f'(c) = 0$." }, answers: ["1"], hint: { fr: "$3c^2 - 3 = 0$.", en: "$c = 1$." }, solution: { fr: "$c = 1$.", en: "$1$." } },
            { question: { fr: "Avec l'IAF sur $\\sin$ ($|\\cos| \\le 1$), la constante optimale $M$ telle que $|\\sin b - \\sin a| \\le M|b - a|$ vaut combien ?", en: "Optimal Lipschitz constant $M$ for $\\sin$?" }, answers: ["1"], hint: { fr: "$\\sup |\\cos| = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Avec la formule de Leibniz, calculer la dérivée 3e en $0$ de $f(x) = x e^x$.", en: "Using Leibniz's rule, find $(x e^x)^{(3)}(0)$." }, answers: ["3"], hint: { fr: "$(x e^x)^{(n)} = (x + n)e^x$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Dérivée $n$-ième en $0$ de $x^2 e^x$ pour $n = 4$ (avec Leibniz) ?", en: "Compute $(x^2 e^x)^{(4)}(0)$ via Leibniz." }, answers: ["12"], hint: { fr: "$\\binom{4}{2} \\times 2! \\times e^0 = 6 \\times 2$.", en: "$12$." }, solution: { fr: "$12$.", en: "$12$." } },
            { question: { fr: "Si un polynôme réel $P$ possède $4$ racines réelles distinctes, combien de racines réelles distinctes au minimum possède $P'$ (par Rolle) ?", en: "If $P$ has $4$ distinct real roots, at least how many distinct real roots does $P'$ have?" }, answers: ["3"], hint: { fr: "Une entre chaque paire de racines consécutives.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Constante de Lipschitz optimale de $x \\mapsto \\arctan(x)$ sur $\\mathbb{R}$ ?", en: "Optimal Lipschitz constant of $\\arctan$ on $\\mathbb{R}$?" }, answers: ["1"], hint: { fr: "$|\\arctan'(x)| = \\frac{1}{1+x^2} \\le 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Pour $f(x) = \\sqrt{x}$ sur $[0, 4]$, quel $c \\in ]0, 4[$ vérifie $f(4) - f(0) = f'(c)(4 - 0)$ ?", en: "For $\\sqrt{x}$ on $[0, 4]$, find $c$ in MVT." }, answers: ["1"], hint: { fr: "$2/4 = 1/(2\\sqrt{c}) \\implies \\sqrt{c} = 1$.", en: "$1$." }, solution: { fr: "$c = 1$.", en: "$1$." } },
            { question: { fr: "D'après le théorème de Heine, toute fonction continue sur un segment $[a, b]$ est uniformément continue : vrai (1) ou faux (0) ?", en: "By Heine's theorem, is every continuous function on $[a,b]$ uniformly continuous: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Oui (compacité de $[a, b]$).", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } },
            { question: { fr: "Le théorème de Rolle s'applique-t-il tel quel aux fonctions à valeurs complexes : oui (1) ou non (0) ?", en: "Does Rolle's theorem hold as-is for complex-valued functions: yes (1) or no (0)?" }, answers: ["0"], hint: { fr: "Non : contre-exemple $e^{it}$ sur $[0, 2\\pi]$.", en: "No (0)." }, solution: { fr: "$0$ (non).", en: "$0$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Pour $f(x) = x^2$ sur $[2, 6]$, trouver $c$ du TAF.", en: "MVT $c$ for $x^2$ on $[2, 6]$?" }, answers: ["4"], hint: { fr: "Milieu $(2+6)/2$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
        { question: { fr: "Calculer $(x e^x)^{(5)}(0)$ par Leibniz.", en: "Compute $(x e^x)^{(5)}(0)$." }, answers: ["5"], hint: { fr: "$(0 + 5)e^0$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Si $P$ a $6$ racines réelles distinctes, nombre minimal de racines réelles de $P''$ ?", en: "If $P$ has $6$ distinct real roots, minimum real roots of $P''$?" }, answers: ["4"], hint: { fr: "$6 - 2 = 4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
        { question: { fr: "Pour $f(x) = 1/x$ sur $[1, 4]$, trouver $c$ du TAF.", en: "MVT $c$ for $1/x$ on $[1, 4]$?" }, answers: ["2"], hint: { fr: "$-1/c^2 = -1/4 \\implies c = 2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "Si $f$ est $\\mathcal{C}^1$ sur $[a,b]$ avec $|f'| \\le 3$, majoration de $|f(5) - f(1)|$ par l'IAF ?", en: "Upper bound on $|f(5)-f(1)|$ if $|f'| \\le 3$?" }, answers: ["12"], hint: { fr: "$3 \\times (5 - 1)$.", en: "$12$." }, solution: { fr: "$12$.", en: "$12$." } }
      ]
    }
  },

  // 4. MPSI — Séries numériques (séparé d'Intégration sur un segment)
  {
    yearId: "mpsi",
    themeId: "mpsi-analyse",
    chapter: {
      id: "mpsi-series-num",
      title: { fr: "Séries numériques", en: "Numerical Series" },
      subtitle: { fr: "Sommes partielles, séries géométrique, exponentielle et de Riemann, comparaison, équivalents et convergence absolue", en: "Partial sums, geometric, exponential & Riemann series, comparison, equivalents & absolute convergence" },
      sections: [
        {
          title: { fr: "1. Convergence des séries numériques, séries de référence et critères", en: "1. Series Convergence, Reference Series & Tests" },
          content: {
            fr: "**Séries numériques $\\sum u_n$ :**\nUne série converge si la suite des sommes partielles $S_N = \\sum_{n=0}^N u_n$ admet une limite finie $S$. **Condition nécessaire** : $u_n \\to 0$ (sinon **divergence grossière**).\n\n**Séries de référence :**\n- **Géométrique** : $\\sum_{n=0}^{+\\infty} q^n = \\frac{1}{1-q}$ ($|q| < 1$).\n- **Exponentielle** : $\\sum_{n=0}^{+\\infty} \\frac{z^n}{n!} = e^z$ ($\\forall z \\in \\mathbb{C}$).\n- **Riemann** : $\\sum_{n\\ge 1} \\frac{1}{n^\\alpha}$ converge $\\iff \\alpha > 1$ (la série harmonique $\\sum \\frac{1}{n}$ diverge).\n\n**Critères :**\n- **Termes positifs** : comparaison ($0 \\le u_n \\le v_n$), équivalents ($u_n \\sim v_n \\implies$ même nature), comparaison série-intégrale.\n- **Convergence absolue** : $\\sum |u_n|$ converge $\\implies \\sum u_n$ converge.",
            en: "**Numerical series:** Necessary condition $u_n \\to 0$. Reference series: geometric ($|q|<1$), exponential, Riemann ($\\alpha > 1$). Positive-term comparison/equivalents and absolute convergence."
          },
          tip: { fr: "Pour une série géométrique démarrant à l'indice $p$, $\\sum_{n=p}^{+\\infty} q^n = \\frac{q^p}{1 - q}$ (premier terme divisé par $1 - q$) !", en: "Starting at index $p$: $\\sum_{n=p}^\\infty q^n = q^p / (1-q)$ (first term divided by $1-q$)!" },
          formula: "$$\\sum_{n=p}^{+\\infty} q^n = \\frac{q^p}{1-q} \\; (|q|<1) \\quad ; \\quad \\sum_{n\\ge 1}\\frac{1}{n^\\alpha} \\text{ cv} \\iff \\alpha > 1$$",
          example: {
            problem: { fr: "Calculer $\\sum_{n=1}^{+\\infty} \\frac{1}{n(n+1)}$ et $\\sum_{n=2}^{+\\infty} \\frac{1}{3^n}$.", en: "Compute $\\sum_{n=1}^\\infty \\frac{1}{n(n+1)}$ and $\\sum_{n=2}^\\infty 3^{-n}$." },
            steps: [
              { title: { fr: "Télescopage et série géométrique", en: "Telescoping and geometric sums" }, detail: { fr: "$\\frac{1}{n(n+1)} = \\frac{1}{n} - \\frac{1}{n+1} \\implies S_N = 1 - \\frac{1}{N+1} \\to 1$. Et $\\sum_{n=2}^{+\\infty} 3^{-n} = \\frac{1/9}{1 - 1/3} = \\frac{1}{6}$.", en: "Telescoping sum $= 1$; geometric sum $= (1/9)/(2/3) = 1/6$." } }
            ],
            conclusion: { fr: "Les sommes valent respectivement $1$ et $1/6$.", en: "The sums are $1$ and $1/6$." }
          },
          exercises: [
            { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\left(\\frac{1}{3}\\right)^n$ (fraction ou décimal).", en: "Compute $\\sum_{n=0}^\\infty (1/3)^n$." }, answers: ["1.5", "3/2"], hint: { fr: "$\\frac{1}{1 - 1/3}$.", en: "$3/2$." }, solution: { fr: "$3/2 = 1{,}5$.", en: "$1.5$." } },
            { question: { fr: "Calculer $\\sum_{n=1}^{+\\infty} \\left(\\frac{1}{2}\\right)^n$.", en: "Compute $\\sum_{n=1}^\\infty (1/2)^n$." }, answers: ["1"], hint: { fr: "$(1/2)/(1 - 1/2)$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Calculer $\\sum_{n=1}^{+\\infty} \\frac{2}{n(n+1)}$.", en: "Compute $\\sum_{n=1}^\\infty \\frac{2}{n(n+1)}$." }, answers: ["2"], hint: { fr: "$2 \\times 1$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "La série $\\sum_{n\\ge 1} \\frac{1}{n^{3/2}}$ converge-t-elle : oui (1) ou non (0) ?", en: "Does $\\sum n^{-3/2}$ converge: yes (1) or no (0)?" }, answers: ["1"], hint: { fr: "$3/2 > 1$.", en: "Yes (1)." }, solution: { fr: "$1$ (converge).", en: "$1$." } },
            { question: { fr: "La série $\\sum_{n\\ge 1} \\frac{n}{2n+1}$ converge-t-elle : oui (1) ou non (0) ?", en: "Does $\\sum \\frac{n}{2n+1}$ converge: yes (1) or no (0)?" }, answers: ["0"], hint: { fr: "$u_n \\to 1/2 \\neq 0$ (divergence grossière).", en: "No (0)." }, solution: { fr: "$0$ (diverge grossièrement).", en: "$0$." } },
            { question: { fr: "La série harmonique $\\sum_{n\\ge 1} \\frac{1}{n}$ converge-t-elle : oui (1) ou non (0) ?", en: "Does $\\sum 1/n$ converge: yes (1) or no (0)?" }, answers: ["0"], hint: { fr: "Riemann $\\alpha = 1 \\le 1$.", en: "No (0)." }, solution: { fr: "$0$ (diverge).", en: "$0$." } },
            { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\frac{(-1)^n}{2^n}$ (fraction).", en: "Compute $\\sum_{n=0}^\\infty (-1/2)^n$ (fraction)." }, answers: ["2/3"], hint: { fr: "$\\frac{1}{1 - (-1/2)}$.", en: "$2/3$." }, solution: { fr: "$2/3$.", en: "$2/3$." } },
            { question: { fr: "La série $\\sum_{n\\ge 1} \\frac{\\cos n}{n^3}$ est-elle absolument convergente : oui (1) ou non (0) ?", en: "Is $\\sum \\cos(n)/n^3$ absolutely convergent: yes (1) or no (0)?" }, answers: ["1"], hint: { fr: "$|\\cos n|/n^3 \\le 1/n^3$.", en: "Yes (1)." }, solution: { fr: "$1$ (oui).", en: "$1$." } },
            { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\frac{n}{2^n}$ (indice : $\\sum n q^{n-1} = (1-q)^{-2}$).", en: "Compute $\\sum_{n=0}^\\infty n/2^n$." }, answers: ["2"], hint: { fr: "$q/(1-q)^2 = (1/2)/(1/4) = 2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Si $u_n \\sim \\frac{5}{n^2}$, la série $\\sum u_n$ converge-t-elle : oui (1) ou non (0) ?", en: "If $u_n \\sim 5/n^2$, does $\\sum u_n$ converge: yes (1) or no (0)?" }, answers: ["1"], hint: { fr: "Terme positif équivalent à une série de Riemann convergente.", en: "Yes (1)." }, solution: { fr: "$1$ (oui).", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} (1/4)^n$ (fraction).", en: "Compute $\\sum_{n=0}^\\infty (1/4)^n$ (fraction)." }, answers: ["4/3"], hint: { fr: "$1/(3/4)$.", en: "$4/3$." }, solution: { fr: "$4/3$.", en: "$4/3$." } },
        { question: { fr: "Calculer $\\sum_{n=2}^{+\\infty} (1/2)^n$.", en: "Compute $\\sum_{n=2}^\\infty (1/2)^n$." }, answers: ["0.5", "1/2"], hint: { fr: "$(1/4)/(1/2)$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
        { question: { fr: "La série $\\sum \\ln(1 + 1/n^2)$ converge-t-elle : oui (1) ou non (0) ?", en: "Does $\\sum \\ln(1+1/n^2)$ converge: yes (1) or no (0)?" }, answers: ["1"], hint: { fr: "$\\sim 1/n^2$.", en: "Yes (1)." }, solution: { fr: "$1$ (oui).", en: "$1$." } },
        { question: { fr: "La série $\\sum \\frac{1}{n^{0{,}9}}$ converge-t-elle : oui (1) ou non (0) ?", en: "Does $\\sum n^{-0.9}$ converge: yes (1) or no (0)?" }, answers: ["0"], hint: { fr: "$0{,}9 \\le 1$.", en: "No (0)." }, solution: { fr: "$0$ (diverge).", en: "$0$." } },
        { question: { fr: "Calculer $\\sum_{n=1}^{+\\infty} \\frac{3}{n(n+1)}$.", en: "Compute $\\sum_{n=1}^\\infty \\frac{3}{n(n+1)}$." }, answers: ["3"], hint: { fr: "$3 \\times 1$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } }
      ]
    }
  },

  // 5. MPSI — Espaces euclidiens et orthogonalité (séparé de Proba)
  {
    yearId: "mpsi",
    themeId: "mpsi-algebre",
    chapter: {
      id: "mpsi-euclidiens",
      title: { fr: "Espaces euclidiens et orthogonalité (Gram-Schmidt)", en: "Euclidean Spaces & Orthogonality (Gram-Schmidt)" },
      subtitle: { fr: "Produit scalaire, Cauchy-Schwarz, bases orthonormées, Gram-Schmidt, projection orthogonale et distance", en: "Inner product, Cauchy-Schwarz, orthonormal bases, Gram-Schmidt & orthogonal projection" },
      sections: [
        {
          title: { fr: "1. Produit scalaire, Cauchy-Schwarz, Gram-Schmidt et projection orthogonale", en: "1. Inner Product, Cauchy-Schwarz, Gram-Schmidt & Projection" },
          content: {
            fr: "**Espace euclidien $(E, \\langle \\cdot, \\cdot \\rangle)$ :**\nUn espace vectoriel réel de dimension finie muni d'un produit scalaire (forme bilinéaire symétrique définie positive) vérifie :\n- **Inégalité de Cauchy-Schwarz** : $|\\langle x, y \\rangle| \\le \\|x\\| \\|y\\|$ (égalité ssi $x, y$ liés).\n- **Théorème de Pythagore** : $x \\perp y \\iff \\|x + y\\|^2 = \\|x\\|^2 + \\|y\\|^2$.\n- **Base orthonormée (BON)** : existe dans tout espace euclidien (construite par le **procédé de Gram-Schmidt**).\n\n**Projection orthogonale et distance :**\nSi $(e_1, \\dots, e_p)$ est une BON d'un sous-espace $F$ :\n$$p_F(x) = \\sum_{i=1}^p \\langle x, e_i \\rangle e_i, \\qquad d(x, F) = \\|x - p_F(x)\\|, \\qquad E = F \\oplus F^\\perp.$$",
            en: "**Euclidean space:** Inner product, Cauchy-Schwarz $|\\langle x,y\\rangle| \\le \\|x\\|\\|y\\|$, Gram-Schmidt orthonormalization, orthogonal projection $p_F(x) = \\sum \\langle x, e_i\\rangle e_i$, and $d(x,F) = \\|x - p_F(x)\\|$."
          },
          tip: { fr: "La formule $p_F(x) = \\sum \\langle x, e_i \\rangle e_i$ exige impérativement une base **orthonormée** (norme $1$ ET vecteurs deux à deux orthogonaux) !", en: "The formula $p_F(x) = \\sum \\langle x, e_i\\rangle e_i$ ONLY works for an **orthonormal** basis!" },
          formula: "$$|\\langle x, y \\rangle| \\le \\|x\\| \\|y\\| \\quad ; \\quad p_F(x) = \\sum_{i=1}^p \\langle x, e_i \\rangle e_i \\quad ; \\quad \\dim F + \\dim F^\\perp = \\dim E$$",
          example: {
            problem: { fr: "Dans $\\mathbb{R}^3$ canonique, calculer la projection orthogonale de $x = (2, 1, 3)$ sur la droite $D = \\text{Vect}(u)$ avec $u = (1, 0, 1)$, puis la distance $d(x, D)$.", en: "Project $x = (2, 1, 3)$ orthogonally onto $D = \\text{span}(1, 0, 1)$ in $\\mathbb{R}^3$ and find $d(x, D)$." },
            steps: [
              { title: { fr: "Normaliser $u$ et projeter", en: "Normalize $u$ and project" }, detail: { fr: "$\\|u\\|^2 = 2$, $\\langle x, u \\rangle = 5$, donc $p_D(x) = \\frac{\\langle x, u \\rangle}{\\|u\\|^2} u = \\left(\\frac{5}{2}, 0, \\frac{5}{2}\\right)$.", en: "$p_D(x) = \\frac{5}{2}(1, 0, 1) = (2.5, 0, 2.5)$." } },
              { title: { fr: "Calculer la distance $d(x, D)$", en: "Compute $d(x, D)$" }, detail: { fr: "$x - p_D(x) = (-\\frac{1}{2}, 1, \\frac{1}{2})$, d'où $d(x, D) = \\sqrt{\\frac{1}{4} + 1 + \\frac{1}{4}} = \\sqrt{\\frac{3}{2}}$.", en: "$d(x, D) = \\sqrt{3/2}$." } }
            ],
            conclusion: { fr: "$p_D(x) = (2{,}5 ; 0 ; 2{,}5)$ et $d(x, D) = \\sqrt{3/2}$.", en: "$p_D(x) = (2.5, 0, 2.5)$, $d(x, D) = \\sqrt{3/2}$." }
          },
          exercises: [
            { question: { fr: "Produit scalaire canonique $\\langle (1, 2, -1), (3, 1, 4) \\rangle$ dans $\\mathbb{R}^3$ ?", en: "Dot product $\\langle (1,2,-1), (3,1,4) \\rangle$?" }, answers: ["1"], hint: { fr: "$3 + 2 - 4$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Norme euclidienne de $u = (3, 4, 0)$ dans $\\mathbb{R}^3$ ?", en: "Euclidean norm of $(3, 4, 0)$?" }, answers: ["5"], hint: { fr: "$\\sqrt{9 + 16}$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Dans un espace euclidien de dimension $5$, si $\\dim F = 2$, que vaut $\\dim(F^\\perp)$ ?", en: "In a 5D Euclidean space with $\\dim F = 2$, find $\\dim(F^\\perp)$." }, answers: ["3"], hint: { fr: "$5 - 2 = 3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Si $\\|x\\| = 3$, $\\|y\\| = 4$ et $x \\perp y$, calculer $\\|x + y\\|$.", en: "If $\\|x\\|=3, \\|y\\|=4, x \\perp y$, find $\\|x+y\\|$." }, answers: ["5"], hint: { fr: "Pythagore.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Si $\\|x\\| = 3$ et $\\|y\\| = 5$, quelle est la valeur maximale possible de $|\\langle x, y \\rangle|$ ?", en: "Max value of $|\\langle x, y \\rangle|$ for $\\|x\\|=3, \\|y\\|=5$?" }, answers: ["15"], hint: { fr: "Cauchy-Schwarz : $3 \\times 5$.", en: "$15$." }, solution: { fr: "$15$.", en: "$15$." } },
            { question: { fr: "Pour $x = (4, 3)$ et $D = \\text{Vect}((1, 0))$, quelle est la distance $d(x, D)$ ?", en: "Distance from $(4, 3)$ to the $x$-axis?" }, answers: ["3"], hint: { fr: "$\\|(0, 3)\\| = 3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Dans $\\mathbb{R}^2$, pour quel réel $a$ les vecteurs $(2, 3)$ et $(a, -4)$ sont-ils orthogonaux ?", en: "For what $a$ are $(2, 3)$ and $(a, -4)$ orthogonal?" }, answers: ["6"], hint: { fr: "$2a - 12 = 0$.", en: "$6$." }, solution: { fr: "$a = 6$.", en: "$6$." } },
            { question: { fr: "Si $\\|x + y\\|^2 = 20$ et $\\|x - y\\|^2 = 12$, calculer $\\langle x, y \\rangle$ (identité de polarisation).", en: "If $\\|x+y\\|^2=20$ and $\\|x-y\\|^2=12$, find $\\langle x, y \\rangle$." }, answers: ["2"], hint: { fr: "$(20 - 12) / 4 = 2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Trace de la matrice d'un projecteur orthogonal sur un sous-espace $F$ de dimension $3$ ?", en: "Trace of an orthogonal projection onto a 3D subspace?" }, answers: ["3"], hint: { fr: "$\\text{Tr}(p_F) = \\text{rg}(p_F) = \\dim F$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Pour tout projecteur orthogonal $p_F$, on a toujours $\\|p_F(x)\\| \\le \\|x\\|$ : vrai (1) ou faux (0) ?", en: "Does $\\|p_F(x)\\| \\le \\|x\\|$ always hold: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "$\\|x\\|^2 = \\|p_F(x)\\|^2 + \\|x - p_F(x)\\|^2$.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Norme de $(1, 2, 2)$ dans $\\mathbb{R}^3$ ?", en: "Norm of $(1, 2, 2)$?" }, answers: ["3"], hint: { fr: "$\\sqrt{1+4+4}$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
        { question: { fr: "Si $\\dim E = 6$ et $\\dim F = 4$, calculer $\\dim(F^\\perp)$.", en: "If $\\dim E=6, \\dim F=4$, find $\\dim(F^\\perp)$." }, answers: ["2"], hint: { fr: "$6 - 4$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "Pour quel $k$ les vecteurs $(1, k, 2)$ et $(2, -1, 3)$ sont-ils orthogonaux ?", en: "For what $k$ are $(1,k,2)$ and $(2,-1,3)$ orthogonal?" }, answers: ["8"], hint: { fr: "$2 - k + 6 = 0$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
        { question: { fr: "Distance du point $(1, 2, 5)$ au plan $z = 0$ ?", en: "Distance from $(1, 2, 5)$ to plane $z = 0$?" }, answers: ["5"], hint: { fr: "$|5|$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Dans $\\mathbb{R}^2$, si $\\|x\\|=2, \\|y\\|=3$, calculer $\\|x+y\\|^2 + \\|x-y\\|^2$ (identité du parallélogramme).", en: "If $\\|x\\|=2, \\|y\\|=3$, find $\\|x+y\\|^2 + \\|x-y\\|^2$." }, answers: ["26"], hint: { fr: "$2(\\|x\\|^2 + \\|y\\|^2) = 2(4 + 9)$.", en: "$26$." }, solution: { fr: "$26$.", en: "$26$." } }
      ]
    }
  },

  // 6. PCSI — Fonctions usuelles (séparé de Complexes)
  {
    yearId: "pcsi",
    themeId: "pcsi-analyse",
    chapter: {
      id: "pcsi-fonctions-usuelles",
      title: { fr: "Fonctions usuelles : réciproques trigonométriques et hyperboliques", en: "Elementary Functions: Inverse Trig & Hyperbolic" },
      subtitle: { fr: "$\\arcsin, \\arccos, \\arctan$, dérivées, identités et fonctions $\\cosh, \\sinh, \\tanh$", en: "$\\arcsin, \\arccos, \\arctan$, derivatives, identities & hyperbolic functions" },
      sections: [
        {
          title: { fr: "1. Fonctions circulaires réciproques et fonctions hyperboliques", en: "1. Inverse Trigonometric & Hyperbolic Functions" },
          content: {
            fr: "**Fonctions circulaires réciproques :**\n- $\\arcsin : [-1, 1] \\to [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$, dérivée $\\frac{1}{\\sqrt{1-x^2}}$ sur $]-1, 1[$.\n- $\\arccos : [-1, 1] \\to [0, \\pi]$, dérivée $-\\frac{1}{\\sqrt{1-x^2}}$, et $\\forall x \\in [-1, 1],\\; \\arcsin(x) + \\arccos(x) = \\frac{\\pi}{2}$.\n- $\\arctan : \\mathbb{R} \\to ]-\\frac{\\pi}{2}, \\frac{\\pi}{2}[$, dérivée $\\frac{1}{1+x^2}$ ; pour $x > 0$, $\\arctan(x) + \\arctan(1/x) = \\frac{\\pi}{2}$.\n\n**Fonctions hyperboliques :**\n$$\\cosh(x) = \\frac{e^x + e^{-x}}{2}, \\quad \\sinh(x) = \\frac{e^x - e^{-x}}{2}, \\quad \\cosh^2(x) - \\sinh^2(x) = 1.$$\nOn a $\\cosh' = \\sinh$, $\\sinh' = \\cosh$ et $\\tanh' = 1 - \\tanh^2 = \\frac{1}{\\cosh^2}$.",
            en: "**Inverse trig:** $\\arcsin, \\arccos, \\arctan$ with $\\arcsin x + \\arccos x = \\pi/2$ and $\\arctan'(x) = 1/(1+x^2)$. **Hyperbolic:** $\\cosh^2 x - \\sinh^2 x = 1$, $\\cosh' = \\sinh$, $\\sinh' = \\cosh$."
          },
          tip: { fr: "Attention : $\\arcsin(\\sin x) = x$ UNIQUEMENT pour $x \\in [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$ ! Et $\\cosh^2 x - \\sinh^2 x = 1$ comporte un signe **MOINS**.", en: "$\\arcsin(\\sin x) = x$ ONLY for $x \\in [-\\pi/2, \\pi/2]$! And $\\cosh^2 x - \\sinh^2 x = 1$ has a MINUS sign." },
          formula: "$$\\arcsin x + \\arccos x = \\frac{\\pi}{2} \\quad ; \\quad \\arctan'(x) = \\frac{1}{1+x^2} \\quad ; \\quad \\cosh^2 x - \\sinh^2 x = 1$$",
          example: {
            problem: { fr: "Calculer $\\arctan'(1)$, $\\cosh(0)$ et $\\sinh(\\ln 2)$.", en: "Compute $\\arctan'(1)$, $\\cosh(0)$, and $\\sinh(\\ln 2)$." },
            steps: [
              { title: { fr: "Évaluer chaque expression", en: "Evaluate each expression" }, detail: { fr: "$\\arctan'(1) = \\frac{1}{1+1^2} = \\frac{1}{2}$, $\\cosh(0) = 1$ et $\\sinh(\\ln 2) = \\frac{2 - 1/2}{2} = \\frac{3}{4}$.", en: "$1/2$, $1$, and $(2 - 1/2)/2 = 3/4$." } }
            ],
            conclusion: { fr: "$\\arctan'(1) = 0{,}5$, $\\cosh(0) = 1$ et $\\sinh(\\ln 2) = 0{,}75$.", en: "$0.5$, $1$, and $0.75$." }
          },
          exercises: [
            { question: { fr: "Calculer $\\cosh(0)$.", en: "Compute $\\cosh(0)$." }, answers: ["1"], hint: { fr: "$(1+1)/2$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Calculer $\\sinh(0)$.", en: "Compute $\\sinh(0)$." }, answers: ["0"], hint: { fr: "$(1-1)/2$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Calculer $\\cosh(\\ln 2)$ (décimal ou fraction).", en: "Compute $\\cosh(\\ln 2)$." }, answers: ["1.25", "5/4"], hint: { fr: "$(2 + 1/2)/2$.", en: "$5/4$." }, solution: { fr: "$5/4 = 1{,}25$.", en: "$1.25$." } },
            { question: { fr: "Calculer $\\sinh(\\ln 3)$ (fraction).", en: "Compute $\\sinh(\\ln 3)$ (fraction)." }, answers: ["4/3"], hint: { fr: "$(3 - 1/3)/2$.", en: "$4/3$." }, solution: { fr: "$4/3$.", en: "$4/3$." } },
            { question: { fr: "Calculer $\\arctan'(0)$.", en: "Compute $\\arctan'(0)$." }, answers: ["1"], hint: { fr: "$1/(1+0)$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Calculer $\\arctan'(2)$ (décimal ou fraction).", en: "Compute $\\arctan'(2)$." }, answers: ["0.2", "1/5"], hint: { fr: "$1/(1+4)$.", en: "$0.2$." }, solution: { fr: "$1/5 = 0{,}2$.", en: "$0.2$." } },
            { question: { fr: "Calculer $\\arcsin'(0)$.", en: "Compute $\\arcsin'(0)$." }, answers: ["1"], hint: { fr: "$1/\\sqrt{1-0}$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Calculer $\\arccos'(0)$.", en: "Compute $\\arccos'(0)$." }, answers: ["-1"], hint: { fr: "$-1/\\sqrt{1-0}$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } },
            { question: { fr: "Pour tout $x \\in \\mathbb{R}$, calculer $\\cosh^2(x) - \\sinh^2(x)$.", en: "Compute $\\cosh^2(x) - \\sinh^2(x)$." }, answers: ["1"], hint: { fr: "Identité fondamentale hyperbolique.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Calculer $\\lim_{x\\to+\\infty} \\tanh(x)$.", en: "Compute $\\lim_{x\\to+\\infty} \\tanh(x)$." }, answers: ["1"], hint: { fr: "$\\frac{e^x - e^{-x}}{e^x + e^{-x}} \\to 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Calculer $\\cosh(\\ln 3)$ (fraction).", en: "Compute $\\cosh(\\ln 3)$ (fraction)." }, answers: ["5/3"], hint: { fr: "$(3 + 1/3)/2$.", en: "$5/3$." }, solution: { fr: "$5/3$.", en: "$5/3$." } },
        { question: { fr: "Calculer $\\arctan'(3)$ (décimal ou fraction).", en: "Compute $\\arctan'(3)$." }, answers: ["0.1", "1/10"], hint: { fr: "$1/(1+9)$.", en: "$0.1$." }, solution: { fr: "$0{,}1$.", en: "$0.1$." } },
        { question: { fr: "Calculer $\\tanh'(0)$.", en: "Compute $\\tanh'(0)$." }, answers: ["1"], hint: { fr: "$1 - \\tanh^2(0) = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Calculer $\\cosh(x) + \\sinh(x)$ pour $x = \\ln 5$.", en: "Compute $\\cosh(\\ln 5) + \\sinh(\\ln 5)$." }, answers: ["5"], hint: { fr: "$\\cosh x + \\sinh x = e^x$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "La fonction $\\arcsin$ est-elle croissante (1) ou décroissante (0) sur $[-1, 1]$ ?", en: "Is $\\arcsin$ increasing (1) or decreasing (0) on $[-1,1]$?" }, answers: ["1"], hint: { fr: "Dérivée positive.", en: "Increasing (1)." }, solution: { fr: "$1$ (croissante).", en: "$1$." } }
      ]
    }
  },

  // 7. PCSI — Séries numériques (séparé d'Intégration)
  {
    yearId: "pcsi",
    themeId: "pcsi-analyse",
    chapter: {
      id: "pcsi-series-num",
      title: { fr: "Séries numériques", en: "Numerical Series" },
      subtitle: { fr: "Sommes partielles, séries géométrique, exponentielle, Riemann, comparaison et convergence absolue", en: "Partial sums, geometric, exponential, Riemann series, comparison & absolute convergence" },
      sections: [
        {
          title: { fr: "1. Convergence des séries numériques et critères de comparaison", en: "1. Convergence of Numerical Series & Comparison Tests" },
          content: {
            fr: "**Séries numériques $\\sum u_n$ :**\nLa série converge si $S_N = \\sum_{n=0}^N u_n$ a une limite finie. Si $u_n \\nrightarrow 0$, la série **diverge grossièrement**.\n\n**Séries de référence et critères :**\n- **Géométrique** : $\\sum_{n=0}^{+\\infty} q^n = \\frac{1}{1-q}$ ($|q| < 1$).\n- **Riemann** : $\\sum_{n\\ge 1} \\frac{1}{n^\\alpha}$ converge $\\iff \\alpha > 1$ (la série harmonique $\\sum \\frac{1}{n}$ diverge).\n- **Exponentielle** : $\\sum_{n=0}^{+\\infty} \\frac{x^n}{n!} = e^x$.\n- **Termes positifs** : comparaison ($0 \\le u_n \\le v_n$) et équivalents ($u_n \\sim v_n$). **Convergence absolue** : $\\sum |u_n|$ CV $\\implies \\sum u_n$ CV.",
            en: "**Numerical series:** Necessary condition $u_n \\to 0$; geometric ($|q|<1$), exponential, Riemann ($\\alpha > 1$), positive-term comparison/equivalents, and absolute convergence."
          },
          tip: { fr: "$u_n \\to 0$ ne prouve JAMAIS la convergence : retiens le contre-exemple classique de la série harmonique $\\sum \\frac{1}{n}$ qui diverge !", en: "$u_n \\to 0$ NEVER proves convergence (remember the divergent harmonic series $\\sum 1/n$)!" },
          formula: "$$\\sum_{n=0}^{+\\infty} q^n = \\frac{1}{1-q} \\; (|q|<1) \\quad ; \\quad \\sum_{n\\ge 1} \\frac{1}{n^\\alpha} \\text{ cv} \\iff \\alpha > 1$$",
          example: {
            problem: { fr: "Déterminer la nature de $\\sum_{n\\ge 1} \\frac{n+1}{n^3 + 2}$ et calculer $\\sum_{n=0}^{+\\infty} \\left(\\frac{2}{3}\\right)^n$.", en: "Test $\\sum \\frac{n+1}{n^3+2}$ and sum $\\sum_{n=0}^\\infty (2/3)^n$." },
            steps: [
              { title: { fr: "Équivalent positif et somme géométrique", en: "Positive equivalent & geometric sum" }, detail: { fr: "$\\frac{n+1}{n^3+2} \\sim \\frac{1}{n^2} > 0$, qui converge (Riemann $\\alpha = 2 > 1$). Et $\\sum_{n=0}^{+\\infty} (2/3)^n = \\frac{1}{1 - 2/3} = 3$.", en: "Converges by comparison to $1/n^2$; geometric sum $= 3$." } }
            ],
            conclusion: { fr: "La première série converge et la somme géométrique vaut $3$.", en: "Converges; geometric sum equals $3$." }
          },
          exercises: [
            { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\left(\\frac{2}{3}\\right)^n$.", en: "Compute $\\sum_{n=0}^\\infty (2/3)^n$." }, answers: ["3"], hint: { fr: "$1/(1-2/3)$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Calculer $\\sum_{n=1}^{+\\infty} \\left(\\frac{1}{3}\\right)^n$ (décimal ou fraction).", en: "Compute $\\sum_{n=1}^\\infty (1/3)^n$." }, answers: ["0.5", "1/2"], hint: { fr: "$(1/3)/(2/3)$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "La série $\\sum_{n\\ge 1} \\frac{1}{n^2}$ converge-t-elle : oui (1) ou non (0) ?", en: "Does $\\sum 1/n^2$ converge: yes (1) or no (0)?" }, answers: ["1"], hint: { fr: "Riemann $\\alpha = 2 > 1$.", en: "Yes (1)." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "La série $\\sum_{n\\ge 1} \\frac{1}{\\sqrt{n}}$ converge-t-elle : oui (1) ou non (0) ?", en: "Does $\\sum 1/\\sqrt{n}$ converge: yes (1) or no (0)?" }, answers: ["0"], hint: { fr: "$\\alpha = 1/2 \\le 1$.", en: "No (0)." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Calculer $\\sum_{n=1}^{+\\infty} \\frac{5}{n(n+1)}$.", en: "Compute $\\sum_{n=1}^\\infty \\frac{5}{n(n+1)}$." }, answers: ["5"], hint: { fr: "Télescopage : $5 \\times 1$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\frac{(-1)^n}{3^n}$ (décimal ou fraction).", en: "Compute $\\sum_{n=0}^\\infty (-1/3)^n$." }, answers: ["0.75", "3/4"], hint: { fr: "$1/(1 + 1/3) = 3/4$.", en: "$0.75$." }, solution: { fr: "$3/4 = 0{,}75$.", en: "$0.75$." } },
            { question: { fr: "La série $\\sum_{n\\ge 1} \\sin(1/n)$ converge-t-elle : oui (1) ou non (0) ?", en: "Does $\\sum \\sin(1/n)$ converge: yes (1) or no (0)?" }, answers: ["0"], hint: { fr: "$\\sin(1/n) \\sim 1/n$ (harmonique diverge).", en: "No (0)." }, solution: { fr: "$0$ (diverge).", en: "$0$." } },
            { question: { fr: "La série $\\sum_{n\\ge 1} (1 - \\cos(1/n))$ converge-t-elle : oui (1) ou non (0) ?", en: "Does $\\sum (1 - \\cos(1/n))$ converge: yes (1) or no (0)?" }, answers: ["1"], hint: { fr: "$1 - \\cos(1/n) \\sim 1/(2n^2)$.", en: "Yes (1)." }, solution: { fr: "$1$ (converge).", en: "$1$." } },
            { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\frac{1}{5^n}$ (décimal ou fraction).", en: "Compute $\\sum_{n=0}^\\infty 5^{-n}$." }, answers: ["1.25", "5/4"], hint: { fr: "$1/(4/5)$.", en: "$1.25$." }, solution: { fr: "$1{,}25$.", en: "$1.25$." } },
            { question: { fr: "Si $\\sum u_n$ converge, alors $\\lim_{n\\to+\\infty} u_n$ vaut combien ?", en: "If $\\sum u_n$ converges, what is $\\lim u_n$?" }, answers: ["0"], hint: { fr: "Condition nécessaire de convergence.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} (3/4)^n$.", en: "Compute $\\sum_{n=0}^\\infty (3/4)^n$." }, answers: ["4"], hint: { fr: "$1/(1/4)$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
        { question: { fr: "La série $\\sum_{n\\ge 1} \\frac{n}{n^3+1}$ converge-t-elle : oui (1) ou non (0) ?", en: "Does $\\sum n/(n^3+1)$ converge: yes (1) or no (0)?" }, answers: ["1"], hint: { fr: "$\\sim 1/n^2$.", en: "Yes (1)." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "La série $\\sum_{n\\ge 1} \\frac{2^n}{n^3}$ converge-t-elle : oui (1) ou non (0) ?", en: "Does $\\sum 2^n/n^3$ converge: yes (1) or no (0)?" }, answers: ["0"], hint: { fr: "$u_n \\to +\\infty$ (divergence grossière).", en: "No (0)." }, solution: { fr: "$0$.", en: "$0$." } },
        { question: { fr: "Calculer $\\sum_{n=1}^{+\\infty} \\frac{6}{n(n+1)}$.", en: "Compute $\\sum_{n=1}^\\infty 6/(n(n+1))$." }, answers: ["6"], hint: { fr: "$6$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
        { question: { fr: "Calculer $\\sum_{n=1}^{+\\infty} (1/5)^n$ (décimal ou fraction).", en: "Compute $\\sum_{n=1}^\\infty 5^{-n}$." }, answers: ["0.25", "1/4"], hint: { fr: "$(1/5)/(4/5)$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } }
      ]
    }
  },

  // 8. PCSI — Dénombrement et probabilités sur un univers fini (séparé de Logique)
  {
    yearId: "pcsi",
    themeId: "pcsi-proba",
    chapter: {
      id: "pcsi-denombrement",
      title: { fr: "Dénombrement et probabilités sur un univers fini", en: "Combinatorics & Finite Probability" },
      subtitle: { fr: "Cardinaux, $k$-listes, permutations, combinaisons $\\binom{n}{k}$, formule du binôme et formule de Bayes", en: "Cardinality, permutations, combinations $\\binom{n}{k}$, binomial theorem & Bayes' formula" },
      sections: [
        {
          title: { fr: "1. Dénombrement, binôme de Newton et probabilités conditionnelles", en: "1. Combinatorics, Binomial Theorem & Conditional Probability" },
          content: {
            fr: "**Outils de dénombrement sur un ensemble fini $E$ de cardinal $n$ :**\n- Nombre de parties : $|\\mathcal{P}(E)| = 2^n$. Nombre de bijections (permutations) : $n!$.\n- Nombre de $k$-parties : $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$ ; **formule de Pascal** $\\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k}$ et **binôme de Newton** :\n$$(a + b)^n = \\sum_{k=0}^n \\binom{n}{k} a^k b^{n-k} \\implies \\sum_{k=0}^n \\binom{n}{k} = 2^n.$$\n\n**Probabilités sur un univers fini $\\Omega$ :**\nFormule des probabilités composées $P(A \\cap B) = P(A) P_A(B)$, formule des probabilités totales sur un système complet d'événements $(A_i)$ : $P(B) = \\sum_i P(A_i) P_{A_i}(B)$, et **formule de Bayes**.",
            en: "**Combinatorics:** $|\\mathcal{P}(E)| = 2^n$, $n!$ permutations, $\\binom{n}{k}$ combinations, binomial theorem. **Finite probability:** chain rule, law of total probability, and Bayes' theorem."
          },
          tip: { fr: "Identité réflexe en PCSI : $k\\binom{n}{k} = n\\binom{n-1}{k-1}$ permet de calculer $\\sum_{k=0}^n k\\binom{n}{k} = n 2^{n-1}$ en une seule ligne !", en: "$k\\binom{n}{k} = n\\binom{n-1}{k-1}$ immediately gives $\\sum k\\binom{n}{k} = n 2^{n-1}$!" },
          formula: "$$(a+b)^n = \\sum_{k=0}^n \\binom{n}{k} a^k b^{n-k} \\quad ; \\quad k\\binom{n}{k} = n\\binom{n-1}{k-1} \\quad ; \\quad P_B(A) = \\frac{P(A)P_A(B)}{P(B)}$$",
          example: {
            problem: { fr: "Calculer $\\binom{6}{2}$ et $\\sum_{k=0}^5 k\\binom{5}{k}$.", en: "Compute $\\binom{6}{2}$ and $\\sum_{k=0}^5 k\\binom{5}{k}$." },
            steps: [
              { title: { fr: "Appliquer les formules combinatoires", en: "Apply combinatorial identities" }, detail: { fr: "$\\binom{6}{2} = \\frac{6\\times 5}{2} = 15$ et $\\sum_{k=0}^5 k\\binom{5}{k} = 5 \\times 2^4 = 80$.", en: "$15$ and $5 \\times 16 = 80$." } }
            ],
            conclusion: { fr: "$\\binom{6}{2} = 15$ et la somme vaut $80$.", en: "$15$ and $80$." }
          },
          exercises: [
            { question: { fr: "Calculer $\\binom{7}{2}$.", en: "Compute $\\binom{7}{2}$." }, answers: ["21"], hint: { fr: "$7\\times 6 / 2$.", en: "$21$." }, solution: { fr: "$21$.", en: "$21$." } },
            { question: { fr: "Nombre de sous-ensembles d'un ensemble à $6$ éléments ?", en: "Number of subsets of a 6-element set?" }, answers: ["64"], hint: { fr: "$2^6 = 64$.", en: "$64$." }, solution: { fr: "$64$.", en: "$64$." } },
            { question: { fr: "Calculer $5!$.", en: "Compute $5!$." }, answers: ["120"], hint: { fr: "$5\\times 4\\times 3\\times 2$.", en: "$120$." }, solution: { fr: "$120$.", en: "$120$." } },
            { question: { fr: "Calculer $\\sum_{k=0}^4 k\\binom{4}{k}$.", en: "Compute $\\sum_{k=0}^4 k\\binom{4}{k}$." }, answers: ["32"], hint: { fr: "$4 \\times 2^3$.", en: "$32$." }, solution: { fr: "$32$.", en: "$32$." } },
            { question: { fr: "Calculer $\\sum_{k=0}^5 (-1)^k \\binom{5}{k}$.", en: "Compute $\\sum_{k=0}^5 (-1)^k \\binom{5}{k}$." }, answers: ["0"], hint: { fr: "$(1 - 1)^5 = 0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Calculer $\\binom{8}{3}$.", en: "Compute $\\binom{8}{3}$." }, answers: ["56"], hint: { fr: "$8\\times 7\\times 6 / 6$.", en: "$56$." }, solution: { fr: "$56$.", en: "$56$." } },
            { question: { fr: "Nombre d'applications d'un ensemble de cardinal $3$ dans un ensemble de cardinal $4$ ?", en: "Number of functions from a 3-element set to a 4-element set?" }, answers: ["64"], hint: { fr: "$4^3 = 64$.", en: "$64$." }, solution: { fr: "$64$.", en: "$64$." } },
            { question: { fr: "Si $P(A) = 0{,}5$, $P_A(B) = 0{,}6$ et $P_{\\bar{A}}(B) = 0{,}2$, calculer $P(B)$.", en: "If $P(A)=0.5, P_A(B)=0.6, P_{\\bar{A}}(B)=0.2$, find $P(B)$." }, answers: ["0.4", "0,4"], hint: { fr: "$0{,}5\\times 0{,}6 + 0{,}5\\times 0{,}2$.", en: "$0.4$." }, solution: { fr: "$0{,}4$.", en: "$0.4$." } },
            { question: { fr: "Dans l'exercice précédent, calculer $P_B(A)$ par Bayes.", en: "In the previous exercise, find $P_B(A)$ via Bayes." }, answers: ["0.75", "0,75", "3/4"], hint: { fr: "$0{,}3 / 0{,}4$.", en: "$0.75$." }, solution: { fr: "$0{,}75$.", en: "$0.75$." } },
            { question: { fr: "Si $A$ et $B$ sont indépendants avec $P(A) = 0{,}4$ et $P(B) = 0{,}5$, calculer $P(A \\cup B)$.", en: "If $A, B$ are independent with $P(A)=0.4, P(B)=0.5$, find $P(A \\cup B)$." }, answers: ["0.7", "0,7"], hint: { fr: "$0{,}4 + 0{,}5 - 0{,}2$.", en: "$0.7$." }, solution: { fr: "$0{,}7$.", en: "$0.7$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Calculer $\\binom{9}{2}$.", en: "Compute $\\binom{9}{2}$." }, answers: ["36"], hint: { fr: "$9\\times 8 / 2$.", en: "$36$." }, solution: { fr: "$36$.", en: "$36$." } },
        { question: { fr: "Calculer $\\sum_{k=0}^6 k\\binom{6}{k}$.", en: "Compute $\\sum_{k=0}^6 k\\binom{6}{k}$." }, answers: ["192"], hint: { fr: "$6 \\times 2^5 = 6 \\times 32$.", en: "$192$." }, solution: { fr: "$192$.", en: "$192$." } },
        { question: { fr: "Nombre d'injections d'un ensemble à $2$ éléments dans un ensemble à $5$ éléments ?", en: "Number of injections from a 2-set to a 5-set?" }, answers: ["20"], hint: { fr: "$5 \\times 4$.", en: "$20$." }, solution: { fr: "$20$.", en: "$20$." } },
        { question: { fr: "Calculer $\\sum_{k=0}^4 2^k \\binom{4}{k}$.", en: "Compute $\\sum_{k=0}^4 2^k \\binom{4}{k}$." }, answers: ["81"], hint: { fr: "$(1 + 2)^4 = 3^4$.", en: "$81$." }, solution: { fr: "$81$.", en: "$81$." } },
        { question: { fr: "Si $P(A)=0{,}2$, $P_A(B)=0{,}5$ et $P(B)=0{,}25$, calculer $P_B(A)$.", en: "If $P(A)=0.2, P_A(B)=0.5, P(B)=0.25$, find $P_B(A)$." }, answers: ["0.4", "0,4"], hint: { fr: "$0{,}1 / 0{,}25$.", en: "$0.4$." }, solution: { fr: "$0{,}4$.", en: "$0.4$." } }
      ]
    }
  },

  // 9. PC — Couples de variables aléatoires et loi des grands nombres (séparé d'Isométries)
  {
    yearId: "pc",
    themeId: "pc-proba",
    chapter: {
      id: "pc-lgn-va",
      title: { fr: "Couples de variables aléatoires, covariance et loi des grands nombres", en: "Joint Random Variables, Covariance & Law of Large Numbers" },
      subtitle: { fr: "Lois marginales, indépendance, covariance, inégalités de Markov & Bienaymé-Tchebychev et LGN", en: "Marginal laws, independence, covariance, Markov, Chebyshev & Weak Law of Large Numbers" },
      sections: [
        {
          title: { fr: "1. Couples de variables aléatoires, covariance et loi faible des grands nombres", en: "1. Joint Random Variables, Covariance & Weak LLN" },
          content: {
            fr: "**Couples de variables aléatoires discrètes $(X, Y)$ :**\n- **Lois marginales** : $P(X=x) = \\sum_y P(X=x, Y=y)$.\n- **Indépendance** : $\\forall x, y,\\; P(X=x, Y=y) = P(X=x)P(Y=y)$, impliquant $\\mathbb{E}[XY] = \\mathbb{E}[X]\\mathbb{E}[Y]$.\n- **Covariance** : $\\text{Cov}(X, Y) = \\mathbb{E}[XY] - \\mathbb{E}[X]\\mathbb{E}[Y]$ ($0$ si indépendantes), et $V(X + Y) = V(X) + V(Y) + 2\\text{Cov}(X, Y)$.\n\n**Inégalités de concentration et Loi Faible des Grands Nombres (LFGN) :**\n- **Markov** ($X \\ge 0$) : $P(X \\ge a) \\le \\frac{\\mathbb{E}[X]}{a}$. **Bienaymé-Tchebychev** : $P(|X - \\mathbb{E}[X]| \\ge \\varepsilon) \\le \\frac{V(X)}{\\varepsilon^2}$.\n- **LFGN** : pour $(X_k)$ i.i.d. d'espérance $m$ et variance $\\sigma^2$, la moyenne empirique $\\bar{X}_n = \\frac{1}{n}\\sum_{k=1}^n X_k$ vérifie :\n$$P(|\\bar{X}_n - m| \\ge \\varepsilon) \\le \\frac{\\sigma^2}{n\\varepsilon^2} \\xrightarrow{n\\to+\\infty} 0.$$",
            en: "**Joint RVs:** Marginal sums, independence $\\implies \\text{Cov}(X,Y) = 0$, $V(X+Y) = V(X)+V(Y)+2\\text{Cov}(X,Y)$. **Weak LLN:** $P(|\\bar{X}_n - m| \\ge \\varepsilon) \\le \\sigma^2/(n\\varepsilon^2) \\to 0$."
          },
          tip: { fr: "Attention : $\\text{Cov}(X, Y) = 0$ n'entraîne PAS l'indépendance en général (seule la réciproque « indépendantes $\\implies \\text{Cov} = 0$ » est toujours vraie) !", en: "Zero covariance does NOT imply independence in general — only independence $\\implies \\text{Cov} = 0$ always holds!" },
          formula: "$$\\text{Cov}(X, Y) = \\mathbb{E}[XY] - \\mathbb{E}[X]\\mathbb{E}[Y] \\quad ; \\quad P(|\\bar{X}_n - m| \\ge \\varepsilon) \\le \\frac{\\sigma^2}{n\\varepsilon^2}$$",
          example: {
            problem: { fr: "Soient $(X_k)$ i.i.d. de variance $\\sigma^2 = 9$ et d'espérance $m$. Majorer $P(|\\bar{X}_{100} - m| \\ge 1)$ par Bienaymé-Tchebychev.", en: "For i.i.d. $(X_k)$ with $\\sigma^2 = 9$, bound $P(|\\bar{X}_{100} - m| \\ge 1)$ using Chebyshev." },
            steps: [
              { title: { fr: "Appliquer Bienaymé-Tchebychev à $\\bar{X}_{100}$", en: "Apply Chebyshev to $\\bar{X}_{100}$" }, detail: { fr: "$V(\\bar{X}_{100}) = \\frac{\\sigma^2}{100} = 0{,}09$, donc $P(|\\bar{X}_{100} - m| \\ge 1) \\le \\frac{0{,}09}{1^2} = 0{,}09$.", en: "$P(|\\bar{X}_{100} - m| \\ge 1) \\le 9/100 = 0.09$." } }
            ],
            conclusion: { fr: "$P(|\\bar{X}_{100} - m| \\ge 1) \\le 0{,}09$.", en: "Bounded above by $0.09$." }
          },
          exercises: [
            { question: { fr: "Si $\\mathbb{E}[X] = 2$, $\\mathbb{E}[Y] = 3$ et $\\mathbb{E}[XY] = 10$, calculer $\\text{Cov}(X, Y)$.", en: "If $\\mathbb{E}[X]=2, \\mathbb{E}[Y]=3, \\mathbb{E}[XY]=10$, find $\\text{Cov}(X,Y)$." }, answers: ["4"], hint: { fr: "$10 - 2\\times 3$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Si $V(X) = 5$, $V(Y) = 4$ et $\\text{Cov}(X, Y) = 2$, calculer $V(X + Y)$.", en: "If $V(X)=5, V(Y)=4, \\text{Cov}(X,Y)=2$, find $V(X+Y)$." }, answers: ["13"], hint: { fr: "$5 + 4 + 2\\times 2$.", en: "$13$." }, solution: { fr: "$13$.", en: "$13$." } },
            { question: { fr: "Si $X$ et $Y$ sont indépendantes avec $V(X) = 6$ et $V(Y) = 3$, calculer $V(X - Y)$.", en: "For independent $X, Y$ with $V(X)=6, V(Y)=3$, find $V(X-Y)$." }, answers: ["9"], hint: { fr: "$V(X) + (-1)^2 V(Y) = 6 + 3$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
            { question: { fr: "Si $X \\ge 0$ a pour espérance $\\mathbb{E}[X] = 4$, majorant de Markov pour $P(X \\ge 16)$ ?", en: "Markov upper bound on $P(X \\ge 16)$ if $\\mathbb{E}[X] = 4$?" }, answers: ["0.25", "1/4"], hint: { fr: "$4/16$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
            { question: { fr: "Majorant de Bienaymé-Tchebychev de $P(|X - m| \\ge 2)$ si $V(X) = 1$ ?", en: "Chebyshev upper bound on $P(|X-m| \\ge 2)$ if $V(X) = 1$?" }, answers: ["0.25", "1/4"], hint: { fr: "$1 / 2^2$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
            { question: { fr: "Pour $(X_k)$ i.i.d. de variance $16$, calculer $V(\\bar{X}_4)$.", en: "For i.i.d. $(X_k)$ with variance $16$, find $V(\\bar{X}_4)$." }, answers: ["4"], hint: { fr: "$16 / 4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Calculer $\\text{Cov}(X, X)$ si $V(X) = 7$.", en: "Compute $\\text{Cov}(X, X)$ if $V(X) = 7$." }, answers: ["7"], hint: { fr: "$\\text{Cov}(X, X) = V(X)$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
            { question: { fr: "Si $\\text{Cov}(X, Y) = 3$, que vaut $\\text{Cov}(2X + 1, 5Y - 4)$ ?", en: "If $\\text{Cov}(X,Y) = 3$, find $\\text{Cov}(2X+1, 5Y-4)$." }, answers: ["30"], hint: { fr: "Bilinéarité : $2 \\times 5 \\times 3$.", en: "$30$." }, solution: { fr: "$30$.", en: "$30$." } },
            { question: { fr: "Pour $(X_k)$ i.i.d. de variance $4$, quel entier minimal $n$ assure $\\frac{\\sigma^2}{n \\varepsilon^2} \\le 0{,}04$ pour $\\varepsilon = 1$ ?", en: "Minimum $n$ such that $4 / (n \\cdot 1^2) \\le 0.04$?" }, answers: ["100"], hint: { fr: "$4 / 0{,}04 = 100$.", en: "$100$." }, solution: { fr: "$100$.", en: "$100$." } },
            { question: { fr: "Si $X$ et $Y$ sont indépendantes, que vaut toujours $\\text{Cov}(X, Y)$ ?", en: "If $X, Y$ are independent, what is $\\text{Cov}(X, Y)$?" }, answers: ["0"], hint: { fr: "$\\mathbb{E}[XY] = \\mathbb{E}[X]\\mathbb{E}[Y]$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Si $\\mathbb{E}[X]=4, \\mathbb{E}[Y]=2, \\mathbb{E}[XY]=11$, calculer $\\text{Cov}(X, Y)$.", en: "Compute $\\text{Cov}(X,Y)$ for $\\mathbb{E}[X]=4, \\mathbb{E}[Y]=2, \\mathbb{E}[XY]=11$." }, answers: ["3"], hint: { fr: "$11 - 8$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
        { question: { fr: "Si $V(X)=10, V(Y)=6, \\text{Cov}(X,Y)=-2$, calculer $V(X+Y)$.", en: "Find $V(X+Y)$ for $V(X)=10, V(Y)=6, \\text{Cov}=-2$." }, answers: ["12"], hint: { fr: "$10 + 6 - 4$.", en: "$12$." }, solution: { fr: "$12$.", en: "$12$." } },
        { question: { fr: "Majorant de Markov pour $P(X \\ge 10)$ si $X \\ge 0$ et $\\mathbb{E}[X] = 2$ ?", en: "Markov bound on $P(X \\ge 10)$ if $\\mathbb{E}[X]=2$?" }, answers: ["0.2", "1/5"], hint: { fr: "$2/10$.", en: "$0.2$." }, solution: { fr: "$0{,}2$.", en: "$0.2$." } },
        { question: { fr: "Majorant de Bienaymé-Tchebychev de $P(|\\bar{X}_{25} - m| \\ge 1)$ si $\\sigma^2 = 5$ ?", en: "Chebyshev bound on $P(|\\bar{X}_{25}-m| \\ge 1)$ for $\\sigma^2=5$?" }, answers: ["0.2", "1/5"], hint: { fr: "$5/25$.", en: "$0.2$." }, solution: { fr: "$0{,}2$.", en: "$0.2$." } },
        { question: { fr: "$\\text{Cov}(X, Y) = 0$ implique-t-il toujours que $X$ et $Y$ sont indépendantes : oui (1) ou non (0) ?", en: "Does $\\text{Cov}(X,Y)=0$ always imply independence: yes (1) or no (0)?" }, answers: ["0"], hint: { fr: "Faux en général.", en: "No (0)." }, solution: { fr: "$0$ (non).", en: "$0$." } }
      ]
    }
  },

  // 10. PSI — Séries numériques et critères de convergence (séparé de Séries de fonctions & Intégrales)
  {
    yearId: "psi",
    themeId: "psi-analyse",
    chapter: {
      id: "psi-series-numeriques",
      title: { fr: "Séries numériques et critères de convergence", en: "Numerical Series & Convergence Criteria" },
      subtitle: { fr: "Séries de référence, comparaison série-intégrale, règle de d'Alembert, convergence absolue et CSSA", en: "Reference series, integral test, ratio test, absolute convergence & alternating series (CSSA)" },
      sections: [
        {
          title: { fr: "1. Critères de convergence des séries numériques (Riemann, d'Alembert, CSSA)", en: "1. Convergence Criteria (Riemann, Ratio Test, CSSA)" },
          content: {
            fr: "**Séries à termes positifs :**\n- **Riemann** : $\\sum \\frac{1}{n^\\alpha}$ converge $\\iff \\alpha > 1$. **Géométrique** : $\\sum q^n = \\frac{1}{1-q}$ ($|q| < 1$).\n- **Comparaison et équivalents** : si $0 \\le u_n \\le v_n$ ou $u_n \\sim v_n$, les séries sont de même nature.\n- **Comparaison série-intégrale** : si $f$ est continue, positive et décroissante sur $[1, +\\infty[$, alors $\\sum f(n)$ et $\\int_1^{+\\infty} f(t)\\,dt$ sont de **même nature**.\n- **Règle de d'Alembert** : si $u_{n+1}/u_n \\to \\ell$, alors $\\ell < 1 \\implies$ CV, $\\ell > 1 \\implies$ DV.\n\n**Séries à termes quelconques :**\n- **Convergence absolue** : $\\sum |u_n|$ CV $\\implies \\sum u_n$ CV.\n- **Critère spécial des séries alternées (CSSA)** : si $(a_n)$ est positive, décroissante vers $0$, alors $\\sum (-1)^n a_n$ converge et $|R_N| \\le a_{N+1}$.",
            en: "**Positive series:** Riemann ($\\alpha > 1$), geometric ($|q|<1$), comparison/equivalents, integral test, ratio test. **General series:** absolute convergence and Leibniz alternating series test ($|R_N| \\le a_{N+1}$)."
          },
          tip: { fr: "Pour une série à signe alterné comme $\\sum \\frac{(-1)^n}{n^\\alpha}$, teste d'abord la convergence absolue ($\\alpha > 1$), puis le CSSA pour $0 < \\alpha \\le 1$ (semi-convergence) !", en: "For alternating series $\\sum (-1)^n / n^\\alpha$, check absolute convergence ($\\alpha > 1$) first, then CSSA for $0 < \\alpha \\le 1$!" },
          formula: "$$\\sum f(n) \\text{ cv} \\iff \\int_1^{+\\infty} f(t)\\,dt \\text{ cv} \\quad ; \\quad |R_N| \\le a_{N+1} \\; (\\text{CSSA})$$",
          example: {
            problem: { fr: "Déterminer la nature de $\\sum \\frac{n!}{n^n}$ par d'Alembert et de $\\sum \\frac{(-1)^n}{\\sqrt{n}}$ par le CSSA.", en: "Test $\\sum n!/n^n$ via ratio test and $\\sum (-1)^n/\\sqrt{n}$ via CSSA." },
            steps: [
              { title: { fr: "Appliquer d'Alembert et le CSSA", en: "Apply ratio test and CSSA" }, detail: { fr: "$\\frac{u_{n+1}}{u_n} = \\left(1 + \\frac{1}{n}\\right)^{-n} \\to \\frac{1}{e} < 1 \\implies$ convergence. Pour $\\frac{(-1)^n}{\\sqrt{n}}$, $a_n = \\frac{1}{\\sqrt{n}} \\downarrow 0 \\implies$ convergence par le CSSA (semi-convergente).", en: "Ratio $\\to 1/e < 1$ (converges); $1/\\sqrt{n} \\downarrow 0$ gives conditional convergence by CSSA." } }
            ],
            conclusion: { fr: "Les deux séries convergent (la première absolument, la seconde semi-convergente).", en: "Both converge (first absolutely, second conditionally)." }
          },
          exercises: [
            { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\left(\\frac{2}{5}\\right)^n$ (fraction).", en: "Compute $\\sum_{n=0}^\\infty (2/5)^n$ (fraction)." }, answers: ["5/3"], hint: { fr: "$1/(3/5)$.", en: "$5/3$." }, solution: { fr: "$5/3$.", en: "$5/3$." } },
            { question: { fr: "La série harmonique alternée $\\sum_{n\\ge 1} \\frac{(-1)^n}{n}$ converge-t-elle : oui (1) ou non (0) ?", en: "Does $\\sum (-1)^n / n$ converge: yes (1) or no (0)?" }, answers: ["1"], hint: { fr: "CSSA.", en: "Yes (1)." }, solution: { fr: "$1$ (converge vers $-\\ln 2$).", en: "$1$." } },
            { question: { fr: "La série $\\sum_{n\\ge 1} \\frac{(-1)^n}{n}$ est-elle absolument convergente : oui (1) ou non (0) ?", en: "Is $\\sum (-1)^n / n$ absolutely convergent: yes (1) or no (0)?" }, answers: ["0"], hint: { fr: "$\\sum 1/n$ diverge.", en: "No (0)." }, solution: { fr: "$0$ (semi-convergente).", en: "$0$." } },
            { question: { fr: "Pour $\\sum_{n\\ge 1} \\frac{(-1)^n}{n^2}$, majoration CSSA de $|R_9|$ (décimal ou fraction) ?", en: "CSSA bound on $|R_9|$ for $\\sum (-1)^n / n^2$?" }, answers: ["0.01", "1/100"], hint: { fr: "$a_{10} = 1/10^2 = 0{,}01$.", en: "$0.01$." }, solution: { fr: "$0{,}01$.", en: "$0.01$." } },
            { question: { fr: "Par comparaison série-intégrale, $\\sum_{n\\ge 2} \\frac{1}{n\\ln n}$ converge-t-elle : oui (1) ou non (0) ?", en: "By integral test, does $\\sum_{n\\ge 2} \\frac{1}{n\\ln n}$ converge: yes (1) or no (0)?" }, answers: ["0"], hint: { fr: "$\\int_2^X \\frac{dt}{t\\ln t} = \\ln(\\ln X) \\to +\\infty$.", en: "No (0)." }, solution: { fr: "$0$ (diverge).", en: "$0$." } },
            { question: { fr: "Par comparaison série-intégrale, $\\sum_{n\\ge 2} \\frac{1}{n(\\ln n)^2}$ converge-t-elle : oui (1) ou non (0) ?", en: "Does $\\sum_{n\\ge 2} \\frac{1}{n(\\ln n)^2}$ converge: yes (1) or no (0)?" }, answers: ["1"], hint: { fr: "$\\int_2^{+\\infty} \\frac{dt}{t(\\ln t)^2} = \\frac{1}{\\ln 2} < +\\infty$.", en: "Yes (1)." }, solution: { fr: "$1$ (converge).", en: "$1$." } },
            { question: { fr: "Limite de $u_{n+1}/u_n$ (d'Alembert) pour $u_n = \\frac{3^n}{n!}$ ?", en: "Ratio limit $u_{n+1}/u_n$ for $3^n/n!$?" }, answers: ["0"], hint: { fr: "$3/(n+1) \\to 0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Calculer $\\sum_{n=1}^{+\\infty} \\frac{4}{n(n+1)}$.", en: "Compute $\\sum_{n=1}^\\infty 4/(n(n+1))$." }, answers: ["4"], hint: { fr: "$4 \\times 1$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\frac{3^n}{4^n}$.", en: "Compute $\\sum_{n=0}^\\infty (3/4)^n$." }, answers: ["4"], hint: { fr: "$1/(1-3/4)$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Limite de $u_{n+1}/u_n$ pour $u_n = \\frac{2^n}{5^n}$ (décimal ou fraction) ?", en: "Ratio $u_{n+1}/u_n$ for $(2/5)^n$?" }, answers: ["0.4", "2/5"], hint: { fr: "$2/5$.", en: "$0.4$." }, solution: { fr: "$0{,}4$.", en: "$0.4$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} (-1/4)^n$ (décimal ou fraction).", en: "Compute $\\sum_{n=0}^\\infty (-1/4)^n$." }, answers: ["0.8", "4/5"], hint: { fr: "$1/(5/4)$.", en: "$0.8$." }, solution: { fr: "$0{,}8$.", en: "$0.8$." } },
        { question: { fr: "Majoration CSSA de $|R_4|$ pour $\\sum_{n\\ge 1} \\frac{(-1)^n}{n}$ (décimal ou fraction) ?", en: "CSSA bound on $|R_4|$ for $\\sum (-1)^n/n$?" }, answers: ["0.2", "1/5"], hint: { fr: "$a_5 = 1/5$.", en: "$0.2$." }, solution: { fr: "$0{,}2$.", en: "$0.2$." } },
        { question: { fr: "La série $\\sum \\frac{n^2}{2^n}$ converge-t-elle : oui (1) ou non (0) ?", en: "Does $\\sum n^2 / 2^n$ converge: yes (1) or no (0)?" }, answers: ["1"], hint: { fr: "D'Alembert $\\to 1/2 < 1$.", en: "Yes (1)." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "La série $\\sum \\frac{1}{n \\ln(n)^3}$ ($n \\ge 2$) converge-t-elle : oui (1) ou non (0) ?", en: "Does $\\sum_{n\\ge 2} 1/(n (\\ln n)^3)$ converge: yes (1) or no (0)?" }, answers: ["1"], hint: { fr: "Bertrand $\\beta = 3 > 1$.", en: "Yes (1)." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Pour une série à termes positifs, si $u_{n+1}/u_n \\to 1$, la règle de d'Alembert permet-elle de conclure : oui (1) ou non (0) ?", en: "When $u_{n+1}/u_n \\to 1$, is the ratio test conclusive: yes (1) or no (0)?" }, answers: ["0"], hint: { fr: "Cas douteux ($\\ell = 1$).", en: "No (0)." }, solution: { fr: "$0$ (cas douteux).", en: "$0$." } }
      ]
    }
  }
];
