// Detailed explanations, pitfall tips, and step-by-step worked examples for Terminale & Maths Expertes
window.COURS_DETAILS_2 = {
  "term-limites-suites": [
    {
      content: {
        fr: "**Comprendre la limite d'une suite :**\nÉtudier la limite de $(u_n)$ quand $n \\to +\\infty$, c'est regarder vers quelle valeur les termes se stabilisent quand $n$ devient gigantesque.\n- Si $(u_n)$ s'approche d'un nombre fini $\\ell$, elle **converge** vers $\\ell$.\n- Si elle dépasse tout nombre aussi grand soit-il, elle **diverge** vers $+\\infty$ (ou $-\\infty$).\n\n**Deux réflexes fondamentaux :**\n1. **Suites géométriques $(q^n)$** : si $-1 < q < 1$, alors $q^n \\to 0$ ; si $q > 1$, alors $q^n \\to +\\infty$.\n2. **Lever une forme indéterminée $\\frac{\\infty}{\\infty}$** : on **factorise numérateur et dénominateur par le terme dominant** (la plus grande puissance de $n$), puis on simplifie !",
        en: "**Understanding sequence limits:**\nAs $n \\to +\\infty$, either $(u_n)$ settles near a finite limit $\\ell$ (**converges**) or grows unbounded (**diverges**).\n\n**Two core techniques:**\n1. **Geometric powers**: $|q| < 1 \\implies q^n \\to 0$; $q > 1 \\implies q^n \\to +\\infty$.\n2. **Resolving $\\frac{\\infty}{\\infty}$**: factor out the **highest power of $n$** from numerator and denominator, then cancel!"
      },
      tip: {
        fr: "Si une suite récurrente $u_{n+1} = a u_n + b$ converge vers $\\ell$, sa limite vérifie l'équation du point fixe $\\ell = a\\ell + b$ !",
        en: "If a linear recurrence $u_{n+1} = a u_n + b$ converges to $\\ell$, solve the fixed-point equation $\\ell = a\\ell + b$!"
      },
      example: {
        problem: {
          fr: "Déterminer $\\lim_{n\\to+\\infty} \\frac{6n - 5}{2n + 1}$.",
          en: "Find $\\lim_{n\\to+\\infty} \\frac{6n - 5}{2n + 1}$."
        },
        steps: [
          {
            title: { fr: "Repérer la forme indéterminée", en: "Spot the indeterminate form" },
            detail: { fr: "Numérateur et dénominateur tendent tous deux vers $+\\infty$ : c'est une forme indéterminée « $\\frac{\\infty}{\\infty}$ ».", en: "Both top and bottom tend to $+\\infty$ ($\\frac{\\infty}{\\infty}$)." }
          },
          {
            title: { fr: "Factoriser par le terme dominant $n$", en: "Factor out the dominant term $n$" },
            detail: { fr: "$\\frac{6n - 5}{2n + 1} = \\frac{n(6 - 5/n)}{n(2 + 1/n)} = \\frac{6 - 5/n}{2 + 1/n}$.", en: "$\\frac{n(6 - 5/n)}{n(2 + 1/n)} = \\frac{6 - 5/n}{2 + 1/n}$." }
          },
          {
            title: { fr: "Passer à la limite", en: "Take the limit as $n \\to +\\infty$" },
            detail: { fr: "Comme $\\frac{5}{n} \\to 0$ et $\\frac{1}{n} \\to 0$, le quotient tend vers $\\frac{6 - 0}{2 + 0} = 3$.", en: "Since $5/n \\to 0$ and $1/n \\to 0$, the limit is $6/2 = 3$." }
          }
        ],
        conclusion: {
          fr: "$\\lim_{n\\to+\\infty} \\frac{6n - 5}{2n + 1} = 3$.",
          en: "$\\lim_{n\\to+\\infty} \\frac{6n - 5}{2n + 1} = 3$."
        }
      }
    },
    {
      content: {
        fr: "**L'effet domino : le raisonnement par récurrence**\nPour prouver qu'une propriété $P(n)$ est vraie pour tout entier $n \\ge n_0$ :\n1. **Initialisation** : on fait tomber le premier domino en vérifiant $P(n_0)$.\n2. **Hérédité** : on suppose $P(k)$ vraie (hypothèse de récurrence) et on démontre $P(k+1)$.\n3. **Conclusion** : par principe de récurrence, $P(n)$ est vraie pour tout $n \\ge n_0$.\n\n**Le théorème des gendarmes :**\nQuand une suite oscille (avec $(-1)^n$, $\\sin(n)$ ou $\\cos(n)$), on l'**encadre** entre deux suites $v_n \\le u_n \\le w_n$ qui convergent toutes deux vers la **même limite $\\ell$** : coincée entre les deux, $u_n$ est forcée de tendre vers $\\ell$ !",
        en: "**Domino effect — Mathematical Induction:**\n1. **Base case**: verify $P(n_0)$.\n2. **Inductive step**: assume $P(k)$ and prove $P(k+1)$.\n3. **Conclusion**: $P(n)$ holds for all $n \\ge n_0$.\n\n**Squeeze Theorem:**\nFor oscillating terms like $\\sin(n)$ or $(-1)^n$, trap $v_n \\le u_n \\le w_n$ where both outer bounds converge to the same limit $\\ell$."
      },
      tip: {
        fr: "Dès que tu vois $\\sin(n)$, $\\cos(n)$ ou $(-1)^n$ dans une limite, commence immédiatement par écrire $-1 \\le \\dots \\le 1$ !",
        en: "Whenever you see $\\sin(n)$, $\\cos(n)$, or $(-1)^n$ in a limit, start immediately with $-1 \\le \\dots \\le 1$!"
      },
      example: {
        problem: {
          fr: "Déterminer $\\lim_{n\\to+\\infty} \\left(7 + \\frac{\\sin(n)}{n}\\right)$.",
          en: "Find $\\lim_{n\\to+\\infty} \\left(7 + \\frac{\\sin(n)}{n}\\right)$."
        },
        steps: [
          {
            title: { fr: "Encadrer le terme oscillant $\\sin(n)$", en: "Bound the oscillating term $\\sin(n)$" },
            detail: { fr: "Pour tout $n \\ge 1$, $-1 \\le \\sin(n) \\le 1$.", en: "For all $n \\ge 1$, $-1 \\le \\sin(n) \\le 1$." }
          },
          {
            title: { fr: "Diviser par $n > 0$ puis ajouter $7$", en: "Divide by $n > 0$ and add $7$" },
            detail: { fr: "$7 - \\frac{1}{n} \\le 7 + \\frac{\\sin(n)}{n} \\le 7 + \\frac{1}{n}$.", en: "$7 - \\frac{1}{n} \\le 7 + \\frac{\\sin(n)}{n} \\le 7 + \\frac{1}{n}$." }
          },
          {
            title: { fr: "Appliquer le théorème des gendarmes", en: "Apply the Squeeze Theorem" },
            detail: { fr: "Or $\\lim (7 - \\frac{1}{n}) = 7$ et $\\lim (7 + \\frac{1}{n}) = 7$. Les deux gendarmes convergent vers $7$.", en: "Both $7 - 1/n$ and $7 + 1/n$ tend to $7$." }
          }
        ],
        conclusion: {
          fr: "Par le théorème des gendarmes, $\\lim_{n\\to+\\infty} \\left(7 + \\frac{\\sin(n)}{n}\\right) = 7$.",
          en: "By the Squeeze Theorem, the limit is $7$."
        }
      }
    }
  ],
  "term-logarithme": [
    {
      content: {
        fr: "**Comprendre $\\ln(x)$ : l'opération inverse de $e^x$**\nLe logarithme népérien répond à la question : « À quelle puissance faut-il élever $e$ pour obtenir $y$ ? ». Autrement dit, pour $y > 0$ : **$e^x = y \\iff x = \\ln(y)$**.\n- $\\ln$ n'est défini que sur **$]0 ; +\\infty[$** (jamais en $0$, jamais pour un nombre négatif !).\n- Valeurs clés : $\\ln(1) = 0$ (car $e^0 = 1$) et $\\ln(e) = 1$ (car $e^1 = e$).\n\n**Super-pouvoir algébrique :**\n$\\ln$ transforme les **produits en sommes**, les **quotients en différences**, et **fait descendre les exposants** : $\\ln(a^n) = n\\ln(a)$. C'est l'outil idéal pour isoler une inconnue $n$ coincée en exposant !",
        en: "**Understanding $\\ln(x)$ as the inverse of $e^x$:**\nFor $y > 0$, **$e^x = y \\iff x = \\ln(y)$**. Domain is strictly **$(0, +\\infty)$**, with $\\ln(1) = 0$ and $\\ln(e) = 1$.\n\n**Algebraic superpower:** Converts products to sums ($\\ln(ab) = \\ln a + \\ln b$) and brings exponents down ($\\ln(a^n) = n\\ln a$)."
      },
      tip: {
        fr: "Avant de résoudre une équation avec $\\ln(u(x))$, vérifie toujours le **domaine de validité** $u(x) > 0$ !",
        en: "Before solving any equation with $\\ln(u(x))$, always require $u(x) > 0$!"
      },
      example: {
        problem: {
          fr: "Résoudre l'équation $\\ln(2x - 3) = 0$ sur son domaine de définition.",
          en: "Solve $\\ln(2x - 3) = 0$ on its valid domain."
        },
        steps: [
          {
            title: { fr: "Déterminer le domaine de validité", en: "Find the valid domain" },
            detail: { fr: "Il faut $2x - 3 > 0 \\iff x > 1{,}5$.", en: "We need $2x - 3 > 0 \\iff x > 1.5$." }
          },
          {
            title: { fr: "Utiliser $0 = \\ln(1)$ (ou appliquer $\\exp$)", en: "Rewrite $0 = \\ln(1)$ (or exponentiate)" },
            detail: { fr: "$\\ln(2x - 3) = \\ln(1) \\iff 2x - 3 = 1$.", en: "$2x - 3 = e^0 = 1$." }
          },
          {
            title: { fr: "Résoudre et vérifier dans le domaine", en: "Solve and check domain" },
            detail: { fr: "$2x = 4 \\iff x = 2$. Or $2 > 1{,}5$, donc la solution est valide ✓.", en: "$x = 2$, which satisfies $2 > 1.5$ ✓." }
          }
        ],
        conclusion: {
          fr: "L'unique solution est $x = 2$.",
          en: "The unique solution is $x = 2$."
        }
      }
    },
    {
      content: {
        fr: "**Dériver le logarithme :**\nSur $]0 ; +\\infty[$, $(\\ln x)' = \\frac{1}{x}$. Plus généralement, pour toute fonction $u$ dérivable et strictement positive : **$\\big(\\ln(u)\\big)' = \\frac{u'}{u}$** (la dérivée sur la fonction !).\n\n**La hiérarchie des croissances comparées en $+\\infty$ :**\nÀ l'infini, les trois grandes familles de fonctions ne grandissent pas du tout à la même vitesse :\n$$\\ln(x) \\;\\ll\\; x^n \\;\\ll\\; e^x$$\nL'exponentielle écrase toute puissance, qui écrase le logarithme. Donc $\\lim_{x\\to+\\infty} \\frac{\\ln x}{x} = 0$, $\\lim_{x\\to+\\infty} \\frac{e^x}{x} = +\\infty$, et en $0^+$ : $\\lim_{x\\to 0^+} x\\ln(x) = 0$.",
        en: "**Differentiating $\\ln$:**\n$(\\ln x)' = \\frac{1}{x}$, and by the chain rule **$\\big(\\ln u\\big)' = \\frac{u'}{u}$**.\n\n**Growth rate hierarchy as $x \\to +\\infty$:**\n$$\\ln(x) \\;\\ll\\; x^n \\;\\ll\\; e^x$$\nHence $\\frac{\\ln x}{x} \\to 0$, $\\frac{e^x}{x} \\to +\\infty$, and $\\lim_{x\\to 0^+} x\\ln(x) = 0$."
      },
      tip: {
        fr: "Retiens la hiérarchie visuelle : **Escargot** ($\\ln x$) < **Voiture** ($x^n$) < **Fusée** ($e^x$) !",
        en: "Remember the speed order: **Snail** ($\\ln x$) < **Car** ($x^n$) < **Rocket** ($e^x$)!"
      },
      example: {
        problem: {
          fr: "Étudier les variations de $g(x) = x - \\ln(x)$ sur $]0 ; +\\infty[$.",
          en: "Find the variations of $g(x) = x - \\ln(x)$ on $(0, +\\infty)$."
        },
        steps: [
          {
            title: { fr: "Calculer la dérivée $g'(x)$", en: "Differentiate $g(x)$" },
            detail: { fr: "$g'(x) = 1 - \\frac{1}{x} = \\frac{x - 1}{x}$ sur $]0 ; +\\infty[$.", en: "$g'(x) = 1 - \\frac{1}{x} = \\frac{x - 1}{x}$." }
          },
          {
            title: { fr: "Étudier le signe de $g'(x)$", en: "Determine the sign of $g'(x)$" },
            detail: { fr: "Comme $x > 0$, le signe de $g'(x)$ est celui de $x - 1$ : négatif sur $]0 ; 1[$ et positif sur $]1 ; +\\infty[$.", en: "Since $x > 0$, $g' < 0$ on $(0, 1)$ and $g' > 0$ on $(1, +\\infty)$." }
          },
          {
            title: { fr: "Trouver le minimum", en: "Compute the minimum" },
            detail: { fr: "Le minimum est atteint en $x = 1$ et vaut $g(1) = 1 - \\ln(1) = 1$.", en: "Minimum at $x = 1$ is $g(1) = 1 - 0 = 1$." }
          }
        ],
        conclusion: {
          fr: "$g$ décroît sur $]0 ; 1]$, croît sur $[1 ; +\\infty[$, et admet pour minimum $1$ (d'où $\\ln(x) \\le x - 1$).",
          en: "$g$ decreases on $(0, 1]$, increases on $[1, +\\infty)$, with minimum $1$."
        }
      }
    }
  ],
  "term-integrales": [
    {
      content: {
        fr: "**Primitives et intégrales : lire la dérivée à l'envers**\nTrouver une **primitive** $F$ de $f$, c'est trouver une fonction dont la dérivée redonne $f$ ($F' = f$). Exemples : une primitive de $2x$ est $x^2$, de $e^x$ est $e^x$, de $\\frac{1}{x}$ ($x>0$) est $\\ln(x)$.\n\n**Sens géométrique et théorème fondamental :**\nPour une fonction continue et positive $f$ sur $[a ; b]$, l'intégrale $\\int_a^b f(x)\\,dx$ mesure l'**aire exacte** comprise entre la courbe $\\mathcal{C}_f$ et l'axe des abscisses. On la calcule grâce à une primitive quelconque $F$ : **$\\int_a^b f(x)\\,dx = F(b) - F(a)$**.",
        en: "**Antiderivatives & Definite Integrals:**\n$F$ is an **antiderivative** of $f$ if $F' = f$ (differentiation in reverse!).\nFor continuous $f \\ge 0$ on $[a;b]$, $\\int_a^b f(x)\\,dx$ is the exact **area under the curve**, computed via the Fundamental Theorem: **$F(b) - F(a)$**."
      },
      tip: {
        fr: "Pour être sûr à 100 % de ta primitive $F(x)$, redérive-la mentalement avant de calculer $F(b) - F(a)$ !",
        en: "Always differentiate your antiderivative $F(x)$ mentally to confirm $F'(x) = f(x)$ before evaluating $F(b) - F(a)$!"
      },
      example: {
        problem: {
          fr: "Calculer l'intégrale $I = \\int_1^2 (3x^2 + 2x)\\,dx$.",
          en: "Compute $I = \\int_1^2 (3x^2 + 2x)\\,dx$."
        },
        steps: [
          {
            title: { fr: "Trouver une primitive $F(x)$", en: "Find an antiderivative $F(x)$" },
            detail: { fr: "Une primitive de $3x^2$ est $x^3$, et une primitive de $2x$ est $x^2$. Donc $F(x) = x^3 + x^2$ (vérif : $F'(x) = 3x^2 + 2x$ ✓).", en: "$F(x) = x^3 + x^2$ (check: $F'(x) = 3x^2 + 2x$ ✓)." }
          },
          {
            title: { fr: "Évaluer aux deux bornes $b = 2$ et $a = 1$", en: "Evaluate at $b = 2$ and $a = 1$" },
            detail: { fr: "$F(2) = 2^3 + 2^2 = 8 + 4 = 12$, et $F(1) = 1^3 + 1^2 = 2$.", en: "$F(2) = 12$ and $F(1) = 2$." }
          },
          {
            title: { fr: "Soustraire $F(2) - F(1)$", en: "Subtract $F(2) - F(1)$" },
            detail: { fr: "$I = 12 - 2 = 10$.", en: "$I = 12 - 2 = 10$." }
          }
        ],
        conclusion: {
          fr: "On obtient $\\int_1^2 (3x^2 + 2x)\\,dx = 10$.",
          en: "The integral equals $10$."
        }
      }
    },
    {
      content: {
        fr: "**Qu'est-ce qu'une équation différentielle ?**\nIci, l'inconnue n'est plus un nombre $x$, mais une **fonction $y$** reliée à sa propre dérivée $y'$ !\n- **Équation homogène** $y' = a y$ : les solutions sont $y(x) = C e^{ax}$ ($C \\in \\mathbb{R}$).\n- **Équation complète** $y' = ay + b$ ($a \\neq 0$) : on ajoute la **solution particulière constante** $y_p = -\\frac{b}{a}$ (obtenue en posant $y' = 0$), soit **$y(x) = C e^{ax} - \\frac{b}{a}$**.\n\n**Condition initiale :**\nUne condition comme $y(0) = y_0$ fixe l'unique constante $C$.",
        en: "**What is a differential equation?**\nThe unknown is a **function $y$** related to its derivative $y'$!\n- $y' = ay \\implies y(x) = C e^{ax}$.\n- $y' = ay + b$ ($a \\neq 0$): add the constant equilibrium solution $y_p = -\\frac{b}{a}$, giving **$y(x) = C e^{ax} - \\frac{b}{a}$**.\nAn initial condition $y(0) = y_0$ uniquely fixes $C$."
      },
      tip: {
        fr: "Pour retrouver $-\\frac{b}{a}$ sans jamais hésiter sur le signe, pose simplement $y' = 0$ dans l'équation : $0 = a y_p + b \\implies y_p = -\\frac{b}{a}$ !",
        en: "To avoid sign mistakes on $-b/a$, just plug $y' = 0$ into the equation and solve $0 = ay_p + b$!"
      },
      example: {
        problem: {
          fr: "Trouver l'unique solution de $y' = 2y - 6$ vérifiant $y(0) = 8$.",
          en: "Find the unique solution of $y' = 2y - 6$ with $y(0) = 8$."
        },
        steps: [
          {
            title: { fr: "Trouver la solution constante particulière", en: "Find the constant particular solution" },
            detail: { fr: "On pose $y' = 0$ : $2y_p - 6 = 0 \\implies y_p = 3$.", en: "Set $y' = 0$: $2y_p - 6 = 0 \\implies y_p = 3$." }
          },
          {
            title: { fr: "Écrire la solution générale", en: "Write the general solution" },
            detail: { fr: "$y(x) = C e^{2x} + 3$ où $C \\in \\mathbb{R}$.", en: "$y(x) = C e^{2x} + 3$." }
          },
          {
            title: { fr: "Utiliser la condition initiale $y(0) = 8$", en: "Apply initial condition $y(0) = 8$" },
            detail: { fr: "$y(0) = C e^0 + 3 = C + 3 = 8 \\implies C = 5$.", en: "$C + 3 = 8 \\implies C = 5$." }
          }
        ],
        conclusion: {
          fr: "L'unique solution est $y(x) = 5e^{2x} + 3$.",
          en: "The unique solution is $y(x) = 5e^{2x} + 3$."
        }
      }
    }
  ],
  "term-combinatoire": [
    {
      content: {
        fr: "**Savoir choisir la bonne formule de dénombrement :**\nPose-toi toujours **deux questions** :\n1. **L'ordre compte-t-il ?** (ex. un code PIN oui, une main de cartes non).\n2. **Les répétitions sont-elles autorisées ?**\n- Ordre OUI, répétitions OUI : $n^k$ ($k$-uplets).\n- Ordre OUI, tous les éléments sans répétition : **$n! = n(n-1)\\cdots 1$** (permutations).\n- Ordre NON, sans répétition : **combinaisons $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$** (« $k$ parmi $n$ »).\n\n**Propriétés du triangle de Pascal :**\nSymétrie $\\binom{n}{k} = \\binom{n}{n-k}$ et somme d'une ligne $\\sum_{k=0}^n \\binom{n}{k} = 2^n$ (nombre total de parties d'un ensemble à $n$ éléments).",
        en: "**How to choose the right counting formula:**\nAsk two questions: Does **order** matter? Are **repeats** allowed?\n- Order YES, repeats YES: $n^k$.\n- Order YES, arrange all $n$ items: **$n!$** (permutations).\n- Order NO, no repeats: **$\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$** (combinations).\nRow sum of Pascal's triangle: $\\sum_{k=0}^n \\binom{n}{k} = 2^n$."
      },
      tip: {
        fr: "Pour calculer vite $\\binom{8}{6}$, utilise la symétrie : $\\binom{8}{6} = \\binom{8}{2} = \\frac{8 \\times 7}{2} = 28$ !",
        en: "Use symmetry to compute fast: $\\binom{8}{6} = \\binom{8}{2} = \\frac{8 \\times 7}{2} = 28$!"
      },
      example: {
        problem: {
          fr: "Dans un groupe de $7$ élèves, combien d'équipes différentes de $3$ élèves peut-on former ?",
          en: "From $7$ students, how many different teams of $3$ can be formed?"
        },
        steps: [
          {
            title: { fr: "Choisir le bon modèle", en: "Identify the counting model" },
            detail: { fr: "Dans une équipe, l'ordre des membres ne compte pas et un élève ne peut pas être choisi deux fois : c'est une **combinaison** $\\binom{7}{3}$.", en: "Order doesn't matter and no repeats: a combination $\\binom{7}{3}$." }
          },
          {
            title: { fr: "Écrire la formule avec les factorielles", en: "Write the factorial expression" },
            detail: { fr: "$\\binom{7}{3} = \\frac{7!}{3! \\times 4!} = \\frac{7 \\times 6 \\times 5 \\times 4!}{6 \\times 4!}$.", en: "$\\frac{7!}{3!\\,4!} = \\frac{7 \\times 6 \\times 5}{6}$." }
          },
          {
            title: { fr: "Simplifier", en: "Simplify" },
            detail: { fr: "On simplifie par $4!$ et par $6$ : il reste $7 \\times 5 = 35$.", en: "Cancel $4!$ and $6$, leaving $7 \\times 5 = 35$." }
          }
        ],
        conclusion: {
          fr: "On peut former $35$ équipes différentes.",
          en: "There are $35$ possible teams."
        }
      }
    }
  ],
  "term-geometrie-espace": [
    {
      content: {
        fr: "**Passer du plan 2D à l'espace 3D :**\nOn ajoute simplement une troisième coordonnée $z$ (la **cote**) ! Toutes les formules 2D se généralisent naturellement :\n- Norme : $\\|\\vec{u}\\| = \\sqrt{x^2 + y^2 + z^2}$.\n- Produit scalaire : $\\vec{u}\\cdot\\vec{v} = xx' + yy' + zz'$.\n- Orthogonalité : $\\vec{u} \\perp \\vec{v} \\iff xx' + yy' + zz' = 0$.\n\n**Équation cartésienne d'un plan :**\nUn plan $\\mathcal{P}$ est entièrement déterminé par un point $A$ et un **vecteur normal** $\\vec{n}(a ; b ; c)$ (perpendiculaire au plan). Son équation s'écrit **$ax + by + cz + d = 0$**, où $d$ se trouve en remplaçant $(x;y;z)$ par les coordonnées de $A$.",
        en: "**From 2D to 3D:**\nSimply add a third coordinate $z$! Norm: $\\sqrt{x^2+y^2+z^2}$; dot product: $xx' + yy' + zz'$.\n\n**Equation of a plane:**\nA plane with **normal vector** $\\vec{n}(a;b;c)$ has Cartesian equation **$ax + by + cz + d = 0$**, where $d$ is found by plugging in a known point $A$ on the plane."
      },
      tip: {
        fr: "Deux plans sont parallèles ssi leurs vecteurs normaux sont colinéaires ; ils sont perpendiculaires ssi leurs vecteurs normaux sont orthogonaux ($\\vec{n}_1 \\cdot \\vec{n}_2 = 0$) !",
        en: "Two planes are parallel iff their normals are collinear, and perpendicular iff $\\vec{n}_1 \\cdot \\vec{n}_2 = 0$!"
      },
      example: {
        problem: {
          fr: "Déterminer une équation cartésienne du plan $\\mathcal{P}$ de vecteur normal $\\vec{n}(2 ; -1 ; 3)$ passant par $A(1 ; 4 ; 2)$.",
          en: "Find the Cartesian equation of the plane $\\mathcal{P}$ with normal $\\vec{n}(2;-1;3)$ passing through $A(1;4;2)$."
        },
        steps: [
          {
            title: { fr: "Utiliser les coordonnées du vecteur normal", en: "Use the normal vector coordinates" },
            detail: { fr: "Avec $\\vec{n}(2 ; -1 ; 3)$, l'équation est de la forme $2x - y + 3z + d = 0$.", en: "Equation has the form $2x - y + 3z + d = 0$." }
          },
          {
            title: { fr: "Injecter les coordonnées du point $A(1 ; 4 ; 2)$", en: "Plug in point $A(1;4;2)$" },
            detail: { fr: "$2(1) - 4 + 3(2) + d = 0 \\iff 2 - 4 + 6 + d = 0 \\iff 4 + d = 0$.", en: "$2 - 4 + 6 + d = 0 \\iff 4 + d = 0$." }
          },
          {
            title: { fr: "Isoler $d$", en: "Solve for $d$" },
            detail: { fr: "$d = -4$.", en: "$d = -4$." }
          }
        ],
        conclusion: {
          fr: "Le plan $\\mathcal{P}$ a pour équation cartésienne $2x - y + 3z - 4 = 0$.",
          en: "The plane equation is $2x - y + 3z - 4 = 0$."
        }
      }
    }
  ],
  "term-binomiale": [
    {
      content: {
        fr: "**Reconnaître une loi binomiale $\\mathcal{B}(n, p)$ :**\nPour justifier qu'une variable $X$ suit la loi binomiale, vérifie toujours ces **3 conditions** :\n1. On répète **$n$ fois** la même expérience à **2 issues** (Succès de proba $p$, Échec de proba $1 - p$).\n2. Les répétitions sont **identiques** (même $p$ à chaque fois).\n3. Les répétitions sont **indépendantes** (ex. tirage *avec remise*).\n\n**Formules clés :**\n- Probabilité d'obtenir exactement $k$ succès : $P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}$.\n- **Espérance** (nombre moyen de succès) : **$E(X) = np$**.\n- **Variance** : **$V(X) = np(1 - p)$** et **écart-type** $\\sigma(X) = \\sqrt{np(1-p)}$.",
        en: "**Recognizing $\\mathcal{B}(n, p)$:**\nCheck 3 conditions: $n$ trials, 2 outcomes (Success $p$ / Failure $1-p$), **identical** and **independent**.\n\n**Key formulas:**\n- $P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}$\n- Mean: **$E(X) = np$**\n- Variance: **$V(X) = np(1-p)$**, std dev: $\\sigma(X) = \\sqrt{np(1-p)}$."
      },
      tip: {
        fr: "N'oublie jamais le coefficient $\\binom{n}{k}$ devant $p^k(1-p)^{n-k}$ : il compte le nombre de façons de placer les $k$ succès parmi les $n$ essais !",
        en: "Never forget $\\binom{n}{k}$ in front of $p^k(1-p)^{n-k}$—it counts how many orders those $k$ successes can occur in!"
      },
      example: {
        problem: {
          fr: "On lance $3$ fois une pièce équilibrée ($X \\sim \\mathcal{B}(3 ; 0{,}5)$). Calculer $P(X = 2)$, $E(X)$ et $V(X)$.",
          en: "Toss a fair coin $3$ times ($X \\sim \\mathcal{B}(3, 0.5)$). Find $P(X=2)$, $E(X)$, and $V(X)$."
        },
        steps: [
          {
            title: { fr: "Identifier les paramètres $n$ et $p$", en: "Identify $n$ and $p$" },
            detail: { fr: "$n = 3$ essais indépendants, $p = 0{,}5$, $1 - p = 0{,}5$.", en: "$n = 3$, $p = 0.5$, $1 - p = 0.5$." }
          },
          {
            title: { fr: "Calculer $P(X = 2)$", en: "Compute $P(X = 2)$" },
            detail: { fr: "$P(X = 2) = \\binom{3}{2} (0{,}5)^2 (0{,}5)^1 = 3 \\times \\frac{1}{8} = \\frac{3}{8} = 0{,}375$.", en: "$3 \\times (0.5)^3 = 3/8 = 0.375$." }
          },
          {
            title: { fr: "Calculer espérance et variance", en: "Compute mean and variance" },
            detail: { fr: "$E(X) = 3 \\times 0{,}5 = 1{,}5$ et $V(X) = 3 \\times 0{,}5 \\times 0{,}5 = 0{,}75$.", en: "$E(X) = 1.5$ and $V(X) = 0.75$." }
          }
        ],
        conclusion: {
          fr: "$P(X = 2) = 0{,}375$, $E(X) = 1{,}5$ et $V(X) = 0{,}75$.",
          en: "$P(X = 2) = 0.375$, $E(X) = 1.5$, and $V(X) = 0.75$."
        }
      }
    }
  ],
  "exp-complexes-algebre": [
    {
      content: {
        fr: "**Pourquoi inventer le nombre $i$ ?**\nDans $\\mathbb{R}$, l'équation $x^2 + 1 = 0$ n'a pas de solution. On construit donc $\\mathbb{C}$ en ajoutant un nombre $i$ vérifiant **$i^2 = -1$**.\nTout nombre complexe s'écrit de manière unique sous **forme algébrique** $z = a + ib$ où $a = \\text{Re}(z)$ est la partie réelle et $b = \\text{Im}(z)$ la partie imaginaire (attention : $b$ est un **réel**, sans le $i$ !).\n\n**Conjugué et module :**\n- Le **conjugué** $\\overline{z} = a - ib$ change le signe de la partie imaginaire.\n- Le **module** $|z| = \\sqrt{a^2 + b^2}$ est la distance entre l'origine et le point image $M(a ; b)$.\n- Relation magique : **$z \\overline{z} = a^2 + b^2 = |z|^2$** (toujours un réel positif !).",
        en: "**Why introduce $i$?**\nTo solve $x^2 + 1 = 0$, we define $i$ with **$i^2 = -1$**. Every complex number has unique algebraic form $z = a + ib$ ($a, b \\in \\mathbb{R}$).\n- **Conjugate**: $\\overline{z} = a - ib$.\n- **Modulus**: $|z| = \\sqrt{a^2 + b^2}$ (distance to the origin).\n- Key identity: **$z\\overline{z} = a^2 + b^2 = |z|^2$**."
      },
      tip: {
        fr: "Pour mettre un quotient $\\frac{u}{v}$ sous forme algébrique, multiplie numérateur et dénominateur par le **conjugué $\\overline{v}$** : le dénominateur devient le réel $|v|^2$ !",
        en: "To simplify $\\frac{u}{v}$, multiply top and bottom by $\\overline{v}$ so the denominator becomes real ($|v|^2$)!"
      },
      example: {
        problem: {
          fr: "Développer $z = (2 + i)(3 - 2i)$, donner sa partie réelle et imaginaire, puis calculer $|3 + 4i|$.",
          en: "Expand $z = (2+i)(3-2i)$, identify its real & imaginary parts, and compute $|3 + 4i|$."
        },
        steps: [
          {
            title: { fr: "Développer comme un produit classique", en: "Expand normally" },
            detail: { fr: "$z = 2(3) + 2(-2i) + i(3) + i(-2i) = 6 - 4i + 3i - 2i^2$.", en: "$z = 6 - 4i + 3i - 2i^2$." }
          },
          {
            title: { fr: "Remplacer $i^2$ par $-1$ et regrouper", en: "Substitute $i^2 = -1$ and group" },
            detail: { fr: "$-2i^2 = -2(-1) = +2$, donc $z = (6 + 2) + (-4 + 3)i = 8 - i$.", en: "$z = (6 + 2) + (-4 + 3)i = 8 - i$." }
          },
          {
            title: { fr: "Calculer le module $|3 + 4i|$", en: "Compute $|3 + 4i|$" },
            detail: { fr: "$|3 + 4i| = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = 5$.", en: "$|3 + 4i| = \\sqrt{9 + 16} = 5$." }
          }
        ],
        conclusion: {
          fr: "$z = 8 - i$ ($\\text{Re}(z) = 8$, $\\text{Im}(z) = -1$) et $|3 + 4i| = 5$.",
          en: "$z = 8 - i$ ($\\text{Re} = 8, \\text{Im} = -1$) and $|3 + 4i| = 5$."
        }
      }
    },
    {
      content: {
        fr: "**La puissance de la forme exponentielle :**\nMultiplier ou élever à une grande puissance sous forme $a + ib$ est pénible. En passant en coordonnées polaires $z = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}$ (avec $r = |z| > 0$ et $\\theta = \\arg(z)$), tout devient immédiat !\n- **Produit** : les modules se multiplient et les arguments s'additionnent : $(r e^{i\\theta})(r' e^{i\\theta'}) = rr' e^{i(\\theta+\\theta')}$.\n- **Formule de Moivre** : $(r e^{i\\theta})^n = r^n e^{in\\theta}$.\n- **Racines $n$-ièmes de l'unité** : les solutions de $z^n = 1$ sont les $n$ sommets d'un polygone régulier sur le cercle unité : $e^{i\\frac{2k\\pi}{n}}$ ($k = 0, \\dots, n-1$).",
        en: "**Why exponential form $z = r e^{i\\theta}$ shines:**\nMultiplying and raising to powers become effortless:\n- Products multiply moduli and add arguments.\n- **De Moivre**: $(r e^{i\\theta})^n = r^n e^{in\\theta}$.\n- **$n$th roots of unity**: $z^n = 1$ has $n$ solutions $e^{i 2k\\pi/n}$ forming a regular $n$-gon on the unit circle."
      },
      tip: {
        fr: "Pour calculer $|z^n|$, ne développe JAMAIS $z^n$ : utilise directement $|z^n| = |z|^n$ !",
        en: "To compute $|z^n|$, never expand $z^n$—just compute $|z|^n$!"
      },
      example: {
        problem: {
          fr: "Calculer le module et la valeur exacte de $z = (2 e^{i\\frac{\\pi}{3}})^3$.",
          en: "Compute the modulus and exact value of $z = (2 e^{i\\pi/3})^3$."
        },
        steps: [
          {
            title: { fr: "Appliquer la formule de Moivre", en: "Apply De Moivre's rule" },
            detail: { fr: "$z = 2^3 \\cdot (e^{i\\frac{\\pi}{3}})^3 = 8 e^{i \\cdot 3 \\cdot \\frac{\\pi}{3}} = 8 e^{i\\pi}$.", en: "$z = 2^3 e^{i 3\\pi/3} = 8 e^{i\\pi}$." }
          },
          {
            title: { fr: "Lire le module", en: "Read off the modulus" },
            detail: { fr: "Comme $|e^{i\\pi}| = 1$, on a $|z| = 8$.", en: "Since $|e^{i\\pi}| = 1$, $|z| = 8$." }
          },
          {
            title: { fr: "Utiliser l'identité d'Euler $e^{i\\pi} = -1$", en: "Use Euler's identity $e^{i\\pi} = -1$" },
            detail: { fr: "$z = 8 \\times (-1) = -8$.", en: "$z = 8(-1) = -8$." }
          }
        ],
        conclusion: {
          fr: "$|z| = 8$ et $z = -8$.",
          en: "$|z| = 8$ and $z = -8$."
        }
      }
    }
  ],
  "exp-congruences-bezout": [
    {
      content: {
        fr: "**L'arithmétique de l'horloge : les congruences**\nDire que $a \\equiv b \\pmod{n}$ signifie que $a$ et $b$ ont le **même reste** dans la division par $n$ (ou que $n$ divise $a - b$). Exactement comme sur une horloge modulo $12$ : $14\\text{h} \\equiv 2\\text{h} \\pmod{12}$ !\n\n**Calculer des puissances astronomiques facilement :**\nLes congruences respectent $+$, $-$ et $\\times$, donc **$a \\equiv b \\pmod{n} \\implies a^k \\equiv b^k \\pmod{n}$**. Le secret pour calculer $a^{2026} \\pmod{n}$ est de chercher une petite puissance de $a$ congrue à **$1$** ou **$-1$** modulo $n$ !",
        en: "**Clock arithmetic — Congruences:**\n$a \\equiv b \\pmod{n}$ means $a$ and $b$ leave the **same remainder** when divided by $n$ (just like $14\\text{h} \\equiv 2\\text{h} \\pmod{12}$).\n\n**Fast huge powers:** Because congruences respect powers, look for a small power congruent to **$1$** or **$-1$** mod $n$!"
      },
      tip: {
        fr: "Attention : contrairement à l'addition et la multiplication, on ne peut PAS diviser une congruence librement ! (Ex: $2 \\times 3 \\equiv 2 \\times 0 \\pmod{6}$ mais $3 \\not\\equiv 0 \\pmod{6}$.)",
        en: "Warning: you cannot freely divide both sides of a congruence unless the divisor is coprime to $n$!"
      },
      example: {
        problem: {
          fr: "Déterminer le reste de $2^{10}$ dans la division euclidienne par $3$.",
          en: "Find the remainder of $2^{10}$ divided by $3$."
        },
        steps: [
          {
            title: { fr: "Réduire la base $2$ modulo $3$", en: "Reduce the base $2$ modulo $3$" },
            detail: { fr: "On remarque que $2 = 3 - 1$, donc $2 \\equiv -1 \\pmod{3}$.", en: "Notice $2 \\equiv -1 \\pmod{3}$." }
          },
          {
            title: { fr: "Élever à la puissance $10$", en: "Raise both sides to the 10th power" },
            detail: { fr: "$2^{10} \\equiv (-1)^{10} \\pmod{3}$. Comme $10$ est pair, $(-1)^{10} = 1$.", en: "$2^{10} \\equiv (-1)^{10} = 1 \\pmod{3}$." }
          },
          {
            title: { fr: "Vérifier que $1$ est un reste valide", en: "Verify $1$ is a valid remainder" },
            detail: { fr: "Comme $0 \\le 1 < 3$, le reste vaut bien $1$.", en: "Since $0 \\le 1 < 3$, the remainder is $1$." }
          }
        ],
        conclusion: {
          fr: "Le reste de la division euclidienne de $2^{10}$ par $3$ est $1$.",
          en: "The remainder of $2^{10}$ divided by $3$ is $1$."
        }
      }
    },
    {
      content: {
        fr: "**Bézout, Gauss et Fermat : les 3 piliers de l'arithmétique**\n- **Algorithme d'Euclide** : pour trouver $\\text{PGCD}(a, b)$, on effectue des divisions euclidiennes successives ; le PGCD est le **dernier reste non nul**.\n- **Théorème de Bézout** : $\\text{PGCD}(a,b) = 1 \\iff \\exists (u,v) \\in \\mathbb{Z}^2,\\; au + bv = 1$.\n- **Théorème de Gauss** : si $a$ divise $bc$ et $\\text{PGCD}(a,b) = 1$, alors $a$ divise $c$.\n- **Petit théorème de Fermat** : si $p$ est **premier** et ne divise pas $a$, alors **$a^{p-1} \\equiv 1 \\pmod{p}$**.",
        en: "**Three pillars of Number Theory:**\n- **Euclidean algorithm**: last nonzero remainder gives $\\gcd(a,b)$.\n- **Bézout**: $\\gcd(a,b) = 1 \\iff \\exists u,v \\in \\mathbb{Z},\\; au+bv=1$.\n- **Gauss**: $a \\mid bc$ and $\\gcd(a,b)=1 \\implies a \\mid c$.\n- **Fermat's Little Theorem**: for prime $p \\nmid a$, **$a^{p-1} \\equiv 1 \\pmod{p}$**."
      },
      tip: {
        fr: "Pour appliquer Fermat, vérifie TOUJOURS deux choses : $p$ doit être **premier**, et $p$ ne doit pas diviser $a$ !",
        en: "Before using Fermat's theorem, always check that $p$ is **prime** and $p \\nmid a$!"
      },
      example: {
        problem: {
          fr: "Calculer $\\text{PGCD}(54, 42)$ par l'algorithme d'Euclide.",
          en: "Compute $\\gcd(54, 42)$ with the Euclidean algorithm."
        },
        steps: [
          {
            title: { fr: "1ère division euclidienne", en: "1st Euclidean division" },
            detail: { fr: "$54 = 42 \\times 1 + 12$ (reste $12$).", en: "$54 = 42(1) + 12$." }
          },
          {
            title: { fr: "2e division euclidienne", en: "2nd Euclidean division" },
            detail: { fr: "$42 = 12 \\times 3 + 6$ (reste $6$).", en: "$42 = 12(3) + 6$." }
          },
          {
            title: { fr: "3e division euclidienne", en: "3rd Euclidean division" },
            detail: { fr: "$12 = 6 \\times 2 + 0$ (reste nul ! On s'arrête).", en: "$12 = 6(2) + 0$ (remainder $0$, stop!)." }
          }
        ],
        conclusion: {
          fr: "Le dernier reste non nul est $6$, donc $\\text{PGCD}(54, 42) = 6$.",
          en: "The last nonzero remainder is $6$, so $\\gcd(54, 42) = 6$."
        }
      }
    }
  ],
  "exp-matrices-markov": [
    {
      content: {
        fr: "**Manipuler les matrices :**\nUne matrice est un tableau de nombres qui représente une transformation linéaire ou un système d'équations.\n- Pour multiplier deux matrices $A \\times B$, on multiplie chaque **ligne** de $A$ par chaque **colonne** de $B$ (comme un produit scalaire !). Attention : en général, **$AB \\neq BA$**.\n- Une matrice $2\\times 2$, $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, est **inversible** si et seulement si son déterminant **$\\det(A) = ad - bc \\neq 0$**.\n- Pour obtenir $A^{-1}$ : on échange $a$ et $d$, on change les signes de $b$ et $c$, et on divise par $\\det(A)$ !",
        en: "**Working with matrices:**\nMultiply $A \\times B$ via row-by-column dot products. Remember: matrix multiplication is generally **not commutative** ($AB \\neq BA$).\nA $2\\times 2$ matrix is **invertible** iff **$\\det(A) = ad - bc \\neq 0$**, and its inverse swaps $a, d$, negates $b, c$, and divides by $\\det(A)$."
      },
      tip: {
        fr: "Pour une matrice **diagonale** $\\begin{pmatrix} a & 0 \\\\ 0 & d \\end{pmatrix}$, la puissance $n$-ième est immédiate : il suffit d'élever chaque élément diagonal à la puissance $n$ !",
        en: "For a **diagonal** matrix, raising it to power $n$ simply raises each diagonal entry to power $n$!"
      },
      example: {
        problem: {
          fr: "Vérifier que $A = \\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix}$ est inversible et calculer le produit $A \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$.",
          en: "Check that $A = \\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix}$ is invertible and compute $A \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$."
        },
        steps: [
          {
            title: { fr: "Calculer le déterminant de $A$", en: "Compute $\\det(A)$" },
            detail: { fr: "$\\det(A) = 5 \\times 4 - 2 \\times 3 = 20 - 6 = 14 \\neq 0$, donc $A$ est bien inversible.", en: "$\\det(A) = 20 - 6 = 14 \\neq 0$, so $A$ is invertible." }
          },
          {
            title: { fr: "Calculer la 1ère ligne du produit", en: "Compute top entry of the product" },
            detail: { fr: "Ligne 1 $\\times$ Colonne : $5 \\times 2 + 2 \\times 1 = 10 + 2 = 12$.", en: "$5(2) + 2(1) = 12$." }
          },
          {
            title: { fr: "Calculer la 2e ligne du produit", en: "Compute bottom entry" },
            detail: { fr: "Ligne 2 $\\times$ Colonne : $3 \\times 2 + 4 \\times 1 = 6 + 4 = 10$.", en: "$3(2) + 4(1) = 10$." }
          }
        ],
        conclusion: {
          fr: "$A$ est inversible ($\\det = 14$) et $A\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 12 \\\\ 10 \\end{pmatrix}$.",
          en: "$A$ is invertible ($\\det = 14$) and $A\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 12 \\\\ 10 \\end{pmatrix}$."
        }
      }
    },
    {
      content: {
        fr: "**Modéliser un système qui évolue : les chaînes de Markov**\nUne chaîne de Markov décrit un système qui passe d'un état à un autre à chaque étape selon des probabilités fixes regroupées dans une **matrice de transition $M$** (chaque ligne somme toujours à **$1$**).\n- L'état à l'étape $n+1$ vaut $\\pi_{n+1} = \\pi_n M$, et donc **$\\pi_n = \\pi_0 M^n$**.\n\n**État stable (distribution invariante) :**\nSi le système se stabilise à long terme vers une distribution $\\pi = (x ; y)$, celle-ci ne bouge plus quand on la multiplie par $M$ : elle vérifie **$\\pi M = \\pi$** et **$x + y = 1$**.",
        en: "**Modeling evolving systems — Markov Chains:**\nTransition probabilities sit in a **transition matrix $M$** whose rows each sum to **$1$**.\nThe distribution evolves via $\\pi_{n+1} = \\pi_n M$, so **$\\pi_n = \\pi_0 M^n$**.\nA **stationary distribution** $\\pi = (x;y)$ stays unchanged: **$\\pi M = \\pi$** with $x + y = 1$."
      },
      tip: {
        fr: "Pour trouver $\\pi = (x ; 1-x)$ dans une matrice $2\\times 2$, il suffit d'écrire UNE seule équation de $\\pi M = \\pi$ (la 1ère colonne), car la 2e donne exactement la même information !",
        en: "For a $2\\times 2$ Markov matrix, writing just the first column equation of $(x, 1-x)M = (x, 1-x)$ immediately gives $x$!"
      },
      example: {
        problem: {
          fr: "Trouver la distribution invariante $\\pi = (x ; y)$ de la matrice de transition $M = \\begin{pmatrix} 0{,}7 & 0{,}3 \\\\ 0{,}6 & 0{,}4 \\end{pmatrix}$.",
          en: "Find the stationary distribution $\\pi = (x ; y)$ for $M = \\begin{pmatrix} 0.7 & 0.3 \\\\ 0.6 & 0.4 \\end{pmatrix}$."
        },
        steps: [
          {
            title: { fr: "Exprimer $y$ en fonction de $x$", en: "Express $y$ in terms of $x$" },
            detail: { fr: "Comme $\\pi$ est une loi de probabilité, $x + y = 1 \\implies y = 1 - x$.", en: "$x + y = 1 \\implies y = 1 - x$." }
          },
          {
            title: { fr: "Écrire la 1ère équation de $\\pi M = \\pi$", en: "Write the first equation of $\\pi M = \\pi$" },
            detail: { fr: "$0{,}7 x + 0{,}6 y = x \\implies 0{,}7 x + 0{,}6(1 - x) = x$.", en: "$0.7x + 0.6(1-x) = x$." }
          },
          {
            title: { fr: "Résoudre pour $x$, puis déduire $y$", en: "Solve for $x$, then find $y$" },
            detail: { fr: "$0{,}1 x + 0{,}6 = x \\implies 0{,}6 = 0{,}9 x \\implies x = \\frac{0{,}6}{0{,}9} = \\frac{2}{3}$, et $y = 1 - \\frac{2}{3} = \\frac{1}{3}$.", en: "$0.6 = 0.9x \\implies x = 2/3$, so $y = 1/3$." }
          }
        ],
        conclusion: {
          fr: "L'état stable unique est $\\pi = \\left(\\frac{2}{3} ; \\frac{1}{3}\\right)$.",
          en: "The unique stationary distribution is $\\pi = (2/3 ; 1/3)$."
        }
      }
    }
  ]
};
