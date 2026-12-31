// Extension Prépa Sup (MPSI & PCSI) — 14 chapitres complémentaires (7 MPSI + 7 PCSI)
window.CurriculumExt_PrepaSup = [
  // ======================== MPSI (7 chapitres) ========================
  {
    yearId: "mpsi",
    themeId: "mpsi-algebre",
    chapter: {
      id: "mpsi-ensembles-apps",
      title: { fr: "Logique, ensembles, applications et relations", en: "Logic, Sets, Maps & Relations" },
      subtitle: { fr: "Quantificateurs, $\\mathcal{P}(E)$, injectivité/surjectivité/bijectivité, équivalence et ordre", en: "Quantifiers, power set, injective/surjective/bijective maps & relations" },
      sections: [
        {
          title: { fr: "1. Logique, ensembles, applications et relations binaires", en: "1. Logic, Sets, Maps & Binary Relations" },
          content: {
            fr: "**Logique et ensembles :**\nLa négation inverse les quantificateurs : $\\neg(\\forall x \\in E,\\; P(x)) \\iff \\exists x \\in E,\\; \\neg P(x)$. L'implication $P \\implies Q$ équivaut à sa contraposée $\\neg Q \\implies \\neg P$. L'ensemble des parties $\\mathcal{P}(E)$ d'un ensemble fini $E$ vérifie $|\\mathcal{P}(E)| = 2^{|E|}$.\n\n**Applications $f : E \\to F$ :**\n- **Injective** : $\\forall x, x' \\in E,\\; f(x) = f(x') \\implies x = x'$ (au plus un antécédent).\n- **Surjective** : $\\forall y \\in F,\\; \\exists x \\in E,\\; f(x) = y$ (au moins un antécédent).\n- **Bijective** : injective et surjective ; équivaut à l'existence d'une réciproque $f^{-1} : F \\to E$.\n- Image réciproque : $f^{-1}(B) = \\{x \\in E \\mid f(x) \\in B\\}$ commute avec $\\cup, \\cap$ et le complémentaire.\n\n**Relations binaires :**\nUne **relation d'équivalence** (réflexive, symétrique, transitive) partitionne $E$ en classes d'équivalence. Une **relation d'ordre** est réflexive, antisymétrique et transitive.",
            en: "**Logic & Sets:**\nNegation swaps $\\forall$ and $\\exists$; $(P \\implies Q) \\iff (\\neg Q \\implies \\neg P)$. For finite $E$, $|\\mathcal{P}(E)| = 2^{|E|}$.\n\n**Maps $f: E \\to F$:**\nInjective ($f(x)=f(x')\\implies x=x'$), surjective ($f(E)=F$), bijective (both, invertible via $f^{-1}$).\n**Relations:** Equivalence relations (reflexive, symmetric, transitive) partition $E$ into classes; order relations are reflexive, antisymmetric, transitive."
          },
          tip: {
            fr: "Pour montrer que $f : E \\to F$ est bijective, fixe $y \\in F$ et résous l'équation $f(x) = y$ d'inconnue $x \\in E$ : tu prouves la bijectivité ET tu obtiens $f^{-1}(y)$ en une seule étape !",
            en: "To prove $f : E \\to F$ is bijective, fix $y \\in F$ and solve $f(x) = y$ for a unique $x \\in E$: you prove bijectivity and obtain $f^{-1}(y)$ at once!"
          },
          formula: "$$|\\mathcal{P}(E)| = 2^{|E|} \\; ; \\; |F^E| = |F|^{|E|} \\; ; \\; (g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$$",
          example: {
            problem: { fr: "Montrer que $f : \\mathbb{R}\\setminus\\{1\\} \\to \\mathbb{R}\\setminus\\{2\\}$ définie par $f(x) = \\frac{2x+1}{x-1}$ est bijective et déterminer $f^{-1}$.", en: "Show that $f : \\mathbb{R}\\setminus\\{1\\} \\to \\mathbb{R}\\setminus\\{2\\}$, $f(x) = \\frac{2x+1}{x-1}$, is bijective and find $f^{-1}$." },
            steps: [
              { title: { fr: "Poser l'équation $f(x) = y$", en: "Set up $f(x) = y$" }, detail: { fr: "Soit $y \\in \\mathbb{R}\\setminus\\{2\\}$ et $x \\neq 1$. Alors $\\frac{2x+1}{x-1} = y \\iff 2x + 1 = xy - y \\iff x(y - 2) = y + 1$.", en: "$2x + 1 = xy - y \\iff x(y - 2) = y + 1$." } },
              { title: { fr: "Isoler $x$ et vérifier le domaine", en: "Solve for $x$ and check domain" }, detail: { fr: "Comme $y \\neq 2$, on a l'unique solution $x = \\frac{y+1}{y-2}$. De plus $x = 1 \\iff y+1 = y-2$, impossible : donc $x \\in \\mathbb{R}\\setminus\\{1\\}$.", en: "Since $y \\neq 2$, $x = \\frac{y+1}{y-2}$ is unique and never equals $1$." } }
            ],
            conclusion: { fr: "$f$ est bijective et $\\forall y \\in \\mathbb{R}\\setminus\\{2\\},\\; f^{-1}(y) = \\frac{y+1}{y-2}$.", en: "$f$ is bijective with $f^{-1}(y) = \\frac{y+1}{y-2}$." }
          },
          exercises: [
            { question: { fr: "Si $|E| = 5$, que vaut le cardinal $|\\mathcal{P}(E)|$ ?", en: "If $|E| = 5$, what is $|\\mathcal{P}(E)|$?" }, answers: ["32"], hint: { fr: "$2^5$.", en: "$2^5 = 32$." }, solution: { fr: "$32$.", en: "$32$." } },
            { question: { fr: "Combien y a-t-il d'applications d'un ensemble de cardinal $3$ vers un ensemble de cardinal $2$ ?", en: "How many maps exist from a $3$-element set to a $2$-element set?" }, answers: ["8"], hint: { fr: "$2^3$.", en: "$2^3 = 8$." }, solution: { fr: "$8$.", en: "$8$." } },
            { question: { fr: "Combien de bijections existe-t-il d'un ensemble de cardinal $4$ sur lui-même ?", en: "How many bijections exist on a $4$-element set?" }, answers: ["24"], hint: { fr: "$4!$.", en: "$4! = 24$." }, solution: { fr: "$24$.", en: "$24$." } },
            { question: { fr: "Nombre d'injections d'un ensemble de cardinal $2$ vers un ensemble de cardinal $5$ ?", en: "Number of injections from a $2$-element set to a $5$-element set?" }, answers: ["20"], hint: { fr: "$5 \\times 4$.", en: "$20$." }, solution: { fr: "$20$.", en: "$20$." } },
            { question: { fr: "Soit $f(x) = 3x - 5$ sur $\\mathbb{R}$. Calculer $f^{-1}(7)$.", en: "For $f(x) = 3x - 5$ on $\\mathbb{R}$, compute $f^{-1}(7)$." }, answers: ["4"], hint: { fr: "$3x - 5 = 7$.", en: "$x = 4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Pour $f(x) = x^2$ sur $\\mathbb{R}$, combien d'éléments contient l'image réciproque $f^{-1}(\\{9\\})$ ?", en: "For $f(x) = x^2$ on $\\mathbb{R}$, how many elements are in $f^{-1}(\\{9\\})$?" }, answers: ["2"], hint: { fr: "$\\{-3, 3\\}$.", en: "$2$ elements." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Pour $A = \\{1, 2, 3\\}$ et $B = \\{3, 4, 5, 6\\}$, calculer $|A \\cup B|$.", en: "For $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5, 6\\}$, compute $|A \\cup B|$." }, answers: ["6"], hint: { fr: "$3 + 4 - 1$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Si $|A| = 4$ et $|B| = 7$, que vaut $|A \\times B|$ ?", en: "If $|A| = 4$ and $|B| = 7$, what is $|A \\times B|$?" }, answers: ["28"], hint: { fr: "$4 \\times 7$.", en: "$28$." }, solution: { fr: "$28$.", en: "$28$." } },
            { question: { fr: "Combien de classes d'équivalence possède la congruence modulo $6$ sur $\\mathbb{Z}$ ?", en: "How many equivalence classes does congruence modulo $6$ have on $\\mathbb{Z}$?" }, answers: ["6"], hint: { fr: "Les restes $0, 1, 2, 3, 4, 5$.", en: "$6$ classes." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Si $g \\circ f$ est injective avec $|E| = 3$ ($f : E \\to F$), quel est le cardinal minimal de $F$ ?", en: "If $g \\circ f$ is injective with $f: E \\to F$ and $|E|=3$, what is the minimum possible $|F|$?" }, answers: ["3"], hint: { fr: "$g \\circ f$ injective $\\implies f$ injective $\\implies |E| \\le |F|$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Cardinal de $\\mathcal{P}(\\emptyset)$ ?", en: "Cardinality of $\\mathcal{P}(\\emptyset)$?" }, answers: ["1"], hint: { fr: "$2^0 = 1$ (contient $\\emptyset$).", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Nombre d'applications de $\\{1, 2\\}$ vers $\\{a, b, c\\}$ ?", en: "Number of maps from $\\{1, 2\\}$ to $\\{a, b, c\\}$?" }, answers: ["9"], hint: { fr: "$3^2$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
        { question: { fr: "Pour $f(x) = 2x + 3$, calculer $f^{-1}(11)$.", en: "For $f(x) = 2x + 3$, compute $f^{-1}(11)$." }, answers: ["4"], hint: { fr: "$2x + 3 = 11$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
        { question: { fr: "Nombre de surjections d'un ensemble de cardinal $3$ vers un ensemble de cardinal $2$ ?", en: "Number of surjections from a $3$-element set onto a $2$-element set?" }, answers: ["6"], hint: { fr: "$2^3 - 2$ (toutes sauf les $2$ constantes).", en: "$8 - 2 = 6$." }, solution: { fr: "$6$.", en: "$6$." } },
        { question: { fr: "Si $|A| = 5$, $|B| = 4$ et $|A \\cap B| = 2$, calculer $|A \\cup B|$.", en: "If $|A| = 5, |B| = 4, |A \\cap B| = 2$, compute $|A \\cup B|$." }, answers: ["7"], hint: { fr: "$5 + 4 - 2$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } }
      ]
    }
  },
  {
    yearId: "mpsi",
    themeId: "mpsi-algebre",
    chapter: {
      id: "mpsi-complexes-trigo",
      title: { fr: "Nombres complexes, trigonométrie et géométrie", en: "Complex Numbers, Trigonometry & Geometry" },
      subtitle: { fr: "Euler, Moivre, angle moitié, racines $n$-ièmes de l'unité $\\mathbb{U}_n$ et similitudes directes", en: "Euler & de Moivre, half-angle factoring, $n$-th roots of unity & similarities" },
      sections: [
        {
          title: { fr: "1. Exponentielle complexe, trigonométrie et racines $n$-ièmes", en: "1. Complex Exponential, Trigonometry & $n$-th Roots" },
          content: {
            fr: "**Formules d'Euler, Moivre et angle moitié :**\nPour $\\theta \\in \\mathbb{R}$, $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$, d'où $\\cos\\theta = \\frac{e^{i\\theta}+e^{-i\\theta}}{2}$ et $\\sin\\theta = \\frac{e^{i\\theta}-e^{-i\\theta}}{2i}$.\nFactorisation par l'**angle moitié** :\n$$e^{ia} + e^{ib} = 2\\cos\\left(\\frac{a-b}{2}\\right)e^{i\\frac{a+b}{2}} \\quad ; \\quad e^{ia} - e^{ib} = 2i\\sin\\left(\\frac{a-b}{2}\\right)e^{i\\frac{a+b}{2}}$$\n\n**Racines $n$-ièmes de l'unité $\\mathbb{U}_n$ :**\nLes solutions de $z^n = 1$ forment le groupe $\\mathbb{U}_n = \\{e^{2ik\\pi/n} \\mid 0 \\le k \\le n-1\\}$ (sommets d'un polygone régulier à $n$ côtés). Pour $n \\ge 2$, la somme des racines $n$-ièmes est **nulle** : $\\sum_{\\omega \\in \\mathbb{U}_n} \\omega = 0$.\n\n**Géométrie plane :**\n$z \\mapsto a z + b$ ($a \\in \\mathbb{C}^*$) est une similitude directe de rapport $|a|$ et d'angle $\\arg(a)$ (translation si $a=1$, rotation si $|a|=1$ et $a\\neq 1$).",
            en: "**Euler, de Moivre & Half-Angle:**\n$e^{i\\theta} = \\cos\\theta + i\\sin\\theta$; $e^{ia} \\pm e^{ib}$ factors via $e^{i(a+b)/2}$.\n\n**$n$-th Roots of Unity $\\mathbb{U}_n$:**\n$z^n = 1$ has $n$ roots $e^{2ik\\pi/n}$ ($0 \\le k < n$) summing to $0$ for $n \\ge 2$.\n**Geometry:** $z \\mapsto az + b$ ($a \\neq 0$) is a direct similarity of scale $|a|$ and angle $\\arg(a)$."
          },
          tip: {
            fr: "Dès que tu vois $1 + e^{i\\theta}$ ou $1 - e^{i\\theta}$, dégaine instantanément l'angle moitié $e^{i\\theta/2}$ ! En particulier $|e^{i\\theta} - 1| = 2|\\sin(\\theta/2)|$.",
            en: "Whenever you see $1 \\pm e^{i\\theta}$, immediately factor out $e^{i\\theta/2}$! In particular, $|e^{i\\theta} - 1| = 2|\\sin(\\theta/2)|$."
          },
          formula: "$$\\mathbb{U}_n = \\left\\{e^{\\frac{2ik\\pi}{n}},\\; 0 \\le k < n\\right\\} \\; ; \\; \\sum_{k=0}^{n-1} e^{\\frac{2ik\\pi}{n}} = 0 \\; (n \\ge 2)$$",
          example: {
            problem: { fr: "Calculer $(1 + i)^8$ sous forme algébrique et la somme des racines $5$-ièmes de l'unité.", en: "Compute $(1 + i)^8$ and the sum of the $5$-th roots of unity." },
            steps: [
              { title: { fr: "Passer $1 + i$ sous forme exponentielle", en: "Write $1 + i$ in exponential form" }, detail: { fr: "$|1 + i| = \\sqrt{2}$ et $\\arg(1+i) = \\frac{\\pi}{4}$, donc $1 + i = \\sqrt{2} e^{i\\pi/4}$.", en: "$1 + i = \\sqrt{2} e^{i\\pi/4}$." } },
              { title: { fr: "Élever à la puissance $8$", en: "Raise to the $8$-th power" }, detail: { fr: "$(1 + i)^8 = (\\sqrt{2})^8 e^{i 8\\pi/4} = 2^4 e^{2i\\pi} = 16$.", en: "$(\\sqrt{2})^8 e^{2i\\pi} = 16$." } },
              { title: { fr: "Somme des racines $5$-ièmes de l'unité", en: "Sum of $5$-th roots of unity" }, detail: { fr: "Avec $\\omega = e^{2i\\pi/5} \\neq 1$, $\\sum_{k=0}^4 \\omega^k = \\frac{1 - \\omega^5}{1 - \\omega} = 0$.", en: "$\\frac{1 - \\omega^5}{1 - \\omega} = 0$." } }
            ],
            conclusion: { fr: "$(1 + i)^8 = 16$ et la somme des racines $5$-ièmes de l'unité vaut $0$.", en: "$(1 + i)^8 = 16$ and the sum equals $0$." }
          },
          exercises: [
            { question: { fr: "Calculer le module de $z = 3 - 4i$.", en: "Compute $|3 - 4i|$." }, answers: ["5"], hint: { fr: "$\\sqrt{3^2 + (-4)^2}$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Calculer $i^{2024}$.", en: "Compute $i^{2024}$." }, answers: ["1"], hint: { fr: "$2024 = 4 \\times 506$.", en: "$(i^4)^{506} = 1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Calculer la valeur réelle de $(1 + i)^4$.", en: "Compute $(1 + i)^4$." }, answers: ["-4"], hint: { fr: "$(1+i)^2 = 2i$, puis $(2i)^2 = -4$.", en: "$-4$." }, solution: { fr: "$-4$.", en: "$-4$." } },
            { question: { fr: "Somme de toutes les racines $7$-ièmes de l'unité dans $\\mathbb{C}$ ?", en: "Sum of all $7$-th roots of unity in $\\mathbb{C}$?" }, answers: ["0"], hint: { fr: "Propriété de $\\mathbb{U}_n$ pour $n \\ge 2$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Produit des $3$ racines cubiques de l'unité ($1, j, j^2$) ?", en: "Product of the $3$ cube roots of unity ($1, j, j^2$)?" }, answers: ["1"], hint: { fr: "$1 \\cdot j \\cdot j^2 = j^3 = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Partie réelle de $e^{i\\pi/3}$ ?", en: "Real part of $e^{i\\pi/3}$?" }, answers: ["0.5", "1/2"], hint: { fr: "$\\cos(\\pi/3)$.", en: "$1/2$." }, solution: { fr: "$1/2$.", en: "$1/2$." } },
            { question: { fr: "Soit $j = e^{2i\\pi/3}$. Calculer $1 + j + j^2$.", en: "Let $j = e^{2i\\pi/3}$. Compute $1 + j + j^2$." }, answers: ["0"], hint: { fr: "Somme des racines cubiques de l'unité.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Rapport de la similitude directe $z \\mapsto (3 + 4i)z - 2$ ?", en: "Scale factor of the direct similarity $z \\mapsto (3 + 4i)z - 2$?" }, answers: ["5"], hint: { fr: "$|3 + 4i|$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Combien y a-t-il de racines $6$-ièmes de l'unité dans $\\mathbb{C}$ ?", en: "How many $6$-th roots of unity are there in $\\mathbb{C}$?" }, answers: ["6"], hint: { fr: "$|\\mathbb{U}_6| = 6$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Calculer $|e^{i\\pi/3} - 1|$.", en: "Compute $|e^{i\\pi/3} - 1|$." }, answers: ["1"], hint: { fr: "$2\\sin(\\pi/6) = 2 \\times 1/2$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Module de $\\frac{1 + i}{1 - i}$ ?", en: "Modulus of $\\frac{1 + i}{1 - i}$?" }, answers: ["1"], hint: { fr: "$\\frac{|1+i|}{|1-i|} = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Valeur de $(1 - i)^4$ ?", en: "Value of $(1 - i)^4$?" }, answers: ["-4"], hint: { fr: "$(-2i)^2 = -4$.", en: "$-4$." }, solution: { fr: "$-4$.", en: "$-4$." } },
        { question: { fr: "Somme $\\sum_{k=0}^5 e^{ik\\pi/3}$ ?", en: "Sum $\\sum_{k=0}^5 e^{ik\\pi/3}$?" }, answers: ["0"], hint: { fr: "Racines $6$-ièmes de l'unité.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
        { question: { fr: "Calculer $j^{12}$ où $j = e^{2i\\pi/3}$.", en: "Compute $j^{12}$ where $j = e^{2i\\pi/3}$." }, answers: ["1"], hint: { fr: "$(j^3)^4 = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Partie réelle de $(2e^{i\\pi/3})^3$ ?", en: "Real part of $(2e^{i\\pi/3})^3$?" }, answers: ["-8"], hint: { fr: "$8 e^{i\\pi} = -8$.", en: "$-8$." }, solution: { fr: "$-8$.", en: "$-8$." } }
      ]
    }
  },
  {
    yearId: "mpsi",
    themeId: "mpsi-algebre",
    chapter: {
      id: "mpsi-matrices-det",
      title: { fr: "Calcul matriciel, systèmes linéaires et déterminants", en: "Matrix Algebra, Linear Systems & Determinants" },
      subtitle: { fr: "Algèbre $\\mathcal{M}_n(\\mathbb{K})$, pivot de Gauss, rang, déterminant multilinéaire et Vandermonde", en: "Matrix algebra, Gaussian elimination, rank, determinants & Vandermonde" },
      sections: [
        {
          title: { fr: "1. Calcul matriciel, systèmes linéaires et déterminants", en: "1. Matrix Operations, Linear Systems & Determinants" },
          content: {
            fr: "**Algèbre matricielle et systèmes :**\nLe produit matriciel est associatif mais **non commutatif** (la formule du binôme $(A+B)^k$ ne s'applique que si $AB = BA$). Le pivot de Gauss échelonne un système linéaire $AX = B$ et calcule l'inverse $A^{-1}$ ainsi que le rang $\\text{rg}(A)$.\n\n**Déterminant :**\nForme $n$-linéaire alternée sur les colonnes telle que $\\det(I_n) = 1$ :\n- **Inversibilité** : $A \\in GL_n(\\mathbb{K}) \\iff \\det(A) \\neq 0 \\iff \\text{rg}(A) = n$.\n- **Lois clés** : $\\det(AB) = \\det(A)\\det(B)$, $\\det(^t A) = \\det(A)$, $\\det(\\lambda A) = \\lambda^n \\det(A)$.\n- **Vandermonde** : $V(x_1, \\dots, x_n) = \\prod_{1 \\le i < j \\le n} (x_j - x_i)$.\n- **Formule de la comatrice** : $A \\cdot {}^t\\text{Com}(A) = (\\det A) I_n$.",
            en: "**Matrix Algebra & Systems:**\nMatrix multiplication is non-commutative (Binomial theorem holds only when $AB = BA$). Gaussian elimination solves $AX=B$, finds $A^{-1}$ and $\\text{rk}(A)$.\n\n**Determinant:**\n$A \\in GL_n(\\mathbb{K}) \\iff \\det(A) \\neq 0$. Key laws: $\\det(AB) = \\det(A)\\det(B)$, $\\det(A^T)=\\det(A)$, $\\det(\\lambda A)=\\lambda^n\\det(A)$, Vandermonde $V(x_1,\\dots,x_n) = \\prod_{i<j}(x_j-x_i)$."
          },
          tip: {
            fr: "Pour une matrice antisymétrique ($^t A = -A$) de taille $n$ **impaire**, $\\det(A) = (-1)^n \\det(A) = -\\det(A)$, donc $\\det(A) = 0$ automatiquement !",
            en: "For any odd-sized skew-symmetric matrix ($A^T = -A$), $\\det(A) = (-1)^n \\det(A) = -\\det(A)$, so $\\det(A) = 0$ immediately!"
          },
          formula: "$$\\det(AB) = \\det(A)\\det(B) \\; ; \\; \\det(\\lambda A) = \\lambda^n\\det(A) \\; ; \\; V(x_1,\\dots,x_n) = \\prod_{i<j}(x_j - x_i)$$",
          example: {
            problem: { fr: "Soit $A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 4 & 5 \\\\ 0 & 0 & -2 \\end{pmatrix}$. Calculer $\\det(A)$ puis $\\det(3A^{-1})$.", en: "For $A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 4 & 5 \\\\ 0 & 0 & -2 \\end{pmatrix}$, compute $\\det(A)$ and $\\det(3A^{-1})$." },
            steps: [
              { title: { fr: "Calculer $\\det(A)$ (matrice triangulaire)", en: "Compute $\\det(A)$ (triangular)" }, detail: { fr: "Produit des termes diagonaux : $\\det(A) = 1 \\times 4 \\times (-2) = -8 \\neq 0$, donc $A$ est inversible.", en: "$\\det(A) = 1 \\times 4 \\times (-2) = -8 \\neq 0$." } },
              { title: { fr: "Utiliser $\\det(\\lambda M) = \\lambda^3 \\det(M)$ et $\\det(A^{-1}) = 1/\\det(A)$", en: "Apply scaling and inverse laws" }, detail: { fr: "$\\det(3A^{-1}) = 3^3 \\det(A^{-1}) = \\frac{27}{-8} = -\\frac{27}{8}$.", en: "$\\det(3A^{-1}) = 27 / (-8) = -27/8$." } }
            ],
            conclusion: { fr: "$\\det(A) = -8$ et $\\det(3A^{-1}) = -\\frac{27}{8}$.", en: "$\\det(A) = -8$ and $\\det(3A^{-1}) = -27/8$." }
          },
          exercises: [
            { question: { fr: "Calculer le déterminant de $\\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix}$.", en: "Compute $\\det\\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix}$." }, answers: ["14"], hint: { fr: "$5 \\times 4 - 2 \\times 3$.", en: "$20 - 6 = 14$." }, solution: { fr: "$14$.", en: "$14$." } },
            { question: { fr: "Calculer la trace de $\\begin{pmatrix} 2 & 7 & -1 \\\\ 0 & -5 & 4 \\\\ 3 & 1 & 9 \\end{pmatrix}$.", en: "Compute the trace of $\\begin{pmatrix} 2 & 7 & -1 \\\\ 0 & -5 & 4 \\\\ 3 & 1 & 9 \\end{pmatrix}$." }, answers: ["6"], hint: { fr: "$2 - 5 + 9$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Si $A \\in \\mathcal{M}_3(\\mathbb{R})$ vérifie $\\det(A) = 2$, calculer $\\det(3A)$.", en: "If $A \\in \\mathcal{M}_3(\\mathbb{R})$ has $\\det(A) = 2$, compute $\\det(3A)$." }, answers: ["54"], hint: { fr: "$3^3 \\times 2 = 27 \\times 2$.", en: "$54$." }, solution: { fr: "$54$.", en: "$54$." } },
            { question: { fr: "Si $\\det(A) = 4$ et $\\det(B) = -3$, calculer $\\det(AB)$.", en: "If $\\det(A) = 4$ and $\\det(B) = -3$, compute $\\det(AB)$." }, answers: ["-12"], hint: { fr: "$4 \\times (-3)$.", en: "$-12$." }, solution: { fr: "$-12$.", en: "$-12$." } },
            { question: { fr: "Si $\\det(A) = 5$, calculer $\\det(A^{-1})$.", en: "If $\\det(A) = 5$, compute $\\det(A^{-1})$." }, answers: ["0.2", "1/5"], hint: { fr: "$1 / \\det(A)$.", en: "$1/5$." }, solution: { fr: "$1/5$ (ou $0{,}2$).", en: "$1/5$ (or $0.2$)." } },
            { question: { fr: "Déterminant de $\\begin{pmatrix} 2 & 9 & 1 \\\\ 0 & -3 & 4 \\\\ 0 & 0 & 5 \\end{pmatrix}$ ?", en: "Determinant of $\\begin{pmatrix} 2 & 9 & 1 \\\\ 0 & -3 & 4 \\\\ 0 & 0 & 5 \\end{pmatrix}$?" }, answers: ["-30"], hint: { fr: "$2 \\times (-3) \\times 5$.", en: "$-30$." }, solution: { fr: "$-30$.", en: "$-30$." } },
            { question: { fr: "Si $A \\in \\mathcal{M}_2(\\mathbb{R})$ vérifie $A^2 = 0$, que vaut $\\det(A)$ ?", en: "If $A \\in \\mathcal{M}_2(\\mathbb{R})$ satisfies $A^2 = 0$, what is $\\det(A)$?" }, answers: ["0"], hint: { fr: "$(\\det A)^2 = 0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Rang de la matrice $\\begin{pmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 6 \\\\ 0 & 0 & 1 \\end{pmatrix}$ ?", en: "Rank of $\\begin{pmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 6 \\\\ 0 & 0 & 1 \\end{pmatrix}$?" }, answers: ["2"], hint: { fr: "$L_2 = 2L_1$, $L_1$ et $L_3$ sont indépendantes.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Déterminant de Vandermonde $V(1, 2, 3) = \\det\\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 4 & 9 \\end{pmatrix}$ ?", en: "Vandermonde determinant $V(1, 2, 3)$?" }, answers: ["2"], hint: { fr: "$(2-1)(3-1)(3-2)$.", en: "$1 \\times 2 \\times 1 = 2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Si $A \\in GL_4(\\mathbb{R})$ vérifie $\\det(A) = -2$, calculer $\\det(A \\cdot {}^t A)$.", en: "If $A \\in GL_4(\\mathbb{R})$ has $\\det(A) = -2$, compute $\\det(A A^T)$." }, answers: ["4"], hint: { fr: "$(\\det A)^2 = (-2)^2$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Déterminant de $\\begin{pmatrix} 3 & -1 \\\\ 2 & 5 \\end{pmatrix}$ ?", en: "Determinant of $\\begin{pmatrix} 3 & -1 \\\\ 2 & 5 \\end{pmatrix}$?" }, answers: ["17"], hint: { fr: "$15 - (-2)$.", en: "$17$." }, solution: { fr: "$17$.", en: "$17$." } },
        { question: { fr: "Si $A \\in \\mathcal{M}_4(\\mathbb{R})$ et $\\det(A) = 3$, calculer $\\det(-A)$.", en: "If $A \\in \\mathcal{M}_4(\\mathbb{R})$ and $\\det(A)=3$, compute $\\det(-A)$." }, answers: ["3"], hint: { fr: "$(-1)^4 \\times 3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
        { question: { fr: "Si $A \\in \\mathcal{M}_3(\\mathbb{R})$ vérifie ${}^t A = -A$, calculer $\\det(A)$.", en: "If $A \\in \\mathcal{M}_3(\\mathbb{R})$ satisfies $A^T = -A$, compute $\\det(A)$." }, answers: ["0"], hint: { fr: "Taille impaire : $\\det(A) = -\\det(A)$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
        { question: { fr: "Rang d'une matrice inversible $A \\in GL_5(\\mathbb{R})$ ?", en: "Rank of an invertible matrix $A \\in GL_5(\\mathbb{R})$?" }, answers: ["5"], hint: { fr: "Rang plein.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Si $\\det(A) = 2$, calculer $\\det(A^3)$.", en: "If $\\det(A) = 2$, compute $\\det(A^3)$." }, answers: ["8"], hint: { fr: "$2^3$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } }
      ]
    }
  },
  {
    yearId: "mpsi",
    themeId: "mpsi-algebre",
    chapter: {
      id: "mpsi-structures-arith",
      title: { fr: "Structures algébriques (groupes, anneaux, corps) et arithmétique", en: "Algebraic Structures (Groups, Rings, Fields) & Arithmetic" },
      subtitle: { fr: "Groupes, $S_n$, signature, anneaux, corps, $\\mathbb{Z}/n\\mathbb{Z}$, Bézout et indicatrice d'Euler", en: "Groups, $S_n$, sign, rings, fields, $\\mathbb{Z}/n\\mathbb{Z}$, Bézout & Euler's totient" },
      sections: [
        {
          title: { fr: "1. Groupes, groupe symétrique $S_n$, anneaux, corps et $\\mathbb{Z}/n\\mathbb{Z}$", en: "1. Groups, Symmetric Group $S_n$, Rings, Fields & $\\mathbb{Z}/n\\mathbb{Z}$" },
          content: {
            fr: "**Groupes et groupe symétrique $S_n$ :**\nUn groupe $(G, \\star)$ possède une loi associative, un neutre $e$, et tout élément a un symétrique. Le groupe symétrique $S_n$ des bijections de $\\{1,\\dots,n\\}$ a pour cardinal $n!$. Toute permutation se décompose en cycles disjoints (ordre = PPCM des longueurs). La **signature** $\\varepsilon : S_n \\to \\{-1, 1\\}$ est un morphisme de noyau $A_n$ ($|A_n| = n!/2$ pour $n \\ge 2$) ; un $k$-cycle a pour signature $(-1)^{k-1}$.\n\n**Anneaux, corps et arithmétique :**\nLes sous-groupes de $(\\mathbb{Z}, +)$ sont exactement les $n\\mathbb{Z}$. Par Bézout, $\\text{pgcd}(a, b) = 1 \\iff \\exists u, v \\in \\mathbb{Z},\\; au + bv = 1$. Dans l'anneau $\\mathbb{Z}/n\\mathbb{Z}$ :\n- $\\bar{k}$ est inversible $\\iff \\text{pgcd}(k, n) = 1$ (nombre d'inversibles = $\\varphi(n)$).\n- **$\\mathbb{Z}/n\\mathbb{Z}$ est un corps $\\iff n$ est premier**.",
            en: "**Groups & $S_n$:**\n$S_n$ has order $n!$. Every permutation decomposes into disjoint cycles (order = LCM of cycle lengths); a $k$-cycle has sign $(-1)^{k-1}$, and $|A_n| = n!/2$ ($n\\ge 2$).\n\n**Rings, Fields & $\\mathbb{Z}/n\\mathbb{Z}$:**\nSubgroups of $(\\mathbb{Z}, +)$ are $n\\mathbb{Z}$. In $\\mathbb{Z}/n\\mathbb{Z}$, $\\bar{k}$ is invertible iff $\\gcd(k, n) = 1$ ($\\varphi(n)$ units), and $\\mathbb{Z}/n\\mathbb{Z}$ is a field iff $n$ is prime."
          },
          tip: {
            fr: "Un $3$-cycle a une signature égale à $+1$ (paire !) car $(-1)^{3-1} = +1$ : ne confonds pas la longueur du cycle avec sa parité de signature !",
            en: "A $3$-cycle is an EVEN permutation (sign $(-1)^{3-1} = +1$): do not confuse cycle length with permutation parity!"
          },
          formula: "$$|S_n| = n! \\; ; \\; \\varepsilon(c_k) = (-1)^{k-1} \\; ; \\; (\\mathbb{Z}/n\\mathbb{Z})^\\times = \\{\\bar{k} \\mid \\text{pgcd}(k,n)=1\\}$$",
          example: {
            problem: { fr: "Déterminer l'inverse de $\\overline{5}$ dans le corps $\\mathbb{Z}/13\\mathbb{Z}$ et le nombre d'éléments inversibles de $\\mathbb{Z}/12\\mathbb{Z}$.", en: "Find the inverse of $\\overline{5}$ in $\\mathbb{Z}/13\\mathbb{Z}$ and the number of units in $\\mathbb{Z}/12\\mathbb{Z}$." },
            steps: [
              { title: { fr: "Relation de Bézout entre $5$ et $13$", en: "Bézout identity for $5$ and $13$" }, detail: { fr: "$13 = 2 \\times 5 + 3$, $5 = 1 \\times 3 + 2$, $3 = 1 \\times 2 + 1 \\implies 1 = 3 - 2 = 2(3) - 5 = 2(13 - 2\\cdot 5) - 5 = 2\\cdot 13 - 5\\cdot 5$.", en: "$5 \\times (-5) \\equiv 1 \\pmod{13}$, and $-5 \\equiv 8 \\pmod{13}$." } },
              { title: { fr: "Réduire modulo $13$", en: "Reduce modulo $13$" }, detail: { fr: "$-5 \\equiv 8 \\pmod{13}$ ; vérification : $5 \\times 8 = 40 = 3 \\times 13 + 1 \\equiv 1 \\pmod{13}$.", en: "$5 \\times 8 = 40 \\equiv 1 \\pmod{13}$." } },
              { title: { fr: "Compter les inversibles de $\\mathbb{Z}/12\\mathbb{Z}$", en: "Count units in $\\mathbb{Z}/12\\mathbb{Z}$" }, detail: { fr: "Les entiers de $\\{1,\\dots,11\\}$ premiers avec $12$ sont $1, 5, 7, 11$, soit $\\varphi(12) = 4$.", en: "Units are $\\overline{1}, \\overline{5}, \\overline{7}, \\overline{11}$, so $\\varphi(12) = 4$." } }
            ],
            conclusion: { fr: "$\\overline{5}^{-1} = \\overline{8}$ dans $\\mathbb{Z}/13\\mathbb{Z}$ et $|(\\mathbb{Z}/12\\mathbb{Z})^\\times| = 4$.", en: "$\\overline{5}^{-1} = \\overline{8}$ in $\\mathbb{Z}/13\\mathbb{Z}$ and $\\varphi(12) = 4$." }
          },
          exercises: [
            { question: { fr: "Cardinal du groupe symétrique $S_4$ ?", en: "Order of the symmetric group $S_4$?" }, answers: ["24"], hint: { fr: "$4!$.", en: "$24$." }, solution: { fr: "$24$.", en: "$24$." } },
            { question: { fr: "Signature d'un $3$-cycle dans $S_n$ ?", en: "Sign of a $3$-cycle in $S_n$?" }, answers: ["1"], hint: { fr: "$(-1)^{3-1}$.", en: "$+1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Signature d'une transposition dans $S_n$ ?", en: "Sign of a transposition in $S_n$?" }, answers: ["-1"], hint: { fr: "$(-1)^{2-1}$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } },
            { question: { fr: "Ordre de $\\overline{2}$ dans le groupe additif $(\\mathbb{Z}/10\\mathbb{Z}, +)$ ?", en: "Order of $\\overline{2}$ in $(\\mathbb{Z}/10\\mathbb{Z}, +)$?" }, answers: ["5"], hint: { fr: "$10 / \\text{pgcd}(2, 10)$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Inverse de $\\overline{3}$ dans $\\mathbb{Z}/7\\mathbb{Z}$ (représentant entre $1$ et $6$) ?", en: "Inverse of $\\overline{3}$ in $\\mathbb{Z}/7\\mathbb{Z}$ (in $\\{1,\\dots,6\\}$)?" }, answers: ["5"], hint: { fr: "$3 \\times 5 = 15 \\equiv 1 \\pmod 7$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Combien d'éléments inversibles possède $\\mathbb{Z}/10\\mathbb{Z}$ ($\\varphi(10)$) ?", en: "How many invertible elements does $\\mathbb{Z}/10\\mathbb{Z}$ have ($\\varphi(10)$)?" }, answers: ["4"], hint: { fr: "$1, 3, 7, 9$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Nombre d'éléments inversibles dans le corps $\\mathbb{Z}/11\\mathbb{Z}$ ?", en: "Number of units in the field $\\mathbb{Z}/11\\mathbb{Z}$?" }, answers: ["10"], hint: { fr: "$p - 1$ car $11$ est premier.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } },
            { question: { fr: "Calculer $\\text{pgcd}(84, 36)$.", en: "Compute $\\gcd(84, 36)$." }, answers: ["12"], hint: { fr: "$84 = 2 \\times 36 + 12$, $36 = 3 \\times 12$.", en: "$12$." }, solution: { fr: "$12$.", en: "$12$." } },
            { question: { fr: "Calculer $\\text{ppcm}(12, 18)$.", en: "Compute $\\text{lcm}(12, 18)$." }, answers: ["36"], hint: { fr: "$\\frac{12 \\times 18}{6}$.", en: "$36$." }, solution: { fr: "$36$.", en: "$36$." } },
            { question: { fr: "Ordre de la permutation $(1\\;2\\;3)(4\\;5)$ dans $S_5$ ?", en: "Order of the permutation $(1\\;2\\;3)(4\\;5)$ in $S_5$?" }, answers: ["6"], hint: { fr: "$\\text{ppcm}(3, 2)$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Cardinal du groupe alterné $A_4$ ?", en: "Order of the alternating group $A_4$?" }, answers: ["12"], hint: { fr: "$4! / 2$.", en: "$12$." }, solution: { fr: "$12$.", en: "$12$." } },
        { question: { fr: "Inverse de $\\overline{4}$ dans $\\mathbb{Z}/9\\mathbb{Z}$ (entre $1$ et $8$) ?", en: "Inverse of $\\overline{4}$ in $\\mathbb{Z}/9\\mathbb{Z}$ (in $\\{1,\\dots,8\\}$)?" }, answers: ["7"], hint: { fr: "$4 \\times 7 = 28 \\equiv 1 \\pmod 9$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
        { question: { fr: "Nombre d'éléments inversibles de $\\mathbb{Z}/15\\mathbb{Z}$ ($\\varphi(15)$) ?", en: "Number of units in $\\mathbb{Z}/15\\mathbb{Z}$ ($\\varphi(15)$)?" }, answers: ["8"], hint: { fr: "$\\varphi(3)\\varphi(5) = 2 \\times 4$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
        { question: { fr: "Ordre d'une transposition $(1\\;2)$ dans $S_5$ ?", en: "Order of a transposition $(1\\;2)$ in $S_5$?" }, answers: ["2"], hint: { fr: "$\\tau^2 = \\text{id}$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "Calculer $\\text{pgcd}(105, 42)$.", en: "Compute $\\gcd(105, 42)$." }, answers: ["21"], hint: { fr: "$105 = 2 \\times 42 + 21$.", en: "$21$." }, solution: { fr: "$21$.", en: "$21$." } }
      ]
    }
  },
  {
    yearId: "mpsi",
    themeId: "mpsi-analyse",
    chapter: {
      id: "mpsi-suites-continuite",
      title: { fr: "Suites réelles, limites, continuité et dérivation (Rolle, TAF)", en: "Real Sequences, Limits, Continuity & Differentiation (Rolle, MVT)" },
      subtitle: { fr: "Borne supérieure, suites adjacentes, Bolzano-Weierstrass, Rolle, TAF et formule de Leibniz", en: "Supremum, adjacent sequences, Bolzano-Weierstrass, Rolle, MVT & Leibniz rule" },
      sections: [
        {
          title: { fr: "1. Suites réelles, continuité sur un segment, Rolle et TAF", en: "1. Real Sequences, Continuity on $[a,b]$, Rolle & MVT" },
          content: {
            fr: "**Propriété de $\\mathbb{R}$ et suites :**\nToute partie non vide majorée de $\\mathbb{R}$ admet une **borne supérieure** $\\sup A$. Conséquences : théorème de la limite monotone, suites adjacentes ($u_n$ croissante, $v_n$ décroissante, $v_n - u_n \\to 0$ convergent vers la même limite), et **Bolzano-Weierstrass** (toute suite bornée admet une sous-suite convergente).\n\n**Continuité et dérivation :**\nToute fonction continue sur un segment $[a, b]$ est bornée et atteint ses bornes.\n- **Théorème de Rolle** : $f$ continue sur $[a,b]$, dérivable sur $]a,b[$ et $f(a)=f(b) \\implies \\exists c \\in ]a,b[,\\; f'(c) = 0$.\n- **Théorème des Accroissements Finis (TAF)** : $\\exists c \\in ]a,b[,\\; f(b) - f(a) = f'(c)(b - a)$.\n- **Inégalité des AF** : si $|f'| \\le M$ sur $I$, alors $|f(b) - f(a)| \\le M|b - a|$.\n- **Formule de Leibniz** : $(fg)^{(n)} = \\sum_{k=0}^n \\binom{n}{k} f^{(k)} g^{(n-k)}$.",
            en: "**Completeness & Sequences:**\nEvery nonempty bounded-above subset of $\\mathbb{R}$ has a supremum, yielding monotone convergence, adjacent sequences, and Bolzano-Weierstrass.\n\n**Continuity & Differentiation:**\n- **Rolle:** $f(a)=f(b) \\implies \\exists c \\in (a,b),\\; f'(c)=0$.\n- **MVT (TAF):** $\\exists c \\in (a,b),\\; f(b)-f(a)=f'(c)(b-a)$; if $|f'| \\le M$, $|f(b)-f(a)| \\le M|b-a|$.\n- **Leibniz rule:** $(fg)^{(n)} = \\sum_{k=0}^n \\binom{n}{k} f^{(k)} g^{(n-k)}$."
          },
          tip: {
            fr: "Attention : le théorème de Rolle et le TAF sont **FAUX** pour les fonctions à valeurs complexes (ex : $t \\mapsto e^{it}$ sur $[0, 2\\pi]$), seule l'inégalité des accroissements finis reste vraie dans $\\mathbb{C}$ !",
            en: "Warning: Rolle and MVT equality FAIL for complex-valued functions (e.g. $e^{it}$ on $[0,2\\pi]$); only the MVT inequality holds in $\\mathbb{C}$!"
          },
          formula: "$$f(b) - f(a) = f'(c)(b - a) \\quad ; \\quad (fg)^{(n)} = \\sum_{k=0}^n \\binom{n}{k} f^{(k)} g^{(n-k)}$$",
          example: {
            problem: { fr: "Utiliser le TAF pour montrer que pour tout $x > 0$, $\\frac{x}{1+x} < \\ln(1+x) < x$.", en: "Use the MVT to prove that for all $x > 0$, $\\frac{x}{1+x} < \\ln(1+x) < x$." },
            steps: [
              { title: { fr: "Appliquer le TAF à $t \\mapsto \\ln(1+t)$ sur $[0, x]$", en: "Apply MVT to $\\ln(1+t)$ on $[0, x]$" }, detail: { fr: "Il existe $c \\in ]0, x[$ tel que $\\ln(1+x) - \\ln(1) = \\frac{1}{1+c}(x - 0) = \\frac{x}{1+c}$.", en: "$\\exists c \\in (0, x)$ such that $\\ln(1+x) = \\frac{x}{1+c}$." } },
              { title: { fr: "Encadrer $\\frac{1}{1+c}$", en: "Bound $\\frac{1}{1+c}$" }, detail: { fr: "Comme $0 < c < x$, on a $1 < 1+c < 1+x$, d'où $\\frac{1}{1+x} < \\frac{1}{1+c} < 1$.", en: "$\\frac{1}{1+x} < \\frac{1}{1+c} < 1$." } },
              { title: { fr: "Multiplier par $x > 0$", en: "Multiply by $x > 0$" }, detail: { fr: "$\\frac{x}{1+x} < \\frac{x}{1+c} = \\ln(1+x) < x$.", en: "$\\frac{x}{1+x} < \\ln(1+x) < x$." } }
            ],
            conclusion: { fr: "Pour tout $x > 0$, $\\frac{x}{1+x} < \\ln(1+x) < x$.", en: "For all $x > 0$, $\\frac{x}{1+x} < \\ln(1+x) < x$." }
          },
          exercises: [
            { question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\frac{3n^2 + 5n}{n^2 + 1}$.", en: "Compute $\\lim_{n\\to+\\infty} \\frac{3n^2 + 5n}{n^2 + 1}$." }, answers: ["3"], hint: { fr: "Rapport des termes dominants $3n^2 / n^2$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\left(1 + \\frac{2}{n}\\right)^n$ (écrire `e^2`).", en: "Compute $\\lim_{n\\to+\\infty} (1 + 2/n)^n$ (type `e^2`)." }, answers: ["e^2"], hint: { fr: "$e^{n\\ln(1+2/n)} \\to e^2$.", en: "$e^2$." }, solution: { fr: "$e^2$.", en: "$e^2$." } },
            { question: { fr: "Pour $f(x) = x^2$ sur $[1, 5]$, calculer $c \\in ]1, 5[$ donné par le TAF.", en: "For $f(x) = x^2$ on $[1, 5]$, find $c \\in (1, 5)$ from MVT." }, answers: ["3"], hint: { fr: "$2c = \\frac{25 - 1}{5 - 1} = 6$.", en: "$c = 3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Pour $f(x) = x^3 - 3x$ sur $[0, \\sqrt{3}]$, calculer $c \\in ]0, \\sqrt{3}[$ donné par Rolle.", en: "For $f(x) = x^3 - 3x$ on $[0, \\sqrt{3}]$, find $c \\in (0, \\sqrt{3})$ from Rolle." }, answers: ["1"], hint: { fr: "$3c^2 - 3 = 0$.", en: "$c = 1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Plus grande racine caractéristique de $u_{n+2} = 5u_{n+1} - 6u_n$ ?", en: "Largest characteristic root of $u_{n+2} = 5u_{n+1} - 6u_n$?" }, answers: ["3"], hint: { fr: "$r^2 - 5r + 6 = 0$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Borne supérieure de $\\left\\{1 - \\frac{1}{n} \\;\\middle|\\; n \\in \\mathbb{N}^*\\right\\}$ ?", en: "Supremum of $\\{1 - 1/n \\mid n \\in \\mathbb{N}^*\\}$?" }, answers: ["1"], hint: { fr: "Suite croissante tendant vers $1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Si $(u_n)$ et $(v_n)$ sont adjacentes et $u_n \\to 4$, que vaut $\\lim v_n$ ?", en: "If $(u_n)$ and $(v_n)$ are adjacent and $u_n \\to 4$, find $\\lim v_n$." }, answers: ["4"], hint: { fr: "Même limite finie.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Meilleure constante $M$ telle que $|\\sin x - \\sin y| \\le M |x - y|$ pour tous $x, y \\in \\mathbb{R}$ ?", en: "Smallest constant $M$ such that $|\\sin x - \\sin y| \\le M|x - y|$ on $\\mathbb{R}$?" }, answers: ["1"], hint: { fr: "$\\sup |\\cos t| = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\frac{\\sin(n)}{n}$.", en: "Compute $\\lim_{n\\to+\\infty} \\frac{\\sin(n)}{n}$." }, answers: ["0"], hint: { fr: "Théorème des gendarmes : $|\\frac{\\sin n}{n}| \\le \\frac{1}{n}$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Dérivée $3$-ième en $0$ de $f(x) = x e^x$ (formule de Leibniz) ?", en: "3rd derivative at $0$ of $f(x) = x e^x$ (Leibniz rule)?" }, answers: ["3"], hint: { fr: "$(x e^x)^{(n)} = (x + n)e^x$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Point $c$ de Rolle pour $f(x) = x^2 - 4x$ sur $[0, 4]$ ?", en: "Rolle point $c$ for $f(x) = x^2 - 4x$ on $[0, 4]$?" }, answers: ["2"], hint: { fr: "$2c - 4 = 0$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "Point $c \\in ]0, 4[$ du TAF pour $f(x) = \\sqrt{x}$ sur $[0, 4]$ ?", en: "MVT point $c \\in (0, 4)$ for $f(x) = \\sqrt{x}$ on $[0, 4]$?" }, answers: ["1"], hint: { fr: "$\\frac{1}{2\\sqrt{c}} = \\frac{2}{4} = \\frac{1}{2}$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\frac{4n - 1}{2n + 7}$.", en: "Compute $\\lim_{n\\to+\\infty} \\frac{4n - 1}{2n + 7}$." }, answers: ["2"], hint: { fr: "$4/2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "Borne inférieure de $\\left\\{2 + \\frac{1}{n} \\;\\middle|\\; n \\in \\mathbb{N}^*\\right\\}$ ?", en: "Infimum of $\\{2 + 1/n \\mid n \\in \\mathbb{N}^*\\}$?" }, answers: ["2"], hint: { fr: "Décroît vers $2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "Dérivée $5$-ième en $0$ de $x e^x$ ?", en: "5th derivative at $0$ of $x e^x$?" }, answers: ["5"], hint: { fr: "$(0 + 5)e^0$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } }
      ]
    }
  },
  {
    yearId: "mpsi",
    themeId: "mpsi-analyse",
    chapter: {
      id: "mpsi-integration-series",
      title: { fr: "Intégration sur un segment, EDO linéaires et séries numériques", en: "Integration on a Segment, Linear ODEs & Numerical Series" },
      subtitle: { fr: "Sommes de Riemann, IPP, EDO ordres 1 & 2, séries géométriques, Riemann et comparaison", en: "Riemann sums, IBP, 1st/2nd-order linear ODEs, geometric & Riemann series" },
      sections: [
        {
          title: { fr: "1. Intégration sur $[a,b]$, EDO linéaires et séries numériques", en: "1. Integration on $[a,b]$, Linear ODEs & Series" },
          content: {
            fr: "**Intégration sur un segment :**\nPour $f$ continue sur $[a, b]$ : IPP, changement de variable, inégalité de Cauchy-Schwarz et **sommes de Riemann** :\n$$\\frac{b-a}{n} \\sum_{k=0}^{n-1} f\\left(a + k\\frac{b-a}{n}\\right) \\xrightarrow{n\\to+\\infty} \\int_a^b f(t)\\,dt$$\n\n**EDO linéaires :**\nOrdre 1 : $y' + a(x)y = b(x)$ (résolution homogène $Ce^{-A(x)}$ + variation de la constante). Ordre 2 à coefficients constants : $ay'' + by' + cy = d(x)$ via l'équation caractéristique $ar^2 + br + c = 0$.\n\n**Séries numériques $\\sum u_n$ :**\nCondition nécessaire de convergence : $u_n \\to 0$ (sinon **divergence grossière**).\n- Géométrique : $\\sum_{n=0}^{+\\infty} q^n = \\frac{1}{1-q}$ ($|q| < 1$). Exponentielle : $\\sum_{n=0}^{+\\infty} \\frac{x^n}{n!} = e^x$.\n- **Riemann** : $\\sum \\frac{1}{n^\\alpha}$ converge $\\iff \\alpha > 1$. Pour $u_n, v_n \\ge 0$ : si $u_n \\sim v_n$, même nature.",
            en: "**Integration on $[a,b]$:**\nIBP, substitution, and **Riemann sums** $\\frac{b-a}{n}\\sum f(a+k\\frac{b-a}{n}) \\to \\int_a^b f(t)\\,dt$.\n**Linear ODEs:** 1st-order via variation of parameters; 2nd-order constant-coefficient via $ar^2+br+c=0$.\n**Numerical Series:** $u_n \\to 0$ is necessary; $\\sum_{n=0}^\\infty q^n = \\frac{1}{1-q}$ ($|q|<1$), $\\sum \\frac{x^n}{n!}=e^x$, $\\sum \\frac{1}{n^\\alpha}$ converges iff $\\alpha > 1$."
          },
          tip: {
            fr: "Attention aux indices de départ des séries ! $\\sum_{n=0}^{+\\infty} q^n = \\frac{1}{1-q}$, mais $\\sum_{n=1}^{+\\infty} q^n = \\frac{q}{1-q}$ (premier terme divisé par $1 - q$) !",
            en: "Watch the starting index of geometric series: $\\sum_{n=p}^\\infty q^n = \\frac{q^p}{1-q}$ (first term over $1-q$)!"
          },
          formula: "$$\\frac{1}{n}\\sum_{k=1}^n f\\left(\\frac{k}{n}\\right) \\to \\int_0^1 f(t)\\,dt \\; ; \\; \\sum_{n=0}^{+\\infty} q^n = \\frac{1}{1-q} \\; (|q|<1) \\; ; \\; \\sum \\frac{1}{n^\\alpha} \\text{ CV} \\iff \\alpha > 1$$",
          example: {
            problem: { fr: "Calculer $\\lim_{n\\to+\\infty} \\frac{1}{n}\\sum_{k=1}^n \\frac{1}{1 + k/n}$ et la somme $\\sum_{n=0}^{+\\infty} \\frac{1}{3^n}$.", en: "Compute $\\lim_{n\\to\\infty} \\frac{1}{n}\\sum_{k=1}^n \\frac{1}{1+k/n}$ and $\\sum_{n=0}^\\infty 3^{-n}$." },
            steps: [
              { title: { fr: "Reconnaître une somme de Riemann", en: "Identify the Riemann sum" }, detail: { fr: "Avec $f(t) = \\frac{1}{1+t}$ continue sur $[0, 1]$, la limite vaut $\\int_0^1 \\frac{dt}{1+t} = [\\ln(1+t)]_0^1 = \\ln(2)$.", en: "$\\int_0^1 \\frac{dt}{1+t} = \\ln(2)$." } },
              { title: { fr: "Somme de la série géométrique", en: "Sum the geometric series" }, detail: { fr: "Raison $q = \\frac{1}{3} \\in ]-1, 1[$ : $\\sum_{n=0}^{+\\infty} \\left(\\frac{1}{3}\\right)^n = \\frac{1}{1 - 1/3} = \\frac{3}{2}$.", en: "$\\frac{1}{1 - 1/3} = \\frac{3}{2}$." } }
            ],
            conclusion: { fr: "La limite vaut $\\ln(2)$ et la somme vaut $\\frac{3}{2}$.", en: "The limit is $\\ln(2)$ and the series sums to $3/2$." }
          },
          exercises: [
            { question: { fr: "Calculer $\\int_0^1 x^3 \\, dx$.", en: "Compute $\\int_0^1 x^3 \\, dx$." }, answers: ["0.25", "1/4"], hint: { fr: "$[x^4/4]_0^1$.", en: "$1/4$." }, solution: { fr: "$1/4$.", en: "$1/4$." } },
            { question: { fr: "Calculer $\\int_0^{\\pi/2} \\sin(t) \\, dt$.", en: "Compute $\\int_0^{\\pi/2} \\sin(t) \\, dt$." }, answers: ["1"], hint: { fr: "$[-\\cos t]_0^{\\pi/2}$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Calculer par IPP $\\int_0^1 t e^t \\, dt$.", en: "Compute $\\int_0^1 t e^t \\, dt$ via integration by parts." }, answers: ["1"], hint: { fr: "$[te^t]_0^1 - \\int_0^1 e^t\\,dt = e - (e - 1)$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\left(\\frac{1}{2}\\right)^n$.", en: "Compute $\\sum_{n=0}^{+\\infty} (1/2)^n$." }, answers: ["2"], hint: { fr: "$\\frac{1}{1 - 1/2}$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Calculer $\\sum_{n=1}^{+\\infty} \\left(\\frac{1}{3}\\right)^n$.", en: "Compute $\\sum_{n=1}^{+\\infty} (1/3)^n$." }, answers: ["0.5", "1/2"], hint: { fr: "$\\frac{1/3}{1 - 1/3}$.", en: "$1/2$." }, solution: { fr: "$1/2$.", en: "$1/2$." } },
            { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\frac{2^n}{n!}$ (écrire `e^2`).", en: "Compute $\\sum_{n=0}^{+\\infty} \\frac{2^n}{n!}$ (type `e^2`)." }, answers: ["e^2"], hint: { fr: "Série exponentielle en $x = 2$.", en: "$e^2$." }, solution: { fr: "$e^2$.", en: "$e^2$." } },
            { question: { fr: "Valeur critique $\\alpha_0$ telle que $\\sum \\frac{1}{n^\\alpha}$ converge ssi $\\alpha > \\alpha_0$ ?", en: "Critical threshold $\\alpha_0$ such that $\\sum n^{-\\alpha}$ converges iff $\\alpha > \\alpha_0$?" }, answers: ["1"], hint: { fr: "Critère de Riemann.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Limite de la somme de Riemann $\\frac{1}{n}\\sum_{k=1}^n \\left(\\frac{k}{n}\\right)^2$ (fraction) ?", en: "Limit of $\\frac{1}{n}\\sum_{k=1}^n (k/n)^2$ (fraction)?" }, answers: ["1/3"], hint: { fr: "$\\int_0^1 t^2\\,dt$.", en: "$1/3$." }, solution: { fr: "$1/3$.", en: "$1/3$." } },
            { question: { fr: "Solution constante particulière de $y'' + 2y' + 4y = 12$ ?", en: "Constant particular solution of $y'' + 2y' + 4y = 12$?" }, answers: ["3"], hint: { fr: "$4y = 12$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Calculer la somme télescopique $\\sum_{n=1}^{+\\infty} \\frac{1}{n(n+1)}$.", en: "Compute the telescoping sum $\\sum_{n=1}^{+\\infty} \\frac{1}{n(n+1)}$." }, answers: ["1"], hint: { fr: "$\\frac{1}{n} - \\frac{1}{n+1}$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\frac{1}{4^n}$ (fraction).", en: "Compute $\\sum_{n=0}^{+\\infty} 4^{-n}$ (fraction)." }, answers: ["4/3"], hint: { fr: "$\\frac{1}{3/4}$.", en: "$4/3$." }, solution: { fr: "$4/3$.", en: "$4/3$." } },
        { question: { fr: "Calculer $\\int_1^e \\frac{1}{t} \\, dt$.", en: "Compute $\\int_1^e \\frac{1}{t} \\, dt$." }, answers: ["1"], hint: { fr: "$\\ln(e) - \\ln(1)$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Limite de $\\frac{1}{n}\\sum_{k=1}^n \\frac{k}{n}$ ?", en: "Limit of $\\frac{1}{n}\\sum_{k=1}^n \\frac{k}{n}$?" }, answers: ["0.5", "1/2"], hint: { fr: "$\\int_0^1 t\\,dt$.", en: "$1/2$." }, solution: { fr: "$1/2$.", en: "$1/2$." } },
        { question: { fr: "Calculer $\\int_0^1 \\frac{2t}{1 + t^2} \\, dt$ (écrire `ln(2)`).", en: "Compute $\\int_0^1 \\frac{2t}{1+t^2}\\,dt$ (type `ln(2)`)." }, answers: ["ln(2)", "ln2"], hint: { fr: "$[\\ln(1+t^2)]_0^1$.", en: "$\\ln(2)$." }, solution: { fr: "$\\ln(2)$.", en: "$\\ln(2)$." } },
        { question: { fr: "Calculer $\\sum_{n=1}^{+\\infty} \\frac{1}{2^n}$.", en: "Compute $\\sum_{n=1}^{+\\infty} 2^{-n}$." }, answers: ["1"], hint: { fr: "$\\frac{1/2}{1 - 1/2}$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
      ]
    }
  },
  {
    yearId: "mpsi",
    themeId: "mpsi-algebre",
    chapter: {
      id: "mpsi-proba-euclidiens",
      title: { fr: "Dénombrement, probabilités finies et espaces euclidiens", en: "Combinatorics, Finite Probability & Euclidean Spaces" },
      subtitle: { fr: "Combinatoire, covariance, produit scalaire, Cauchy-Schwarz, Gram-Schmidt et projection orthogonale", en: "Combinatorics, covariance, inner product, Cauchy-Schwarz & Gram-Schmidt" },
      sections: [
        {
          title: { fr: "1. Dénombrement, probabilités finies et géométrie euclidienne", en: "1. Combinatorics, Finite Probability & Euclidean Geometry" },
          content: {
            fr: "**Dénombrement et probabilités sur un univers fini :**\nCombinaisons $\\binom{n}{p} = \\frac{n!}{p!(n-p)!}$, somme $\\sum_{k=0}^n \\binom{n}{k} = 2^n$. Pour deux variables aléatoires finies $X, Y$ : **covariance** $\\text{Cov}(X, Y) = E(XY) - E(X)E(Y)$ (nulle dès que $X$ et $Y$ sont indépendantes) et $V(X+Y) = V(X) + V(Y) + 2\\text{Cov}(X,Y)$.\n\n**Espaces euclidiens :**\nUn espace vectoriel réel de dimension finie muni d'un produit scalaire $\\langle \\cdot, \\cdot \\rangle$ vérifie :\n- **Cauchy-Schwarz** : $|\\langle x, y \\rangle| \\le \\|x\\| \\|y\\|$ (égalité ssi $x, y$ liés).\n- **Base orthonormée (BON)** : obtenue par le **procédé de Gram-Schmidt**.\n- **Projection orthogonale** sur $F$ de BON $(e_1,\\dots,e_p)$ : $p_F(x) = \\sum_{i=1}^p \\langle x, e_i \\rangle e_i$, et $\\dim F + \\dim F^\\perp = \\dim E$.",
            en: "**Combinatorics & Finite Probability:**\nBinomial coefficients $\\binom{n}{p}$, $\\sum \\binom{n}{k} = 2^n$, covariance $\\text{Cov}(X,Y) = E(XY) - E(X)E(Y)$ ($0$ if independent).\n\n**Euclidean Spaces:**\nInner product $\\langle x, y \\rangle$, Cauchy-Schwarz $|\\langle x,y\\rangle| \\le \\|x\\|\\|y\\|$, Gram-Schmidt orthonormalization, orthogonal projection $p_F(x) = \\sum \\langle x, e_i\\rangle e_i$, and $\\dim F + \\dim F^\\perp = \\dim E$."
          },
          tip: {
            fr: "Dans une BON $(e_1, \\dots, e_p)$ de $F$, la formule $p_F(x) = \\sum \\langle x, e_i \\rangle e_i$ n'est valable QUE si la base est **orthonormée** (norme $1$ ET orthogonale) !",
            en: "The formula $p_F(x) = \\sum \\langle x, e_i\\rangle e_i$ ONLY holds when $(e_i)$ is an **orthonormal** basis (unit length AND pairwise orthogonal)!"
          },
          formula: "$$|\\langle x, y \\rangle| \\le \\|x\\|\\|y\\| \\; ; \\; p_F(x) = \\sum_{i=1}^p \\langle x, e_i \\rangle e_i \\; ; \\; \\text{Cov}(X,Y) = E(XY) - E(X)E(Y)$$",
          example: {
            problem: { fr: "Orthonormaliser par Gram-Schmidt la famille $u_1 = (1, 1, 0)$, $u_2 = (1, 0, 1)$ dans $\\mathbb{R}^3$ euclidien usuel.", en: "Apply Gram-Schmidt to $u_1 = (1, 1, 0)$ and $u_2 = (1, 0, 1)$ in $\\mathbb{R}^3$." },
            steps: [
              { title: { fr: "Normaliser $u_1$", en: "Normalize $u_1$" }, detail: { fr: "$\\|u_1\\| = \\sqrt{2}$, donc $e_1 = \\frac{1}{\\sqrt{2}}(1, 1, 0)$.", en: "$e_1 = \\frac{1}{\\sqrt{2}}(1, 1, 0)$." } },
              { title: { fr: "Orthogonaliser $u_2$ contre $e_1$", en: "Orthogonalize $u_2$ against $e_1$" }, detail: { fr: "$\\langle u_2, e_1 \\rangle = \\frac{1}{\\sqrt{2}}$, donc $v_2 = u_2 - \\frac{1}{2}(1, 1, 0) = \\left(\\frac{1}{2}, -\\frac{1}{2}, 1\\right)$.", en: "$v_2 = (1/2, -1/2, 1)$." } },
              { title: { fr: "Normaliser $v_2$", en: "Normalize $v_2$" }, detail: { fr: "$\\|v_2\\| = \\sqrt{\\frac{1}{4} + \\frac{1}{4} + 1} = \\sqrt{\\frac{3}{2}}$, d'où $e_2 = \\frac{1}{\\sqrt{6}}(1, -1, 2)$.", en: "$e_2 = \\frac{1}{\\sqrt{6}}(1, -1, 2)$." } }
            ],
            conclusion: { fr: "La BON obtenue est $e_1 = \\frac{1}{\\sqrt{2}}(1,1,0)$, $e_2 = \\frac{1}{\\sqrt{6}}(1,-1,2)$.", en: "$e_1 = \\frac{1}{\\sqrt{2}}(1,1,0)$, $e_2 = \\frac{1}{\\sqrt{6}}(1,-1,2)$." }
          },
          exercises: [
            { question: { fr: "Calculer $\\binom{6}{2}$.", en: "Compute $\\binom{6}{2}$." }, answers: ["15"], hint: { fr: "$\\frac{6 \\times 5}{2}$.", en: "$15$." }, solution: { fr: "$15$.", en: "$15$." } },
            { question: { fr: "Calculer $\\sum_{k=0}^5 \\binom{5}{k}$.", en: "Compute $\\sum_{k=0}^5 \\binom{5}{k}$." }, answers: ["32"], hint: { fr: "$(1+1)^5 = 2^5$.", en: "$32$." }, solution: { fr: "$32$.", en: "$32$." } },
            { question: { fr: "Produit scalaire usuel dans $\\mathbb{R}^3$ de $(1, -2, 3)$ et $(4, 1, -1)$ ?", en: "Dot product of $(1, -2, 3)$ and $(4, 1, -1)$ in $\\mathbb{R}^3$?" }, answers: ["-1"], hint: { fr: "$4 - 2 - 3$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } },
            { question: { fr: "Norme euclidienne de $(3, 4, 0)$ dans $\\mathbb{R}^3$ ?", en: "Euclidean norm of $(3, 4, 0)$?" }, answers: ["5"], hint: { fr: "$\\sqrt{9 + 16}$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Norme euclidienne de $(1, 2, 2)$ dans $\\mathbb{R}^3$ ?", en: "Euclidean norm of $(1, 2, 2)$?" }, answers: ["3"], hint: { fr: "$\\sqrt{1 + 4 + 4}$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Pour quelle valeur de $a$ les vecteurs $(2, a, 1)$ et $(3, -1, -4)$ sont-ils orthogonaux ?", en: "For what $a$ are $(2, a, 1)$ and $(3, -1, -4)$ orthogonal?" }, answers: ["2"], hint: { fr: "$6 - a - 4 = 0$.", en: "$a = 2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Dans $\\mathbb{R}^5$ euclidien, si $\\dim F = 2$, calculer $\\dim(F^\\perp)$.", en: "In Euclidean $\\mathbb{R}^5$, if $\\dim F = 2$, find $\\dim(F^\\perp)$." }, answers: ["3"], hint: { fr: "$5 - 2$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Si $u \\perp v$ avec $\\|u\\| = 3$ et $\\|v\\| = 4$, calculer $\\|u + v\\|$.", en: "If $u \\perp v$ with $\\|u\\|=3$ and $\\|v\\|=4$, compute $\\|u + v\\|$." }, answers: ["5"], hint: { fr: "Pythagore : $\\sqrt{3^2 + 4^2}$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Si $X$ et $Y$ sont indépendantes, que vaut $\\text{Cov}(X, Y)$ ?", en: "If $X$ and $Y$ are independent, what is $\\text{Cov}(X, Y)$?" }, answers: ["0"], hint: { fr: "$E(XY) = E(X)E(Y)$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Abscisse du projeté orthogonal de $(3, 5)$ sur l'axe $Ox$ dans $\\mathbb{R}^2$ ?", en: "$x$-coordinate of the orthogonal projection of $(3, 5)$ onto the $x$-axis?" }, answers: ["3"], hint: { fr: "$\\langle (3,5), (1,0) \\rangle$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Calculer $\\binom{7}{3}$.", en: "Compute $\\binom{7}{3}$." }, answers: ["35"], hint: { fr: "$\\frac{7\\times 6\\times 5}{6}$.", en: "$35$." }, solution: { fr: "$35$.", en: "$35$." } },
        { question: { fr: "Norme de $(2, -1, 2)$ dans $\\mathbb{R}^3$ ?", en: "Norm of $(2, -1, 2)$ in $\\mathbb{R}^3$?" }, answers: ["3"], hint: { fr: "$\\sqrt{4+1+4}$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
        { question: { fr: "Si $\\|u\\|=2$, $\\|v\\|=5$ et $\\langle u, v \\rangle = 4$, calculer $\\|u + v\\|^2$.", en: "If $\\|u\\|=2, \\|v\\|=5, \\langle u,v\\rangle = 4$, compute $\\|u+v\\|^2$." }, answers: ["37"], hint: { fr: "$4 + 2(4) + 25$.", en: "$37$." }, solution: { fr: "$37$.", en: "$37$." } },
        { question: { fr: "Dans $\\mathbb{R}^4$, dimension de l'orthogonal d'une droite vectorielle ?", en: "In $\\mathbb{R}^4$, dimension of the orthogonal complement of a line?" }, answers: ["3"], hint: { fr: "$4 - 1$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
        { question: { fr: "Si $E(XY) = 14$, $E(X) = 3$ et $E(Y) = 4$, calculer $\\text{Cov}(X, Y)$.", en: "If $E(XY)=14, E(X)=3, E(Y)=4$, compute $\\text{Cov}(X,Y)$." }, answers: ["2"], hint: { fr: "$14 - 3 \\times 4$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } }
      ]
    }
  },

  // ======================== PCSI (7 chapitres) ========================
  {
    yearId: "pcsi",
    themeId: "pcsi-analyse",
    chapter: {
      id: "pcsi-complexes-fonctions",
      title: { fr: "Nombres complexes, fonctions usuelles et trigonométrie", en: "Complex Numbers, Elementary Functions & Trigonometry" },
      subtitle: { fr: "Exponentielle complexe, fonctions circulaires réciproques ($\\arcsin, \\arccos, \\arctan$) et hyperboliques", en: "Complex exponential, inverse trig ($\\arcsin, \\arccos, \\arctan$) & hyperbolic functions" },
      sections: [
        {
          title: { fr: "1. Complexes, fonctions circulaires réciproques et hyperboliques", en: "1. Complex Numbers, Inverse Trig & Hyperbolic Functions" },
          content: {
            fr: "**Fonctions circulaires réciproques :**\n- $\\arcsin : [-1, 1] \\to [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$, dérivée $\\frac{1}{\\sqrt{1-x^2}}$ sur $]-1, 1[$.\n- $\\arccos : [-1, 1] \\to [0, \\pi]$, dérivée $-\\frac{1}{\\sqrt{1-x^2}}$, et $\\forall x \\in [-1, 1],\\; \\arcsin(x) + \\arccos(x) = \\frac{\\pi}{2}$.\n- $\\arctan : \\mathbb{R} \\to ]-\\frac{\\pi}{2}, \\frac{\\pi}{2}[$, dérivée $\\arctan'(x) = \\frac{1}{1+x^2}$ ; $\\arctan(x) + \\arctan(1/x) = \\frac{\\pi}{2}$ pour $x > 0$.\n\n**Fonctions hyperboliques et complexes :**\n$$\\cosh(x) = \\frac{e^x + e^{-x}}{2} \\; ; \\; \\sinh(x) = \\frac{e^x - e^{-x}}{2} \\; ; \\; \\cosh^2(x) - \\sinh^2(x) = 1$$\nOn a $\\cosh' = \\sinh$, $\\sinh' = \\cosh$, et les formules d'Euler relient $\\cos, \\sin$ à $e^{i\\theta}$.",
            en: "**Inverse Trig Functions:**\n$\\arcsin : [-1,1] \\to [-\\frac{\\pi}{2},\\frac{\\pi}{2}]$, $\\arccos : [-1,1] \\to [0,\\pi]$ with $\\arcsin x + \\arccos x = \\frac{\\pi}{2}$, and $\\arctan : \\mathbb{R} \\to (-\\frac{\\pi}{2},\\frac{\\pi}{2})$ with $\\arctan'(x) = \\frac{1}{1+x^2}$.\n\n**Hyperbolic Functions:**\n$\\cosh x = \\frac{e^x+e^{-x}}{2}$, $\\sinh x = \\frac{e^x-e^{-x}}{2}$, satisfying $\\cosh^2 x - \\sinh^2 x = 1$."
          },
          tip: {
            fr: "Attention aux ensembles d'arrivée : $\\arcsin(\\sin x)$ ne vaut $x$ QUE si $x \\in [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$ ! Et pour $\\cosh^2 x - \\sinh^2 x = 1$, c'est un signe **MOINS** (contrairement au cercle).",
            en: "Watch the range: $\\arcsin(\\sin x) = x$ ONLY for $x \\in [-\\pi/2, \\pi/2]$! And $\\cosh^2 x - \\sinh^2 x = 1$ has a **MINUS** sign!"
          },
          formula: "$$\\arctan'(x) = \\frac{1}{1 + x^2} \\; ; \\; \\arcsin x + \\arccos x = \\frac{\\pi}{2} \\; ; \\; \\cosh^2 x - \\sinh^2 x = 1$$",
          example: {
            problem: { fr: "Calculer $\\cosh(\\ln 2)$ et simplifier $f(x) = \\arctan(x) + \\arctan(1/x)$ pour $x > 0$.", en: "Compute $\\cosh(\\ln 2)$ and simplify $f(x) = \\arctan(x) + \\arctan(1/x)$ for $x > 0$." },
            steps: [
              { title: { fr: "Calculer $\\cosh(\\ln 2)$", en: "Compute $\\cosh(\\ln 2)$" }, detail: { fr: "$\\cosh(\\ln 2) = \\frac{e^{\\ln 2} + e^{-\\ln 2}}{2} = \\frac{2 + 1/2}{2} = \\frac{5}{4}$.", en: "$\\frac{2 + 1/2}{2} = \\frac{5}{4}$." } },
              { title: { fr: "Dériver $f(x)$ sur $]0, +\\infty[$", en: "Differentiate $f(x)$ on $(0, +\\infty)$" }, detail: { fr: "$f'(x) = \\frac{1}{1+x^2} + \\frac{-1/x^2}{1 + 1/x^2} = \\frac{1}{1+x^2} - \\frac{1}{x^2+1} = 0$, donc $f$ est constante sur $]0, +\\infty[$.", en: "$f'(x) = 0$ on $(0, +\\infty)$, so $f$ is constant." } },
              { title: { fr: "Évaluer en $x = 1$", en: "Evaluate at $x = 1$" }, detail: { fr: "$f(x) = f(1) = \\arctan(1) + \\arctan(1) = \\frac{\\pi}{4} + \\frac{\\pi}{4} = \\frac{\\pi}{2}$.", en: "$f(1) = \\frac{\\pi}{2}$." } }
            ],
            conclusion: { fr: "$\\cosh(\\ln 2) = \\frac{5}{4}$ et $\\forall x > 0,\\; \\arctan(x) + \\arctan(1/x) = \\frac{\\pi}{2}$.", en: "$\\cosh(\\ln 2) = 5/4$ and $f(x) = \\pi/2$ for $x > 0$." }
          },
          exercises: [
            { question: { fr: "Calculer $\\cosh(0)$.", en: "Compute $\\cosh(0)$." }, answers: ["1"], hint: { fr: "$(1+1)/2$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Calculer $\\sinh(0)$.", en: "Compute $\\sinh(0)$." }, answers: ["0"], hint: { fr: "$(1-1)/2$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Pour tout $x \\in \\mathbb{R}$, calculer $\\cosh^2(x) - \\sinh^2(x)$.", en: "For any $x \\in \\mathbb{R}$, compute $\\cosh^2(x) - \\sinh^2(x)$." }, answers: ["1"], hint: { fr: "Identité fondamentale hyperbolique.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Calculer $\\cosh(\\ln 3)$ (fraction).", en: "Compute $\\cosh(\\ln 3)$ (fraction)." }, answers: ["5/3"], hint: { fr: "$\\frac{3 + 1/3}{2}$.", en: "$5/3$." }, solution: { fr: "$5/3$.", en: "$5/3$." } },
            { question: { fr: "Calculer $\\sinh(\\ln 2)$.", en: "Compute $\\sinh(\\ln 2)$." }, answers: ["0.75", "3/4"], hint: { fr: "$\\frac{2 - 1/2}{2}$.", en: "$3/4$." }, solution: { fr: "$3/4$ (ou $0{,}75$).", en: "$3/4$." } },
            { question: { fr: "Calculer $\\arctan'(1)$.", en: "Compute $\\arctan'(1)$." }, answers: ["0.5", "1/2"], hint: { fr: "$\\frac{1}{1+1^2}$.", en: "$1/2$." }, solution: { fr: "$1/2$.", en: "$1/2$." } },
            { question: { fr: "Calculer $\\arcsin(1) + \\arccos(1)$ (écrire `pi/2`).", en: "Compute $\\arcsin(1) + \\arccos(1)$ (type `pi/2`)." }, answers: ["pi/2", "π/2"], hint: { fr: "$\\frac{\\pi}{2} + 0$.", en: "$\\pi/2$." }, solution: { fr: "$\\pi/2$.", en: "$\\pi/2$." } },
            { question: { fr: "Pour tout $x \\in [-1, 1]$, que vaut $\\arcsin(x) + \\arccos(x)$ ? (écrire `pi/2`)", en: "For any $x \\in [-1, 1]$, what is $\\arcsin(x) + \\arccos(x)$? (type `pi/2`)" }, answers: ["pi/2", "π/2"], hint: { fr: "Somme constante.", en: "$\\pi/2$." }, solution: { fr: "$\\pi/2$.", en: "$\\pi/2$." } },
            { question: { fr: "Module de $(1 + i\\sqrt{3})^3$ ?", en: "Modulus of $(1 + i\\sqrt{3})^3$?" }, answers: ["8"], hint: { fr: "$|1 + i\\sqrt{3}| = 2$, puis $2^3$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
            { question: { fr: "Calculer $\\cos(\\arctan(0))$.", en: "Compute $\\cos(\\arctan(0))$." }, answers: ["1"], hint: { fr: "$\\cos(0) = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Calculer $\\arctan'(0)$.", en: "Compute $\\arctan'(0)$." }, answers: ["1"], hint: { fr: "$\\frac{1}{1+0}$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Calculer $\\cosh(\\ln 2)$.", en: "Compute $\\cosh(\\ln 2)$." }, answers: ["1.25", "5/4"], hint: { fr: "$\\frac{2 + 1/2}{2}$.", en: "$5/4$." }, solution: { fr: "$5/4$.", en: "$5/4$." } },
        { question: { fr: "Calculer $\\sinh(\\ln 3)$ (fraction).", en: "Compute $\\sinh(\\ln 3)$ (fraction)." }, answers: ["4/3"], hint: { fr: "$\\frac{3 - 1/3}{2}$.", en: "$4/3$." }, solution: { fr: "$4/3$.", en: "$4/3$." } },
        { question: { fr: "Calculer $\\sin(\\arccos(3/5))$.", en: "Compute $\\sin(\\arccos(3/5))$." }, answers: ["0.8", "4/5"], hint: { fr: "$\\sqrt{1 - (3/5)^2}$.", en: "$4/5$." }, solution: { fr: "$4/5$ (ou $0{,}8$).", en: "$4/5$." } },
        { question: { fr: "Valeur réelle de $(1 + i\\sqrt{3})^3$ ?", en: "Real value of $(1 + i\\sqrt{3})^3$?" }, answers: ["-8"], hint: { fr: "$(2e^{i\\pi/3})^3 = 8e^{i\\pi}$.", en: "$-8$." }, solution: { fr: "$-8$.", en: "$-8$." } }
      ]
    }
  },
  {
    yearId: "pcsi",
    themeId: "pcsi-analyse",
    chapter: {
      id: "pcsi-suites-analyse",
      title: { fr: "Suites numériques, continuité et théorème des accroissements finis", en: "Numerical Sequences, Continuity & Mean Value Theorem" },
      subtitle: { fr: "Suites arithmético-géométriques, récurrentes $u_{n+1}=f(u_n)$, TVI, Rolle et TAF", en: "Arithmetic-geometric & recursive sequences, IVT, Rolle & Mean Value Theorem" },
      sections: [
        {
          title: { fr: "1. Suites classiques, continuité et théorème des accroissements finis", en: "1. Classical Sequences, Continuity & MVT" },
          content: {
            fr: "**Suites classiques :**\n- **Arithmético-géométrique** $u_{n+1} = a u_n + b$ ($a \\neq 1$) : chercher le point fixe $\\ell = a\\ell + b$, puis $v_n = u_n - \\ell$ est géométrique de raison $a$.\n- **Récurrente linéaire d'ordre 2** $u_{n+2} = au_{n+1} + bu_n$ : équation caractéristique $r^2 - ar - b = 0$.\n- **Convergence** : théorème de la limite monotone, suites adjacentes, croissances comparées ($\\ln n \\ll n^\\alpha \\ll q^n \\ll n! \\ll n^n$).\n\n**Continuité et dérivation :**\nThéorème des Valeurs Intermédiaires, théorème de la bijection, théorème de Rolle et **Théorème des Accroissements Finis** ($f(b) - f(a) = f'(c)(b - a)$). Si $|f'| \\le k < 1$ sur un intervalle stable contenant le point fixe $\\ell$, alors $|u_{n+1} - \\ell| \\le k |u_n - \\ell|$, d'où $u_n \\to \\ell$ géométriquement.",
            en: "**Classical Sequences:**\nArithmetic-geometric $u_{n+1}=au_n+b$ via fixed point $\\ell = \\frac{b}{1-a}$; 2nd-order linear recurrence via $r^2-ar-b=0$; growth hierarchy $\\ln n \\ll n^\\alpha \\ll q^n \\ll n!$.\n\n**Continuity & MVT:**\nIVT, Rolle, and MVT: if $|f'| \\le k < 1$ with fixed point $\\ell$, then $|u_{n+1}-\\ell| \\le k|u_n-\\ell| \\implies u_n \\to \\ell$."
          },
          tip: {
            fr: "Pour étudier $u_{n+1} = f(u_n)$ quand $|f'| \\le k < 1$, applique l'inégalité des accroissements finis entre $u_n$ et $\\ell$ : tu prouves en 2 lignes que $|u_n - \\ell| \\le k^n |u_0 - \\ell| \\to 0$ !",
            en: "When $|f'| \\le k < 1$, apply the MVT inequality between $u_n$ and $\\ell$: in 2 lines you get $|u_n - \\ell| \\le k^n |u_0 - \\ell| \\to 0$!"
          },
          formula: "$$u_{n+1} = au_n + b \\implies u_n = \\ell + a^n(u_0 - \\ell) \\quad ; \\quad |f(b) - f(a)| \\le M|b - a|$$",
          example: {
            problem: { fr: "Déterminer le terme général et la limite de la suite définie par $u_0 = 9$ et $u_{n+1} = \\frac{1}{3}u_n + 4$.", en: "Find the closed form and limit of $u_0 = 9$, $u_{n+1} = \\frac{1}{3}u_n + 4$." },
            steps: [
              { title: { fr: "Trouver le point fixe $\\ell$", en: "Find the fixed point $\\ell$" }, detail: { fr: "$\\ell = \\frac{1}{3}\\ell + 4 \\iff \\frac{2}{3}\\ell = 4 \\iff \\ell = 6$.", en: "$\\ell = 6$." } },
              { title: { fr: "Introduire la suite géométrique $v_n = u_n - 6$", en: "Define $v_n = u_n - 6$" }, detail: { fr: "$v_{n+1} = \\frac{1}{3}v_n$ avec $v_0 = 9 - 6 = 3$, donc $v_n = 3\\left(\\frac{1}{3}\\right)^n$.", en: "$v_n = 3(1/3)^n$." } },
              { title: { fr: "Conclure sur $u_n$ et sa limite", en: "Conclude for $u_n$" }, detail: { fr: "$u_n = 6 + 3\\left(\\frac{1}{3}\\right)^n \\xrightarrow{n\\to+\\infty} 6$.", en: "$u_n = 6 + 3(1/3)^n \\to 6$." } }
            ],
            conclusion: { fr: "$u_n = 6 + 3\\left(\\frac{1}{3}\\right)^n$ et $\\lim_{n\\to+\\infty} u_n = 6$.", en: "$u_n = 6 + 3(1/3)^n \\to 6$." }
          },
          exercises: [
            { question: { fr: "Point fixe $\\ell$ de la suite $u_{n+1} = \\frac{1}{4}u_n + 6$ ?", en: "Fixed point $\\ell$ of $u_{n+1} = \\frac{1}{4}u_n + 6$?" }, answers: ["8"], hint: { fr: "$\\frac{3}{4}\\ell = 6$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
            { question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\frac{5n^2 - 1}{2n^2 + 3}$.", en: "Compute $\\lim_{n\\to+\\infty} \\frac{5n^2 - 1}{2n^2 + 3}$." }, answers: ["2.5", "5/2"], hint: { fr: "$5/2$.", en: "$5/2$." }, solution: { fr: "$5/2$ (ou $2{,}5$).", en: "$5/2$." } },
            { question: { fr: "Racine caractéristique positive de $u_{n+2} = u_{n+1} + 6u_n$ ?", en: "Positive characteristic root of $u_{n+2} = u_{n+1} + 6u_n$?" }, answers: ["3"], hint: { fr: "$r^2 - r - 6 = 0$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Point $c \\in ]2, 6[$ donné par le TAF pour $f(x) = x^2$ sur $[2, 6]$ ?", en: "MVT point $c \\in (2, 6)$ for $f(x) = x^2$ on $[2, 6]$?" }, answers: ["4"], hint: { fr: "$2c = \\frac{36 - 4}{6 - 2} = 8$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Point $c > 0$ donné par Rolle pour $f(x) = x^3 - 12x$ sur $[0, 2\\sqrt{3}]$ ?", en: "Rolle point $c > 0$ for $f(x) = x^3 - 12x$ on $[0, 2\\sqrt{3}]$?" }, answers: ["2"], hint: { fr: "$3c^2 - 12 = 0$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Si $|f'(x)| \\le \\frac{1}{2}$ et $f(\\ell) = \\ell$, constante $k$ dans $|u_{n+1} - \\ell| \\le k|u_n - \\ell|$ ?", en: "If $|f'(x)| \\le 1/2$ and $f(\\ell)=\\ell$, contraction constant $k$?" }, answers: ["0.5", "1/2"], hint: { fr: "$k = 1/2$.", en: "$0.5$." }, solution: { fr: "$1/2$.", en: "$1/2$." } },
            { question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\frac{\\ln(n)}{n}$.", en: "Compute $\\lim_{n\\to+\\infty} \\frac{\\ln(n)}{n}$." }, answers: ["0"], hint: { fr: "Croissances comparées.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\frac{2^n}{n!}$.", en: "Compute $\\lim_{n\\to+\\infty} \\frac{2^n}{n!}$." }, answers: ["0"], hint: { fr: "$2^n = o(n!)$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Pour $u_{n+1} = 0{,}5 u_n + 3$ avec $u_0 = 10$, calculer $u_1$.", en: "For $u_{n+1} = 0.5 u_n + 3$ and $u_0 = 10$, compute $u_1$." }, answers: ["8"], hint: { fr: "$5 + 3$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
            { question: { fr: "Meilleure constante $M$ dans $|\\arctan x - \\arctan y| \\le M |x - y|$ sur $\\mathbb{R}$ ?", en: "Best Lipschitz constant $M$ for $\\arctan$ on $\\mathbb{R}$?" }, answers: ["1"], hint: { fr: "$\\sup \\frac{1}{1+t^2} = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Point fixe $\\ell$ de $u_{n+1} = \\frac{2}{3}u_n + 5$ ?", en: "Fixed point $\\ell$ of $u_{n+1} = \\frac{2}{3}u_n + 5$?" }, answers: ["15"], hint: { fr: "$\\ell/3 = 5$.", en: "$15$." }, solution: { fr: "$15$.", en: "$15$." } },
        { question: { fr: "Point $c$ du TAF pour $f(x) = x^2 + 3x$ sur $[0, 2]$ ?", en: "MVT point $c$ for $f(x) = x^2 + 3x$ on $[0, 2]$?" }, answers: ["1"], hint: { fr: "$2c + 3 = 10/2 = 5$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\left(1 + \\frac{1}{n}\\right)^n$ (écrire `e`).", en: "Compute $\\lim_{n\\to+\\infty} (1 + 1/n)^n$ (type `e`)." }, answers: ["e"], hint: { fr: "$e^{n\\ln(1+1/n)} \\to e$.", en: "$e$." }, solution: { fr: "$e$.", en: "$e$." } },
        { question: { fr: "Point $c$ de Rolle pour $\\sin(x)$ sur $[0, \\pi]$ (écrire `pi/2`) ?", en: "Rolle point $c$ for $\\sin(x)$ on $[0, \\pi]$ (type `pi/2`)?" }, answers: ["pi/2", "π/2"], hint: { fr: "$\\cos(c) = 0$.", en: "$\\pi/2$." }, solution: { fr: "$\\pi/2$.", en: "$\\pi/2$." } },
        { question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\frac{3^n + 2^n}{3^n - 1}$.", en: "Compute $\\lim_{n\\to+\\infty} \\frac{3^n + 2^n}{3^n - 1}$." }, answers: ["1"], hint: { fr: "Factoriser par $3^n$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
      ]
    }
  },
  {
    yearId: "pcsi",
    themeId: "pcsi-analyse",
    chapter: {
      id: "pcsi-dl-asymptotique",
      title: { fr: "Développements limités et analyse asymptotique", en: "Taylor Expansions & Asymptotic Analysis" },
      subtitle: { fr: "Notations $o, O, \\sim$, Taylor-Young, DL usuels, produit/composition et étude locale", en: "Landau $o, O, \\sim$, Taylor-Young, DL algebra & local curve behavior" },
      sections: [
        {
          title: { fr: "1. Relations de comparaison et développements limités en $0$", en: "1. Asymptotic Relations & Taylor Expansions at $0$" },
          content: {
            fr: "**Notations de Landau et équivalents :**\n$f = o(g)$ si $f/g \\to 0$ ; $f \\sim g$ si $f/g \\to 1$. Les équivalents passent aux produits, quotients et puissances constantes, mais **pas** aux sommes (si les termes principaux s'annulent) ni à l'exponentielle.\n\n**Formule de Taylor-Young et DL usuels en $0$ :**\n- $e^x = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6} + o(x^3)$ ; $\\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} + o(x^3)$\n- $\\sin x = x - \\frac{x^3}{6} + o(x^3)$ ; $\\cos x = 1 - \\frac{x^2}{2} + \\frac{x^4}{24} + o(x^4)$ ; $\\tan x = x + \\frac{x^3}{3} + o(x^3)$\n- $\\arctan x = x - \\frac{x^3}{3} + o(x^3)$ ; $\\cosh x = 1 + \\frac{x^2}{2} + o(x^3)$ ; $\\sinh x = x + \\frac{x^3}{6} + o(x^3)$\n- $(1+x)^\\alpha = 1 + \\alpha x + \\frac{\\alpha(\\alpha-1)}{2}x^2 + o(x^2)$.\nOn peut additionner, multiplier (en tronquant à l'ordre $n$), composer et **primitiver** un DL.",
            en: "**Landau Notation & Equivalents:**\n$f = o(g)$ ($f/g \\to 0$), $f \\sim g$ ($f/g \\to 1$). Never subtract canceling equivalents; use a DL instead.\n\n**Standard DLs at $0$:** $e^x, \\ln(1+x), \\sin x, \\cos x, \\tan x, \\arctan x, \\cosh x, \\sinh x$, and $(1+x)^\\alpha$. DLs support addition, truncated multiplication, composition, and integration."
          },
          tip: {
            fr: "Pour retrouver $\\arctan x = x - \\frac{x^3}{3} + o(x^3)$ sans erreur, intègre simplement le DL de sa dérivée $\\frac{1}{1+x^2} = 1 - x^2 + o(x^2)$ !",
            en: "To recall $\\arctan x = x - x^3/3 + o(x^3)$ reliably, integrate $\\frac{1}{1+x^2} = 1 - x^2 + o(x^2)$!"
          },
          formula: "$$\\arctan x = x - \\frac{x^3}{3} + o(x^3) \\; ; \\; \\tan x = x + \\frac{x^3}{3} + o(x^3) \\; ; \\; (1+x)^\\alpha = 1 + \\alpha x + o(x)$$",
          example: {
            problem: { fr: "Calculer le $DL_3(0)$ de $f(x) = e^x \\cos(x)$ et en déduire la tangente en $0$.", en: "Compute the order-3 DL at $0$ of $f(x) = e^x \\cos(x)$ and deduce the tangent line at $0$." },
            steps: [
              { title: { fr: "Écrire les $DL_3(0)$ de $e^x$ et $\\cos(x)$", en: "Write order-3 DLs of $e^x$ and $\\cos x$" }, detail: { fr: "$e^x = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6} + o(x^3)$ et $\\cos x = 1 - \\frac{x^2}{2} + o(x^3)$.", en: "$e^x = 1+x+x^2/2+x^3/6+o(x^3)$ and $\\cos x = 1-x^2/2+o(x^3)$." } },
              { title: { fr: "Effectuer le produit en tronquant à l'ordre $3$", en: "Multiply and truncate at order $3$" }, detail: { fr: "$f(x) = 1 + x + \\left(\\frac{1}{2} - \\frac{1}{2}\\right)x^2 + \\left(\\frac{1}{6} - \\frac{1}{2}\\right)x^3 + o(x^3) = 1 + x - \\frac{x^3}{3} + o(x^3)$.", en: "$f(x) = 1 + x - \\frac{x^3}{3} + o(x^3)$." } }
            ],
            conclusion: { fr: "$e^x \\cos(x) = 1 + x - \\frac{x^3}{3} + o(x^3)$ : tangente $y = 1 + x$ avec point d'inflexion en $0$.", en: "$e^x\\cos x = 1 + x - x^3/3 + o(x^3)$; tangent line $y = 1 + x$." }
          },
          exercises: [
            { question: { fr: "Calculer $\\lim_{x\\to 0} \\frac{\\sin(x) - x}{x^3}$ (fraction).", en: "Compute $\\lim_{x\\to 0} \\frac{\\sin x - x}{x^3}$ (fraction)." }, answers: ["-1/6"], hint: { fr: "$\\sin x = x - x^3/6 + o(x^3)$.", en: "$-1/6$." }, solution: { fr: "$-1/6$.", en: "$-1/6$." } },
            { question: { fr: "Calculer $\\lim_{x\\to 0} \\frac{1 - \\cos(2x)}{x^2}$.", en: "Compute $\\lim_{x\\to 0} \\frac{1 - \\cos(2x)}{x^2}$." }, answers: ["2"], hint: { fr: "$\\frac{(2x)^2}{2x^2} = 2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Calculer $\\lim_{x\\to 0} \\frac{\\arctan(x) - x}{x^3}$ (fraction).", en: "Compute $\\lim_{x\\to 0} \\frac{\\arctan x - x}{x^3}$ (fraction)." }, answers: ["-1/3"], hint: { fr: "$\\arctan x = x - x^3/3 + o(x^3)$.", en: "$-1/3$." }, solution: { fr: "$-1/3$.", en: "$-1/3$." } },
            { question: { fr: "Coefficient de $x^2$ dans le $DL_2(0)$ de $\\cosh(x)$ ?", en: "Coefficient of $x^2$ in the $DL_2(0)$ of $\\cosh(x)$?" }, answers: ["0.5", "1/2"], hint: { fr: "$1 + x^2/2 + o(x^2)$.", en: "$1/2$." }, solution: { fr: "$1/2$.", en: "$1/2$." } },
            { question: { fr: "Coefficient de $x^3$ dans le $DL_3(0)$ de $\\sinh(x)$ (fraction) ?", en: "Coefficient of $x^3$ in the $DL_3(0)$ of $\\sinh(x)$?" }, answers: ["1/6"], hint: { fr: "$x + x^3/6 + o(x^3)$.", en: "$1/6$." }, solution: { fr: "$1/6$.", en: "$1/6$." } },
            { question: { fr: "Coefficient de $x^2$ dans le $DL_2(0)$ de $\\ln(1 + 2x)$ ?", en: "Coefficient of $x^2$ in the $DL_2(0)$ of $\\ln(1 + 2x)$?" }, answers: ["-2"], hint: { fr: "$2x - \\frac{(2x)^2}{2} = 2x - 2x^2$.", en: "$-2$." }, solution: { fr: "$-2$.", en: "$-2$." } },
            { question: { fr: "Coefficient de $x$ dans le $DL_1(0)$ de $(1 + x)^{1/3}$ (fraction) ?", en: "Coefficient of $x$ in $(1+x)^{1/3}$ at $0$?" }, answers: ["1/3"], hint: { fr: "$1 + \\alpha x$.", en: "$1/3$." }, solution: { fr: "$1/3$.", en: "$1/3$." } },
            { question: { fr: "Calculer $\\lim_{x\\to 0} \\frac{e^x - 1 - x}{1 - \\cos(x)}$.", en: "Compute $\\lim_{x\\to 0} \\frac{e^x - 1 - x}{1 - \\cos x}$." }, answers: ["1"], hint: { fr: "$(x^2/2) / (x^2/2)$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Coefficient de $x^2$ dans le $DL_2(0)$ de $\\frac{1}{1 - 2x}$ ?", en: "Coefficient of $x^2$ in $\\frac{1}{1 - 2x}$ at $0$?" }, answers: ["4"], hint: { fr: "$1 + 2x + (2x)^2 + o(x^2)$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Calculer $\\lim_{x\\to 0} \\frac{\\ln(1 + 3x)}{\\tan(x)}$.", en: "Compute $\\lim_{x\\to 0} \\frac{\\ln(1 + 3x)}{\\tan x}$." }, answers: ["3"], hint: { fr: "$3x / x$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Calculer $\\lim_{x\\to 0} \\frac{\\cosh(x) - 1}{x^2}$.", en: "Compute $\\lim_{x\\to 0} \\frac{\\cosh x - 1}{x^2}$." }, answers: ["0.5", "1/2"], hint: { fr: "$(x^2/2) / x^2$.", en: "$1/2$." }, solution: { fr: "$1/2$.", en: "$1/2$." } },
        { question: { fr: "Calculer $\\lim_{x\\to 0} \\frac{\\sinh(x) - x}{x^3}$ (fraction).", en: "Compute $\\lim_{x\\to 0} \\frac{\\sinh x - x}{x^3}$ (fraction)." }, answers: ["1/6"], hint: { fr: "$x^3/6$ divisé par $x^3$.", en: "$1/6$." }, solution: { fr: "$1/6$.", en: "$1/6$." } },
        { question: { fr: "Coefficient de $x^3$ dans le $DL_3(0)$ de $\\tan(x)$ (fraction) ?", en: "Coefficient of $x^3$ in $\\tan(x)$ at $0$?" }, answers: ["1/3"], hint: { fr: "$x + x^3/3 + o(x^3)$.", en: "$1/3$." }, solution: { fr: "$1/3$.", en: "$1/3$." } },
        { question: { fr: "Coefficient de $x^2$ dans le $DL_2(0)$ de $e^x \\cos(x)$ ?", en: "Coefficient of $x^2$ in $e^x \\cos(x)$ at $0$?" }, answers: ["0"], hint: { fr: "$\\frac{1}{2} - \\frac{1}{2} = 0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
        { question: { fr: "Calculer $\\lim_{x\\to 0} \\frac{\\sqrt{1 + 4x} - 1}{x}$.", en: "Compute $\\lim_{x\\to 0} \\frac{\\sqrt{1 + 4x} - 1}{x}$." }, answers: ["2"], hint: { fr: "$\\sqrt{1+4x} = 1 + 2x + o(x)$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } }
      ]
    }
  },
  {
    yearId: "pcsi",
    themeId: "pcsi-algebre",
    chapter: {
      id: "pcsi-polynomes",
      title: { fr: "Polynômes, division euclidienne et multiplicité des racines", en: "Polynomials, Euclidean Division & Root Multiplicity" },
      subtitle: { fr: "Division dans $\\mathbb{K}[X]$, dérivées successives, d'Alembert-Gauss et relations de Viète", en: "Division in $\\mathbb{K}[X]$, derivative test, Fundamental Theorem of Algebra & Vieta" },
      sections: [
        {
          title: { fr: "1. Division euclidienne, multiplicité et factorisation", en: "1. Euclidean Division, Multiplicity & Factorization" },
          content: {
            fr: "**Division euclidienne dans $\\mathbb{K}[X]$ :**\nPour $A, B \\in \\mathbb{K}[X]$ ($B \\neq 0$), il existe un unique couple $(Q, R)$ tel que $A = BQ + R$ et $\\deg(R) < \\deg(B)$. En particulier, le reste de $P$ par $X - a$ vaut simplement **$P(a)$**.\n\n**Racines, multiplicité et factorisation :**\n- $a$ est racine d'ordre de multiplicité **au moins $k$** $\\iff (X - a)^k \\mid P \\iff P(a) = P'(a) = \\dots = P^{(k-1)}(a) = 0$.\n- **Théorème de d'Alembert-Gauss** : tout polynôme non constant de $\\mathbb{C}[X]$ est scindé (admet $\\deg P$ racines comptées avec multiplicité). Dans $\\mathbb{R}[X]$, les irréductibles sont de degré $1$ ou de degré $2$ à discriminant $\\Delta < 0$.\n- **Relations de Viète** pour $P(X) = a_n X^n + a_{n-1}X^{n-1} + \\dots + a_0$ : somme des racines $= -\\frac{a_{n-1}}{a_n}$, produit $= (-1)^n \\frac{a_0}{a_n}$.",
            en: "**Euclidean Division:** $A = BQ + R$ with $\\deg R < \\deg B$; dividing $P$ by $(X-a)$ gives remainder $P(a)$.\n\n**Multiplicity & Factorization:**\n$a$ has multiplicity $\\ge k \\iff P(a) = P'(a) = \\dots = P^{(k-1)}(a) = 0$. By d'Alembert-Gauss, every non-constant polynomial splits in $\\mathbb{C}[X]$. Vieta: sum of roots $= -a_{n-1}/a_n$, product $= (-1)^n a_0/a_n$."
          },
          tip: {
            fr: "Pour trouver le reste de $P(X)$ par $(X - a)^2$, pose $R(X) = \\alpha X + \\beta$ et utilise le système ultra-rapide $P(a) = R(a)$ et $P'(a) = R'(a)$ !",
            en: "To find the remainder of $P(X)$ divided by $(X-a)^2$, write $R(X)=\\alpha X+\\beta$ and evaluate $P(a)=R(a)$, $P'(a)=R'(a)$!"
          },
          formula: "$$A = BQ + R \\; (\\deg R < \\deg B) \\; ; \\; \\sum r_i = -\\frac{a_{n-1}}{a_n} \\; ; \\; \\prod r_i = (-1)^n\\frac{a_0}{a_n}$$",
          example: {
            problem: { fr: "Déterminer le reste de la division euclidienne de $P(X) = X^5 - 2X^2 + 3$ par $(X - 1)^2$.", en: "Find the remainder of $P(X) = X^5 - 2X^2 + 3$ upon division by $(X - 1)^2$." },
            steps: [
              { title: { fr: "Écrire la division euclidienne", en: "Write the Euclidean division" }, detail: { fr: "$P(X) = (X - 1)^2 Q(X) + aX + b$ avec $\\deg(aX + b) < 2$.", en: "$P(X) = (X-1)^2 Q(X) + aX + b$." } },
              { title: { fr: "Évaluer $P(1)$ et $P'(1)$", en: "Evaluate $P(1)$ and $P'(1)$" }, detail: { fr: "$P(1) = 1 - 2 + 3 = 2 = a + b$. En dérivant : $P'(X) = 5X^4 - 4X$, donc $P'(1) = 1 = a$.", en: "$a + b = 2$ and $a = P'(1) = 1$." } },
              { title: { fr: "Résoudre pour $a$ et $b$", en: "Solve for $a$ and $b$" }, detail: { fr: "$a = 1$ et $b = 2 - 1 = 1$.", en: "$a = 1, b = 1$." } }
            ],
            conclusion: { fr: "Le reste vaut $R(X) = X + 1$.", en: "The remainder is $R(X) = X + 1$." }
          },
          exercises: [
            { question: { fr: "Reste de la division euclidienne de $X^3 - 2X + 5$ par $X - 2$ ?", en: "Remainder of $X^3 - 2X + 5$ divided by $X - 2$?" }, answers: ["9"], hint: { fr: "Calculer $P(2)$.", en: "$8 - 4 + 5 = 9$." }, solution: { fr: "$9$.", en: "$9$." } },
            { question: { fr: "Reste de la division euclidienne de $X^{10} + 1$ par $X + 1$ ?", en: "Remainder of $X^{10} + 1$ divided by $X + 1$?" }, answers: ["2"], hint: { fr: "Calculer $P(-1)$.", en: "$(-1)^{10} + 1 = 2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Ordre de multiplicité de la racine $1$ dans $X^3 - 3X^2 + 3X - 1$ ?", en: "Multiplicity of root $1$ in $X^3 - 3X^2 + 3X - 1$?" }, answers: ["3"], hint: { fr: "$(X - 1)^3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Ordre de multiplicité de $0$ dans $X^4 + 2X^2$ ?", en: "Multiplicity of root $0$ in $X^4 + 2X^2$?" }, answers: ["2"], hint: { fr: "$X^2(X^2 + 2)$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Somme des racines complexes de $2X^3 - 10X^2 + 7X - 4$ ?", en: "Sum of the complex roots of $2X^3 - 10X^2 + 7X - 4$?" }, answers: ["5"], hint: { fr: "$-(-10)/2$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Produit des racines complexes de $X^3 - 4X^2 + X - 6$ ?", en: "Product of the complex roots of $X^3 - 4X^2 + X - 6$?" }, answers: ["6"], hint: { fr: "$(-1)^3(-6)/1$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Degré maximal du reste d'une division euclidienne par $X^4 - 1$ ?", en: "Maximum possible degree of the remainder modulo $X^4 - 1$?" }, answers: ["3"], hint: { fr: "$\\deg R < 4$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Nombre de racines dans $\\mathbb{C}$ (avec multiplicité) de $X^5 + 3X - 1$ ?", en: "Number of complex roots (with multiplicity) of $X^5 + 3X - 1$?" }, answers: ["5"], hint: { fr: "Théorème de d'Alembert-Gauss.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Si $1$ est racine double de $X^3 + aX + 2$, que vaut $a$ ?", en: "If $1$ is a double root of $X^3 + aX + 2$, find $a$." }, answers: ["-3"], hint: { fr: "$P(1) = 3 + a = 0$ et $P'(1) = 3 + a = 0$.", en: "$-3$." }, solution: { fr: "$-3$.", en: "$-3$." } },
            { question: { fr: "Dans $\\mathbb{R}[X]$, quel est le degré maximal d'un polynôme irréductible ?", en: "In $\\mathbb{R}[X]$, what is the maximum degree of an irreducible polynomial?" }, answers: ["2"], hint: { fr: "Degré $1$ ou degré $2$ à $\\Delta < 0$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Reste de $X^4 - 3X + 2$ divisé par $X - 1$ ?", en: "Remainder of $X^4 - 3X + 2$ divided by $X - 1$?" }, answers: ["0"], hint: { fr: "$P(1) = 1 - 3 + 2$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
        { question: { fr: "Multiplicité de $2$ dans $(X - 2)^2(X^2 - 4)$ ?", en: "Multiplicity of $2$ in $(X - 2)^2(X^2 - 4)$?" }, answers: ["3"], hint: { fr: "$(X - 2)^3(X + 2)$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
        { question: { fr: "Somme des racines de $X^4 + 6X^3 - X + 5$ ?", en: "Sum of the roots of $X^4 + 6X^3 - X + 5$?" }, answers: ["-6"], hint: { fr: "$-a_3 / a_4$.", en: "$-6$." }, solution: { fr: "$-6$.", en: "$-6$." } },
        { question: { fr: "Produit des racines de $3X^2 - 5X + 12$ ?", en: "Product of the roots of $3X^2 - 5X + 12$?" }, answers: ["4"], hint: { fr: "$12 / 3$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
        { question: { fr: "Si $R(X) = aX + b$ est le reste de $X^4$ par $(X - 1)^2$, que vaut $a$ ?", en: "If $R(X) = aX + b$ is the remainder of $X^4$ mod $(X-1)^2$, find $a$." }, answers: ["4"], hint: { fr: "$a = P'(1) = 4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } }
      ]
    }
  },
  {
    yearId: "pcsi",
    themeId: "pcsi-algebre",
    chapter: {
      id: "pcsi-ev-matrices",
      title: { fr: "Espaces vectoriels, applications linéaires et matrices", en: "Vector Spaces, Linear Maps & Matrices" },
      subtitle: { fr: "Bases, Grassmann, théorème du rang, matrices d'applications linéaires et changement de base", en: "Bases, Grassmann, rank-nullity, matrices of linear maps & change of basis" },
      sections: [
        {
          title: { fr: "1. Dimension finie, théorème du rang et changement de base", en: "1. Finite Dimension, Rank-Nullity & Change of Basis" },
          content: {
            fr: "**Espaces vectoriels et applications linéaires :**\nEn dimension finie : $\\dim \\mathbb{K}_n[X] = n+1$, $\\dim \\mathcal{M}_{p,q}(\\mathbb{K}) = pq$, et **formule de Grassmann** : $\\dim(F+G) = \\dim F + \\dim G - \\dim(F\\cap G)$.\nPour $u \\in \\mathcal{L}(E, F)$ avec $\\dim E < +\\infty$, le **théorème du rang** donne :\n$$\\dim(E) = \\dim(\\ker u) + \\text{rg}(u)$$\n\n**Matrices et changement de base :**\nLes colonnes de $\\text{Mat}_{\\mathcal{B}, \\mathcal{C}}(u)$ sont les coordonnées des $u(e_j)$ dans $\\mathcal{C}$. Pour un endomorphisme $u \\in \\mathcal{L}(E)$ et une matrice de passage $P$ de $\\mathcal{B}$ vers $\\mathcal{B}'$ :\n$$M' = P^{-1} M P$$\nDeux matrices **semblables** ont même rang, même déterminant et même trace ($\\text{tr}(AB) = \\text{tr}(BA)$). Pour tout projecteur $p$, $\\text{tr}(p) = \\text{rg}(p)$.",
            en: "**Vector Spaces & Linear Maps:**\nGrassmann: $\\dim(F+G)=\\dim F+\\dim G-\\dim(F\\cap G)$. Rank-nullity: $\\dim E = \\dim(\\ker u) + \\text{rk}(u)$.\n\n**Change of Basis:**\nFor an endomorphism with transition matrix $P$, $M' = P^{-1} M P$. Similar matrices share rank, determinant, and trace; for any projection $p$, $\\text{tr}(p) = \\text{rk}(p)$."
          },
          tip: {
            fr: "Retiens l'ordre dans $M' = P^{-1} M P$ : le vecteur en nouvelle base est $X' = P^{-1} X$, donc on passe en ancienne base ($P$), on applique $M$, et on revient en nouvelle base ($P^{-1}$) !",
            en: "Remember $M' = P^{-1}MP$: convert from new to old basis ($P$), apply $M$, then return to the new basis ($P^{-1}$)!"
          },
          formula: "$$\\dim E = \\dim(\\ker u) + \\text{rg}(u) \\; ; \\; M' = P^{-1} M P \\; ; \\; \\text{tr}(p) = \\text{rg}(p)$$",
          example: {
            problem: { fr: "Soit $u \\in \\mathcal{L}(\\mathbb{R}^3)$ de matrice $A$ vérifiant $\\text{tr}(A) = 5$ et $\\text{rg}(A) = 2$. Donner $\\dim(\\ker u)$ et $\\text{tr}(P^{-1}AP)$ pour $P \\in GL_3(\\mathbb{R})$.", en: "Let $u \\in \\mathcal{L}(\\mathbb{R}^3)$ have matrix $A$ with $\\text{tr}(A)=5$ and $\\text{rk}(A)=2$. Find $\\dim(\\ker u)$ and $\\text{tr}(P^{-1}AP)$." },
            steps: [
              { title: { fr: "Appliquer le théorème du rang", en: "Apply Rank-Nullity" }, detail: { fr: "$\\dim(\\ker u) = \\dim(\\mathbb{R}^3) - \\text{rg}(u) = 3 - 2 = 1$.", en: "$\\dim(\\ker u) = 3 - 2 = 1$." } },
              { title: { fr: "Utiliser l'invariance de la trace par similitude", en: "Use trace similarity invariance" }, detail: { fr: "$\\text{tr}(P^{-1} A P) = \\text{tr}(A P P^{-1}) = \\text{tr}(A) = 5$.", en: "$\\text{tr}(P^{-1}AP) = \\text{tr}(A) = 5$." } }
            ],
            conclusion: { fr: "$\\dim(\\ker u) = 1$ et $\\text{tr}(P^{-1}AP) = 5$.", en: "$\\dim(\\ker u) = 1$ and $\\text{tr}(P^{-1}AP) = 5$." }
          },
          exercises: [
            { question: { fr: "Quelle est la dimension de $\\mathbb{R}_5[X]$ ?", en: "Dimension of $\\mathbb{R}_5[X]$?" }, answers: ["6"], hint: { fr: "$5 + 1$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Quelle est la dimension de $\\mathcal{M}_{3,4}(\\mathbb{R})$ ?", en: "Dimension of $\\mathcal{M}_{3,4}(\\mathbb{R})$?" }, answers: ["12"], hint: { fr: "$3 \\times 4$.", en: "$12$." }, solution: { fr: "$12$.", en: "$12$." } },
            { question: { fr: "Pour $u : \\mathbb{R}^6 \\to \\mathbb{R}^4$ avec $\\dim(\\ker u) = 3$, calculer $\\text{rg}(u)$.", en: "For $u : \\mathbb{R}^6 \\to \\mathbb{R}^4$ with $\\dim(\\ker u) = 3$, compute $\\text{rk}(u)$." }, answers: ["3"], hint: { fr: "$6 - 3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Si $u : \\mathbb{R}^5 \\to \\mathbb{R}^3$ est surjectif, calculer $\\dim(\\ker u)$.", en: "If $u : \\mathbb{R}^5 \\to \\mathbb{R}^3$ is surjective, compute $\\dim(\\ker u)$." }, answers: ["2"], hint: { fr: "$5 - 3$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Dans $\\mathbb{R}^7$, $\\dim F = 4$, $\\dim G = 5$ et $F + G = \\mathbb{R}^7$. Calculer $\\dim(F \\cap G)$.", en: "In $\\mathbb{R}^7$, $\\dim F=4, \\dim G=5, F+G=\\mathbb{R}^7$. Find $\\dim(F\\cap G)$." }, answers: ["2"], hint: { fr: "$4 + 5 - 7$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Si $B = P^{-1} A P$ et $\\text{tr}(A) = 9$, que vaut $\\text{tr}(B)$ ?", en: "If $B = P^{-1}AP$ and $\\text{tr}(A) = 9$, find $\\text{tr}(B)$." }, answers: ["9"], hint: { fr: "Invariance par similitude.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
            { question: { fr: "Trace d'un projecteur $p \\in \\mathcal{L}(\\mathbb{R}^6)$ de rang $4$ ?", en: "Trace of a projection $p \\in \\mathcal{L}(\\mathbb{R}^6)$ of rank $4$?" }, answers: ["4"], hint: { fr: "$\\text{tr}(p) = \\text{rg}(p)$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Dimension de l'hyperplan $\\{(x,y,z,t) \\in \\mathbb{R}^4 \\mid x - y + 2z - t = 0\\}$ ?", en: "Dimension of $\\{(x,y,z,t)\\in\\mathbb{R}^4 \\mid x-y+2z-t=0\\}$?" }, answers: ["3"], hint: { fr: "$4 - 1$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Rang de l'endomorphisme de dérivation $D : P \\mapsto P'$ sur $\\mathbb{R}_4[X]$ ?", en: "Rank of the differentiation map $D: P \\mapsto P'$ on $\\mathbb{R}_4[X]$?" }, answers: ["4"], hint: { fr: "$\\dim \\mathbb{R}_4[X] = 5$ et $\\ker D = \\mathbb{R}_0[X]$ (dim $1$).", en: "$5 - 1 = 4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Si $A$ et $B$ sont semblables et $\\det(A) = -7$, que vaut $\\det(B)$ ?", en: "If $A$ and $B$ are similar and $\\det(A) = -7$, what is $\\det(B)$?" }, answers: ["-7"], hint: { fr: "Même déterminant.", en: "$-7$." }, solution: { fr: "$-7$.", en: "$-7$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Dimension de $\\mathbb{R}_2[X]$ ?", en: "Dimension of $\\mathbb{R}_2[X]$?" }, answers: ["3"], hint: { fr: "$(1, X, X^2)$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
        { question: { fr: "Si $u \\in \\mathcal{L}(\\mathbb{R}^5)$ est injectif, que vaut $\\text{rg}(u)$ ?", en: "If $u \\in \\mathcal{L}(\\mathbb{R}^5)$ is injective, what is $\\text{rk}(u)$?" }, answers: ["5"], hint: { fr: "$5 - 0$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Trace d'un projecteur de $\\mathbb{R}^8$ dont le noyau est de dimension $3$ ?", en: "Trace of a projection on $\\mathbb{R}^8$ with $\\dim(\\ker p) = 3$?" }, answers: ["5"], hint: { fr: "$\\text{rg}(p) = 8 - 3 = 5$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Si $F \\oplus G = \\mathbb{R}^9$ et $\\dim F = 4$, calculer $\\dim G$.", en: "If $F \\oplus G = \\mathbb{R}^9$ and $\\dim F = 4$, find $\\dim G$." }, answers: ["5"], hint: { fr: "$9 - 4$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Si $\\text{tr}(A) = 4$, calculer $\\text{tr}(2 P^{-1} A P)$.", en: "If $\\text{tr}(A) = 4$, compute $\\text{tr}(2 P^{-1} A P)$." }, answers: ["8"], hint: { fr: "$2 \\times \\text{tr}(A)$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } }
      ]
    }
  },
  {
    yearId: "pcsi",
    themeId: "pcsi-analyse",
    chapter: {
      id: "pcsi-integration-series",
      title: { fr: "Intégration sur un segment et séries numériques", en: "Integration on a Segment & Numerical Series" },
      subtitle: { fr: "Théorème fondamental, IPP, changement de variable, sommes de Riemann et séries à termes positifs", en: "Fundamental theorem, IBP, substitution, Riemann sums & positive series" },
      sections: [
        {
          title: { fr: "1. Intégration sur $[a,b]$ et convergence des séries numériques", en: "1. Integration on $[a,b]$ & Convergence of Series" },
          content: {
            fr: "**Calcul intégral sur un segment $[a, b]$ :**\nPour $f$ continue sur $[a, b]$, $F(x) = \\int_a^x f(t)\\,dt$ est l'unique primitive de $f$ nulle en $a$ ($F'(x) = f(x)$ ; plus généralement, $\\frac{d}{dx}\\int_a^{u(x)} f(t)\\,dt = u'(x) f(u(x))$). Outils majeurs : intégration par parties, changement de variable $u = \\varphi(t)$ (sans oublier de **changer les bornes**), et sommes de Riemann.\n\n**Séries numériques $\\sum u_n$ :**\nUne série converge si la suite des sommes partielles $S_N = \\sum_{n=0}^N u_n$ admet une limite finie.\n- Si $u_n \\nrightarrow 0$, la série **diverge grossièrement**.\n- Séries de référence : géométriques $\\sum q^n$ ($|q|<1$), exponentielle $\\sum \\frac{x^n}{n!} = e^x$, Riemann $\\sum \\frac{1}{n^\\alpha}$ ($\\alpha > 1$), télescopiques.\n- Pour $u_n, v_n \\ge 0$ : comparaison ($u_n \\le v_n$) et équivalents ($u_n \\sim v_n$).",
            en: "**Integration on $[a,b]$:**\n$\\frac{d}{dx}\\int_a^{u(x)} f(t)\\,dt = u'(x)f(u(x))$, IBP, substitution (always update bounds!), and Riemann sums.\n\n**Numerical Series:**\nConvergence of $S_N = \\sum_{n=0}^N u_n$ requires $u_n \\to 0$. Reference series: geometric ($|q|<1$), exponential, Riemann ($\\alpha > 1$), telescoping, plus comparison & equivalence tests for positive terms."
          },
          tip: {
            fr: "Attention : $u_n \\to 0$ ne prouve JAMAIS la convergence ! Contre-exemple fondamental : la série harmonique $\\sum \\frac{1}{n}$ diverge bien que $\\frac{1}{n} \\to 0$.",
            en: "$u_n \\to 0$ NEVER proves convergence! Key counterexample: the harmonic series $\\sum 1/n$ diverges even though $1/n \\to 0$."
          },
          formula: "$$\\frac{d}{dx}\\int_a^{u(x)} f(t)\\,dt = u'(x)f(u(x)) \\quad ; \\quad \\sum_{n=0}^{+\\infty} \\frac{x^n}{n!} = e^x$$",
          example: {
            problem: { fr: "Calculer $I = \\int_0^{\\pi} t \\sin(t) \\, dt$ par IPP et justifier la convergence de $\\sum_{n \\ge 1} \\frac{1}{n^2 + 1}$.", en: "Compute $I = \\int_0^{\\pi} t\\sin(t)\\,dt$ via IBP and justify the convergence of $\\sum_{n \\ge 1} \\frac{1}{n^2+1}$." },
            steps: [
              { title: { fr: "Intégration par parties pour $I$", en: "Integrate by parts" }, detail: { fr: "Posons $u(t) = t$ ($u'(t)=1$) et $v'(t) = \\sin(t)$ ($v(t) = -\\cos t$). Alors $I = [-t\\cos t]_0^{\\pi} + \\int_0^{\\pi} \\cos(t)\\,dt$.", en: "$I = [-t\\cos t]_0^\\pi + \\int_0^\\pi \\cos t\\,dt$." } },
              { title: { fr: "Évaluer les bornes", en: "Evaluate the bounds" }, detail: { fr: "$[-t\\cos t]_0^{\\pi} = -\\pi(-1) - 0 = \\pi$ et $[\\sin t]_0^{\\pi} = 0$, donc $I = \\pi$.", en: "$I = \\pi + 0 = \\pi$." } },
              { title: { fr: "Comparaison pour la série", en: "Comparison test for the series" }, detail: { fr: "$0 < \\frac{1}{n^2+1} \\le \\frac{1}{n^2}$ et $\\sum \\frac{1}{n^2}$ converge (Riemann, $\\alpha = 2 > 1$), donc $\\sum \\frac{1}{n^2+1}$ converge.", en: "$0 < \\frac{1}{n^2+1} \\le \\frac{1}{n^2}$, which converges ($\\alpha=2>1$)." } }
            ],
            conclusion: { fr: "$I = \\pi$ et la série $\\sum \\frac{1}{n^2 + 1}$ est convergente.", en: "$I = \\pi$ and $\\sum \\frac{1}{n^2+1}$ converges." }
          },
          exercises: [
            { question: { fr: "Calculer $\\int_0^2 3t^2 \\, dt$.", en: "Compute $\\int_0^2 3t^2 \\, dt$." }, answers: ["8"], hint: { fr: "$[t^3]_0^2$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
            { question: { fr: "Calculer $\\int_0^1 \\frac{1}{1 + t^2} \\, dt$ (écrire `pi/4`).", en: "Compute $\\int_0^1 \\frac{dt}{1+t^2}$ (type `pi/4`)." }, answers: ["pi/4", "π/4"], hint: { fr: "$[\\arctan t]_0^1$.", en: "$\\pi/4$." }, solution: { fr: "$\\pi/4$.", en: "$\\pi/4$." } },
            { question: { fr: "Calculer $\\int_0^1 2t e^{t^2} \\, dt$ (écrire `e-1`).", en: "Compute $\\int_0^1 2t e^{t^2}\\,dt$ (type `e-1`)." }, answers: ["e-1", "e - 1"], hint: { fr: "$[e^{t^2}]_0^1$.", en: "$e - 1$." }, solution: { fr: "$e - 1$.", en: "$e - 1$." } },
            { question: { fr: "Calculer par IPP $\\int_1^e \\ln(t) \\, dt$.", en: "Compute $\\int_1^e \\ln(t) \\, dt$ via IBP." }, answers: ["1"], hint: { fr: "$[t\\ln t - t]_1^e = (e - e) - (0 - 1)$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Dérivée en $x = 2$ de $F(x) = \\int_0^x (t^2 + 1) \\, dt$ ?", en: "Derivative at $x = 2$ of $F(x) = \\int_0^x (t^2 + 1)\\,dt$?" }, answers: ["5"], hint: { fr: "$F'(2) = 2^2 + 1$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\left(\\frac{2}{3}\\right)^n$.", en: "Compute $\\sum_{n=0}^{+\\infty} (2/3)^n$." }, answers: ["3"], hint: { fr: "$\\frac{1}{1 - 2/3}$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\left(-\\frac{1}{2}\\right)^n$ (fraction).", en: "Compute $\\sum_{n=0}^{+\\infty} (-1/2)^n$ (fraction)." }, answers: ["2/3"], hint: { fr: "$\\frac{1}{1 + 1/2}$.", en: "$2/3$." }, solution: { fr: "$2/3$.", en: "$2/3$." } },
            { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\frac{1}{n!}$ (écrire `e`).", en: "Compute $\\sum_{n=0}^{+\\infty} \\frac{1}{n!}$ (type `e`)." }, answers: ["e"], hint: { fr: "$e^1$.", en: "$e$." }, solution: { fr: "$e$.", en: "$e$." } },
            { question: { fr: "Limite de la somme de Riemann $\\frac{1}{n}\\sum_{k=1}^n \\left(\\frac{k}{n}\\right)^3$ ?", en: "Limit of $\\frac{1}{n}\\sum_{k=1}^n (k/n)^3$?" }, answers: ["0.25", "1/4"], hint: { fr: "$\\int_0^1 t^3\\,dt$.", en: "$1/4$." }, solution: { fr: "$1/4$.", en: "$1/4$." } },
            { question: { fr: "Calculer la somme télescopique $\\sum_{n=1}^{+\\infty} \\left(\\frac{1}{n} - \\frac{1}{n+2}\\right)$.", en: "Compute $\\sum_{n=1}^{+\\infty} (\\frac{1}{n} - \\frac{1}{n+2})$." }, answers: ["1.5", "3/2"], hint: { fr: "Il reste $1 + \\frac{1}{2}$.", en: "$3/2$." }, solution: { fr: "$3/2$ (ou $1{,}5$).", en: "$3/2$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Calculer $\\int_0^1 (4t^3 + 2t) \\, dt$.", en: "Compute $\\int_0^1 (4t^3 + 2t)\\,dt$." }, answers: ["2"], hint: { fr: "$[t^4 + t^2]_0^1$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "Dérivée en $x = 1$ de $G(x) = \\int_0^{x^2} (t + 3) \\, dt$ ?", en: "Derivative at $x = 1$ of $G(x) = \\int_0^{x^2} (t + 3)\\,dt$?" }, answers: ["8"], hint: { fr: "$2x(x^2 + 3)$ en $x = 1$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
        { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\frac{3}{4^n}$.", en: "Compute $\\sum_{n=0}^{+\\infty} \\frac{3}{4^n}$." }, answers: ["4"], hint: { fr: "$\\frac{3}{1 - 1/4}$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
        { question: { fr: "Limite de $\\frac{1}{n}\\sum_{k=0}^{n-1} e^{k/n}$ (écrire `e-1`) ?", en: "Limit of $\\frac{1}{n}\\sum_{k=0}^{n-1} e^{k/n}$ (type `e-1`)?" }, answers: ["e-1", "e - 1"], hint: { fr: "$\\int_0^1 e^t\\,dt$.", en: "$e - 1$." }, solution: { fr: "$e - 1$.", en: "$e - 1$." } },
        { question: { fr: "Calculer $\\sum_{n=2}^{+\\infty} \\frac{1}{2^n}$.", en: "Compute $\\sum_{n=2}^{+\\infty} 2^{-n}$." }, answers: ["0.5", "1/2"], hint: { fr: "$\\frac{1/4}{1 - 1/2}$.", en: "$1/2$." }, solution: { fr: "$1/2$.", en: "$1/2$." } }
      ]
    }
  },
  {
    yearId: "pcsi",
    themeId: "pcsi-algebre",
    chapter: {
      id: "pcsi-euclidiens",
      title: { fr: "Espaces euclidiens, orthogonalité et procédé de Gram-Schmidt", en: "Euclidean Spaces, Orthogonality & Gram-Schmidt" },
      subtitle: { fr: "Produit scalaire, parallélogramme, Gram-Schmidt, distance à un sous-espace et matrices orthogonales", en: "Inner product, parallelogram law, Gram-Schmidt, distance & orthogonal matrices" },
      sections: [
        {
          title: { fr: "1. Produit scalaire, Gram-Schmidt, projection et isométries", en: "1. Inner Product, Gram-Schmidt, Projection & Isometries" },
          content: {
            fr: "**Produit scalaire et norme euclidienne :**\nUn produit scalaire est une forme bilinéaire symétrique définie positive. Il vérifie **Cauchy-Schwarz** ($|\\langle x, y \\rangle| \\le \\|x\\|\\|y\\|$), **Pythagore** ($x \\perp y \\implies \\|x+y\\|^2 = \\|x\\|^2 + \\|y\\|^2$) et l'**identité du parallélogramme** :\n$$\\|x + y\\|^2 + \\|x - y\\|^2 = 2(\\|x\\|^2 + \\|y\\|^2)$$\n\n**Orthogonalité, Gram-Schmidt et matrices orthogonales :**\nLe procédé de **Gram-Schmidt** transforme toute famille libre en base orthonormée (BON). Tout sous-espace $F$ admet un supplémentaire orthogonal $F^\\perp$ ($E = F \\oplus F^\\perp$), et la **distance** de $x$ à $F$ est atteinte en son projeté orthogonal : $d(x, F) = \\|x - p_F(x)\\|$.\nUne matrice $Q \\in \\mathcal{M}_n(\\mathbb{R})$ est **orthogonale** ($Q \\in O_n(\\mathbb{R})$) ssi ${}^t Q Q = I_n$ ; alors $\\det(Q) = \\pm 1$ et $\\|Qx\\| = \\|x\\|$.",
            en: "**Inner Product & Norm:**\nSatisfies Cauchy-Schwarz, Pythagoras, and the parallelogram law $\\|x+y\\|^2 + \\|x-y\\|^2 = 2(\\|x\\|^2 + \\|y\\|^2)$.\n\n**Gram-Schmidt, Distance & $O_n(\\mathbb{R})$:**\nGram-Schmidt builds an orthonormal basis; $E = F \\oplus F^\\perp$ with $d(x,F) = \\|x - p_F(x)\\|$. Orthogonal matrices satisfy $Q^T Q = I_n$, $\\det Q = \\pm 1$, and preserve Euclidean norms."
          },
          tip: {
            fr: "Pour calculer la distance d'un point $x$ à un hyperplan $F$ d'équation $\\langle n, y \\rangle = 0$, inutile de projeter sur $F$ : projette sur la droite $F^\\perp = \\text{Vect}(n)$ ! On obtient directement $d(x, F) = \\frac{|\\langle x, n \\rangle|}{\\|n\\|}$.",
            en: "To find the distance from $x$ to a hyperplane $F = n^\\perp$, project onto the line $F^\\perp$ instead: $d(x, F) = \\frac{|\\langle x, n\\rangle|}{\\|n\\|}$!"
          },
          formula: "$$\\|x+y\\|^2 + \\|x-y\\|^2 = 2(\\|x\\|^2 + \\|y\\|^2) \\; ; \\; d(x, F) = \\|x - p_F(x)\\| \\; ; \\; {}^t Q Q = I_n$$",
          example: {
            problem: { fr: "Calculer la distance du vecteur $x = (1, 2, 3)$ au plan $F = \\{(a, b, c) \\in \\mathbb{R}^3 \\mid a + b + c = 0\\}$.", en: "Compute the distance from $x = (1, 2, 3)$ to the plane $F = \\{a + b + c = 0\\}$ in $\\mathbb{R}^3$." },
            steps: [
              { title: { fr: "Identifier un vecteur normal à $F$", en: "Find a normal vector to $F$" }, detail: { fr: "$F = n^\\perp$ avec $n = (1, 1, 1)$ de norme $\\|n\\| = \\sqrt{3}$.", en: "$n = (1, 1, 1)$ with $\\|n\\| = \\sqrt{3}$." } },
              { title: { fr: "Projeter $x$ sur $F^\\perp = \\text{Vect}(n)$", en: "Project $x$ onto $F^\\perp$" }, detail: { fr: "$\\langle x, n \\rangle = 1 + 2 + 3 = 6$, donc $d(x, F) = \\|p_{F^\\perp}(x)\\| = \\frac{|\\langle x, n \\rangle|}{\\|n\\|} = \\frac{6}{\\sqrt{3}} = 2\\sqrt{3}$.", en: "$d(x, F) = \\frac{6}{\\sqrt{3}} = 2\\sqrt{3}$." } }
            ],
            conclusion: { fr: "La distance de $x$ au plan $F$ vaut $d(x, F) = 2\\sqrt{3}$.", en: "$d(x, F) = 2\\sqrt{3}$." }
          },
          exercises: [
            { question: { fr: "Produit scalaire usuel dans $\\mathbb{R}^3$ de $(2, -1, 3)$ et $(1, 5, 2)$ ?", en: "Dot product of $(2, -1, 3)$ and $(1, 5, 2)$ in $\\mathbb{R}^3$?" }, answers: ["3"], hint: { fr: "$2 - 5 + 6$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Norme euclidienne de $(1, -2, 2)$ dans $\\mathbb{R}^3$ ?", en: "Euclidean norm of $(1, -2, 2)$?" }, answers: ["3"], hint: { fr: "$\\sqrt{1 + 4 + 4}$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Si $\\|u\\|=3$, $\\|v\\|=4$ et $u \\perp v$, calculer $\\|u - v\\|$.", en: "If $\\|u\\|=3, \\|v\\|=4$ and $u \\perp v$, compute $\\|u - v\\|$." }, answers: ["5"], hint: { fr: "$\\sqrt{9 + 16}$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Avec $\\langle P, Q \\rangle = \\int_0^1 P(t)Q(t)\\,dt$, calculer $\\langle 1, X \\rangle$.", en: "With $\\langle P, Q\\rangle = \\int_0^1 P(t)Q(t)\\,dt$, compute $\\langle 1, X \\rangle$." }, answers: ["0.5", "1/2"], hint: { fr: "$\\int_0^1 t\\,dt$.", en: "$1/2$." }, solution: { fr: "$1/2$.", en: "$1/2$." } },
            { question: { fr: "Si $\\|x\\|=2$, $\\|y\\|=3$ et $\\|x+y\\|=4$, calculer $\\|x - y\\|^2$ (parallélogramme).", en: "If $\\|x\\|=2, \\|y\\|=3, \\|x+y\\|=4$, compute $\\|x-y\\|^2$." }, answers: ["10"], hint: { fr: "$2(4 + 9) - 16$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } },
            { question: { fr: "Si $Q \\in O_n(\\mathbb{R})$ est orthogonale, que vaut $|\\det(Q)|$ ?", en: "If $Q \\in O_n(\\mathbb{R})$ is orthogonal, what is $|\\det(Q)|$?" }, answers: ["1"], hint: { fr: "$(\\det Q)^2 = \\det({}^t Q Q) = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Dans $\\mathbb{R}^3$, distance du point $(3, 4, 5)$ au plan $z = 0$ ?", en: "In $\\mathbb{R}^3$, distance from $(3, 4, 5)$ to the plane $z = 0$?" }, answers: ["5"], hint: { fr: "$|z| = 5$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Norme du projeté orthogonal de $(3, 4, 7)$ sur $\\text{Vect}((1,0,0), (0,1,0))$ ?", en: "Norm of the orthogonal projection of $(3, 4, 7)$ onto the $xy$-plane?" }, answers: ["5"], hint: { fr: "$\\|(3, 4, 0)\\| = 5$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Pour quelle valeur de $t$ les vecteurs $(1, 2, -1)$ et $(t, 1, 4)$ sont-ils orthogonaux ?", en: "For what $t$ are $(1, 2, -1)$ and $(t, 1, 4)$ orthogonal?" }, answers: ["2"], hint: { fr: "$t + 2 - 4 = 0$.", en: "$t = 2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Dans $\\mathbb{R}^6$ euclidien, si $\\dim F = 4$, calculer $\\dim(F^\\perp)$.", en: "In Euclidean $\\mathbb{R}^6$, if $\\dim F = 4$, compute $\\dim(F^\\perp)$." }, answers: ["2"], hint: { fr: "$6 - 4$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Avec $\\langle P, Q \\rangle = \\int_0^1 P(t)Q(t)\\,dt$, calculer $\\langle X, X^2 \\rangle$.", en: "With $\\langle P, Q\\rangle = \\int_0^1 P(t)Q(t)\\,dt$, compute $\\langle X, X^2\\rangle$." }, answers: ["0.25", "1/4"], hint: { fr: "$\\int_0^1 t^3\\,dt$.", en: "$1/4$." }, solution: { fr: "$1/4$.", en: "$1/4$." } },
        { question: { fr: "Si $\\|u\\|=5$, $\\|v\\|=12$ et $u \\perp v$, calculer $\\|u + v\\|$.", en: "If $\\|u\\|=5, \\|v\\|=12$ and $u \\perp v$, compute $\\|u + v\\|$." }, answers: ["13"], hint: { fr: "$\\sqrt{25 + 144}$.", en: "$13$." }, solution: { fr: "$13$.", en: "$13$." } },
        { question: { fr: "Si $\\|x\\|=3$, $\\|y\\|=1$ et $\\langle x, y \\rangle = 2$, calculer $\\|x - y\\|^2$.", en: "If $\\|x\\|=3, \\|y\\|=1, \\langle x,y\\rangle = 2$, compute $\\|x - y\\|^2$." }, answers: ["6"], hint: { fr: "$9 - 4 + 1$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
        { question: { fr: "Distance de $(7, 3, 4)$ à la droite dirigée par $(1, 0, 0)$ dans $\\mathbb{R}^3$ ?", en: "Distance from $(7, 3, 4)$ to the $x$-axis in $\\mathbb{R}^3$?" }, answers: ["5"], hint: { fr: "$\\|(0, 3, 4)\\| = 5$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Si $A \\in O_3(\\mathbb{R})$ et $\\|x\\| = 6$, que vaut $\\|Ax\\|$ ?", en: "If $A \\in O_3(\\mathbb{R})$ and $\\|x\\| = 6$, compute $\\|Ax\\|$." }, answers: ["6"], hint: { fr: "Une matrice orthogonale conserve la norme.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } }
      ]
    }
  }
];
