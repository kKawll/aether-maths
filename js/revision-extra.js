// Extension of RevisionAPI: Prépa Flashcards/MCQ/Mindmaps + Fiches de révision + Rédaction DS/Concours for EVERY chapter
(function() {
  const PREPA_REV = {
    "mpsi-dl": {
      flashcards: [
        { q: { fr: "Formule de Taylor-Young à l'ordre $n$ en $0$ ?", en: "Taylor-Young formula at $0$?" }, a: { fr: "$f(x) = \\sum_{k=0}^n \\frac{f^{(k)}(0)}{k!} x^k + o(x^n)$ pour $f \\in \\mathcal{C}^n$.", en: "$f(x) = \\sum_{k=0}^n \\frac{f^{(k)}(0)}{k!} x^k + o(x^n)$." } },
        { q: { fr: "$DL_3(0)$ de $\\sin(x)$ et $\\ln(1+x)$ ?", en: "$DL_3(0)$ of $\\sin(x)$ and $\\ln(1+x)$?" }, a: { fr: "$\\sin x = x - \\frac{x^3}{6} + o(x^3)$\n$\\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} + o(x^3)$.", en: "$\\sin x = x - x^3/6 + o(x^3)$, $\\ln(1+x) = x - x^2/2 + x^3/3 + o(x^3)$." } },
        { q: { fr: "Peut-on sommer deux équivalents ($\\sim$) ?", en: "Can you add asymptotic equivalents ($\\sim$)?" }, a: { fr: "**Non !** Jamais si les termes dominants peuvent s'annuler — il faut passer par un **DL**.", en: "**No!** Never when leading terms may cancel—use a DL!" } }
      ],
      mcqs: [
        { q: { fr: "$\\lim_{x\\to 0} \\frac{1 - \\cos x}{x^2} =$", en: "$\\lim_{x\\to 0} \\frac{1 - \\cos x}{x^2} =$" }, options: ["$0$", "$\\frac{1}{2}$", "$1$", "$-\\frac{1}{2}$"], correct: 1, exp: { fr: "$1 - \\cos x = \\frac{x^2}{2} + o(x^2)$.", en: "$1/2$." } },
        { q: { fr: "$\\lim_{x\\to 0} \\frac{\\sin x - x}{x^3} =$", en: "$\\lim_{x\\to 0} \\frac{\\sin x - x}{x^3} =$" }, options: ["$0$", "$\\frac{1}{6}$", "$-\\frac{1}{6}$", "$-\\frac{1}{3}$"], correct: 2, exp: { fr: "$\\sin x - x = -\\frac{x^3}{6} + o(x^3)$.", en: "$-1/6$." } },
        { q: { fr: "Coefficient de $x^2$ dans $DL_2(0)$ de $e^{2x}$ :", en: "Coeff of $x^2$ in $e^{2x}$ at $0$:" }, options: ["$1$", "$2$", "$4$", "$\\frac{1}{2}$"], correct: 1, exp: { fr: "$(2x)^2 / 2! = 2x^2$.", en: "$2$." } }
      ],
      mindmap: {
        center: { fr: "Développements limités", en: "Taylor Expansions" },
        branches: [
          { title: { fr: "Taylor-Young", en: "Taylor-Young" }, color: "#a855f7", nodes: ["$\\sum_{k=0}^n \\frac{f^{(k)}(0)}{k!}x^k + o(x^n)$"] },
          { title: { fr: "DL usuels", en: "Standard DLs" }, color: "#38bdf8", nodes: ["$e^x, \\ln(1+x), \\sin x, \\cos x$", "$(1+x)^\\alpha, \\frac{1}{1-x}$"] },
          { title: { fr: "Opérations", en: "Operations" }, color: "#ec4899", nodes: [{ fr: "Somme, produit, composition", en: "Sum, product, composition" }, { fr: "Intégration terme à terme", en: "Term-by-term integration" }] },
          { title: { fr: "Applications", en: "Applications" }, color: "#22c55e", nodes: [{ fr: "Limites & équivalents", en: "Limits & equivalents" }, { fr: "Position par rapport à tangente", en: "Tangent position" }] }
        ]
      }
    },
    "mpsi-ev-rang": {
      flashcards: [
        { q: { fr: "Énoncé du théorème du rang ?", en: "Rank-Nullity Theorem?" }, a: { fr: "Pour $u \\in \\mathcal{L}(E, F)$ avec $\\dim E < +\\infty$ : $\\dim E = \\dim(\\ker u) + \\text{rg}(u)$.", en: "$\\dim E = \\dim(\\ker u) + \\text{rk}(u)$." } },
        { q: { fr: "Formule de Grassmann ?", en: "Grassmann's formula?" }, a: { fr: "$\\dim(F + G) = \\dim F + \\dim G - \\dim(F \\cap G)$.", en: "$\\dim(F+G) = \\dim F + \\dim G - \\dim(F\\cap G)$." } },
        { q: { fr: "Caractérisation d'un isomorphisme quand $\\dim E = \\dim F < +\\infty$ ?", en: "Isomorphism when $\\dim E = \\dim F < \\infty$?" }, a: { fr: "$u$ bijective $\\iff u$ injective ($\\ker u = \\{0\\}$) $\\iff u$ surjective.", en: "Bijective $\\iff$ injective $\\iff$ surjective." } }
      ],
      mcqs: [
        { q: { fr: "Dimension de $\\mathbb{R}_n[X]$ :", en: "Dimension of $\\mathbb{R}_n[X]$:" }, options: ["$n$", "$n + 1$", "$n - 1$", "$2^n$"], correct: 1, exp: { fr: "Base $(1, X, \\dots, X^n)$ de cardinal $n+1$.", en: "$n+1$." } },
        { q: { fr: "Pour $u : \\mathbb{R}^5 \\to \\mathbb{R}^3$ surjective, $\\dim(\\ker u) =$", en: "Surjective $u : \\mathbb{R}^5 \\to \\mathbb{R}^3$: $\\dim(\\ker u) =$" }, options: ["$0$", "$2$", "$3$", "$5$"], correct: 1, exp: { fr: "$5 - 3 = 2$.", en: "$2$." } },
        { q: { fr: "Dimension de $\\mathcal{S}_3(\\mathbb{R})$ (symétriques $3\\times 3$) :", en: "Dimension of $\\mathcal{S}_3(\\mathbb{R})$:" }, options: ["$3$", "$6$", "$9$", "$5$"], correct: 1, exp: { fr: "$3(4)/2 = 6$.", en: "$6$." } }
      ],
      mindmap: {
        center: { fr: "Espaces vectoriels & Rang", en: "Vector Spaces & Rank" },
        branches: [
          { title: { fr: "Bases", en: "Bases" }, color: "#a855f7", nodes: [{ fr: "Libre + génératrice", en: "Independent + spanning" }, { fr: "$n$ vecteurs libres en dim $n$", en: "$n$ indep. vectors in dim $n$" }] },
          { title: { fr: "Théorème du rang", en: "Rank-Nullity" }, color: "#38bdf8", nodes: ["$\\dim E = \\dim(\\ker u) + \\text{rg}(u)$"] },
          { title: { fr: "Grassmann", en: "Grassmann" }, color: "#ec4899", nodes: ["$\\dim(F+G)=\\dim F+\\dim G-\\dim(F\\cap G)$"] },
          { title: { fr: "Isomorphismes", en: "Isomorphisms" }, color: "#22c55e", nodes: [{ fr: "En dim égale : inj $\\iff$ surj $\\iff$ bij", en: "Equal dim: inj $\\iff$ surj $\\iff$ bij" }] }
        ]
      }
    },
    "mpsi-polynomes": {
      flashcards: [
        { q: { fr: "Caractérisation d'une racine $a$ d'ordre $\\ge m$ ?", en: "Root $a$ of multiplicity $\\ge m$?" }, a: { fr: "$P(a) = P'(a) = \\dots = P^{(m-1)}(a) = 0$.", en: "$P(a)=P'(a)=\\dots=P^{(m-1)}(a)=0$." } },
        { q: { fr: "Reste de la division de $P$ par $(X - a)$ ?", en: "Remainder of $P$ divided by $(X - a)$?" }, a: { fr: "La constante $P(a)$.", en: "$P(a)$." } }
      ],
      mcqs: [
        { q: { fr: "Reste de $X^5 + 2X - 1$ divisé par $(X - 1)$ :", en: "Remainder of $X^5+2X-1$ by $(X-1)$:" }, options: ["$0$", "$2$", "$4$", "$-1$"], correct: 1, exp: { fr: "$P(1) = 1 + 2 - 1 = 2$.", en: "$2$." } },
        { q: { fr: "Multiplicité de $1$ dans $(X-1)^2(X^2-1)$ :", en: "Multiplicity of $1$ in $(X-1)^2(X^2-1)$:" }, options: ["$2$", "$3$", "$4$", "$1$"], correct: 1, exp: { fr: "$(X-1)^3(X+1)$, donc $3$.", en: "$3$." } }
      ],
      mindmap: {
        center: { fr: "Polynômes $\\mathbb{K}[X]$", en: "Polynomials" },
        branches: [
          { title: { fr: "Division", en: "Division" }, color: "#a855f7", nodes: ["$P = BQ + R$, $\\deg R < \\deg B$"] },
          { title: { fr: "Multiplicité", en: "Multiplicity" }, color: "#38bdf8", nodes: ["$(X-a)^m \\mid P \\iff P^{(k)}(a)=0$"] },
          { title: { fr: "D'Alembert-Gauss", en: "FTA" }, color: "#ec4899", nodes: [{ fr: "Scindé dans $\\mathbb{C}[X]$", en: "Splits in $\\mathbb{C}[X]$" }] },
          { title: { fr: "Viète", en: "Vieta" }, color: "#22c55e", nodes: ["$\\sum r_i = -a_{n-1}/a_n$", "$\\prod r_i = (-1)^n a_0/a_n$"] }
        ]
      }
    },
    "pcsi-edo": {
      flashcards: [
        { q: { fr: "Solutions de $y'' + \\omega^2 y = 0$ ($\\omega > 0$) ?", en: "Solutions of $y'' + \\omega^2 y = 0$?" }, a: { fr: "$y(x) = A\\cos(\\omega x) + B\\sin(\\omega x)$.", en: "$A\\cos(\\omega x) + B\\sin(\\omega x)$." } },
        { q: { fr: "Structure de l'ensemble des solutions de $ay''+by'+cy=d(x)$ ?", en: "Structure of solutions?" }, a: { fr: "Espace affine : $y = y_H + y_P$ (homogène + particulière).", en: "$y = y_H + y_P$." } }
      ],
      mcqs: [
        { q: { fr: "Équation caractéristique de $y'' - 5y' + 6y = 0$ :", en: "Characteristic equation of $y''-5y'+6y=0$:" }, options: ["$r^2+5r+6=0$", "$r^2-5r+6=0$", "$r^2-6r+5=0$", "$5r^2-6=0$"], correct: 1, exp: { fr: "Racines $r = 2$ et $r = 3$.", en: "$r^2-5r+6=0$." } },
        { q: { fr: "Solution homogène quand $\\Delta = 0$ (racine double $r_0$) :", en: "Homogeneous solution when $\\Delta = 0$:" }, options: ["$\\lambda e^{r_0 x}$", "$(\\lambda x + \\mu) e^{r_0 x}$", "$\\lambda \\cos(r_0 x)$", "$e^{r_0 x^2}$"], correct: 1, exp: { fr: "On multiplie par $x$ pour obtenir la 2e solution indépendante.", en: "$(\\lambda x+\\mu)e^{r_0 x}$." } }
      ],
      mindmap: {
        center: { fr: "EDO Linéaires", en: "Linear ODEs" },
        branches: [
          { title: { fr: "Superposition", en: "Superposition" }, color: "#a855f7", nodes: ["$y = y_H + y_P$"] },
          { title: { fr: "$\\Delta > 0$", en: "$\\Delta > 0$" }, color: "#38bdf8", nodes: ["$\\lambda e^{r_1 x} + \\mu e^{r_2 x}$"] },
          { title: { fr: "$\\Delta = 0$", en: "$\\Delta = 0$" }, color: "#ec4899", nodes: ["$(\\lambda x + \\mu) e^{r_0 x}$"] },
          { title: { fr: "$\\Delta < 0$", en: "$\\Delta < 0$" }, color: "#22c55e", nodes: ["$e^{\\alpha x}(A\\cos\\omega x + B\\sin\\omega x)$"] }
        ]
      }
    },
    "pcsi-determinants": {
      flashcards: [
        { q: { fr: "Que vaut $\\det(\\lambda A)$ pour $A \\in \\mathcal{M}_n(\\mathbb{K})$ ?", en: "What is $\\det(\\lambda A)$ for $n\\times n$ $A$?" }, a: { fr: "$\\lambda^n \\det(A)$ (attention à la puissance $n$ !).", en: "$\\lambda^n \\det(A)$." } },
        { q: { fr: "Condition d'inversibilité via le déterminant ?", en: "Invertibility via det?" }, a: { fr: "$A \\in GL_n(\\mathbb{K}) \\iff \\det(A) \\neq 0$.", en: "$A$ invertible $\\iff \\det(A) \\neq 0$." } }
      ],
      mcqs: [
        { q: { fr: "Pour $A \\in \\mathcal{M}_3(\\mathbb{R})$ avec $\\det(A)=4$, $\\det(2A) =$", en: "For $3\\times 3$ $A$ with $\\det(A)=4$, $\\det(2A) =$" }, options: ["$8$", "$16$", "$32$", "$64$"], correct: 2, exp: { fr: "$2^3 \\times 4 = 32$.", en: "$32$." } },
        { q: { fr: "$\\det(P^{-1} A P) =$", en: "$\\det(P^{-1} A P) =$" }, options: ["$0$", "$1$", "$\\det(A)$", "$-\\det(A)$"], correct: 2, exp: { fr: "$\\det(P^{-1})\\det(A)\\det(P) = \\det(A)$.", en: "$\\det(A)$." } }
      ],
      mindmap: {
        center: { fr: "Déterminants", en: "Determinants" },
        branches: [
          { title: { fr: "Inversibilité", en: "Invertibility" }, color: "#a855f7", nodes: ["$A \\in GL_n \\iff \\det A \\neq 0$"] },
          { title: { fr: "Propriétés", en: "Properties" }, color: "#38bdf8", nodes: ["$\\det(AB)=\\det A \\det B$", "$\\det(\\lambda A) = \\lambda^n \\det A$"] },
          { title: { fr: "Opérations", en: "Row Ops" }, color: "#ec4899", nodes: [{ fr: "$L_i \\leftarrow L_i + \\lambda L_j$ : inchangé", en: "$L_i + \\lambda L_j$: unchanged" }, { fr: "Échange : signe opposé", en: "Swap: flips sign" }] },
          { title: { fr: "Triangulaires", en: "Triangular" }, color: "#22c55e", nodes: [{ fr: "Produit de la diagonale", en: "Product of diagonal" }] }
        ]
      }
    },
    "pcsi-va-variance": {
      flashcards: [
        { q: { fr: "Formule de Koenig-Huygens ?", en: "Koenig-Huygens formula?" }, a: { fr: "$V(X) = E(X^2) - \\big(E(X)\\big)^2$.", en: "$V(X) = E(X^2) - E(X)^2$." } },
        { q: { fr: "Transformation affine de la variance $V(aX+b)$ ?", en: "$V(aX+b)$?" }, a: { fr: "$V(aX + b) = a^2 V(X)$.", en: "$a^2 V(X)$." } }
      ],
      mcqs: [
        { q: { fr: "Si $V(X) = 3$, que vaut $V(-2X + 5)$ ?", en: "If $V(X)=3$, what is $V(-2X+5)$?" }, options: ["$-6$", "$6$", "$12$", "$17$"], correct: 2, exp: { fr: "$(-2)^2 \\times 3 = 12$.", en: "$12$." } },
        { q: { fr: "Inégalité de Bienaymé-Tchebychev :", en: "Chebyshev's inequality:" }, options: ["$P(|X-E(X)|\\ge\\varepsilon) \\le \\frac{V(X)}{\\varepsilon^2}$", "$\\le \\frac{E(X)}{\\varepsilon}$", "$\\le \\varepsilon^2 V(X)$", "$= 0$"], correct: 0, exp: { fr: "$V(X)/\\varepsilon^2$.", en: "$V(X)/\\varepsilon^2$." } }
      ],
      mindmap: {
        center: { fr: "Variance & Concentration", en: "Variance & Concentration" },
        branches: [
          { title: { fr: "Koenig-Huygens", en: "Koenig-Huygens" }, color: "#a855f7", nodes: ["$V(X) = E(X^2) - E(X)^2$"] },
          { title: { fr: "Propriétés", en: "Properties" }, color: "#38bdf8", nodes: ["$V(aX+b) = a^2 V(X)$", "$V(X+Y)=V(X)+V(Y)$ (indép.)"] },
          { title: { fr: "Tchebychev", en: "Chebyshev" }, color: "#ec4899", nodes: ["$P(|X-E(X)|\\ge\\varepsilon) \\le \\frac{V(X)}{\\varepsilon^2}$"] },
          { title: { fr: "Uniforme", en: "Uniform" }, color: "#22c55e", nodes: ["$E(X) = \\frac{n+1}{2}$"] }
        ]
      }
    },
    "mp-reduction": {
      flashcards: [
        { q: { fr: "Lien entre valeurs propres, trace et déterminant ?", en: "Eigenvalues vs trace & det?" }, a: { fr: "$\\sum \\lambda_i = \\text{Tr}(A)$ et $\\prod \\lambda_i = \\det(A)$ (avec multiplicités).", en: "$\\sum \\lambda_i = \\text{Tr}(A)$, $\\prod \\lambda_i = \\det(A)$." } },
        { q: { fr: "Condition suffisante rapide de diagonalisabilité ?", en: "Fast sufficient criterion for diagonalizability?" }, a: { fr: "$n$ valeurs propres distinctes dans $\\mathbb{K}$ (ou polynôme annulateur scindé à racines simples).", en: "$n$ distinct eigenvalues (or split square-free annihilating polynomial)." } }
      ],
      mcqs: [
        { q: { fr: "Une matrice $A$ est non inversible ssi :", en: "Matrix $A$ is singular iff:" }, options: ["$1 \\in \\text{Sp}(A)$", "$0 \\in \\text{Sp}(A)$", "$\\text{Tr}(A)=0$", "$A^2 = 0$"], correct: 1, exp: { fr: "$\\det(A) = 0 \\iff 0$ est valeur propre.", en: "$0 \\in \\text{Sp}(A)$." } },
        { q: { fr: "Polynôme caractéristique d'une $2\\times 2$ :", en: "Characteristic polynomial of a $2\\times 2$:" }, options: ["$\\lambda^2 + \\text{Tr}\\,\\lambda + \\det$", "$\\lambda^2 - \\text{Tr}\\,\\lambda + \\det$", "$\\lambda^2 - \\det\\,\\lambda + \\text{Tr}$", "$\\lambda^2 - \\text{Tr}\\,\\lambda - \\det$"], correct: 1, exp: { fr: "$\\lambda^2 - \\text{Tr}(A)\\lambda + \\det(A)$.", en: "$\\lambda^2 - \\text{Tr}(A)\\lambda + \\det(A)$." } }
      ],
      mindmap: {
        center: { fr: "Réduction (MP)", en: "Reduction (MP)" },
        branches: [
          { title: { fr: "Spectre", en: "Spectrum" }, color: "#a855f7", nodes: ["$\\chi_A(\\lambda) = \\det(\\lambda I - A)$", "$\\sum \\lambda_i = \\text{Tr}$, $\\prod \\lambda_i = \\det$"] },
          { title: { fr: "Diagonalisation", en: "Diagonalization" }, color: "#38bdf8", nodes: ["$A = PDP^{-1}$", "$\\sum \\dim E_\\lambda = n$"] },
          { title: { fr: "Annulateurs", en: "Annihilators" }, color: "#ec4899", nodes: [{ fr: "Scindé racines simples $\\iff$ diag.", en: "Split simple roots $\\iff$ diag." }] },
          { title: { fr: "Puissances", en: "Powers" }, color: "#22c55e", nodes: ["$A^k = P D^k P^{-1}$"] }
        ]
      }
    },
    "mp-series-entieres": {
      flashcards: [
        { q: { fr: "Critère de convergence des séries de Riemann ?", en: "Riemann series test?" }, a: { fr: "$\\sum \\frac{1}{n^\\alpha}$ converge ssi $\\alpha > 1$.", en: "$\\alpha > 1$." } },
        { q: { fr: "Règle de d'Alembert pour le rayon $R$ ?", en: "Ratio test for radius $R$?" }, a: { fr: "Si $|a_{n+1}/a_n| \\to \\ell$, alors $R = 1/\\ell$.", en: "$R = 1 / \\lim |a_{n+1}/a_n|$." } }
      ],
      mcqs: [
        { q: { fr: "Rayon de convergence de $\\sum 3^n z^n$ :", en: "Radius of $\\sum 3^n z^n$:" }, options: ["$3$", "$1/3$", "$1$", "$+\\infty$"], correct: 1, exp: { fr: "$R = 1/3$.", en: "$1/3$." } },
        { q: { fr: "Somme de $\\sum_{n=0}^{+\\infty} \\frac{x^n}{n!}$ :", en: "Sum of $\\sum_{n=0}^\\infty x^n/n!$:" }, options: ["$\\frac{1}{1-x}$", "$e^x$", "$\\ln(1+x)$", "$\\cos x$"], correct: 1, exp: { fr: "$e^x$ pour tout $x \\in \\mathbb{C}$.", en: "$e^x$." } }
      ],
      mindmap: {
        center: { fr: "Séries & Séries entières", en: "Series & Power Series" },
        branches: [
          { title: { fr: "Références", en: "References" }, color: "#a855f7", nodes: ["Riemann: $\\alpha > 1$", "Géométrique: $|q| < 1$"] },
          { title: { fr: "Rayon $R$", en: "Radius $R$" }, color: "#38bdf8", nodes: ["D'Alembert: $R = \\lim |a_n/a_{n+1}|$"] },
          { title: { fr: "Dérivation", en: "Calculus" }, color: "#ec4899", nodes: [{ fr: "$\\mathcal{C}^\\infty$ sur $]-R;R[$, même $R$", en: "$\\mathcal{C}^\\infty$ on $(-R,R)$, same $R$" }] },
          { title: { fr: "Sommes", en: "Sums" }, color: "#22c55e", nodes: ["$\\sum x^n/n! = e^x$", "$\\sum x^n = \\frac{1}{1-x}$"] }
        ]
      }
    },
    "mp-euclidiens": {
      flashcards: [
        { q: { fr: "Énoncé du théorème spectral ?", en: "Spectral Theorem?" }, a: { fr: "Toute matrice symétrique réelle $S$ s'écrit $S = P D P^T$ avec $P \\in O_n(\\mathbb{R})$ et $D$ diagonale réelle.", en: "Real symmetric $S = P D P^T$ with $P \\in O_n(\\mathbb{R})$." } },
        { q: { fr: "Formule du projeté orthogonal dans une BON $(e_1,\\dots,e_p)$ ?", en: "Orthogonal projection formula?" }, a: { fr: "$p_F(x) = \\sum_{i=1}^p \\langle x, e_i \\rangle e_i$.", en: "$\\sum \\langle x, e_i \\rangle e_i$." } }
      ],
      mcqs: [
        { q: { fr: "Pour $S$ symétrique réelle, ses sous-espaces propres sont :", en: "Eigenspaces of a real symmetric matrix are:" }, options: [{ fr: "Colinéaires", en: "Collinear" }, { fr: "Orthogonaux deux à deux", en: "Mutually orthogonal" }, { fr: "De dim $1$", en: "1D" }, { fr: "Complexes", en: "Complex" }], correct: 1, exp: { fr: "Théorème spectral.", en: "Spectral theorem." } },
        { q: { fr: "Si $\\|x\\|=5$ et $\\|p_F(x)\\|=3$, alors $d(x, F) =$", en: "If $\\|x\\|=5, \\|p_F(x)\\|=3$, $d(x,F) =$" }, options: ["$2$", "$4$", "$8$", "$\\sqrt{34}$"], correct: 1, exp: { fr: "$\\sqrt{25-9} = 4$.", en: "$4$." } }
      ],
      mindmap: {
        center: { fr: "Espaces Euclidiens", en: "Euclidean Spaces" },
        branches: [
          { title: { fr: "Projection", en: "Projection" }, color: "#a855f7", nodes: ["$p_F(x) = \\sum \\langle x, e_i\\rangle e_i$", "$d(x,F)=\\|x-p_F(x)\\|$"] },
          { title: { fr: "Th. Spectral", en: "Spectral Thm" }, color: "#38bdf8", nodes: ["$S^T=S \\implies S = PDP^T$"] },
          { title: { fr: "Cauchy-Schwarz", en: "Cauchy-Schwarz" }, color: "#ec4899", nodes: ["$|\\langle u,v\\rangle| \\le \\|u\\|\\|v\\|$"] },
          { title: { fr: "Orthogonales", en: "Orthogonal" }, color: "#22c55e", nodes: ["$P^T P = I_n$", "$\\det P = \\pm 1$"] }
        ]
      }
    },
    "pc-integrales-impropres": {
      flashcards: [
        { q: { fr: "Convergence de $\\int_1^{+\\infty} \\frac{dt}{t^\\alpha}$ vs $\\int_0^1 \\frac{dt}{t^\\alpha}$ ?", en: "Riemann integral convergence?" }, a: { fr: "En $+\\infty$ : $\\alpha > 1$. En $0^+$ : $\\alpha < 1$.", en: "At $+\\infty$: $\\alpha > 1$. At $0^+$: $\\alpha < 1$." } },
        { q: { fr: "Valeur de $\\int_0^{+\\infty} e^{-\\lambda t}\\,dt$ ($\\lambda > 0$) ?", en: "Value of $\\int_0^\\infty e^{-\\lambda t}\\,dt$?" }, a: { fr: "$\\frac{1}{\\lambda}$.", en: "$1/\\lambda$." } }
      ],
      mcqs: [
        { q: { fr: "Laquelle de ces intégrales converge ?", en: "Which integral converges?" }, options: ["$\\int_1^{+\\infty} \\frac{dt}{t}$", "$\\int_0^1 \\frac{dt}{t}$", "$\\int_0^1 \\frac{dt}{\\sqrt{t}}$", "$\\int_1^{+\\infty} \\frac{dt}{\\sqrt{t}}$"], correct: 2, exp: { fr: "En $0^+$, $\\alpha = 1/2 < 1$ converge !", en: "$\\alpha = 1/2 < 1$ at $0^+$." } },
        { q: { fr: "$\\Gamma(4) = \\int_0^{+\\infty} t^3 e^{-t}\\,dt =$", en: "$\\Gamma(4) =$" }, options: ["$3$", "$6$", "$24$", "$12$"], correct: 1, exp: { fr: "$\\Gamma(n+1) = n! \\implies 3! = 6$.", en: "$6$." } }
      ],
      mindmap: {
        center: { fr: "Intégrales Impropres", en: "Improper Integrals" },
        branches: [
          { title: { fr: "Riemann $+\\infty$", en: "Riemann $+\\infty$" }, color: "#a855f7", nodes: ["$\\int_1^\\infty t^{-\\alpha}dt$ CV $\\iff \\alpha > 1$"] },
          { title: { fr: "Riemann $0^+$", en: "Riemann $0^+$" }, color: "#38bdf8", nodes: ["$\\int_0^1 t^{-\\alpha}dt$ CV $\\iff \\alpha < 1$"] },
          { title: { fr: "Exponentielle", en: "Exponential" }, color: "#ec4899", nodes: ["$\\int_0^\\infty e^{-\\lambda t}dt = 1/\\lambda$"] },
          { title: { fr: "Gamma", en: "Gamma" }, color: "#22c55e", nodes: ["$\\Gamma(n+1) = n!$"] }
        ]
      }
    },
    "pc-lois-infinies": {
      flashcards: [
        { q: { fr: "Espérance et variance de $\\mathcal{G}(p)$ ?", en: "Mean & variance of $\\mathcal{G}(p)$?" }, a: { fr: "$E(X) = \\frac{1}{p}$, $V(X) = \\frac{1-p}{p^2}$.", en: "$E=1/p$, $V=(1-p)/p^2$." } },
        { q: { fr: "Espérance et variance de $\\mathcal{P}(\\lambda)$ ?", en: "Mean & variance of $\\mathcal{P}(\\lambda)$?" }, a: { fr: "$E(X) = V(X) = \\lambda$.", en: "$E = V = \\lambda$." } }
      ],
      mcqs: [
        { q: { fr: "Pour $X \\sim \\mathcal{P}(5)$, que vaut $V(X)$ ?", en: "For $\\mathcal{P}(5)$, what is $V(X)$?" }, options: ["$25$", "$5$", "$\\sqrt{5}$", "$1/5$"], correct: 1, exp: { fr: "$V(X) = \\lambda = 5$.", en: "$5$." } },
        { q: { fr: "Pour $X \\sim \\mathcal{G}(0{,}2)$, que vaut $E(X)$ ?", en: "For $\\mathcal{G}(0.2)$, what is $E(X)$?" }, options: ["$0{,}2$", "$2$", "$5$", "$20$"], correct: 2, exp: { fr: "$1 / 0{,}2 = 5$.", en: "$5$." } }
      ],
      mindmap: {
        center: { fr: "Lois discrètes infinies", en: "Infinite Discrete Laws" },
        branches: [
          { title: { fr: "Géométrique", en: "Geometric" }, color: "#a855f7", nodes: ["$P(X=k)=(1-p)^{k-1}p$", "$E=1/p, V=(1-p)/p^2$"] },
          { title: { fr: "Sans mémoire", en: "Memoryless" }, color: "#38bdf8", nodes: ["$P(X > n) = (1-p)^n$"] },
          { title: { fr: "Poisson", en: "Poisson" }, color: "#ec4899", nodes: ["$P(X=k)=e^{-\\lambda}\\frac{\\lambda^k}{k!}$", "$E = V = \\lambda$"] },
          { title: { fr: "Stabilité", en: "Additivity" }, color: "#22c55e", nodes: ["$\\mathcal{P}(\\lambda)+\\mathcal{P}(\\mu)=\\mathcal{P}(\\lambda+\\mu)$"] }
        ]
      }
    },
    "pc-diag-sym": {
      flashcards: [
        { q: { fr: "Si $A = P D P^{-1}$, que vaut $A^n$ ?", en: "If $A = P D P^{-1}$, what is $A^n$?" }, a: { fr: "$A^n = P D^n P^{-1}$.", en: "$P D^n P^{-1}$." } },
        { q: { fr: "Nature des valeurs propres d'une matrice symétrique réelle ?", en: "Eigenvalues of a real symmetric matrix?" }, a: { fr: "Toutes **réelles**, et la matrice est toujours **orthogonalement diagonalisable**.", en: "All **real** and orthogonally diagonalizable." } }
      ],
      mcqs: [
        { q: { fr: "Si $\\lambda$ est valeur propre de $A$, quelle est celle de $A + 4I$ ?", en: "Eigenvalue of $A+4I$ for $\\lambda$?" }, options: ["$4\\lambda$", "$\\lambda + 4$", "$\\lambda^4$", "$\\lambda - 4$"], correct: 1, exp: { fr: "$(A+4I)x = (\\lambda+4)x$.", en: "$\\lambda + 4$." } },
        { q: { fr: "Trace d'un projecteur de rang $r$ :", en: "Trace of a rank-$r$ projection:" }, options: ["$0$", "$1$", "$r$", "$n$"], correct: 2, exp: { fr: "$\\text{Tr}(p) = \\text{rg}(p) = r$.", en: "$r$." } }
      ],
      mindmap: {
        center: { fr: "Diagonalisation (PC)", en: "Diagonalization (PC)" },
        branches: [
          { title: { fr: "Symétriques", en: "Symmetric" }, color: "#a855f7", nodes: ["$S^T=S \\implies$ diag. en BON"] },
          { title: { fr: "Puissances", en: "Powers" }, color: "#38bdf8", nodes: ["$A^n = P D^n P^{-1}$"] },
          { title: { fr: "Polynômes", en: "Polynomials" }, color: "#ec4899", nodes: ["$\\text{Sp}(P(A)) = P(\\text{Sp}(A))$"] },
          { title: { fr: "Invariants", en: "Invariants" }, color: "#22c55e", nodes: ["$\\sum \\lambda_i = \\text{Tr}$, $\\prod \\lambda_i = \\det$"] }
        ]
      }
    },
    "psi-sys-diff": {
      flashcards: [
        { q: { fr: "Critère de stabilité asymptotique de $X' = AX$ ?", en: "Asymptotic stability of $X' = AX$?" }, a: { fr: "Toutes les valeurs propres vérifient $\\text{Re}(\\lambda_i) < 0$.", en: "$\\text{Re}(\\lambda_i) < 0$ for all eigenvalues." } },
        { q: { fr: "Forme des solutions de $X' = AX$ quand $A$ est diagonalisable ?", en: "Solutions when $A$ is diagonalizable?" }, a: { fr: "$X(t) = \\sum_{i=1}^n c_i e^{\\lambda_i t} V_i$.", en: "$\\sum c_i e^{\\lambda_i t} V_i$." } }
      ],
      mcqs: [
        { q: { fr: "Un système $X' = AX$ avec $\\text{Sp}(A)=\\{-2, -5\\}$ est :", en: "System with $\\text{Sp}(A)=\\{-2,-5\\}$ is:" }, options: [{ fr: "Stable ($X(t)\\to 0$)", en: "Stable ($X(t)\\to 0$)" }, { fr: "Instable", en: "Unstable" }, { fr: "Périodique", en: "Periodic" }, { fr: "Constant", en: "Constant" }], correct: 0, exp: { fr: "Toutes les valeurs propres sont $< 0$.", en: "All eigenvalues $< 0$." } },
        { q: { fr: "Dimension de l'espace des solutions de $X'=AX$ ($A \\in \\mathcal{M}_n(\\mathbb{R})$) :", en: "Dimension of solution space of $X'=AX$:" }, options: ["$1$", "$n$", "$n^2$", "$2n$"], correct: 1, exp: { fr: "Dimension $n$ (Cauchy-Lipschitz linéaire).", en: "$n$." } }
      ],
      mindmap: {
        center: { fr: "Systèmes $X'=AX$", en: "Systems $X'=AX$" },
        branches: [
          { title: { fr: "Découplage", en: "Decoupling" }, color: "#a855f7", nodes: ["$Y = P^{-1}X \\implies Y' = DY$"] },
          { title: { fr: "Solutions", en: "Solutions" }, color: "#38bdf8", nodes: ["$X(t)=\\sum c_i e^{\\lambda_i t} V_i$"] },
          { title: { fr: "Stabilité", en: "Stability" }, color: "#ec4899", nodes: ["$\\forall i, \\text{Re}(\\lambda_i) < 0$"] },
          { title: { fr: "Compagnon", en: "Companion" }, color: "#22c55e", nodes: [{ fr: "EDO ordre $n \\to$ système $n\\times n$", en: "Order-$n$ ODE $\\to n\\times n$ system" }] }
        ]
      }
    },
    "psi-series-entieres": {
      flashcards: [
        { q: { fr: "Somme $\\sum_{n=1}^{+\\infty} n x^{n-1}$ pour $|x| < 1$ ?", en: "Sum $\\sum_{n\\ge 1} n x^{n-1}$?" }, a: { fr: "$\\frac{1}{(1 - x)^2}$.", en: "$\\frac{1}{(1-x)^2}$." } },
        { q: { fr: "Rayon de convergence de la série dérivée $\\sum n a_n z^{n-1}$ ?", en: "Radius of derived power series?" }, a: { fr: "Exactement le **même rayon $R$** que $\\sum a_n z^n$ !", en: "Exact **same radius $R$**!" } }
      ],
      mcqs: [
        { q: { fr: "$\\sum_{n=1}^{+\\infty} \\frac{n}{2^n} =$", en: "$\\sum_{n=1}^\\infty n/2^n =$" }, options: ["$1$", "$2$", "$4$", "$1/2$"], correct: 1, exp: { fr: "$\\frac{1/2}{(1-1/2)^2} = 2$.", en: "$2$." } },
        { q: { fr: "Rayon de $\\sum n^2 z^n$ :", en: "Radius of $\\sum n^2 z^n$:" }, options: ["$0$", "$1$", "$2$", "$+\\infty$"], correct: 1, exp: { fr: "$R = 1$.", en: "$1$." } }
      ],
      mindmap: {
        center: { fr: "Séries & Intégrales (PSI)", en: "Series & Integrals (PSI)" },
        branches: [
          { title: { fr: "Dérivation", en: "Term-by-term" }, color: "#a855f7", nodes: ["Même rayon $R$", "$\\sum n x^{n-1} = (1-x)^{-2}$"] },
          { title: { fr: "Exponentielle", en: "Exponential" }, color: "#38bdf8", nodes: ["$\\sum x^n/n! = e^x$ ($R=+\\infty$)"] },
          { title: { fr: "Impropres", en: "Improper" }, color: "#ec4899", nodes: ["$\\int_0^\\infty e^{-\\lambda t}dt=1/\\lambda$"] },
          { title: { fr: "Riemann", en: "Riemann" }, color: "#22c55e", nodes: ["$+\\infty: \\alpha>1$ · $0^+: \\alpha<1$"] }
        ]
      }
    },
    "psi-isometries": {
      flashcards: [
        { q: { fr: "Trace d'une rotation 3D d'angle $\\theta$ ?", en: "Trace of a 3D rotation by $\\theta$?" }, a: { fr: "$\\text{Tr}(R) = 1 + 2\\cos(\\theta)$.", en: "$1 + 2\\cos\\theta$." } },
        { q: { fr: "Caractérisation d'une matrice orthogonale $P \\in O_n(\\mathbb{R})$ ?", en: "Orthogonal matrix condition?" }, a: { fr: "$P^T P = I_n$ ($P^{-1} = P^T$), colonnes formant une BON.", en: "$P^T P = I_n$, orthonormal columns." } }
      ],
      mcqs: [
        { q: { fr: "Trace d'une rotation 3D d'angle $\\frac{\\pi}{2}$ :", en: "Trace of a $\\pi/2$ 3D rotation:" }, options: ["$0$", "$1$", "$2$", "$3$"], correct: 1, exp: { fr: "$1 + 2\\cos(\\pi/2) = 1$.", en: "$1$." } },
        { q: { fr: "Pour $P \\in SO_3(\\mathbb{R})$, $\\det(P) =$", en: "For $P \\in SO_3(\\mathbb{R})$, $\\det(P) =$" }, options: ["$-1$", "$0$", "$1$", "$3$"], correct: 2, exp: { fr: "Isométrie directe : $\\det = +1$.", en: "$+1$." } }
      ],
      mindmap: {
        center: { fr: "Isométries & $O_n(\\mathbb{R})$", en: "Isometries & $O_n(\\mathbb{R})$" },
        branches: [
          { title: { fr: "Orthogonales", en: "Orthogonal" }, color: "#a855f7", nodes: ["$P^T P = I_n$", "$\\|Px\\| = \\|x\\|$"] },
          { title: { fr: "Rotations 3D", en: "3D Rotations" }, color: "#38bdf8", nodes: ["$\\det R = +1$", "$\\text{Tr}(R) = 1 + 2\\cos\\theta$"] },
          { title: { fr: "Réflexions", en: "Reflections" }, color: "#ec4899", nodes: ["$\\det = -1$, $s^2 = I$"] },
          { title: { fr: "Spectre", en: "Spectrum" }, color: "#22c55e", nodes: ["$|\\lambda| = 1$ dans $\\mathbb{C}$"] }
        ]
      }
    }
  };

  // Bespoke flagship Rédaction DS / Concours models (every other chapter auto-generates a rigorous DS rédaction from its step-by-step example + chapter theorems!)
  const REDACTIONS = {
    "2nde-ensembles": {
      title: { fr: "Exercice type DS — Résolution avec valeur absolue & intervalle", en: "Exam Problem — Absolute Value & Intervals" },
      statement: { fr: "Déterminer l'ensemble des réels $x$ vérifiant à la fois $|x - 3| \\le 4$ et $x > 1$. Donner le résultat sous forme d'intervalle.", en: "Find all real numbers $x$ satisfying both $|x - 3| \\le 4$ and $x > 1$ as an interval." },
      lines: [
        { text: { fr: "**1. Traduction de la première condition :**\nSoit $x \\in \\mathbb{R}$. Par définition géométrique de la valeur absolue, $|x - 3|$ représente la distance entre $x$ et $3$.\nAinsi : $$|x - 3| \\le 4 \\iff 3 - 4 \\le x \\le 3 + 4 \\iff x \\in [-1 ; 7].$$", en: "**1. First condition:**\nLet $x \\in \\mathbb{R}$. Since $|x - 3|$ is the distance from $x$ to $3$: $|x - 3| \\le 4 \\iff x \\in [-1 ; 7]$." }, note: { fr: "Toujours introduire la variable (« Soit $x \\in \\mathbb{R}$ ») et utiliser des équivalences ($\\iff$).", en: "Always introduce the variable and chain equivalences ($\\iff$)." } },
        { text: { fr: "**2. Prise en compte des deux conditions simultanées :**\nOn cherche l'intersection des deux ensembles : $x \\in [-1 ; 7] \\cap ]1 ; +\\infty[$.", en: "**2. Intersecting both conditions:**\nWe seek $x \\in [-1 ; 7] \\cap ]1 ; +\\infty[$." }, note: { fr: "Le mot « à la fois » se traduit rigoureusement par le symbole d'intersection $\\cap$.", en: "\"Both\" translates rigorously to intersection $\\cap$." } },
        { text: { fr: "**3. Conclusion :**\nComme $-1 < 1 < 7$, l'ensemble des solutions est $S = ]1 ; 7]$.", en: "**3. Conclusion:**\nSince $-1 < 1 < 7$, the solution set is $S = ]1 ; 7]$." }, note: { fr: "Vérifie les crochets : $1$ est exclu ($>$ strict) et $7$ est inclus ($\\le$).", en: "Check brackets carefully: $1$ is excluded, $7$ is included." } }
      ]
    },
    "1ere-second-degre": {
      title: { fr: "Exercice type DS — Étude du signe et résolution d'une inéquation du 2nd degré", en: "Exam Problem — Quadratic Inequality" },
      statement: { fr: "Résoudre dans $\\mathbb{R}$ l'inéquation $2x^2 - 3x - 5 \\le 0$.", en: "Solve $2x^2 - 3x - 5 \\le 0$ in $\\mathbb{R}$." },
      lines: [
        { text: { fr: "**1. Identification du polynôme et calcul du discriminant :**\nPosons $P(x) = 2x^2 - 3x - 5$. Il s'agit d'un polynôme du second degré de coefficients $a = 2$, $b = -3$ et $c = -5$.\nSon discriminant vaut : $$\\Delta = b^2 - 4ac = (-3)^2 - 4 \\times 2 \\times (-5) = 9 + 40 = 49.$$", en: "**1. Discriminant:** Set $P(x) = 2x^2 - 3x - 5$ ($a=2, b=-3, c=-5$). $\\Delta = 9 + 40 = 49$." }, note: { fr: "Nomme la fonction ($P(x)$) et précise explicitement $a, b, c$ avant de calculer $\\Delta$.", en: "Name $P(x)$ and explicitly state $a, b, c$." } },
        { text: { fr: "**2. Calcul des racines :**\nComme $\\Delta = 49 > 0$, $P$ admet deux racines réelles distinctes :\n$$x_1 = \\frac{3 - \\sqrt{49}}{4} = -1 \\quad \\text{et} \\quad x_2 = \\frac{3 + \\sqrt{49}}{4} = \\frac{5}{2}.$$", en: "**2. Roots:** Since $\\Delta > 0$, $x_1 = -1$ and $x_2 = 5/2$." }, note: { fr: "Précise toujours « Comme $\\Delta > 0$ » pour justifier l'existence des deux racines.", en: "Always justify existence by writing \"Since $\\Delta > 0$\"." } },
        { text: { fr: "**3. Signe et conclusion :**\nOr le coefficient dominant est $a = 2 > 0$, donc $P(x)$ est négatif ou nul **entre ses racines**.\n**Conclusion :** $S = \\left[-1 ; \\frac{5}{2}\\right]$.", en: "**3. Sign & Conclusion:** Since $a = 2 > 0$, $P(x) \\le 0$ between its roots: $S = [-1 ; 5/2]$." }, note: { fr: "Mentionne explicitement le signe de $a$ pour justifier le tableau de signes !", en: "Explicitly state the sign of $a$ to justify the sign chart!" } }
      ]
    },
    "1ere-derivation": {
      title: { fr: "Exercice type DS — Variations et extremums d'une fonction polynôme", en: "Exam Problem — Monotonicity via Derivative" },
      statement: { fr: "Étudier les variations de $f(x) = x^3 - 3x + 2$ sur $\\mathbb{R}$ et préciser ses extremums locaux.", en: "Study the monotonicity and local extrema of $f(x) = x^3 - 3x + 2$ on $\\mathbb{R}$." },
      lines: [
        { text: { fr: "**1. Dérivabilité et calcul de $f'$ :**\nLa fonction $f$ est une fonction polynôme : elle est donc dérivable sur $\\mathbb{R}$. Pour tout $x \\in \\mathbb{R}$ :\n$$f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x - 1)(x + 1).$$", en: "**1. Differentiability & derivative:** $f$ is polynomial, hence differentiable on $\\mathbb{R}$, with $f'(x) = 3(x-1)(x+1)$." }, note: { fr: "Ne saute JAMAIS la phrase de justification de dérivabilité avant de dériver !", en: "Never skip stating WHY $f$ is differentiable before computing $f'$!" } },
        { text: { fr: "**2. Signe de $f'(x)$ :**\n$f'$ est un trinôme du second degré de racines $-1$ et $1$ avec $a = 3 > 0$.\nDonc $f'(x) \\ge 0$ sur $]-\\infty ; -1] \\cup [1 ; +\\infty[$ et $f'(x) \\le 0$ sur $[-1 ; 1]$.", en: "**2. Sign of $f'$:** $f' \\ge 0$ outside $[-1;1]$ and $f' \\le 0$ on $[-1;1]$." }, note: { fr: "Factorise toujours $f'(x)$ : cela rend l'étude du signe immédiate et propre.", en: "Always factor $f'(x)$ first." } },
        { text: { fr: "**3. Conclusion et extremums :**\nPar lien entre signe de la dérivée et variations, $f$ est croissante sur $]-\\infty ; -1]$ et $[1 ; +\\infty[$, et décroissante sur $[-1 ; 1]$.\nElle admet un maximum local $f(-1) = 4$ en $-1$ et un minimum local $f(1) = 0$ en $1$.", en: "**3. Conclusion:** Local max $f(-1)=4$, local min $f(1)=0$." }, note: { fr: "Précise la **valeur** de l'extremum ET l'**abscisse** où il est atteint.", en: "State both the extremum value AND the $x$ where it occurs." } }
      ]
    },
    "term-limites-suites": {
      title: { fr: "Exercice type Bac / DS — Raisonnement par récurrence rédigé", en: "Bac Exam Model — Proof by Induction" },
      statement: { fr: "Soit $(u_n)$ définie par $u_0 = 5$ et $u_{n+1} = 0{,}5 u_n + 4$. Montrer par récurrence que $\\forall n \\in \\mathbb{N},\\; u_n \\le 8$.", en: "Given $u_0 = 5$ and $u_{n+1} = 0.5 u_n + 4$, prove by induction that $\\forall n \\in \\mathbb{N},\\; u_n \\le 8$." },
      lines: [
        { text: { fr: "**1. Énoncé de la propriété :**\nPour tout $n \\in \\mathbb{N}$, notons $\\mathcal{P}(n)$ la propriété : « $u_n \\le 8$ ».", en: "**1. Property statement:** For $n \\in \\mathbb{N}$, let $\\mathcal{P}(n)$ be \"$u_n \\le 8$\"." }, note: { fr: "Toujours nommer clairement $\\mathcal{P}(n)$ SANS le quantificateur « $\\forall n$ » à l'intérieur !", en: "Never put \"$\\forall n$\" inside the definition of $\\mathcal{P}(n)$!" } },
        { text: { fr: "**2. Initialisation ($n = 0$) :**\nOn a $u_0 = 5 \\le 8$, donc $\\mathcal{P}(0)$ est vraie.", en: "**2. Base case ($n = 0$):** $u_0 = 5 \\le 8$, so $\\mathcal{P}(0)$ holds." }, note: { fr: "Vérification explicite au premier rang $n_0 = 0$.", en: "Explicit check at $n_0 = 0$." } },
        { text: { fr: "**3. Hérédité :**\nSoit $k \\in \\mathbb{N}$ fixé. Supposons $\\mathcal{P}(k)$ vraie (HR : $u_k \\le 8$) et montrons $\\mathcal{P}(k+1)$.\nComme $0{,}5 > 0$, on multiplie l'inégalité par $0{,}5$ : $0{,}5 u_k \\le 4$.\nEn ajoutant $4$ : $0{,}5 u_k + 4 \\le 8$, soit $u_{k+1} \\le 8$. Ainsi $\\mathcal{P}(k+1)$ est vraie.", en: "**3. Inductive step:** Fix $k \\in \\mathbb{N}$ and assume $u_k \\le 8$. Then $0.5 u_k + 4 \\le 4 + 4 = 8$, i.e. $u_{k+1} \\le 8$." }, note: { fr: "Fixe un entier $k$ (« Soit $k \\in \\mathbb{N}$ fixé ») et justifie le sens de chaque inégalité.", en: "Fix $k \\in \\mathbb{N}$ and justify every inequality step." } },
        { text: { fr: "**4. Conclusion :**\nPar le principe de récurrence, pour tout $n \\in \\mathbb{N}$, $u_n \\le 8$.", en: "**4. Conclusion:** By mathematical induction, $\\forall n \\in \\mathbb{N},\\; u_n \\le 8$." }, note: { fr: "Phrase de conclusion obligatoire citant le principe de récurrence.", en: "Always end with the explicit induction conclusion." } }
      ]
    },
    "mpsi-dl": {
      title: { fr: "Exercice type DS Prépa (MPSI) — Limite & équivalent par DL", en: "CPGE Exam Model (MPSI) — Limit via Taylor Expansion" },
      statement: { fr: "Déterminer un équivalent simple en $0$ puis la limite de $f(x) = \\frac{\\ln(1+x) - \\sin(x)}{x^2}$.", en: "Find a simple equivalent at $0$ and the limit of $f(x) = \\frac{\\ln(1+x) - \\sin x}{x^2}$." },
      lines: [
        { text: { fr: "**1. Choix de l'ordre et DL usuels en $0$ :**\nLe dénominateur étant $x^2$, effectuons un développement limité du numérateur à l'ordre $2$ au voisinage de $0$ :\n$$\\ln(1+x) = x - \\frac{x^2}{2} + o(x^2) \\quad \\text{et} \\quad \\sin(x) = x + o(x^2).$$", en: "**1. Order-2 DLs at $0$:** $\\ln(1+x) = x - x^2/2 + o(x^2)$ and $\\sin x = x + o(x^2)$." }, note: { fr: "Précise toujours « au voisinage de $0$ » et écris les DEUX DL au même ordre ($o(x^2)$).", en: "Always specify \"near $0$\" and match the $o(x^2)$ order!" } },
        { text: { fr: "**2. Différence et division par $x^2$ :**\nPar somme de DL de même ordre :\n$$\\ln(1+x) - \\sin(x) = -\\frac{x^2}{2} + o(x^2).$$\nAinsi, pour $x \\neq 0$ voisin de $0$ : $f(x) = -\\frac{1}{2} + o(1)$.", en: "**2. Subtract & divide:** $\\ln(1+x) - \\sin x = -x^2/2 + o(x^2)$, so $f(x) = -1/2 + o(1)$." }, note: { fr: "Ne divise jamais par $x^2$ sans préciser $x \\neq 0$, et réduis bien $o(x^2)/x^2 = o(1)$.", en: "State $x \\neq 0$ and simplify $o(x^2)/x^2 = o(1)$." } },
        { text: { fr: "**3. Conclusion :**\nOn en déduit que $f(x) \\underset{x\\to 0}{\\sim} -\\frac{1}{2}$ et donc $\\lim_{x \\to 0} f(x) = -\\frac{1}{2}$.", en: "**3. Conclusion:** $f(x) \\sim -1/2$ as $x \\to 0$, so the limit is $-1/2$." }, note: { fr: "Notation propre de l'équivalent avec le point de limite sous $\\sim$.", en: "Always write the limit point beneath $\\sim$." } }
      ]
    },
    "mp-reduction": {
      title: { fr: "Exercice type Concours (MP) — Rédaction d'une diagonalisation", en: "Concours Model (MP) — Rigorous Diagonalization" },
      statement: { fr: "Montrer que $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix} \\in \\mathcal{M}_2(\\mathbb{R})$ est diagonalisable et déterminer une matrice $P \\in GL_2(\\mathbb{R})$ telle que $P^{-1} A P$ soit diagonale.", en: "Show $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$ is diagonalizable and find $P \\in GL_2(\\mathbb{R})$ such that $P^{-1}AP$ is diagonal." },
      lines: [
        { text: { fr: "**1. Polynôme caractéristique et spectre :**\nPour tout $\\lambda \\in \\mathbb{R}$, $\\chi_A(\\lambda) = \\det(\\lambda I_2 - A) = \\lambda^2 - \\text{Tr}(A)\\lambda + \\det(A) = \\lambda^2 - 7\\lambda + 10 = (\\lambda - 2)(\\lambda - 5)$.\nAinsi $\\text{Sp}_{\\mathbb{R}}(A) = \\{2 ; 5\\}$.", en: "**1. Characteristic polynomial:** $\\chi_A(\\lambda) = (\\lambda-2)(\\lambda-5)$, so $\\text{Sp}(A)=\\{2,5\\}$." }, note: { fr: "Précise le corps ($\\text{Sp}_{\\mathbb{R}}(A)$) et vérifie $\\text{Tr}=7$, $\\det=10$.", en: "Specify the field and check trace & det." } },
        { text: { fr: "**2. Justification de la diagonalisabilité :**\n$A \\in \\mathcal{M}_2(\\mathbb{R})$ admet $2 = \\dim(\\mathbb{R}^2)$ valeurs propres réelles distinctes : elle est donc **diagonalisable** dans $\\mathcal{M}_2(\\mathbb{R})$.", en: "**2. Diagonalizability:** $2$ distinct real eigenvalues in dim $2 \\implies$ diagonalizable." }, note: { fr: "Argument canonique d'une ligne que tous les jurys attendent !", en: "Classic 1-line proof every grader expects." } },
        { text: { fr: "**3. Recherche des sous-espaces propres :**\n- $X = \\begin{pmatrix} x \\\\ y \\end{pmatrix} \\in E_2(A) \\iff (A - 2I_2)X = 0 \\iff 2x + y = 0 \\iff y = -2x$, d'où $E_2(A) = \\text{Vect}\\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix}$.\n- $X \\in E_5(A) \\iff -x + y = 0 \\iff y = x$, d'où $E_5(A) = \\text{Vect}\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$.", en: "**3. Eigenspaces:** $E_2 = \\text{Span}(1,-2)^T$ and $E_5 = \\text{Span}(1,1)^T$." }, note: { fr: "Vérifie toujours $A V_1 = 2V_1$ et $A V_2 = 5V_2$ au brouillon !", en: "Always verify $AV_i = \\lambda_i V_i$!" } },
        { text: { fr: "**4. Matrice de passage et conclusion :**\nEn posant $P = \\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}$ (inversible car concaténation de bases de sous-espaces propres en somme directe, $\\det P = 3 \\neq 0$), on obtient $P^{-1} A P = \\begin{pmatrix} 2 & 0 \\\\ 0 & 5 \\end{pmatrix}$.", en: "**4. Conclusion:** With $P = \\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix} \\in GL_2(\\mathbb{R})$, $P^{-1}AP = \\text{diag}(2,5)$." }, note: { fr: "Respecte l'ordre cohérent entre les colonnes de $P$ et la diagonale de $D$ !", en: "Keep column order of $P$ matching the diagonal order of $D$!" } }
      ]
    }
  };

  // Auto-generate structured Fiche de révision and rigorous Rédaction DS for ANY chapter cleanly
  function buildFiche(chapter) {
    const rev = window.RevisionAPI.getChapterRevision(chapter.id);
    const formulas = chapter.sections.map((s) => s.formula).filter(Boolean);
    const tips = chapter.sections.map((s) => s.tip).filter(Boolean);
    const keyPoints = (rev.flashcards || []).slice(0, 4).map((fc) => ({
      title: fc.q,
      body: fc.a
    }));
    return {
      title: chapter.title,
      yearShort: chapter.yearShort,
      themeName: chapter.themeName,
      keyPoints,
      formulas,
      tips,
      mindmapBranches: (rev.mindmap && rev.mindmap.branches) || []
    };
  }

  function buildRedaction(chapter) {
    if (REDACTIONS[chapter.id]) return REDACTIONS[chapter.id];
    // Derive a clean, rigorous DS rédaction model directly from the chapter's first step-by-step worked example
    const sec = chapter.sections[0];
    const ex = sec && sec.example;
    if (ex && ex.steps) {
      const lines = ex.steps.map((st, idx) => ({
        text: {
          fr: `**Étape ${idx + 1} — ${st.title.fr} :**\n${st.detail.fr}`,
          en: `**Step ${idx + 1} — ${st.title.en}:**\n${st.detail.en}`
        },
        note: {
          fr: idx === 0
            ? "Toujours énoncer les hypothèses et la méthode/théorème utilisé avant de calculer."
            : "Enchaîne logiquement avec « Or », « Donc », « Ainsi » et justifie chaque étape.",
          en: idx === 0
            ? "Always state hypotheses and the theorem/method before computing."
            : "Connect steps logically and justify every transition."
        }
      }));
      if (ex.conclusion) {
        lines.push({
          text: {
            fr: `**Conclusion :**\n${ex.conclusion.fr}`,
            en: `**Conclusion:**\n${ex.conclusion.en}`
          },
          note: {
            fr: "Encadre ou mets clairement en évidence la réponse finale en répondant exactement à la question posée.",
            en: "Clearly highlight the final answer matching the exact prompt."
          }
        });
      }
      return {
        title: {
          fr: `Rédaction attendue en DS — ${chapter.title.fr}`,
          en: `Model Exam Write-Up — ${chapter.title.en}`
        },
        statement: ex.problem,
        lines
      };
    }
    return REDACTIONS["2nde-ensembles"];
  }

  // Auto-generate Flashcards, MCQs & Mind Map for extended chapters not hardcoded in revision-data.js / PREPA_REV
  const autoRevCache = {};
  function buildAutoRevision(chapter) {
    if (autoRevCache[chapter.id]) return autoRevCache[chapter.id];
    const sec = chapter.sections[0];
    const exs = (sec && sec.exercises) || [];
    const flashcards = [
      {
        q: { fr: `Quelle est la formule ou propriété centrale du chapitre « ${chapter.title.fr} » ?`, en: `Core theorem/formula of "${chapter.title.en}"?` },
        a: { fr: (sec && sec.formula) || chapter.subtitle.fr, en: (sec && sec.formula) || chapter.subtitle.en }
      },
      {
        q: { fr: "Quel est le piège classique ou réflexe clé à retenir en DS / colle ?", en: "Key exam reflex or pitfall to remember?" },
        a: (sec && sec.tip) || chapter.subtitle
      },
      ...exs.slice(0, 3).map((e) => ({
        q: e.question,
        a: { fr: `**Réponse :** ${e.solution.fr} — *Méthode :* ${e.hint.fr}`, en: `**Answer:** ${e.solution.en} — *Hint:* ${e.hint.en}` }
      }))
    ];

    const mcqs = exs.slice(0, 4).map((e, idx) => {
      const correctAns = e.answers[0];
      const num = parseFloat(String(correctAns).replace(",", "."));
      if (!isNaN(num) && /^-?\d+([.,]\d+)?$/.test(String(correctAns).trim())) {
        const d1 = num === 0 ? 1 : Number((num * 2).toPrecision(3));
        const d2 = num === 0 ? -1 : Number((num + (num >= 0 ? 1 : -1)).toPrecision(3));
        const d3 = num === 0 ? 2 : Number((-num).toPrecision(3));
        const uniq = [String(correctAns).replace(",", ".")];
        for (const cand of [String(d1), String(d2), String(d3), String(num + 2), String(num + 3)]) {
          if (!uniq.includes(cand) && uniq.length < 4) uniq.push(cand);
        }
        const raw = uniq.map((v) => `$${v}$`);
        const pos = idx % 4;
        const opts = raw.slice();
        const tmp = opts[0];
        opts[0] = opts[pos];
        opts[pos] = tmp;
        return { q: e.question, options: opts, correct: pos, exp: e.hint };
      }
      return {
        q: e.question,
        options: [`$${correctAns}$`, "$0$", "$1$", "$-1$"],
        correct: 0,
        exp: e.hint
      };
    });

    const mindmap = {
      center: chapter.title,
      branches: [
        { title: { fr: "Notions clés", en: "Core Concepts" }, color: "#a855f7", nodes: [chapter.subtitle] },
        { title: { fr: "Formules & Théorèmes", en: "Formulas & Theorems" }, color: "#38bdf8", nodes: [sec && sec.formula ? sec.formula.replace(/\$\$/g, "$") : chapter.title] },
        { title: { fr: "Réflexe DS / Khôlle", en: "Exam Reflex" }, color: "#22c55e", nodes: [(sec && sec.tip) || chapter.subtitle] }
      ]
    };

    autoRevCache[chapter.id] = { flashcards, mcqs, mindmap };
    return autoRevCache[chapter.id];
  }

  // Patch window.RevisionAPI to support Prépa & extended chapters + getFiche + getRedaction
  const origGetChapterRevision = window.RevisionAPI.getChapterRevision;
  const origGetYearFlashcards = window.RevisionAPI.getYearFlashcards;
  const origGetYearMCQs = window.RevisionAPI.getYearMCQs;
  const defaultFallbackRef = origGetChapterRevision("2nde-ensembles");

  window.RevisionAPI.getChapterRevision = function(chapterId) {
    if (PREPA_REV[chapterId]) return PREPA_REV[chapterId];
    const orig = origGetChapterRevision(chapterId);
    if (chapterId === "2nde-ensembles" || orig !== defaultFallbackRef) return orig;
    const ch = window.CurriculumAPI.getChapter(chapterId);
    return buildAutoRevision(ch);
  };

  window.RevisionAPI.getYearFlashcards = function(yearId) {
    const chapters = window.CurriculumAPI.getAllChapters().filter((c) => c.yearId === yearId);
    const out = [];
    for (const ch of chapters) {
      const d = window.RevisionAPI.getChapterRevision(ch.id);
      if (!d || !d.flashcards) continue;
      for (const fc of d.flashcards) {
        out.push(Object.assign({}, fc, { chapterTitle: ch.title, chapterId: ch.id }));
      }
    }
    return out.length ? out : origGetYearFlashcards(yearId);
  };

  window.RevisionAPI.getYearMCQs = function(yearId) {
    const chapters = window.CurriculumAPI.getAllChapters().filter((c) => c.yearId === yearId);
    const out = [];
    for (const ch of chapters) {
      const d = window.RevisionAPI.getChapterRevision(ch.id);
      if (!d || !d.mcqs) continue;
      for (const m of d.mcqs) {
        out.push(Object.assign({}, m, { chapterTitle: ch.title, chapterId: ch.id }));
      }
    }
    return out.length ? out : origGetYearMCQs(yearId);
  };

  window.RevisionAPI.getChapterFiche = function(chapterId) {
    return buildFiche(window.CurriculumAPI.getChapter(chapterId));
  };

  window.RevisionAPI.getChapterRedaction = function(chapterId) {
    return buildRedaction(window.CurriculumAPI.getChapter(chapterId));
  };
})();
