// Programme officiel CPGE 1ère année (Sup) : MPSI & PCSI — 10 exercices par partie + exemple pas à pas
window.CURRICULUM_MPSI = {
  id: "mpsi",
  cycle: "prepa",
  prepaYear: 1,
  shortName: { fr: "MPSI", en: "MPSI" },
  name: { fr: "Prépa Sup · MPSI", en: "CPGE Year 1 · MPSI" },
  themes: [
    {
      id: "mpsi-analyse",
      name: { fr: "Analyse (MPSI)", en: "Analysis (MPSI)" },
      icon: "ε",
      chapters: [
        {
          id: "mpsi-dl",
          title: { fr: "Développements limités et équivalents", en: "Taylor Expansions (DL) & Asymptotics" },
          subtitle: { fr: "Taylor-Young, $o(x^n)$, opérations sur les DL et limites", en: "Taylor-Young, little-$o$, DL algebra & limits" },
          sections: [
            {
              title: { fr: "1. Formule de Taylor-Young et DL usuels en $0$", en: "1. Taylor-Young & Standard Expansions at $0$" },
              content: {
                fr: "**L'idée du développement limité :**\nApprocher localement (au voisinage de $0$) une fonction $f$ par un **polynôme** de degré $n$, à une erreur négligeable près notée $o(x^n)$ (qui vérifie $\\frac{o(x^n)}{x^n} \\xrightarrow{x\\to 0} 0$).\n\n**Théorème de Taylor-Young :**\nSi $f$ est de classe $\\mathcal{C}^n$ au voisinage de $0$, alors :\n$$f(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(0)}{k!} x^k + o(x^n)$$\n**DL usuels à connaître instantanément en $0$ :**\n- $e^x = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6} + o(x^3)$\n- $\\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} + o(x^3)$\n- $\\sin(x) = x - \\frac{x^3}{6} + o(x^3)$ ; $\\cos(x) = 1 - \\frac{x^2}{2} + \\frac{x^4}{24} + o(x^4)$\n- $\\frac{1}{1-x} = 1 + x + x^2 + \\dots + x^n + o(x^n)$.",
                en: "**Core idea of a local expansion (DL):**\nApproximate $f$ near $0$ by a degree-$n$ polynomial plus a negligible remainder $o(x^n)$.\n\n**Taylor-Young Theorem:** For $f \\in \\mathcal{C}^n$ near $0$, $f(x) = \\sum_{k=0}^n \\frac{f^{(k)}(0)}{k!} x^k + o(x^n)$.\nStandard expansions at $0$: $e^x$, $\\ln(1+x)$, $\\sin x$, $\\cos x$, and $(1-x)^{-1}$."
              },
              tip: {
                fr: "Ne compose JAMAIS un équivalent ($\\sim$) dans une somme où les termes dominants s'annulent ! Passe toujours par un **DL** à l'ordre suffisant.",
                en: "Never subtract equivalents ($\\sim$) when leading terms cancel! Always switch to a **DL**!"
              },
              formula: "$$e^x = 1 + x + \\frac{x^2}{2!} + o(x^2) \\; ; \\; \\cos x = 1 - \\frac{x^2}{2} + o(x^2) \\; ; \\; \\sin x = x - \\frac{x^3}{6} + o(x^3)$$",
              example: {
                problem: { fr: "Calculer $\\lim_{x \\to 0} \\frac{e^x - 1 - x}{x^2}$ à l'aide d'un développement limité.", en: "Compute $\\lim_{x \\to 0} \\frac{e^x - 1 - x}{x^2}$ using a Taylor expansion." },
                steps: [
                  { title: { fr: "Choisir l'ordre du DL", en: "Choose the order of expansion" }, detail: { fr: "Le dénominateur est $x^2$, on développe donc le numérateur à l'ordre $2$ en $0$.", en: "The denominator is $x^2$, so expand the numerator to order $2$." } },
                  { title: { fr: "Écrire le $DL_2(0)$ de $e^x$", en: "Write the $DL_2(0)$ of $e^x$" }, detail: { fr: "$e^x = 1 + x + \\frac{x^2}{2} + o(x^2)$, d'où $e^x - 1 - x = \\frac{x^2}{2} + o(x^2)$.", en: "$e^x - 1 - x = \\frac{x^2}{2} + o(x^2)$." } },
                  { title: { fr: "Diviser par $x^2$ et passer à la limite", en: "Divide by $x^2$ and take the limit" }, detail: { fr: "$\\frac{e^x - 1 - x}{x^2} = \\frac{1}{2} + o(1) \\xrightarrow{x \\to 0} \\frac{1}{2}$.", en: "$\\frac{1}{2} + o(1) \\to \\frac{1}{2}$." } }
                ],
                conclusion: { fr: "$\\lim_{x \\to 0} \\frac{e^x - 1 - x}{x^2} = \\frac{1}{2}$.", en: "The limit equals $\\frac{1}{2}$." }
              },
              exercises: [
                { question: { fr: "Calculer $\\lim_{x\\to 0} \\frac{1 - \\cos x}{x^2}$.", en: "Compute $\\lim_{x\\to 0} \\frac{1 - \\cos x}{x^2}$." }, answers: ["0.5", "1/2"], hint: { fr: "$1 - \\cos x = \\frac{x^2}{2} + o(x^2)$.", en: "$1 - \\cos x \\sim x^2/2$." }, solution: { fr: "$1/2$.", en: "$1/2$." } },
                { question: { fr: "Calculer $\\lim_{x\\to 0} \\frac{\\sin x - x}{x^3}$ (fraction).", en: "Compute $\\lim_{x\\to 0} \\frac{\\sin x - x}{x^3}$ (fraction)." }, answers: ["-1/6"], hint: { fr: "$\\sin x = x - \\frac{x^3}{6} + o(x^3)$.", en: "$-x^3/6$." }, solution: { fr: "$-1/6$.", en: "$-1/6$." } },
                { question: { fr: "Calculer $\\lim_{x\\to 0} \\frac{\\ln(1+x) - x}{x^2}$.", en: "Compute $\\lim_{x\\to 0} \\frac{\\ln(1+x) - x}{x^2}$." }, answers: ["-0.5", "-1/2"], hint: { fr: "$\\ln(1+x) = x - \\frac{x^2}{2} + o(x^2)$.", en: "$-x^2/2$." }, solution: { fr: "$-1/2$.", en: "$-1/2$." } },
                { question: { fr: "Coefficient de $x^3$ dans le $DL_3(0)$ de $e^x$ ? (fraction)", en: "Coefficient of $x^3$ in the $DL_3(0)$ of $e^x$?" }, answers: ["1/6"], hint: { fr: "$1/3!$.", en: "$1/3!$." }, solution: { fr: "$1/6$.", en: "$1/6$." } },
                { question: { fr: "Calculer $\\lim_{x\\to 0} \\frac{\\sin(3x)}{x}$.", en: "Compute $\\lim_{x\\to 0} \\frac{\\sin(3x)}{x}$." }, answers: ["3"], hint: { fr: "$\\sin(3x) \\sim 3x$.", en: "$\\sin(3x) \\sim 3x$." }, solution: { fr: "$3$.", en: "$3$." } },
                { question: { fr: "Calculer $\\lim_{x\\to 0} \\frac{e^{2x} - 1}{x}$.", en: "Compute $\\lim_{x\\to 0} \\frac{e^{2x} - 1}{x}$." }, answers: ["2"], hint: { fr: "$e^{2x} - 1 \\sim 2x$.", en: "$2x/x$." }, solution: { fr: "$2$.", en: "$2$." } },
                { question: { fr: "Coefficient de $x^2$ dans le $DL_2(0)$ de $\\frac{1}{1+x}$ ?", en: "Coefficient of $x^2$ in $\\frac{1}{1+x}$ at $0$?" }, answers: ["1"], hint: { fr: "$1 - x + x^2 + o(x^2)$.", en: "$1 - x + x^2$." }, solution: { fr: "$1$.", en: "$1$." } },
                { question: { fr: "Coefficient de $x$ dans le $DL_1(0)$ de $\\sqrt{1+x}$ ?", en: "Coefficient of $x$ in $\\sqrt{1+x}$ at $0$?" }, answers: ["0.5", "1/2"], hint: { fr: "$(1+x)^{\\alpha} = 1 + \\alpha x + o(x)$ avec $\\alpha = 1/2$.", en: "$1 + \\frac{1}{2}x$." }, solution: { fr: "$1/2$.", en: "$1/2$." } },
                { question: { fr: "Calculer $\\lim_{x\\to 0} \\frac{\\ln(1 + 4x)}{\\sin(2x)}$.", en: "Compute $\\lim_{x\\to 0} \\frac{\\ln(1+4x)}{\\sin(2x)}$." }, answers: ["2"], hint: { fr: "$\\frac{4x}{2x}$.", en: "$4x / 2x$." }, solution: { fr: "$2$.", en: "$2$." } },
                { question: { fr: "Coefficient de $x^2$ dans le $DL_2(0)$ de $e^{2x}$ ?", en: "Coefficient of $x^2$ in $e^{2x}$ at $0$?" }, answers: ["2"], hint: { fr: "$\\frac{(2x)^2}{2} = 2x^2$.", en: "$4x^2 / 2 = 2x^2$." }, solution: { fr: "$2$.", en: "$2$." } }
              ]
            }
          ],
          conclusionTest: [
            { question: { fr: "Calculer $\\lim_{x\\to 0} \\frac{e^x - 1 - x - x^2/2}{x^3}$ (fraction).", en: "Compute $\\lim_{x\\to 0} \\frac{e^x - 1 - x - x^2/2}{x^3}$." }, answers: ["1/6"], hint: { fr: "Terme en $x^3$ de $e^x$.", en: "$1/3!$." }, solution: { fr: "$1/6$.", en: "$1/6$." } },
            { question: { fr: "Calculer $\\lim_{x\\to 0} \\frac{\\tan x - x}{x^3}$ (fraction).", en: "Compute $\\lim_{x\\to 0} \\frac{\\tan x - x}{x^3}$." }, answers: ["1/3"], hint: { fr: "$\\tan x = x + \\frac{x^3}{3} + o(x^3)$.", en: "$1/3$." }, solution: { fr: "$1/3$.", en: "$1/3$." } },
            { question: { fr: "Calculer $\\lim_{x\\to 0} \\frac{\\cos(2x) - 1}{x^2}$.", en: "Compute $\\lim_{x\\to 0} \\frac{\\cos(2x) - 1}{x^2}$." }, answers: ["-2"], hint: { fr: "$-\\frac{(2x)^2}{2x^2}$.", en: "$-2$." }, solution: { fr: "$-2$.", en: "$-2$." } },
            { question: { fr: "Coefficient de $x^2$ dans le $DL_2(0)$ de $(1+x)^4$ ?", en: "Coefficient of $x^2$ in $(1+x)^4$?" }, answers: ["6"], hint: { fr: "$\\binom{4}{2} = 6$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Calculer $\\lim_{x\\to 0} \\frac{\\sqrt{1+2x} - 1}{x}$.", en: "Compute $\\lim_{x\\to 0} \\frac{\\sqrt{1+2x} - 1}{x}$." }, answers: ["1"], hint: { fr: "$\\sqrt{1+2x} = 1 + x + o(x)$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
          ]
        }
      ]
    },
    {
      id: "mpsi-algebre",
      name: { fr: "Algèbre Linéaire & Polynômes", en: "Linear Algebra & Polynomials" },
      icon: "⊕",
      chapters: [
        {
          id: "mpsi-ev-rang",
          title: { fr: "Espaces vectoriels, dimension et théorème du rang", en: "Vector Spaces, Dimension & Rank-Nullity" },
          subtitle: { fr: "Familles libres/génératrices, bases, $\\ker(u)$, $\\text{Im}(u)$ et théorème du rang", en: "Linear independence, bases, kernel, image & rank-nullity" },
          sections: [
            {
              title: { fr: "1. Bases, dimension et théorème du rang", en: "1. Bases, Dimension & Rank-Nullity Theorem" },
              content: {
                fr: "**Structure d'espace vectoriel :**\nUne famille $(e_1, \\dots, e_n)$ est une **base** de $E$ si elle est à la fois **libre** ($\\sum \\lambda_i e_i = 0 \\implies \\forall i, \\lambda_i = 0$) et **génératrice**. En dimension finie $n = \\dim(E)$, toute famille libre de $n$ vecteurs est automatiquement une base !\n\n**Théorème du rang (le pilier absolu de l'algèbre linéaire) :**\nPour toute application linéaire $u : E \\to F$ avec $\\dim(E) < +\\infty$ :\n$$\\dim(E) = \\dim(\\ker u) + \\text{rg}(u) \\quad \\text{où } \\text{rg}(u) = \\dim(\\text{Im } u)$$\nConséquence majeure : si $\\dim(E) = \\dim(F)$, alors **$u$ injective $\\iff u$ surjective $\\iff u$ bijective** !",
                en: "**Bases & Dimension:** A **basis** is both linearly independent and spanning. In dimension $n$, any $n$ linearly independent vectors automatically form a basis.\n\n**Rank-Nullity Theorem:** For linear $u : E \\to F$ with $\\dim(E) < \\infty$, $\\dim(E) = \\dim(\\ker u) + \\text{rk}(u)$. When $\\dim E = \\dim F$, injective $\\iff$ surjective $\\iff$ bijective!"
              },
              tip: {
                fr: "Réflexe en DS : si $\\dim E = \\dim F$, pour prouver que $u$ est un isomorphisme, il suffit de montrer que $\\ker(u) = \\{0_E\\}$ (injectivité) !",
                en: "Exam reflex: when $\\dim E = \\dim F$, proving $\\ker(u) = \\{0\\}$ is enough to prove $u$ is an isomorphism!"
              },
              formula: "$$\\dim(E) = \\dim(\\ker u) + \\text{rg}(u) \\quad ; \\quad \\dim(F + G) = \\dim F + \\dim G - \\dim(F \\cap G)$$",
              example: {
                problem: { fr: "Soit $u : \\mathbb{R}^4 \\to \\mathbb{R}^3$ linéaire de noyau $\\ker(u)$ de dimension $1$. Déterminer $\\text{rg}(u)$ et dire si $u$ est surjective.", en: "Let $u : \\mathbb{R}^4 \\to \\mathbb{R}^3$ be linear with $\\dim(\\ker u) = 1$. Find $\\text{rk}(u)$ and check surjectivity." },
                steps: [
                  { title: { fr: "Appliquer le théorème du rang", en: "Apply Rank-Nullity" }, detail: { fr: "$\\dim(\\mathbb{R}^4) = \\dim(\\ker u) + \\text{rg}(u) \\implies 4 = 1 + \\text{rg}(u)$.", en: "$4 = 1 + \\text{rk}(u)$." } },
                  { title: { fr: "En déduire le rang", en: "Deduce the rank" }, detail: { fr: "$\\text{rg}(u) = 3$.", en: "$\\text{rk}(u) = 3$." } },
                  { title: { fr: "Comparer $\\dim(\\text{Im } u)$ et $\\dim(\\mathbb{R}^3)$", en: "Compare $\\dim(\\text{Im } u)$ with $\\dim(\\mathbb{R}^3)$" }, detail: { fr: "$\\text{Im}(u) \\subset \\mathbb{R}^3$ et $\\dim(\\text{Im } u) = 3 = \\dim(\\mathbb{R}^3)$, donc $\\text{Im}(u) = \\mathbb{R}^3$ : $u$ est surjective.", en: "$\\text{Im}(u) = \\mathbb{R}^3$, so $u$ is surjective." } }
                ],
                conclusion: { fr: "$\\text{rg}(u) = 3$ et $u$ est surjective (mais pas injective car $\\dim\\ker u = 1 \\neq 0$).", en: "$\\text{rk}(u) = 3$ and $u$ is surjective." }
              },
              exercises: [
                { question: { fr: "Quelle est la dimension de $\\mathbb{R}_3[X]$ (polynômes de degré $\\le 3$) ?", en: "Dimension of $\\mathbb{R}_3[X]$ (polynomials of degree $\\le 3$)?" }, answers: ["4"], hint: { fr: "Base canonique $(1, X, X^2, X^3)$.", en: "Basis $(1, X, X^2, X^3)$." }, solution: { fr: "$4$.", en: "$4$." } },
                { question: { fr: "Quelle est la dimension de $\\mathcal{M}_{2,3}(\\mathbb{R})$ ?", en: "Dimension of $\\mathcal{M}_{2,3}(\\mathbb{R})$?" }, answers: ["6"], hint: { fr: "$2 \\times 3$.", en: "$2 \\times 3$." }, solution: { fr: "$6$.", en: "$6$." } },
                { question: { fr: "Pour $u : \\mathbb{R}^5 \\to \\mathbb{R}^3$ avec $\\dim(\\ker u) = 2$, calculer $\\text{rg}(u)$.", en: "For $u : \\mathbb{R}^5 \\to \\mathbb{R}^3$ with $\\dim(\\ker u) = 2$, find $\\text{rk}(u)$." }, answers: ["3"], hint: { fr: "$5 - 2$.", en: "$5 - 2$." }, solution: { fr: "$3$.", en: "$3$." } },
                { question: { fr: "Dans $\\mathbb{R}^5$, $\\dim F = 3$, $\\dim G = 4$ et $\\dim(F + G) = 5$. Calculer $\\dim(F \\cap G)$.", en: "In $\\mathbb{R}^5$, $\\dim F = 3$, $\\dim G = 4$, $\\dim(F+G)=5$. Find $\\dim(F\\cap G)$." }, answers: ["2"], hint: { fr: "Formule de Grassmann : $3 + 4 - 5$.", en: "$3 + 4 - 5$." }, solution: { fr: "$2$.", en: "$2$." } },
                { question: { fr: "Si $u \\in \\mathcal{L}(\\mathbb{R}^4)$ est injectif, que vaut $\\text{rg}(u)$ ?", en: "If $u \\in \\mathcal{L}(\\mathbb{R}^4)$ is injective, what is $\\text{rk}(u)$?" }, answers: ["4"], hint: { fr: "$\\dim(\\ker u) = 0$.", en: "$4 - 0$." }, solution: { fr: "$4$.", en: "$4$." } },
                { question: { fr: "Quelle est la dimension d'un hyperplan dans $\\mathbb{R}^7$ ?", en: "Dimension of a hyperplane in $\\mathbb{R}^7$?" }, answers: ["6"], hint: { fr: "$n - 1$.", en: "$n - 1$." }, solution: { fr: "$6$.", en: "$6$." } },
                { question: { fr: "Si $F$ et $G$ sont supplémentaires dans $\\mathbb{R}^8$ et $\\dim F = 3$, que vaut $\\dim G$ ?", en: "If $F \\oplus G = \\mathbb{R}^8$ and $\\dim F = 3$, find $\\dim G$." }, answers: ["5"], hint: { fr: "$8 - 3$.", en: "$8 - 3$." }, solution: { fr: "$5$.", en: "$5$." } },
                { question: { fr: "Dimension de $\\mathcal{S}_3(\\mathbb{R})$ (matrices symétriques $3\\times 3$) ?", en: "Dimension of symmetric $3\\times 3$ matrices $\\mathcal{S}_3(\\mathbb{R})$?" }, answers: ["6"], hint: { fr: "$\\frac{n(n+1)}{2} = \\frac{3 \\times 4}{2}$.", en: "$3 \\times 4 / 2$." }, solution: { fr: "$6$.", en: "$6$." } },
                { question: { fr: "Pour $u : \\mathbb{R}^6 \\to \\mathbb{R}^6$ de rang $4$, calculer $\\dim(\\ker u)$.", en: "For $u : \\mathbb{R}^6 \\to \\mathbb{R}^6$ of rank $4$, find $\\dim(\\ker u)$." }, answers: ["2"], hint: { fr: "$6 - 4$.", en: "$6 - 4$." }, solution: { fr: "$2$.", en: "$2$." } },
                { question: { fr: "Dimension du sous-espace $\\{(x,y,z) \\in \\mathbb{R}^3 \\mid x + 2y - z = 0\\}$ ?", en: "Dimension of $\\{(x,y,z)\\in\\mathbb{R}^3 \\mid x+2y-z=0\\}$?" }, answers: ["2"], hint: { fr: "Noyau d'une forme linéaire non nulle (un plan).", en: "$3 - 1 = 2$." }, solution: { fr: "$2$.", en: "$2$." } }
              ]
            }
          ],
          conclusionTest: [
            { question: { fr: "Dimension de $\\mathbb{R}_4[X]$ ?", en: "Dimension of $\\mathbb{R}_4[X]$?" }, answers: ["5"], hint: { fr: "$4 + 1$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "$u : \\mathbb{R}^7 \\to \\mathbb{R}^4$ surjective : que vaut $\\dim(\\ker u)$ ?", en: "Surjective $u : \\mathbb{R}^7 \\to \\mathbb{R}^4$: find $\\dim(\\ker u)$." }, answers: ["3"], hint: { fr: "$7 - 4$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Dimension de $\\mathcal{A}_3(\\mathbb{R})$ (matrices antisymétriques $3\\times 3$) ?", en: "Dimension of skew-symmetric $3\\times 3$ matrices?" }, answers: ["3"], hint: { fr: "$\\frac{n(n-1)}{2}$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Dans $\\mathbb{R}^6$, $\\dim F = 4$, $\\dim G = 4$, $F+G = \\mathbb{R}^6$. Calculer $\\dim(F\\cap G)$.", en: "In $\\mathbb{R}^6$, $\\dim F=4, \\dim G=4, F+G=\\mathbb{R}^6$. Find $\\dim(F\\cap G)$." }, answers: ["2"], hint: { fr: "$4 + 4 - 6$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Rang d'un projecteur $p$ tel que $\\dim(\\ker p) = 2$ dans $\\mathbb{R}^5$ ?", en: "Rank of a projection $p$ on $\\mathbb{R}^5$ with $\\dim(\\ker p) = 2$?" }, answers: ["3"], hint: { fr: "$5 - 2$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } }
          ]
        },
        {
          id: "mpsi-polynomes",
          title: { fr: "Polynômes dans $\\mathbb{K}[X]$ et fractions rationnelles", en: "Polynomials in $\\mathbb{K}[X]$ & Rational Functions" },
          subtitle: { fr: "Division euclidienne, multiplicité des racines, Viète et éléments simples", en: "Euclidean division, multiplicity, Vieta & partial fractions" },
          sections: [
            {
              title: { fr: "1. Division euclidienne et multiplicité des racines", en: "1. Euclidean Division & Root Multiplicity" },
              content: {
                fr: "**Racines et divisibilité :**\nUn scalaire $a \\in \\mathbb{K}$ est racine de $P$ ssi $(X - a)$ divise $P$. Plus généralement, $a$ est racine d'ordre de multiplicité au moins $m$ ssi $(X - a)^m \\mid P$, ce qui équivaut (en caractéristique $0$) à :\n$$P(a) = P'(a) = \\dots = P^{(m-1)}(a) = 0$$\n**Théorème de d'Alembert-Gauss :** Tout polynôme non constant de $\\mathbb{C}[X]$ est **scindé** dans $\\mathbb{C}[X]$ (possède exactement $\\deg(P)$ racines comptées avec multiplicité).",
                en: "**Roots & multiplicity:** $a$ is a root of multiplicity $\\ge m$ iff $(X - a)^m \\mid P$, equivalently $P(a) = P'(a) = \\dots = P^{(m-1)}(a) = 0$.\n**Fundamental Theorem of Algebra:** Every non-constant polynomial in $\\mathbb{C}[X]$ splits completely."
              },
              tip: {
                fr: "Pour trouver le reste de la division de $P$ par $(X - a)(X - b)$ ($a \\neq b$), pose $R(X) = \\alpha X + \\beta$ et évalue $P(a)$ et $P(b)$ !",
                en: "To find the remainder of $P$ divided by $(X-a)(X-b)$, write $R(X) = \\alpha X + \\beta$ and evaluate at $a$ and $b$!"
              },
              formula: "$$P = BQ + R \\; (\\deg R < \\deg B) \\quad ; \\quad (X-a)^m \\mid P \\iff \\forall k < m,\\; P^{(k)}(a) = 0$$",
              example: {
                problem: { fr: "Déterminer l'ordre de multiplicité de $1$ comme racine de $P(X) = X^3 - 3X + 2$.", en: "Find the multiplicity of $1$ as a root of $P(X) = X^3 - 3X + 2$." },
                steps: [
                  { title: { fr: "Évaluer $P(1)$", en: "Evaluate $P(1)$" }, detail: { fr: "$P(1) = 1 - 3 + 2 = 0$, donc $1$ est racine.", en: "$P(1) = 0$, so $1$ is a root." } },
                  { title: { fr: "Calculer $P'(X)$ et évaluer $P'(1)$", en: "Evaluate $P'(1)$" }, detail: { fr: "$P'(X) = 3X^2 - 3$, d'où $P'(1) = 0$ (multiplicité $\\ge 2$).", en: "$P'(1) = 3 - 3 = 0$." } },
                  { title: { fr: "Calculer $P''(1)$", en: "Evaluate $P''(1)$" }, detail: { fr: "$P''(X) = 6X$, donc $P''(1) = 6 \\neq 0$.", en: "$P''(1) = 6 \\neq 0$." } }
                ],
                conclusion: { fr: "$1$ est racine de multiplicité exactement $2$ de $P$ (et $P(X) = (X-1)^2(X+2)$).", en: "$1$ is a root of multiplicity exactly $2$." }
              },
              exercises: [
                { question: { fr: "Reste de la division de $P(X) = X^4 + 2X - 1$ par $(X - 1)$ ?", en: "Remainder of $X^4 + 2X - 1$ divided by $(X - 1)$?" }, answers: ["2"], hint: { fr: "Évaluez $P(1)$.", en: "$P(1)$." }, solution: { fr: "$1 + 2 - 1 = 2$.", en: "$2$." } },
                { question: { fr: "Degré du polynôme $(X^3 + 1)^2 (X^2 - 5)$ ?", en: "Degree of $(X^3 + 1)^2(X^2 - 5)$?" }, answers: ["8"], hint: { fr: "$2 \\times 3 + 2$.", en: "$6 + 2$." }, solution: { fr: "$8$.", en: "$8$." } },
                { question: { fr: "Multiplicité de $2$ dans $(X - 2)^3 (X^2 - 4)$ ?", en: "Multiplicity of $2$ in $(X - 2)^3(X^2 - 4)$?" }, answers: ["4"], hint: { fr: "$X^2 - 4 = (X-2)(X+2)$.", en: "$3 + 1 = 4$." }, solution: { fr: "$4$.", en: "$4$." } },
                { question: { fr: "Somme des 3 racines complexes de $X^3 - 7X^2 + 4X - 9 = 0$ ?", en: "Sum of the 3 roots of $X^3 - 7X^2 + 4X - 9 = 0$?" }, answers: ["7"], hint: { fr: "$-a_{n-1}/a_n$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
                { question: { fr: "Produit des 3 racines de $X^3 - 5X^2 + 2X - 8 = 0$ ?", en: "Product of the 3 roots of $X^3 - 5X^2 + 2X - 8 = 0$?" }, answers: ["8"], hint: { fr: "$(-1)^3 a_0 / a_3 = -(-8) = 8$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
                { question: { fr: "Si $P(X) = X^5 - 1$, quel est le reste de la division de $P$ par $(X + 1)$ ?", en: "Remainder of $X^5 - 1$ divided by $(X + 1)$?" }, answers: ["-2"], hint: { fr: "$P(-1) = (-1)^5 - 1$.", en: "$-2$." }, solution: { fr: "$-2$.", en: "$-2$." } },
                { question: { fr: "Nombre maximal de racines distinctes d'un polynôme non nul de degré $5$ ?", en: "Maximum number of distinct roots of a nonzero degree-$5$ polynomial?" }, answers: ["5"], hint: { fr: "Au plus $\\deg(P)$ racines.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
                { question: { fr: "Pour quel $a$ le polynôme $X^2 + aX + 6$ est-il divisible par $(X - 2)$ ?", en: "For what $a$ is $X^2 + aX + 6$ divisible by $(X - 2)$?" }, answers: ["-5"], hint: { fr: "$4 + 2a + 6 = 0$.", en: "$-5$." }, solution: { fr: "$-5$.", en: "$-5$." } },
                { question: { fr: "Multiplicité de $0$ dans $X^4 + 3X^3 + 5X^2$ ?", en: "Multiplicity of $0$ in $X^4 + 3X^3 + 5X^2$?" }, answers: ["2"], hint: { fr: "Factorisez par la plus petite puissance de $X$.", en: "$X^2(X^2+3X+5)$." }, solution: { fr: "$2$.", en: "$2$." } },
                { question: { fr: "Si $P$ est un polynôme de degré $4$, quel est le degré de $P''$ ?", en: "If $\\deg(P) = 4$, what is $\\deg(P'')$?" }, answers: ["2"], hint: { fr: "$4 - 2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } }
              ]
            }
          ],
          conclusionTest: [
            { question: { fr: "Reste de $X^{10} + 3$ divisé par $(X - 1)$ ?", en: "Remainder of $X^{10} + 3$ divided by $(X - 1)$?" }, answers: ["4"], hint: { fr: "$1 + 3$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Somme des racines de $2X^3 - 10X^2 + X + 4$ ?", en: "Sum of roots of $2X^3 - 10X^2 + X + 4$?" }, answers: ["5"], hint: { fr: "$10/2$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Multiplicité de $1$ dans $(X - 1)^2(X^2 - 1)$ ?", en: "Multiplicity of $1$ in $(X - 1)^2(X^2 - 1)$?" }, answers: ["3"], hint: { fr: "$2 + 1$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Degré de $(X^2 + 1)^3 - X^6$ ?", en: "Degree of $(X^2 + 1)^3 - X^6$?" }, answers: ["4"], hint: { fr: "Les termes en $X^6$ s'annulent, reste $3X^4 + \\dots$", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Produit des $4$ racines de $X^4 - 3X^2 + 6 = 0$ ?", en: "Product of the $4$ roots of $X^4 - 3X^2 + 6 = 0$?" }, answers: ["6"], hint: { fr: "$(-1)^4 \\cdot 6 = 6$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } }
          ]
        }
      ]
    }
  ]
};

window.CURRICULUM_PCSI = {
  id: "pcsi",
  cycle: "prepa",
  prepaYear: 1,
  shortName: { fr: "PCSI", en: "PCSI" },
  name: { fr: "Prépa Sup · PCSI", en: "CPGE Year 1 · PCSI" },
  themes: [
    {
      id: "pcsi-analyse",
      name: { fr: "Analyse (PCSI)", en: "Analysis (PCSI)" },
      icon: "∂",
      chapters: [
        {
          id: "pcsi-edo",
          title: { fr: "Équations différentielles linéaires (ordres 1 & 2)", en: "Linear ODEs (1st & 2nd Order)" },
          subtitle: { fr: "Variation de la constante et équation caractéristique $ar^2+br+c=0$", en: "Variation of parameters & characteristic equation" },
          sections: [
            {
              title: { fr: "1. EDO linéaires du 2nd ordre à coefficients constants", en: "1. 2nd-Order Constant-Coefficient ODEs" },
              content: {
                fr: "**Principe de superposition :**\nPour $ay'' + by' + cy = d(x)$, la solution générale est la somme de la **solution homogène** $y_H$ et d'une **solution particulière** $y_P$.\n\n**Résoudre l'homogène $ay'' + by' + cy = 0$ via l'équation caractéristique $ar^2 + br + c = 0$ :**\n- **$\\Delta > 0$** (racines réelles $r_1, r_2$) : $y_H(x) = \\lambda e^{r_1 x} + \\mu e^{r_2 x}$.\n- **$\\Delta = 0$** (racine double $r_0$) : $y_H(x) = (\\lambda x + \\mu) e^{r_0 x}$.\n- **$\\Delta < 0$** (racines $\\alpha \\pm i\\omega$) : $y_H(x) = e^{\\alpha x}(A\\cos(\\omega x) + B\\sin(\\omega x))$.",
                en: "**Superposition:** General solution $= y_H + y_P$.\nSolve $ay''+by'+cy=0$ via $ar^2+br+c=0$: $\\Delta>0$ gives $\\lambda e^{r_1 x}+\\mu e^{r_2 x}$; $\\Delta=0$ gives $(\\lambda x+\\mu)e^{r_0 x}$; $\\Delta<0$ gives $e^{\\alpha x}(A\\cos\\omega x+B\\sin\\omega x)$."
              },
              tip: {
                fr: "En physique comme en maths, $y'' + \\omega^2 y = 0$ est l'oscillateur harmonique : ses solutions sont immédiatement $A\\cos(\\omega t) + B\\sin(\\omega t)$ !",
                en: "Recognize $y'' + \\omega^2 y = 0$ immediately as the harmonic oscillator: $A\\cos(\\omega t) + B\\sin(\\omega t)$!"
              },
              formula: "$$ar^2 + br + c = 0 \\implies y_H(x) \\text{ selon le signe de } \\Delta = b^2 - 4ac$$",
              example: {
                problem: { fr: "Résoudre $y'' - 5y' + 6y = 0$ avec $y(0) = 3$ et $y'(0) = 7$.", en: "Solve $y'' - 5y' + 6y = 0$ with $y(0)=3, y'(0)=7$." },
                steps: [
                  { title: { fr: "Résoudre l'équation caractéristique", en: "Solve characteristic equation" }, detail: { fr: "$r^2 - 5r + 6 = 0$ a pour discriminant $\\Delta = 1$ et racines $r_1 = 2$, $r_2 = 3$.", en: "Roots $r_1 = 2$ and $r_2 = 3$." } },
                  { title: { fr: "Écrire la solution générale", en: "Write general solution" }, detail: { fr: "$y(x) = \\lambda e^{2x} + \\mu e^{3x}$, d'où $y'(x) = 2\\lambda e^{2x} + 3\\mu e^{3x}$.", en: "$y(x) = \\lambda e^{2x} + \\mu e^{3x}$." } },
                  { title: { fr: "Utiliser les conditions initiales", en: "Apply initial conditions" }, detail: { fr: "$\\begin{cases} \\lambda + \\mu = 3 \\\\ 2\\lambda + 3\\mu = 7 \\end{cases} \\implies \\mu = 1$ et $\\lambda = 2$.", en: "$\\lambda = 2, \\mu = 1$." } }
                ],
                conclusion: { fr: "L'unique solution est $y(x) = 2e^{2x} + e^{3x}$.", en: "$y(x) = 2e^{2x} + e^{3x}$." }
              },
              exercises: [
                { question: { fr: "Plus grande racine caractéristique de $y'' - 5y' + 6y = 0$ ?", en: "Largest characteristic root of $y'' - 5y' + 6y = 0$?" }, answers: ["3"], hint: { fr: "$r^2 - 5r + 6 = 0$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
                { question: { fr: "Racine double caractéristique de $y'' - 4y' + 4y = 0$ ?", en: "Double characteristic root of $y'' - 4y' + 4y = 0$?" }, answers: ["2"], hint: { fr: "$(r-2)^2 = 0$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
                { question: { fr: "Pulsation $\\omega > 0$ de l'oscillateur $y'' + 9y = 0$ ?", en: "Angular frequency $\\omega > 0$ of $y'' + 9y = 0$?" }, answers: ["3"], hint: { fr: "$\\omega^2 = 9$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
                { question: { fr: "Solution constante particulière de $y'' + 3y' + 2y = 10$ ?", en: "Constant particular solution of $y'' + 3y' + 2y = 10$?" }, answers: ["5"], hint: { fr: "$2y = 10$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
                { question: { fr: "Dimension de l'espace des solutions de $y'' + 4y' + 5y = 0$ ?", en: "Dimension of the solution space of $y'' + 4y' + 5y = 0$?" }, answers: ["2"], hint: { fr: "EDO linéaire homogène d'ordre $2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
                { question: { fr: "Discriminant $\\Delta$ de l'équation caractéristique de $y'' + 2y' + 5y = 0$ ?", en: "Discriminant $\\Delta$ for $y'' + 2y' + 5y = 0$?" }, answers: ["-16"], hint: { fr: "$4 - 20$.", en: "$-16$." }, solution: { fr: "$-16$.", en: "$-16$." } },
                { question: { fr: "Si $y(x) = \\lambda e^{x} + \\mu e^{-x}$ vérifie $y(0)=4$ et $y'(0)=0$, que vaut $\\lambda$ ?", en: "If $y = \\lambda e^x + \\mu e^{-x}$ has $y(0)=4, y'(0)=0$, find $\\lambda$." }, answers: ["2"], hint: { fr: "$\\lambda+\\mu=4$ et $\\lambda-\\mu=0$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
                { question: { fr: "Pour $y'' + 4y = 0$ avec $y(0)=5$ et $y'(0)=0$, calculer $y(\\pi)$.", en: "For $y''+4y=0$ with $y(0)=5, y'(0)=0$, compute $y(\\pi)$." }, answers: ["5"], hint: { fr: "$y(x) = 5\\cos(2x)$.", en: "$5\\cos(2\\pi) = 5$." }, solution: { fr: "$5$.", en: "$5$." } },
                { question: { fr: "Somme des deux racines caractéristiques de $y'' - 7y' + 12y = 0$ ?", en: "Sum of characteristic roots of $y'' - 7y' + 12y = 0$?" }, answers: ["7"], hint: { fr: "$-b/a$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
                { question: { fr: "Solution constante de $y' + 3y = 18$ ?", en: "Constant solution of $y' + 3y = 18$?" }, answers: ["6"], hint: { fr: "$3y = 18$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } }
              ]
            }
          ],
          conclusionTest: [
            { question: { fr: "Racine positive de $r^2 - r - 6 = 0$ (pour $y'' - y' - 6y = 0$) ?", en: "Positive characteristic root of $y'' - y' - 6y = 0$?" }, answers: ["3"], hint: { fr: "$(r-3)(r+2)=0$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Pulsation $\\omega > 0$ de $y'' + 16y = 0$ ?", en: "$\\omega > 0$ for $y'' + 16y = 0$?" }, answers: ["4"], hint: { fr: "$\\sqrt{16}$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Solution constante de $y'' - 2y' + 4y = 20$ ?", en: "Constant solution of $y'' - 2y' + 4y = 20$?" }, answers: ["5"], hint: { fr: "$4y = 20$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Racine double de $y'' + 6y' + 9y = 0$ ?", en: "Double root of $y'' + 6y' + 9y = 0$?" }, answers: ["-3"], hint: { fr: "$(r+3)^2 = 0$.", en: "$-3$." }, solution: { fr: "$-3$.", en: "$-3$." } },
            { question: { fr: "Dimension de l'espace des solutions de $y' + x^2 y = 0$ ?", en: "Dimension of solution space of $y' + x^2 y = 0$?" }, answers: ["1"], hint: { fr: "EDO linéaire homogène d'ordre $1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
          ]
        }
      ]
    },
    {
      id: "pcsi-algebre",
      name: { fr: "Matrices & Déterminants (PCSI)", en: "Matrices & Determinants (PCSI)" },
      icon: "det",
      chapters: [
        {
          id: "pcsi-determinants",
          title: { fr: "Matrices inversibles, pivot de Gauss et déterminants", en: "Invertible Matrices, Gaussian Elimination & Determinants" },
          subtitle: { fr: "Rang, $\\det(AB)=\\det A\\det B$, matrices triangulaires et systèmes", en: "Rank, multiplicative det, triangular matrices & linear systems" },
          sections: [
            {
              title: { fr: "1. Déterminants $2\\times 2$, $3\\times 3$ et propriétés", en: "1. $2\\times 2$, $3\\times 3$ Determinants & Properties" },
              content: {
                fr: "**Pourquoi le déterminant est indispensable :**\nUne matrice carrée $A \\in \\mathcal{M}_n(\\mathbb{K})$ est **inversible** si et seulement si **$\\det(A) \\neq 0$**.\n\n**Propriétés ultra-efficaces pour calculer vite :**\n- **Multiplicativité** : $\\det(AB) = \\det(A)\\det(B)$, et $\\det(\\lambda A) = \\lambda^n \\det(A)$ (attention à l'exposant $n$ !).\n- **Matrices triangulaires / diagonales** : le déterminant est le **produit des coefficients diagonaux**.\n- **Opérations élémentaires** : $L_i \\leftarrow L_i + \\lambda L_j$ ($i \\neq j$) ne change **pas** le déterminant ; échanger deux lignes change son **signe**.",
                en: "**Invertibility:** $A \\in \\mathcal{M}_n(\\mathbb{K})$ is invertible iff **$\\det(A) \\neq 0$**.\nKey laws: $\\det(AB)=\\det(A)\\det(B)$, $\\det(\\lambda A)=\\lambda^n\\det(A)$, triangular det = product of diagonal entries."
              },
              tip: {
                fr: "Piège classique en DS : $\\det(2A)$ pour une matrice $3\\times 3$ vaut **$2^3 \\det(A) = 8\\det(A)$**, et NON $2\\det(A)$ !",
                en: "Classic trap: for a $3\\times 3$ matrix, $\\det(2A) = 2^3\\det(A) = 8\\det(A)$, NOT $2\\det(A)$!"
              },
              formula: "$$A \\in GL_n(\\mathbb{K}) \\iff \\det(A) \\neq 0 \\quad ; \\quad \\det(\\lambda A) = \\lambda^n \\det(A)$$",
              example: {
                problem: { fr: "Calculer $\\det(2A)$ où $A = \\begin{pmatrix} 2 & 5 & -1 \\\\ 0 & 3 & 4 \\\\ 0 & 0 & -2 \\end{pmatrix}$.", en: "Compute $\\det(2A)$ for the upper-triangular matrix $A$." },
                steps: [
                  { title: { fr: "Reconnaître la structure triangulaire", en: "Recognize triangular form" }, detail: { fr: "$A$ est triangulaire supérieure : $\\det(A) = 2 \\times 3 \\times (-2) = -12$.", en: "$\\det(A) = 2(3)(-2) = -12$." } },
                  { title: { fr: "Appliquer la $n$-linéarité ($n = 3$)", en: "Apply $\\det(\\lambda A) = \\lambda^3 \\det(A)$" }, detail: { fr: "$\\det(2A) = 2^3 \\det(A) = 8 \\times (-12) = -96$.", en: "$8 \\times (-12) = -96$." } }
                ],
                conclusion: { fr: "$\\det(2A) = -96$.", en: "$\\det(2A) = -96$." }
              },
              exercises: [
                { question: { fr: "Pour $A \\in \\mathcal{M}_3(\\mathbb{R})$ avec $\\det(A) = 5$, calculer $\\det(2A)$.", en: "If $A \\in \\mathcal{M}_3(\\mathbb{R})$ and $\\det(A)=5$, compute $\\det(2A)$." }, answers: ["40"], hint: { fr: "$2^3 \\times 5$.", en: "$8 \\times 5$." }, solution: { fr: "$40$.", en: "$40$." } },
                { question: { fr: "Déterminant de $\\begin{pmatrix} 2 & 7 & 1 \\\\ 0 & -3 & 4 \\\\ 0 & 0 & 5 \\end{pmatrix}$ ?", en: "Determinant of upper-triangular with diagonal $(2, -3, 5)$?" }, answers: ["-30"], hint: { fr: "$2 \\times (-3) \\times 5$.", en: "$-30$." }, solution: { fr: "$-30$.", en: "$-30$." } },
                { question: { fr: "Si $\\det(A) = 3$, calculer $\\det(A^4)$.", en: "If $\\det(A)=3$, compute $\\det(A^4)$." }, answers: ["81"], hint: { fr: "$3^4$.", en: "$81$." }, solution: { fr: "$81$.", en: "$81$." } },
                { question: { fr: "Si $\\det(A) = 5$, que vaut $\\det(A^T)$ (transposée) ?", en: "If $\\det(A)=5$, what is $\\det(A^T)$?" }, answers: ["5"], hint: { fr: "$\\det(A^T) = \\det(A)$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
                { question: { fr: "Pour $A \\in \\mathcal{M}_2(\\mathbb{R})$ avec $\\det(A) = 4$, calculer $\\det(-3A)$.", en: "For $2\\times 2$ matrix with $\\det(A)=4$, find $\\det(-3A)$." }, answers: ["36"], hint: { fr: "$(-3)^2 \\times 4$.", en: "$9 \\times 4$." }, solution: { fr: "$36$.", en: "$36$." } },
                { question: { fr: "Si deux lignes d'une matrice $A$ sont identiques, que vaut $\\det(A)$ ?", en: "If two rows of $A$ are identical, what is $\\det(A)$?" }, answers: ["0"], hint: { fr: "Échanger deux lignes change le signe : $d = -d$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
                { question: { fr: "Si $A$ est inversible de déterminant $2$ et $B$ de déterminant $7$, calculer $\\det(A^{-1} B)$.", en: "If $\\det(A)=2, \\det(B)=7$, find $\\det(A^{-1}B)$." }, answers: ["3.5", "7/2"], hint: { fr: "$7/2$.", en: "$3.5$." }, solution: { fr: "$3{,}5$.", en: "$3.5$." } },
                { question: { fr: "Si $A^2 = I_n$ et $A \\in \\mathcal{M}_n(\\mathbb{R})$, que vaut $(\\det A)^2$ ?", en: "If $A^2 = I_n$, what is $(\\det A)^2$?" }, answers: ["1"], hint: { fr: "$\\det(A^2) = \\det(I_n) = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
                { question: { fr: "Déterminant de $\\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 4 & 5 \\\\ 0 & 0 & 2 \\end{pmatrix}$ ?", en: "Determinant of upper-triangular with diagonal $(1, 4, 2)$?" }, answers: ["8"], hint: { fr: "$1\\times 4\\times 2$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
                { question: { fr: "Si $P$ est inversible et $\\det(A) = 9$, que vaut $\\det(P^{-1} A P)$ ?", en: "If $P$ is invertible and $\\det(A) = 9$, what is $\\det(P^{-1}AP)$?" }, answers: ["9"], hint: { fr: "Deux matrices semblables ont le même déterminant.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } }
              ]
            }
          ],
          conclusionTest: [
            { question: { fr: "Pour $A \\in \\mathcal{M}_3(\\mathbb{R})$, $\\det(A)=2$. Calculer $\\det(3A)$.", en: "For $3\\times 3$ $A$ with $\\det(A)=2$, compute $\\det(3A)$." }, answers: ["54"], hint: { fr: "$27 \\times 2$.", en: "$54$." }, solution: { fr: "$54$.", en: "$54$." } },
            { question: { fr: "Si $\\det(A)=4$ et $\\det(B)=3$, calculer $\\det(AB^2)$.", en: "If $\\det(A)=4, \\det(B)=3$, compute $\\det(AB^2)$." }, answers: ["36"], hint: { fr: "$4 \\times 9$.", en: "$36$." }, solution: { fr: "$36$.", en: "$36$." } },
            { question: { fr: "Déterminant de $\\text{diag}(2, 5, -1, 3)$ ?", en: "Determinant of $\\text{diag}(2, 5, -1, 3)$?" }, answers: ["-30"], hint: { fr: "Produit des diagonaux.", en: "$-30$." }, solution: { fr: "$-30$.", en: "$-30$." } },
            { question: { fr: "Si $\\det(A) = 0$, $A$ est-elle inversible ? (0 = non, 1 = oui)", en: "If $\\det(A)=0$, is $A$ invertible? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "Inversible $\\iff \\det \\neq 0$.", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } },
            { question: { fr: "Si $\\det(A) = 5$, calculer $\\det(A^{-1})$.", en: "If $\\det(A)=5$, compute $\\det(A^{-1})$." }, answers: ["0.2", "1/5"], hint: { fr: "$1/5$.", en: "$0.2$." }, solution: { fr: "$0{,}2$.", en: "$0.2$." } }
          ]
        }
      ]
    },
    {
      id: "pcsi-proba",
      name: { fr: "Probabilités finies (PCSI)", en: "Finite Probability (PCSI)" },
      icon: "ℙ",
      chapters: [
        {
          id: "pcsi-va-variance",
          title: { fr: "Variables aléatoires, variance et Koenig-Huygens", en: "Random Variables, Variance & Koenig-Huygens" },
          subtitle: { fr: "Espérance, $V(X)=E(X^2)-E(X)^2$, covariance et Bienaymé-Tchebychev", en: "Expectation, Koenig-Huygens, covariance & Chebyshev" },
          sections: [
            {
              title: { fr: "1. Variance, formule de Koenig-Huygens et loi uniforme", en: "1. Variance, Koenig-Huygens & Uniform Law" },
              content: {
                fr: "**Formule de Koenig-Huygens (indispensable en DS) :**\nPour calculer une variance sans se perdre dans les carrés des écarts :\n$$V(X) = E(X^2) - \\big(E(X)\\big)^2$$\n**Propriétés clés :** $V(aX + b) = a^2 V(X)$ (la constante $b$ disparaît, et $a$ sort **au carré** !). Si $X$ et $Y$ sont indépendantes, $V(X+Y) = V(X) + V(Y)$.\n**Inégalité de Bienaymé-Tchebychev :** pour tout $\\varepsilon > 0$, $P(|X - E(X)| \\ge \\varepsilon) \\le \\frac{V(X)}{\\varepsilon^2}$.",
                en: "**Koenig-Huygens:** $V(X) = E(X^2) - E(X)^2$. Scaling: $V(aX+b) = a^2 V(X)$. Chebyshev: $P(|X - E(X)| \\ge \\varepsilon) \\le V(X)/\\varepsilon^2$."
              },
              tip: {
                fr: "N'oublie jamais le carré dans $V(aX + b) = a^2 V(X)$ ! En particulier, $V(-X) = (-1)^2 V(X) = V(X)$.",
                en: "Never forget to square $a$ in $V(aX + b) = a^2 V(X)$!"
              },
              formula: "$$V(X) = E(X^2) - E(X)^2 \\quad ; \\quad V(aX + b) = a^2 V(X)$$",
              example: {
                problem: { fr: "Sachant $E(X) = 3$ et $E(X^2) = 13$, calculer $V(X)$, $\\sigma(X)$ et $V(3X - 5)$.", en: "Given $E(X)=3$ and $E(X^2)=13$, compute $V(X)$, $\\sigma(X)$, and $V(3X-5)$." },
                steps: [
                  { title: { fr: "Appliquer Koenig-Huygens", en: "Apply Koenig-Huygens" }, detail: { fr: "$V(X) = E(X^2) - E(X)^2 = 13 - 3^2 = 13 - 9 = 4$.", en: "$V(X) = 13 - 9 = 4$." } },
                  { title: { fr: "En déduire l'écart-type", en: "Compute standard deviation" }, detail: { fr: "$\\sigma(X) = \\sqrt{V(X)} = \\sqrt{4} = 2$.", en: "$\\sigma(X) = 2$." } },
                  { title: { fr: "Calculer $V(3X - 5)$", en: "Compute $V(3X - 5)$" }, detail: { fr: "$V(3X - 5) = 3^2 V(X) = 9 \\times 4 = 36$.", en: "$9 \\times 4 = 36$." } }
                ],
                conclusion: { fr: "$V(X) = 4$, $\\sigma(X) = 2$ et $V(3X - 5) = 36$.", en: "$V(X)=4, \\sigma(X)=2, V(3X-5)=36$." }
              },
              exercises: [
                { question: { fr: "$E(X) = 4$ et $E(X^2) = 25$. Calculer $V(X)$.", en: "$E(X)=4, E(X^2)=25$. Compute $V(X)$." }, answers: ["9"], hint: { fr: "$25 - 16$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
                { question: { fr: "Si $V(X) = 5$, calculer $V(2X + 7)$.", en: "If $V(X)=5$, compute $V(2X + 7)$." }, answers: ["20"], hint: { fr: "$4 \\times 5$.", en: "$20$." }, solution: { fr: "$20$.", en: "$20$." } },
                { question: { fr: "Si $V(X) = 3$, calculer $V(-4X + 1)$.", en: "If $V(X)=3$, compute $V(-4X + 1)$." }, answers: ["48"], hint: { fr: "$16 \\times 3$.", en: "$48$." }, solution: { fr: "$48$.", en: "$48$." } },
                { question: { fr: "Pour $X \\sim \\mathcal{U}(\\{1, 2, 3, 4, 5\\})$, calculer $E(X)$.", en: "For uniform $X$ on $\\{1,2,3,4,5\\}$, compute $E(X)$." }, answers: ["3"], hint: { fr: "$(n+1)/2$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
                { question: { fr: "Si $E(X) = 2$ et $V(X) = 5$, que vaut $E(X^2)$ ?", en: "If $E(X)=2, V(X)=5$, find $E(X^2)$." }, answers: ["9"], hint: { fr: "$V(X) + E(X)^2$.", en: "$5 + 4$." }, solution: { fr: "$9$.", en: "$9$." } },
                { question: { fr: "Si $V(X) = 16$ et $\\varepsilon = 4$, majorant de Bienaymé-Tchebychev de $P(|X - E(X)| \\ge 4)$ ?", en: "Chebyshev upper bound for $V(X)=16, \\varepsilon=4$?" }, answers: ["1"], hint: { fr: "$16 / 4^2$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
                { question: { fr: "Si $V(X) = 2$ et $\\varepsilon = 4$, majorant de Tchebychev de $P(|X - E(X)| \\ge 4)$ ?", en: "Chebyshev bound for $V(X)=2, \\varepsilon=4$?" }, answers: ["0.125", "1/8"], hint: { fr: "$2/16$.", en: "$1/8$." }, solution: { fr: "$0{,}125$.", en: "$0.125$." } },
                { question: { fr: "Que vaut la variance d'une variable aléatoire constante $X = 7$ ?", en: "Variance of a constant random variable $X = 7$?" }, answers: ["0"], hint: { fr: "Aucune dispersion.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
                { question: { fr: "$X, Y$ indépendantes : $V(X)=3, V(Y)=6$. Calculer $V(X - Y)$.", en: "$X,Y$ independent: $V(X)=3, V(Y)=6$. Compute $V(X - Y)$." }, answers: ["9"], hint: { fr: "$V(X) + (-1)^2 V(Y) = 3 + 6$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
                { question: { fr: "Si $X \\sim \\mathcal{B}(1, p)$ (Bernoulli) avec $p = 0{,}5$, calculer $V(X)$.", en: "For Bernoulli($0.5$), compute $V(X)$." }, answers: ["0.25", "1/4"], hint: { fr: "$p(1-p)$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } }
              ]
            }
          ],
          conclusionTest: [
            { question: { fr: "$E(X)=5, E(X^2)=34$. Calculer $\\sigma(X)$.", en: "$E(X)=5, E(X^2)=34$. Compute $\\sigma(X)$." }, answers: ["3"], hint: { fr: "$\\sqrt{34 - 25}$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "$V(X) = 4$. Calculer $V(5X - 2)$.", en: "$V(X)=4$. Compute $V(5X - 2)$." }, answers: ["100"], hint: { fr: "$25 \\times 4$.", en: "$100$." }, solution: { fr: "$100$.", en: "$100$." } },
            { question: { fr: "Pour $X \\sim \\mathcal{U}(\\{1,\\dots,9\\})$, calculer $E(X)$.", en: "Uniform on $\\{1,\\dots,9\\}$: $E(X)$?" }, answers: ["5"], hint: { fr: "$(9+1)/2$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "$X, Y$ indépendantes : $V(X)=2, V(Y)=3$. Calculer $V(2X + Y)$.", en: "$X,Y$ independent: $V(X)=2, V(Y)=3$. Find $V(2X+Y)$." }, answers: ["11"], hint: { fr: "$4(2) + 3$.", en: "$11$." }, solution: { fr: "$11$.", en: "$11$." } },
            { question: { fr: "Si $E(X) = 3$ et $V(X) = 7$, calculer $E(X^2)$.", en: "If $E(X)=3, V(X)=7$, find $E(X^2)$." }, answers: ["16"], hint: { fr: "$7 + 9$.", en: "$16$." }, solution: { fr: "$16$.", en: "$16$." } }
          ]
        }
      ]
    }
  ]
};
