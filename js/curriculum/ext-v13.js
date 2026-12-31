// AetherMaths v1.3 Extension — 18 additional chapters (8 Lycée -> 40 Lycée total; 2 per Prépa track -> 12 per track = 100 chapters total!)
window.CurriculumExt_V13 = [
  // ======================= LYCÉE (+8 chapitres) =======================
  {
    yearId: "seconde",
    themeId: "2nde-geometry",
    chapter: {
      id: "2nde-geo-plane",
      title: { fr: "Géométrie plane, Pythagore, Thalès et trigonométrie", en: "Plane Geometry, Pythagoras, Thales & Trigonometry" },
      subtitle: { fr: "Projeté orthogonal, triangles semblables, $\\cos, \\sin, \\tan$ et relations métriques", en: "Orthogonal projection, similar triangles & right-triangle trigonometry" },
      sections: [
        {
          title: { fr: "1. Projeté orthogonal, Pythagore, Thalès et trigonométrie", en: "1. Projection, Pythagoras, Thales & Trigonometry" },
          content: {
            fr: "**Projeté orthogonal et distance :**\nLe projeté orthogonal $H$ d'un point $M$ sur une droite $(d)$ est le point de $(d)$ le plus proche de $M$ : $MH$ est la distance de $M$ à $(d)$.\n\n**Trigonométrie dans le triangle rectangle (SOH-CAH-TOA) :**\nPour un angle aigu $\\alpha$ : $\\cos\\alpha = \\frac{\\text{Adj}}{\\text{Hyp}}$, $\\sin\\alpha = \\frac{\\text{Opp}}{\\text{Hyp}}$, $\\tan\\alpha = \\frac{\\text{Opp}}{\\text{Adj}} = \\frac{\\sin\\alpha}{\\cos\\alpha}$ et **$\\cos^2\\alpha + \\sin^2\\alpha = 1$**.\n\n**Triangles semblables et Thalès :**\nSi deux triangles ont les mêmes angles, leurs côtés homologues sont proportionnels (rapport $k$, aires multipliées par $k^2$).",
            en: "**Projection & Distance:** The orthogonal projection $H$ of $M$ onto $(d)$ minimizes distance. **Trigonometry:** $\\cos^2\\alpha + \\sin^2\\alpha = 1$, $\\tan\\alpha = \\sin\\alpha/\\cos\\alpha$. **Similar triangles:** side ratio $k$ scales area by $k^2$."
          },
          tip: { fr: "Quand les longueurs sont multipliées par $k$, les **aires** sont multipliées par $k^2$ et les **volumes** par $k^3$ !", en: "Scaling lengths by $k$ scales areas by $k^2$ and volumes by $k^3$!" },
          formula: "$$AB^2 + AC^2 = BC^2 \\quad ; \\quad \\cos^2\\alpha + \\sin^2\\alpha = 1 \\quad ; \\quad \\mathcal{A}' = k^2 \\mathcal{A}$$",
          example: {
            problem: { fr: "Un triangle rectangle a des côtés de l'angle droit $a = 6$ et $b = 8$. Calculer l'hypoténuse $c$, puis $\\cos\\alpha$ (adjacent $a$) et l'aire d'un triangle semblable agrandi d'un rapport $k = 3$.", en: "Right triangle with legs $6$ and $8$. Find hypotenuse $c$, $\\cos\\alpha$, and area scaled by $k=3$." },
            steps: [
              { title: { fr: "Théorème de Pythagore", en: "Pythagoras" }, detail: { fr: "$c = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$.", en: "$c = 10$." } },
              { title: { fr: "Cosinus et aire agrandie", en: "Cosine and scaled area" }, detail: { fr: "$\\cos\\alpha = \\frac{6}{10} = 0{,}6$. L'aire initiale vaut $\\frac{6 \\times 8}{2} = 24$, donc agrandie par $k=3$ : $3^2 \\times 24 = 216$.", en: "$\\cos\\alpha = 0.6$, scaled area $= 9 \\times 24 = 216$." } }
            ],
            conclusion: { fr: "$c = 10$, $\\cos\\alpha = 0{,}6$ et aire agrandie $= 216$.", en: "$c = 10$, $\\cos\\alpha = 0.6$, scaled area $= 216$." }
          },
          exercises: [
            { question: { fr: "Hypoténuse d'un triangle rectangle de côtés $3$ et $4$ ?", en: "Hypotenuse for legs $3$ and $4$?" }, answers: ["5"], hint: { fr: "$\\sqrt{9+16}$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Hypoténuse d'un triangle rectangle de côtés $5$ et $12$ ?", en: "Hypotenuse for legs $5$ and $12$?" }, answers: ["13"], hint: { fr: "$\\sqrt{25+144}$.", en: "$13$." }, solution: { fr: "$13$.", en: "$13$." } },
            { question: { fr: "Si $\\cos\\alpha = 0{,}6$ ($\\alpha$ aigu), calculer $\\sin\\alpha$.", en: "If $\\cos\\alpha = 0.6$ (acute), find $\\sin\\alpha$." }, answers: ["0.8", "4/5"], hint: { fr: "$\\sqrt{1 - 0{,}36}$.", en: "$0.8$." }, solution: { fr: "$0{,}8$.", en: "$0.8$." } },
            { question: { fr: "Dans un triangle rectangle, $\\text{Opp} = 6$ et $\\text{Adj} = 4$. Calculer $\\tan\\alpha$.", en: "Find $\\tan\\alpha$ if Opp$=6$, Adj$=4$." }, answers: ["1.5", "3/2"], hint: { fr: "$6 / 4$.", en: "$1.5$." }, solution: { fr: "$1{,}5$.", en: "$1.5$." } },
            { question: { fr: "Thalès : $AM/AB = AN/AC$ avec $AM = 3, AB = 9, AC = 15$. Calculer $AN$.", en: "Thales: $AM/AB = AN/AC$ with $AM=3, AB=9, AC=15$. Find $AN$." }, answers: ["5"], hint: { fr: "$15 / 3$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Un triangle a pour aire $10\\text{ cm}^2$. Aire d'un triangle semblable de rapport $k = 2$ ?", en: "Area of a triangle scaled by $k=2$ from $10\\text{ cm}^2$?" }, answers: ["40"], hint: { fr: "$10 \\times 2^2$.", en: "$40$." }, solution: { fr: "$40$.", en: "$40$." } },
            { question: { fr: "Valeur de $\\cos^2(27^\\circ) + \\sin^2(27^\\circ)$ ?", en: "Value of $\\cos^2(27^\\circ) + \\sin^2(27^\\circ)$?" }, answers: ["1"], hint: { fr: "Identité fondamentale.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Hauteur $h$ d'un triangle équilatéral de côté $a = 4$ (donner $h^2$) ?", en: "Square of height $h^2$ of an equilateral triangle of side $4$?" }, answers: ["12"], hint: { fr: "$4^2 - 2^2$.", en: "$12$." }, solution: { fr: "$12$ ($h = 2\\sqrt{3}$).", en: "$12$." } },
            { question: { fr: "Côté adjacent dans un triangle rectangle d'hypoténuse $20$ avec $\\cos\\alpha = 0{,}75$ ?", en: "Adjacent leg for hypotenuse $20$ and $\\cos\\alpha = 0.75$?" }, answers: ["15"], hint: { fr: "$20 \\times 0{,}75$.", en: "$15$." }, solution: { fr: "$15$.", en: "$15$." } },
            { question: { fr: "Si $\\sin\\alpha = 0{,}5$ et $\\text{Hyp} = 18$, longueur du côté opposé ?", en: "Opposite leg for $\\sin\\alpha=0.5$ and hypotenuse $18$?" }, answers: ["9"], hint: { fr: "$18 \\times 0{,}5$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Hypoténuse de côtés $8$ et $15$ ?", en: "Hypotenuse for legs $8$ and $15$?" }, answers: ["17"], hint: { fr: "$\\sqrt{64+225}$.", en: "$17$." }, solution: { fr: "$17$.", en: "$17$." } },
        { question: { fr: "Si $\\sin\\alpha = 0{,}6$ ($\\alpha$ aigu), calculer $\\cos\\alpha$.", en: "If $\\sin\\alpha=0.6$, find $\\cos\\alpha$." }, answers: ["0.8", "4/5"], hint: { fr: "$0{,}8$.", en: "$0.8$." }, solution: { fr: "$0{,}8$.", en: "$0.8$." } },
        { question: { fr: "Aire d'un triangle de $6\\text{ cm}^2$ agrandi d'un rapport $k = 3$ ?", en: "Area of $6\\text{ cm}^2$ scaled by $k=3$?" }, answers: ["54"], hint: { fr: "$6 \\times 9$.", en: "$54$." }, solution: { fr: "$54$.", en: "$54$." } },
        { question: { fr: "Thalès : $AM = 4, AB = 12, BC = 9$. Calculer $MN$.", en: "Thales: $AM=4, AB=12, BC=9$. Find $MN$." }, answers: ["3"], hint: { fr: "$9 / 3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
        { question: { fr: "$\\tan(45^\\circ)$ ?", en: "$\\tan(45^\\circ)$?" }, answers: ["1"], hint: { fr: "$1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
      ]
    }
  },
  {
    yearId: "seconde",
    themeId: "2nde-analysis",
    chapter: {
      id: "2nde-variations-signes",
      title: { fr: "Variations, extremums et tableaux de signes", en: "Monotonicity, Extrema & Sign Charts" },
      subtitle: { fr: "Croissance/décroissance, maximum/minimum, signe de $ax + b$ et inéquations produits/quotients", en: "Increasing/decreasing functions, sign of $ax+b$ & product/quotient inequalities" },
      sections: [
        {
          title: { fr: "1. Sens de variation, extremums et tableaux de signes", en: "1. Monotonicity, Extrema & Sign Tables" },
          content: {
            fr: "**Sens de variation sur un intervalle $I$ :**\n- $f$ est **croissante** sur $I$ si $a < b \\implies f(a) \\le f(b)$ (l'ordre est conservé).\n- $f$ est **décroissante** sur $I$ si $a < b \\implies f(a) \\ge f(b)$ (l'ordre est inversé).\n\n**Signe d'une fonction affine $ax + b$ ($a \\neq 0$) :**\nElle s'annule en $x_0 = -\\frac{b}{a}$ et prend le **signe de $a$ à droite de $x_0$** (et le signe opposé à gauche). Pour résoudre une inéquation produit $(ax+b)(cx+d) \\ge 0$ ou quotient $\\frac{ax+b}{cx+d} \\le 0$, on dresse un **tableau de signes** (avec double barre sur toute valeur interdite !).",
            en: "**Monotonicity:** Increasing preserves order, decreasing reverses order. **Sign of $ax+b$:** vanishes at $-b/a$, matches sign of $a$ to the right. Solve product/quotient inequalities via sign tables (mark excluded denominators!)."
          },
          tip: { fr: "Pour une inéquation quotient $\\frac{A(x)}{B(x)} \\ge 0$, n'oublie jamais d'exclure les zéros du dénominateur $B(x) = 0$ (double barre dans le tableau de signes) !", en: "Never include denominator roots in quotient inequality solutions!" },
          formula: "$$ax + b = 0 \\iff x_0 = -\\frac{b}{a} \\quad ; \\quad \\text{signe de } a \\text{ pour } x > x_0$$",
          example: {
            problem: { fr: "Résoudre $(2x - 6)(-x + 5) \\ge 0$ par tableau de signes.", en: "Solve $(2x - 6)(-x + 5) \\ge 0$." },
            steps: [
              { title: { fr: "Trouver les racines de chaque facteur", en: "Find roots" }, detail: { fr: "$2x - 6 = 0 \\iff x = 3$ ($a=2>0$) ; $-x + 5 = 0 \\iff x = 5$ ($a=-1<0$).", en: "Roots are $3$ and $5$." } },
              { title: { fr: "Combiner les signes sur $]-\\infty;3]$, $[3;5]$, $[5;+\\infty[$", en: "Combine signs" }, detail: { fr: "Sur $[3;5]$, les deux facteurs sont $\\ge 0$, donc le produit est $\\ge 0$ ; il est $\\le 0$ à l'extérieur.", en: "Product is $\\ge 0$ on $[3, 5]$." } }
            ],
            conclusion: { fr: "$S = [3 ; 5]$.", en: "$S = [3, 5]$." }
          },
          exercises: [
            { question: { fr: "Pour quelle valeur de $x$ l'expression $3x - 12$ s'annule-t-elle ?", en: "Root of $3x - 12 = 0$?" }, answers: ["4"], hint: { fr: "$12 / 3$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Valeur interdite de l'expression $\\frac{x + 1}{2x - 10}$ ?", en: "Excluded value of $(x+1)/(2x-10)$?" }, answers: ["5"], hint: { fr: "$2x - 10 = 0$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Signe de $-2x + 6$ pour $x = 10$ ? (écrire `1` pour positif, `-1` pour négatif)", en: "Sign of $-2x+6$ at $x=10$ (`1` pos, `-1` neg)?" }, answers: ["-1"], hint: { fr: "$-20 + 6 = -14 < 0$.", en: "$-1$." }, solution: { fr: "Négatif (`-1`).", en: "$-1$." } },
            { question: { fr: "Maximum de $f(x) = -x^2 + 7$ sur $\\mathbb{R}$ ?", en: "Maximum of $f(x) = -x^2 + 7$ on $\\mathbb{R}$?" }, answers: ["7"], hint: { fr: "Atteint en $x = 0$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
            { question: { fr: "Minimum de $g(x) = (x - 3)^2 + 4$ sur $\\mathbb{R}$ ?", en: "Minimum of $(x-3)^2 + 4$?" }, answers: ["4"], hint: { fr: "Atteint en $x = 3$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "En quelle abscisse $x$ ce minimum de $(x - 3)^2 + 4$ est-il atteint ?", en: "At what $x$ is $(x-3)^2 + 4$ minimized?" }, answers: ["3"], hint: { fr: "$x - 3 = 0$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Si $f$ est croissante sur $[0, 10]$ avec $f(0) = -2$ et $f(10) = 15$, quel est son maximum sur $[0, 10]$ ?", en: "Max of increasing $f$ on $[0, 10]$ with $f(0)=-2, f(10)=15$?" }, answers: ["15"], hint: { fr: "$f(10) = 15$.", en: "$15$." }, solution: { fr: "$15$.", en: "$15$." } },
            { question: { fr: "Plus grand entier $x$ vérifiant $(x - 1)(x - 5) \\le 0$ ?", en: "Largest integer $x$ with $(x-1)(x-5) \\le 0$?" }, answers: ["5"], hint: { fr: "$S = [1 ; 5]$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Nombre de solutions entières dans $[0 ; 10]$ de $2x - 7 > 0$ ?", en: "Number of integers in $[0, 10]$ with $2x - 7 > 0$?" }, answers: ["7"], hint: { fr: "$x \\ge 4$ : $4, 5, 6, 7, 8, 9, 10$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
            { question: { fr: "Signe de $(x - 2)(x - 8)$ pour $x = 5$ (`1` ou `-1`) ?", en: "Sign of $(x-2)(x-8)$ at $x=5$ (`1` or `-1`)?" }, answers: ["-1"], hint: { fr: "$3 \\times (-3) = -9 < 0$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Racine de $-4x + 20 = 0$ ?", en: "Root of $-4x + 20 = 0$?" }, answers: ["5"], hint: { fr: "$5$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Valeur interdite de $\\frac{3}{5x + 15}$ ?", en: "Excluded value of $3/(5x+15)$?" }, answers: ["-3"], hint: { fr: "$-3$.", en: "$-3$." }, solution: { fr: "$-3$.", en: "$-3$." } },
        { question: { fr: "Minimum de $2(x + 1)^2 - 9$ ?", en: "Minimum of $2(x+1)^2 - 9$?" }, answers: ["-9"], hint: { fr: "$-9$.", en: "$-9$." }, solution: { fr: "$-9$.", en: "$-9$." } },
        { question: { fr: "Signe de $(x - 1)(x - 4)$ en $x = 6$ (`1` ou `-1`) ?", en: "Sign of $(x-1)(x-4)$ at $x=6$?" }, answers: ["1"], hint: { fr: "$5 \\times 2 > 0$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Maximum de $f$ décroissante sur $[2, 7]$ avec $f(2) = 12$ et $f(7) = 1$ ?", en: "Max of decreasing $f$ on $[2, 7]$ with $f(2)=12, f(7)=1$?" }, answers: ["12"], hint: { fr: "$12$.", en: "$12$." }, solution: { fr: "$12$.", en: "$12$." } }
      ]
    }
  },
  {
    yearId: "premiere",
    themeId: "1ere-geometry",
    chapter: {
      id: "1ere-geometrie-reperee",
      title: { fr: "Géométrie repérée : vecteurs normaux et cercles", en: "Coordinate Geometry: Normal Vectors & Circles" },
      subtitle: { fr: "Équation cartésienne $ax + by + c = 0$, vecteur normal $\\vec{n}(a;b)$ et équation de cercle", en: "Cartesian line equations, normal vector $\\vec{n}(a,b)$ & circle equations" },
      sections: [
        {
          title: { fr: "1. Vecteur normal à une droite et équation d'un cercle", en: "1. Normal Vector to a Line & Circle Equation" },
          content: {
            fr: "**Vecteur normal d'une droite :**\nDans un repère orthonormé, la droite d'équation $ax + by + c = 0$ admet pour **vecteur normal** $\\vec{n}(a ; b)$ (orthogonal à la droite) et pour vecteur directeur $\\vec{u}(-b ; a)$.\n\n**Équation cartésienne d'un cercle :**\nLe cercle de centre $\\Omega(x_0 ; y_0)$ et de rayon $R > 0$ a pour équation :\n$$(x - x_0)^2 + (y - y_0)^2 = R^2.$$\nLe cercle de diamètre $[AB]$ est l'ensemble des points $M$ tels que $\\overrightarrow{MA}\\cdot\\overrightarrow{MB} = 0$.",
            en: "**Normal vector:** Line $ax+by+c=0$ has normal $\\vec{n}(a,b)$. **Circle:** $(x-x_0)^2+(y-y_0)^2 = R^2$, or $\\overrightarrow{MA}\\cdot\\overrightarrow{MB} = 0$ for diameter $[AB]$."
          },
          tip: { fr: "Pour retrouver centre et rayon d'une équation $x^2 + y^2 - 4x + 6y - 3 = 0$, mets sous forme canonique en $x$ et en $y$ : $(x-2)^2 - 4 + (y+3)^2 - 9 - 3 = 0 \\implies R = 4$ !", en: "Complete the square in both $x$ and $y$ to read off the center and radius!" },
          formula: "$$ax + by + c = 0 \\implies \\vec{n}\\begin{pmatrix} a \\\\ b \\end{pmatrix} \\quad ; \\quad (x - x_0)^2 + (y - y_0)^2 = R^2$$",
          example: {
            problem: { fr: "Déterminer le centre $\\Omega$ et le rayon $R$ du cercle d'équation $x^2 + y^2 - 6x + 4y - 12 = 0$.", en: "Find center and radius of $x^2 + y^2 - 6x + 4y - 12 = 0$." },
            steps: [
              { title: { fr: "Compléter les carrés en $x$ et $y$", en: "Complete the squares" }, detail: { fr: "$(x - 3)^2 - 9 + (y + 2)^2 - 4 - 12 = 0$.", en: "$(x-3)^2 + (y+2)^2 - 25 = 0$." } },
              { title: { fr: "Lire centre et rayon", en: "Read center and radius" }, detail: { fr: "$(x - 3)^2 + (y + 2)^2 = 25 = 5^2$, donc $\\Omega(3 ; -2)$ et $R = 5$.", en: "Center $(3, -2)$, $R = 5$." } }
            ],
            conclusion: { fr: "Centre $\\Omega(3 ; -2)$ et rayon $R = 5$.", en: "Center $(3, -2)$ and radius $R = 5$." }
          },
          exercises: [
            { question: { fr: "Rayon $R$ du cercle $(x - 2)^2 + (y + 5)^2 = 36$ ?", en: "Radius of $(x-2)^2 + (y+5)^2 = 36$?" }, answers: ["6"], hint: { fr: "$\\sqrt{36}$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Abscisse $x_0$ du centre du cercle $(x + 4)^2 + (y - 1)^2 = 9$ ?", en: "x-coordinate of center of $(x+4)^2+(y-1)^2=9$?" }, answers: ["-4"], hint: { fr: "$x + 4 = x - (-4)$.", en: "$-4$." }, solution: { fr: "$-4$.", en: "$-4$." } },
            { question: { fr: "Rayon $R$ du cercle $x^2 + y^2 - 2x - 4y - 4 = 0$ ?", en: "Radius of $x^2 + y^2 - 2x - 4y - 4 = 0$?" }, answers: ["3"], hint: { fr: "$(x-1)^2+(y-2)^2 = 1 + 4 + 4 = 9$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Rayon d'un cercle de diamètre $[AB]$ avec $A(0;0)$ et $B(6;8)$ ?", en: "Radius of circle with diameter $A(0,0), B(6,8)$?" }, answers: ["5"], hint: { fr: "$AB = 10$, donc $R = 5$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Pour la droite $3x - 5y + 2 = 0$, ordonnée du vecteur normal $\\vec{n}(3 ; b)$ ?", en: "Second component of normal $\\vec{n}(3, b)$ to $3x-5y+2=0$?" }, answers: ["-5"], hint: { fr: "$b = -5$.", en: "$-5$." }, solution: { fr: "$-5$.", en: "$-5$." } },
            { question: { fr: "Les droites $2x + 3y - 1 = 0$ et $3x - 2y + 4 = 0$ sont-elles perpendiculaires ? (1 = oui, 0 = non)", en: "Are $2x+3y-1=0$ and $3x-2y+4=0$ perpendicular? (1/0)" }, answers: ["1"], hint: { fr: "$\\vec{n}_1 \\cdot \\vec{n}_2 = 6 - 6 = 0$.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
            { question: { fr: "Distance de $O(0;0)$ à la droite $3x + 4y - 10 = 0$ ($d = \\frac{|c|}{\\sqrt{a^2+b^2}}$) ?", en: "Distance from origin to $3x + 4y - 10 = 0$?" }, answers: ["2"], hint: { fr: "$10 / 5$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Constante $c$ de la droite de vecteur normal $\\vec{n}(2 ; 1)$ passant par $A(3 ; 4)$ ($2x + y + c = 0$) ?", en: "Constant $c$ of $2x+y+c=0$ through $(3,4)$?" }, answers: ["-10"], hint: { fr: "$6 + 4 + c = 0$.", en: "$-10$." }, solution: { fr: "$-10$.", en: "$-10$." } },
            { question: { fr: "Le point $M(3;4)$ appartient-il au cercle $x^2 + y^2 = 25$ ? (1 = oui, 0 = non)", en: "Is $(3,4)$ on $x^2+y^2=25$? (1/0)" }, answers: ["1"], hint: { fr: "$9 + 16 = 25$.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
            { question: { fr: "Ordonnée du centre du cercle $x^2 + y^2 - 8y = 0$ ?", en: "y-coordinate of center of $x^2+y^2-8y=0$?" }, answers: ["4"], hint: { fr: "$(y - 4)^2$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Rayon du cercle $(x - 1)^2 + (y + 2)^2 = 49$ ?", en: "Radius of $(x-1)^2+(y+2)^2=49$?" }, answers: ["7"], hint: { fr: "$7$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
        { question: { fr: "Rayon de $x^2 + y^2 + 6x - 8y = 0$ ?", en: "Radius of $x^2+y^2+6x-8y=0$?" }, answers: ["5"], hint: { fr: "$9 + 16 = 25$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Distance de $O(0;0)$ à $6x + 8y - 30 = 0$ ?", en: "Distance from origin to $6x+8y-30=0$?" }, answers: ["3"], hint: { fr: "$30 / 10$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
        { question: { fr: "Produit scalaire des normaux de $x + 2y = 0$ et $4x - 2y = 5$ ?", en: "Dot product of normals of $x+2y=0$ and $4x-2y=5$?" }, answers: ["0"], hint: { fr: "$4 - 4 = 0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
        { question: { fr: "Constante $c$ de $x - 3y + c = 0$ passant par $(5 ; 2)$ ?", en: "$c$ for $x-3y+c=0$ through $(5,2)$?" }, answers: ["1"], hint: { fr: "$5 - 6 + c = 0$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
      ]
    }
  },
  {
    yearId: "premiere",
    themeId: "1ere-analysis",
    chapter: {
      id: "1ere-applications-derivation",
      title: { fr: "Applications de la dérivation : variations et optimisation", en: "Applications of Differentiation: Variations & Optimization" },
      subtitle: { fr: "Lien signe de $f'$ / variations, extremums locaux et problèmes d'optimisation", en: "Derivative sign vs monotonicity, local extrema & optimization" },
      sections: [
        {
          title: { fr: "1. Signe de la dérivée, extremums locaux et optimisation", en: "1. Derivative Sign, Local Extrema & Optimization" },
          content: {
            fr: "**Théorème fondamental (sur un intervalle $I$) :**\n- $f'(x) \\ge 0$ sur $I \\iff f$ est **croissante** sur $I$.\n- $f'(x) \\le 0$ sur $I \\iff f$ est **décroissante** sur $I$.\n- Si $f'$ s'annule en $a$ en **changeant de signe**, alors $f$ admet un **extremum local** en $a$ (tangente horizontale).",
            en: "**Core Theorem:** $f' \\ge 0 \\iff f$ increasing; $f' \\le 0 \\iff f$ decreasing. A sign change of $f'$ at $a$ marks a local extremum."
          },
          tip: { fr: "Attention : $f'(a) = 0$ ne suffit pas ! Pour $f(x) = x^3$, $f'(0) = 0$ mais $f'$ reste $\\ge 0$ : pas d'extremum en $0$ !", en: "$f'(a)=0$ alone does not guarantee an extremum (check $x^3$ at $0$): $f'$ must change sign!" },
          formula: "$$f' \\ge 0 \\iff f \\nearrow \\quad ; \\quad f'(a) = 0 \\text{ avec changement de signe} \\implies \\text{extremum local}$$",
          example: {
            problem: { fr: "Un rectangle a un périmètre fixe de $20\\text{ m}$. Quelle largeur $x$ maximise son aire $\\mathcal{A}(x) = x(10 - x)$ ?", en: "Rectangle with perimeter $20\\text{ m}$. What side $x$ maximizes area $x(10-x)$?" },
            steps: [
              { title: { fr: "Dériver $\\mathcal{A}(x) = 10x - x^2$", en: "Differentiate" }, detail: { fr: "$\\mathcal{A}'(x) = 10 - 2x$.", en: "$\\mathcal{A}'(x) = 10 - 2x$." } },
              { title: { fr: "Étudier le signe de $\\mathcal{A}'$", en: "Check sign of $\\mathcal{A}'$" }, detail: { fr: "$\\mathcal{A}'(x) > 0$ sur $[0;5[$ et $< 0$ sur $]5;10]$ : maximum en $x = 5\\text{ m}$ (carré d'aire $25\\text{ m}^2$).", en: "Max at $x = 5\\text{ m}$ (area $25\\text{ m}^2$)." } }
            ],
            conclusion: { fr: "Aire maximale $25\\text{ m}^2$ atteinte pour $x = 5\\text{ m}$.", en: "Max area $25\\text{ m}^2$ at $x = 5\\text{ m}$." }
          },
          exercises: [
            { question: { fr: "Abscisse du minimum de $f(x) = x^2 - 8x + 5$ ?", en: "x of minimum of $x^2 - 8x + 5$?" }, answers: ["4"], hint: { fr: "$2x - 8 = 0$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Valeur de ce minimum de $f(x) = x^2 - 8x + 5$ ?", en: "Minimum value of $x^2 - 8x + 5$?" }, answers: ["-11"], hint: { fr: "$16 - 32 + 5$.", en: "$-11$." }, solution: { fr: "$-11$.", en: "$-11$." } },
            { question: { fr: "Abscisse positive où $f(x) = x^3 - 12x$ admet un minimum local ?", en: "Positive $x$ where $x^3 - 12x$ has a local min?" }, answers: ["2"], hint: { fr: "$3x^2 - 12 = 0$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Valeur du maximum local de $f(x) = x^3 - 12x$ (en $x = -2$) ?", en: "Local max of $x^3 - 12x$ (at $x=-2$)?" }, answers: ["16"], hint: { fr: "$(-2)^3 - 12(-2) = -8 + 24$.", en: "$16$." }, solution: { fr: "$16$.", en: "$16$." } },
            { question: { fr: "Aire maximale d'un rectangle de périmètre $24$ ?", en: "Max area of rectangle with perimeter $24$?" }, answers: ["36"], hint: { fr: "Carré de côté $6$.", en: "$36$." }, solution: { fr: "$36$.", en: "$36$." } },
            { question: { fr: "Abscisse du maximum de $g(x) = x e^{-x}$ sur $\\mathbb{R}$ ?", en: "x of max of $x e^{-x}$?" }, answers: ["1"], hint: { fr: "$g'(x) = (1 - x)e^{-x} = 0$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Minimum de $h(x) = x + \\frac{9}{x}$ sur $]0 ; +\\infty[$ ?", en: "Minimum of $x + 9/x$ for $x > 0$?" }, answers: ["6"], hint: { fr: "$h'(x) = 1 - 9/x^2 = 0 \\implies x = 3$, $h(3) = 6$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "La fonction $f(x) = x^3$ admet-elle un extremum en $0$ ? (0 = non, 1 = oui)", en: "Does $x^3$ have an extremum at $0$? (0/1)" }, answers: ["0"], hint: { fr: "$f'(x) = 3x^2 \\ge 0$ sans changer de signe.", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } },
            { question: { fr: "Coefficient directeur de la tangente au point d'extremum local d'une fonction dérivable ?", en: "Slope of tangent at a local extremum?" }, answers: ["0"], hint: { fr: "Tangente horizontale.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Abscisse du maximum de $f(x) = -2x^2 + 12x - 7$ ?", en: "x of max of $-2x^2 + 12x - 7$?" }, answers: ["3"], hint: { fr: "$-4x + 12 = 0$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Minimum de $x^2 - 6x + 14$ ?", en: "Min of $x^2 - 6x + 14$?" }, answers: ["5"], hint: { fr: "$9 - 18 + 14$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Abscisse du minimum de $x + \\frac{16}{x}$ sur $]0;+\\infty[$ ?", en: "x of min of $x + 16/x$ for $x>0$?" }, answers: ["4"], hint: { fr: "$4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
        { question: { fr: "Abscisse du maximum de $(2 - x)e^x$ ?", en: "x of max of $(2-x)e^x$?" }, answers: ["1"], hint: { fr: "$(1 - x)e^x = 0$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Aire maximale d'un rectangle de périmètre $40$ ?", en: "Max area for perimeter $40$?" }, answers: ["100"], hint: { fr: "$10^2$.", en: "$100$." }, solution: { fr: "$100$.", en: "$100$." } },
        { question: { fr: "Maximum local de $x^3 - 3x$ (en $x = -1$) ?", en: "Local max of $x^3 - 3x$?" }, answers: ["2"], hint: { fr: "$-1 + 3$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } }
      ]
    }
  },
  {
    yearId: "terminale",
    themeId: "term-analysis",
    chapter: {
      id: "term-limites-fonctions",
      title: { fr: "Limites de fonctions, asymptotes et croissances comparées", en: "Function Limits, Asymptotes & Growth Comparisons" },
      subtitle: { fr: "Limites finies/infinies, asymptotes horizontales/verticales, formes indéterminées et gendarmes", en: "Finite/infinite limits, asymptotes, indeterminate forms & squeeze theorem" },
      sections: [
        {
          title: { fr: "1. Asymptotes, lever une forme indéterminée et croissances comparées", en: "1. Asymptotes, Indeterminate Forms & Growth Rates" },
          content: {
            fr: "**Asymptotes :**\n- $\\lim_{x \\to \\pm\\infty} f(x) = \\ell \\implies$ **asymptote horizontale** $y = \\ell$.\n- $\\lim_{x \\to a} f(x) = \\pm\\infty \\implies$ **asymptote verticale** $x = a$.\n\n**Croissances comparées fondamentales (l'exponentielle écrase les puissances, qui écrasent $\\ln$) :**\n$$\\lim_{x \\to +\\infty} \\frac{e^x}{x^n} = +\\infty \\; ; \\; \\lim_{x \\to -\\infty} x^n e^x = 0 \\; ; \\; \\lim_{x \\to +\\infty} \\frac{\\ln x}{x^n} = 0 \\; ; \\; \\lim_{x \\to 0^+} x\\ln x = 0.$$",
            en: "**Asymptotes:** horizontal $y=\\ell$ as $x\\to\\pm\\infty$, vertical $x=a$ when $f(x)\\to\\pm\\infty$. **Growth rates:** $e^x \\gg x^n \\gg \\ln x$ as $x\\to +\\infty$."
          },
          tip: { fr: "Pour lever une forme indéterminée $\\frac{\\infty}{\\infty}$ sur une fraction rationnelle, factorise numérateur et dénominateur par leur **terme de plus haut degré** !", en: "For $\\infty/\\infty$ in rational functions, factor out the highest-degree terms!" },
          formula: "$$\\lim_{x\\to+\\infty} \\frac{e^x}{x^n} = +\\infty \\quad ; \\quad \\lim_{x\\to+\\infty} \\frac{\\ln x}{x^n} = 0 \\quad ; \\quad \\lim_{x\\to 0^+} x\\ln x = 0$$",
          example: {
            problem: { fr: "Calculer $\\lim_{x \\to +\\infty} \\frac{3x^2 - 5x + 1}{2x^2 + 7}$ et en déduire une asymptote.", en: "Compute $\\lim_{x\\to+\\infty} \\frac{3x^2 - 5x + 1}{2x^2 + 7}$." },
            steps: [
              { title: { fr: "Factoriser par $x^2$", en: "Factor out $x^2$" }, detail: { fr: "$\\frac{x^2(3 - 5/x + 1/x^2)}{x^2(2 + 7/x^2)} = \\frac{3 - 5/x + 1/x^2}{2 + 7/x^2}$.", en: "Cancel $x^2$." } },
              { title: { fr: "Passer à la limite", en: "Take the limit" }, detail: { fr: "Limite $= \\frac{3}{2} = 1{,}5$ : asymptote horizontale $y = 1{,}5$ en $+\\infty$.", en: "Limit is $1.5$, horizontal asymptote $y = 1.5$." } }
            ],
            conclusion: { fr: "Limite $1{,}5$, asymptote horizontale $y = 1{,}5$.", en: "Limit $1.5$." }
          },
          exercises: [
            { question: { fr: "Calculer $\\lim_{x \\to +\\infty} \\frac{6x^2 + 1}{2x^2 - 3}$.", en: "$\\lim_{x\\to+\\infty} (6x^2+1)/(2x^2-3)$?" }, answers: ["3"], hint: { fr: "$6 / 2$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Calculer $\\lim_{x \\to +\\infty} \\frac{5x + 2}{x^2 + 1}$.", en: "$\\lim_{x\\to+\\infty} (5x+2)/(x^2+1)$?" }, answers: ["0"], hint: { fr: "Degré dénominateur > numérateur.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Calculer $\\lim_{x \\to +\\infty} \\frac{\\ln x}{x^3}$.", en: "$\\lim_{x\\to+\\infty} (\\ln x)/x^3$?" }, answers: ["0"], hint: { fr: "Croissance comparée.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Calculer $\\lim_{x \\to -\\infty} x^4 e^x$.", en: "$\\lim_{x\\to-\\infty} x^4 e^x$?" }, answers: ["0"], hint: { fr: "Croissance comparée.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Calculer $\\lim_{x \\to +\\infty} \\frac{\\sin x}{x}$ (gendarmes).", en: "$\\lim_{x\\to+\\infty} (\\sin x)/x$?" }, answers: ["0"], hint: { fr: "$-1/x \\le \\sin(x)/x \\le 1/x$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Abscisse $a$ de l'asymptote verticale de $f(x) = \\frac{4}{x - 3}$ ?", en: "Vertical asymptote $x=a$ of $4/(x-3)$?" }, answers: ["3"], hint: { fr: "$x - 3 = 0$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Calculer $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}$.", en: "$\\lim_{x\\to 2} (x^2-4)/(x-2)$?" }, answers: ["4"], hint: { fr: "$x + 2 \\to 4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Calculer $\\lim_{x \\to 0} \\frac{e^x - 1}{x}$.", en: "$\\lim_{x\\to 0} (e^x - 1)/x$?" }, answers: ["1"], hint: { fr: "Taux d'accroissement de $\\exp$ en $0$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Calculer $\\lim_{x \\to +\\infty} \\left(4 - \\frac{3}{x}\\right)$.", en: "$\\lim_{x\\to+\\infty} (4 - 3/x)$?" }, answers: ["4"], hint: { fr: "$4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Calculer $\\lim_{x \\to 0^+} (2x\\ln x + 5)$.", en: "$\\lim_{x\\to 0^+} (2x\\ln x + 5)$?" }, answers: ["5"], hint: { fr: "$x\\ln x \\to 0$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "$\\lim_{x\\to+\\infty} \\frac{8x^3 + 1}{4x^3 - x}$ ?", en: "$\\lim_{x\\to+\\infty} (8x^3+1)/(4x^3-x)$?" }, answers: ["2"], hint: { fr: "$8/4$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "$\\lim_{x\\to 3} \\frac{x^2 - 9}{x - 3}$ ?", en: "$\\lim_{x\\to 3} (x^2-9)/(x-3)$?" }, answers: ["6"], hint: { fr: "$x + 3$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
        { question: { fr: "$\\lim_{x\\to 0} \\frac{\\ln(1+x)}{x}$ ?", en: "$\\lim_{x\\to 0} \\ln(1+x)/x$?" }, answers: ["1"], hint: { fr: "$1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "$\\lim_{x\\to+\\infty} \\frac{2 + \\cos x}{x}$ ?", en: "$\\lim_{x\\to+\\infty} (2+\\cos x)/x$?" }, answers: ["0"], hint: { fr: "Gendarmes.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
        { question: { fr: "Asymptote verticale de $\\frac{1}{2x + 8}$ ?", en: "Vertical asymptote of $1/(2x+8)$?" }, answers: ["-4"], hint: { fr: "$-4$.", en: "$-4$." }, solution: { fr: "$-4$.", en: "$-4$." } }
      ]
    }
  },
  {
    yearId: "terminale",
    themeId: "term-algebra-geo",
    chapter: {
      id: "term-orthogonalite-espace",
      title: { fr: "Produit scalaire, plans et distances dans l'espace", en: "Dot Product, Planes & Distances in 3D Space" },
      subtitle: { fr: "Équation cartésienne de plan $ax+by+cz+d=0$, vecteur normal, projeté orthogonal et distance", en: "Plane equations, normal vectors, orthogonal projections & point-to-plane distance" },
      sections: [
        {
          title: { fr: "1. Équation cartésienne d'un plan et distance d'un point à un plan", en: "1. Cartesian Plane Equation & Point-to-Plane Distance" },
          content: {
            fr: "**Plan dans l'espace orthonormé :**\nUn plan $\\mathcal{P}$ de vecteur normal $\\vec{n}(a ; b ; c) \\neq \\vec{0}$ a une équation cartésienne $ax + by + cz + d = 0$.\n\n**Distance d'un point $A(x_A ; y_A ; z_A)$ au plan $\\mathcal{P}$ :**\n$$d(A, \\mathcal{P}) = AH = \\frac{|a x_A + b y_A + c z_A + d|}{\\sqrt{a^2 + b^2 + c^2}}$$\noù $H$ est le **projeté orthogonal** de $A$ sur $\\mathcal{P}$ (intersection de $\\mathcal{P}$ avec la droite passant par $A$ de vecteur directeur $\\vec{n}$).",
            en: "**3D Plane:** $ax+by+cz+d=0$ has normal $\\vec{n}(a,b,c)$. **Distance from $A$ to $\\mathcal{P}$:** $|ax_A+by_A+cz_A+d|/\\|\\vec{n}\\|$."
          },
          tip: { fr: "Une droite est **orthogonale** à un plan ssi son vecteur directeur est **colinéaire** au vecteur normal $\\vec{n}$ du plan (et elle est **parallèle** au plan ssi $\\vec{u} \\cdot \\vec{n} = 0$) !", en: "A line is perpendicular to a plane iff $\\vec{u} \\parallel \\vec{n}$, and parallel iff $\\vec{u} \\cdot \\vec{n} = 0$!" },
          formula: "$$\\mathcal{P} : ax + by + cz + d = 0 \\quad ; \\quad d(A, \\mathcal{P}) = \\frac{|ax_A + by_A + cz_A + d|}{\\sqrt{a^2 + b^2 + c^2}}$$",
          example: {
            problem: { fr: "Calculer la distance du point $A(1 ; 2 ; 3)$ au plan $\\mathcal{P} : 2x - y + 2z - 15 = 0$.", en: "Find distance from $A(1,2,3)$ to $2x - y + 2z - 15 = 0$." },
            steps: [
              { title: { fr: "Calculer la norme de $\\vec{n}(2;-1;2)$", en: "Compute $\\|\\vec{n}\\|$" }, detail: { fr: "$\\|\\vec{n}\\| = \\sqrt{4 + 1 + 4} = 3$.", en: "$\\|\\vec{n}\\| = 3$." } },
              { title: { fr: "Appliquer la formule de distance", en: "Apply distance formula" }, detail: { fr: "$d(A, \\mathcal{P}) = \\frac{|2(1) - 2 + 2(3) - 15|}{3} = \\frac{|-9|}{3} = 3$.", en: "$9 / 3 = 3$." } }
            ],
            conclusion: { fr: "$d(A, \\mathcal{P}) = 3$.", en: "$d(A, \\mathcal{P}) = 3$." }
          },
          exercises: [
            { question: { fr: "Norme du vecteur normal $\\vec{n}(1 ; 2 ; 2)$ au plan $x + 2y + 2z - 5 = 0$ ?", en: "Norm of normal $\\vec{n}(1,2,2)$?" }, answers: ["3"], hint: { fr: "$\\sqrt{1+4+4}$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Distance de $O(0;0;0)$ au plan $2x + 2y - z + 9 = 0$ ?", en: "Distance from origin to $2x+2y-z+9=0$?" }, answers: ["3"], hint: { fr: "$9 / 3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Produit scalaire $\\vec{u}(2 ; -1 ; 3) \\cdot \\vec{v}(1 ; 5 ; 1)$ ?", en: "Dot product $(2,-1,3)\\cdot(1,5,1)$?" }, answers: ["0"], hint: { fr: "$2 - 5 + 3$.", en: "$0$." }, solution: { fr: "$0$ (orthogonaux).", en: "$0$." } },
            { question: { fr: "Constante $d$ du plan $x + 2y - z + d = 0$ passant par $A(2 ; 1 ; 5)$ ?", en: "$d$ for $x+2y-z+d=0$ through $(2,1,5)$?" }, answers: ["1"], hint: { fr: "$2 + 2 - 5 + d = 0$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Distance de $A(3 ; 0 ; 4)$ au plan $x = 0$ ?", en: "Distance from $(3,0,4)$ to plane $x=0$?" }, answers: ["3"], hint: { fr: "$|x_A|$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Les plans $x + y + z = 1$ et $x - 2y + z = 4$ sont-ils perpendiculaires ? (1/0)", en: "Are $x+y+z=1$ and $x-2y+z=4$ perpendicular? (1/0)" }, answers: ["1"], hint: { fr: "$1 - 2 + 1 = 0$.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
            { question: { fr: "Rayon de la sphère $(x-1)^2 + y^2 + (z+2)^2 = 16$ ?", en: "Radius of $(x-1)^2+y^2+(z+2)^2=16$?" }, answers: ["4"], hint: { fr: "$\\sqrt{16}$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Distance entre $A(1;2;3)$ et $B(3;4;4)$ ?", en: "Distance between $(1,2,3)$ and $(3,4,4)$?" }, answers: ["3"], hint: { fr: "$\\sqrt{4+4+1}$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Si la droite $x = t, y = 2t, z = -t$ coupe $x + y + z = 6$, quelle valeur de $t$ ?", en: "Intersection parameter $t$ of $(t,2t,-t)$ with $x+y+z=6$?" }, answers: ["3"], hint: { fr: "$t + 2t - t = 6$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Distance de $A(2;1;1)$ au plan $2x + 3y + 6z + 1 = 0$ ?", en: "Distance from $(2,1,1)$ to $2x+3y+6z+1=0$?" }, answers: ["2"], hint: { fr: "$|4+3+6+1| / \\sqrt{4+9+36} = 14 / 7$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Distance de $O(0;0;0)$ à $2x + 3y - 6z + 21 = 0$ ?", en: "Distance from origin to $2x+3y-6z+21=0$?" }, answers: ["3"], hint: { fr: "$21 / 7$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
        { question: { fr: "Constante $d$ de $2x - y + z + d = 0$ passant par $(1;3;4)$ ?", en: "$d$ for $2x-y+z+d=0$ through $(1,3,4)$?" }, answers: ["-3"], hint: { fr: "$2 - 3 + 4 + d = 0$.", en: "$-3$." }, solution: { fr: "$-3$.", en: "$-3$." } },
        { question: { fr: "Norme de $(2 ; -3 ; 6)$ ?", en: "Norm of $(2,-3,6)$?" }, answers: ["7"], hint: { fr: "$7$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
        { question: { fr: "Paramètre $t$ d'intersection de $(1+t, 2t, t)$ avec $x + y + z = 9$ ?", en: "Intersection $t$ of $(1+t,2t,t)$ with $x+y+z=9$?" }, answers: ["2"], hint: { fr: "$1 + 4t = 9$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "Produit scalaire $(1;2;3)\\cdot(4;-1;2)$ ?", en: "Dot product $(1,2,3)\\cdot(4,-1,2)$?" }, answers: ["8"], hint: { fr: "$4 - 2 + 6$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } }
      ]
    }
  },
  {
    yearId: "expertes",
    themeId: "exp-complex",
    chapter: {
      id: "exp-complexes-geo",
      title: { fr: "Nombres complexes : point de vue géométrique", en: "Complex Numbers: Geometric Viewpoint" },
      subtitle: { fr: "Affixes, distances $|z_B - z_A|$, angles $\\arg\\frac{z_C-z_A}{z_B-z_A}$, alignement et orthogonalité", en: "Distances, angles via arguments, collinearity & orthogonality" },
      sections: [
        {
          title: { fr: "1. Interprétation géométrique du module et de l'argument", en: "1. Geometric Meaning of Modulus & Argument" },
          content: {
            fr: "**Distances et angles orientés :**\nPour $A(z_A), B(z_B), C(z_C)$ distincts :\n$$AB = |z_B - z_A| \\quad \\text{et} \\quad (\\overrightarrow{AB}, \\overrightarrow{AC}) = \\arg\\left(\\frac{z_C - z_A}{z_B - z_A}\\right) \\pmod{2\\pi}.$$\n- **Alignement** : $A, B, C$ alignés $\\iff \\frac{z_C - z_A}{z_B - z_A} \\in \\mathbb{R}$.\n- **Orthogonalité** : $(AB) \\perp (AC) \\iff \\frac{z_C - z_A}{z_B - z_A} \\in i\\mathbb{R}^*$.\n- **Rotation** de centre $\\Omega(\\omega)$ et d'angle $\\theta$ : $z' - \\omega = e^{i\\theta}(z - \\omega)$.",
            en: "**Geometry in $\\mathbb{C}$:** $AB = |z_B-z_A|$, angle $= \\arg((z_C-z_A)/(z_B-z_A))$. Real ratio $\\iff$ collinear; purely imaginary ratio $\\iff$ perpendicular."
          },
          tip: { fr: "Pour prouver qu'un triangle $ABC$ est **rectangle isocèle** en $A$, il suffit de montrer que $\\frac{z_C - z_A}{z_B - z_A} = \\pm i$ !", en: "Triangle $ABC$ is right-isosceles at $A$ iff $(z_C - z_A)/(z_B - z_A) = \\pm i$!" },
          formula: "$$AB = |z_B - z_A| \\quad ; \\quad \\frac{z_C - z_A}{z_B - z_A} \\in i\\mathbb{R}^* \\iff (AB) \\perp (AC)$$",
          example: {
            problem: { fr: "Soient $A(1)$, $B(3+i)$ et $C(2i)$. Calculer $\\frac{z_C - z_A}{z_B - z_A}$ et en déduire la nature du triangle $ABC$.", en: "Given $A(1), B(3+i), C(2i)$, compute $(z_C-z_A)/(z_B-z_A)$ and classify $\\triangle ABC$." },
            steps: [
              { title: { fr: "Calculer le quotient", en: "Compute ratio" }, detail: { fr: "$\\frac{-1 + 2i}{2 + i} = \\frac{(-1+2i)(2-i)}{5} = \\frac{5i}{5} = i$.", en: "Ratio equals $i$." } },
              { title: { fr: "Interpréter module et argument", en: "Interpret modulus & argument" }, detail: { fr: "$|i| = 1 \\implies AC = AB$ et $\\arg(i) = \\frac{\\pi}{2} \\implies (AB) \\perp (AC)$.", en: "$AC = AB$ and right angle at $A$." } }
            ],
            conclusion: { fr: "Le triangle $ABC$ est rectangle isocèle en $A$.", en: "$\\triangle ABC$ is right-isosceles at $A$." }
          },
          exercises: [
            { question: { fr: "Distance $AB$ pour $z_A = 1 + 2i$ et $z_B = 4 + 6i$ ?", en: "Distance $AB$ for $1+2i$ and $4+6i$?" }, answers: ["5"], hint: { fr: "$|3 + 4i|$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Rayon du cercle d'équation $|z - (2 - i)| = 7$ ?", en: "Radius of $|z - (2-i)| = 7$?" }, answers: ["7"], hint: { fr: "$7$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
            { question: { fr: "Si $\\frac{z_C - z_A}{z_B - z_A} = 3i$, les droites $(AB)$ et $(AC)$ sont-elles perpendiculaires ? (1/0)", en: "If ratio is $3i$, are $(AB)$ and $(AC)$ perpendicular? (1/0)" }, answers: ["1"], hint: { fr: "Imaginaire pur.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
            { question: { fr: "Si $\\frac{z_C - z_A}{z_B - z_A} = -2$, les points $A, B, C$ sont-ils alignés ? (1/0)", en: "If ratio is $-2$, are $A,B,C$ collinear? (1/0)" }, answers: ["1"], hint: { fr: "Réel.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
            { question: { fr: "Module de $e^{i\\pi/4}(3 - 4i)$ ?", en: "Modulus of $e^{i\\pi/4}(3-4i)$?" }, answers: ["5"], hint: { fr: "$1 \\times 5$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Affixe réelle du milieu de $A(2 + 3i)$ et $B(6 - 3i)$ ?", en: "Midpoint of $2+3i$ and $6-3i$?" }, answers: ["4"], hint: { fr: "$(8 + 0i)/2$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Image réelle de $z = -i$ par la rotation de centre $O$ et d'angle $+\\frac{\\pi}{2}$ ($z' = i z$) ?", en: "Image of $-i$ under $+\\pi/2$ rotation ($i z$)?" }, answers: ["1"], hint: { fr: "$i(-i) = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Dans un triangle équilatéral $ABC$ direct, que vaut $|z_C - z_A| / |z_B - z_A|$ ?", en: "Ratio $AC/AB$ in an equilateral triangle?" }, answers: ["1"], hint: { fr: "$1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Si $|z - 2| = |z - 6|$ et $z$ est réel, valeur de $z$ ?", en: "Real $z$ with $|z-2| = |z-6|$?" }, answers: ["4"], hint: { fr: "Médiatrice : $\\text{Re}(z) = 4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Rapport $AC / AB$ si $\\frac{z_C - z_A}{z_B - z_A} = 3 - 4i$ ?", en: "Ratio $AC/AB$ if $(z_C-z_A)/(z_B-z_A) = 3-4i$?" }, answers: ["5"], hint: { fr: "$|3 - 4i|$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Distance $AB$ pour $z_A = -1 + i$ et $z_B = 5 + 9i$ ?", en: "Distance between $-1+i$ and $5+9i$?" }, answers: ["10"], hint: { fr: "$|6+8i|$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } },
        { question: { fr: "Rayon de $|z + 3i| = 4$ ?", en: "Radius of $|z+3i|=4$?" }, answers: ["4"], hint: { fr: "$4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
        { question: { fr: "Image réelle de $z = 3i$ par $z' = i z$ ?", en: "Image of $3i$ under $z \\mapsto i z$?" }, answers: ["-3"], hint: { fr: "$-3$.", en: "$-3$." }, solution: { fr: "$-3$.", en: "$-3$." } },
        { question: { fr: "Si $\\frac{z_C-z_A}{z_B-z_A} = -i$, $(AB) \\perp (AC)$ ? (1/0)", en: "If ratio is $-i$, perpendicular? (1/0)" }, answers: ["1"], hint: { fr: "$1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Milieu de $A(1 + 5i)$ et $B(9 - 5i)$ ?", en: "Midpoint of $1+5i$ and $9-5i$?" }, answers: ["5"], hint: { fr: "$5$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } }
      ]
    }
  },
  {
    yearId: "expertes",
    themeId: "exp-matrices",
    chapter: {
      id: "exp-graphes-chemins",
      title: { fr: "Graphes, matrices d'adjacence et plus courts chemins", en: "Graphs, Adjacency Matrices & Shortest Paths" },
      subtitle: { fr: "Degrés, lemme des poignées de main, $M^k$ (chemins de longueur $k$) et graphes pondérés", en: "Vertex degrees, handshaking lemma, $M^k$ paths & weighted graphs" },
      sections: [
        {
          title: { fr: "1. Matrice d'adjacence $M^k$ et lemme des poignées de main", en: "1. Adjacency Matrix Powers $M^k$ & Handshaking Lemma" },
          content: {
            fr: "**Lemme des poignées de main :**\nDans un graphe non orienté de $p$ arêtes, la somme des degrés de tous les sommets vaut le double du nombre d'arêtes : **$\\sum d(s) = 2p$**.\n\n**Chemins de longueur $k$ :**\nSi $M$ est la **matrice d'adjacence** d'un graphe ($M_{i,j} = 1$ s'il y a une arête de $i$ à $j$, $0$ sinon), alors le coefficient $(i, j)$ de **$M^k$** donne le **nombre exact de chemins de longueur $k$** reliant $i$ à $j$ !",
            en: "**Handshaking lemma:** $\\sum \\deg(v) = 2|E|$. **Walks of length $k$:** The $(i,j)$ entry of $M^k$ counts walks of length $k$ from $i$ to $j$."
          },
          tip: { fr: "Un graphe connexe possède une chaîne eulérienne (qui passe une fois par chaque arête) ssi il a **$0$ ou $2$ sommets de degré impair** (théorème d'Euler) !", en: "A connected graph has an Eulerian trail iff it has $0$ or $2$ odd-degree vertices!" },
          formula: "$$\\sum_{s \\in S} d(s) = 2|A| \\quad ; \\quad (M^k)_{i,j} = \\text{nb de chemins de longueur } k \\text{ de } i \\text{ vers } j$$",
          example: {
            problem: { fr: "Un graphe complet $K_5$ possède $5$ sommets tous reliés deux à deux. Calculer le degré de chaque sommet et le nombre total d'arêtes.", en: "Find vertex degree and edge count of the complete graph $K_5$." },
            steps: [
              { title: { fr: "Degré de chaque sommet", en: "Vertex degree" }, detail: { fr: "Chaque sommet est relié aux $4$ autres, donc $d(s) = 4$.", en: "$\\deg = 4$." } },
              { title: { fr: "Lemme des poignées de main", en: "Handshaking lemma" }, detail: { fr: "$2|A| = 5 \\times 4 = 20 \\implies |A| = 10$ arêtes.", en: "$10$ edges." } }
            ],
            conclusion: { fr: "$K_5$ a $10$ arêtes et tous ses sommets sont de degré $4$ (donc il possède un cycle eulérien).", en: "$K_5$ has $10$ edges and an Eulerian cycle." }
          },
          exercises: [
            { question: { fr: "Nombre d'arêtes d'un graphe dont les degrés sont $2, 3, 3, 4$ ?", en: "Edges in a graph with degrees $2, 3, 3, 4$?" }, answers: ["6"], hint: { fr: "$(2+3+3+4)/2$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Nombre d'arêtes du graphe complet $K_6$ ($\\frac{n(n-1)}{2}$) ?", en: "Edges in $K_6$?" }, answers: ["15"], hint: { fr: "$6 \\times 5 / 2$.", en: "$15$." }, solution: { fr: "$15$.", en: "$15$." } },
            { question: { fr: "Dans un arbre à $10$ sommets, combien y a-t-il d'arêtes ($n - 1$) ?", en: "Edges in a tree with $10$ vertices?" }, answers: ["9"], hint: { fr: "$10 - 1$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
            { question: { fr: "Un graphe connexe a pour degrés $2, 2, 3, 3$. Admet-il une chaîne eulérienne ? (1/0)", en: "Connected graph with degrees $2,2,3,3$: Eulerian trail? (1/0)" }, answers: ["1"], hint: { fr: "$2$ sommets impairs.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
            { question: { fr: "Admet-il un **cycle** eulérien (degrés $2, 2, 3, 3$) ? (1/0)", en: "Eulerian cycle for degrees $2,2,3,3$? (1/0)" }, answers: ["0"], hint: { fr: "Il faudrait $0$ sommet impair.", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } },
            { question: { fr: "Nombre de sommets de degré impair d'un graphe ayant $3$ sommets de degré $2$ et $2$ de degré $3$ ?", en: "Count of odd-degree vertices?" }, answers: ["2"], hint: { fr: "$2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Si $M = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$, nombre de chemins de longueur $2$ de $1$ vers $1$ (coeff $(M^2)_{1,1}$) ?", en: "Walks of length $2$ from $1$ to $1$ in $K_2$?" }, answers: ["1"], hint: { fr: "$1 \\to 2 \\to 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Dans un graphe complet $K_4$, nombre de chemins de longueur $2$ d'un sommet vers lui-même ?", en: "Walks of length $2$ from a vertex to itself in $K_4$?" }, answers: ["3"], hint: { fr: "Aller-retour vers chacun des $3$ voisins.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Nombre chromatique (nombre minimal de couleurs) du graphe complet $K_4$ ?", en: "Chromatic number of $K_4$?" }, answers: ["4"], hint: { fr: "$4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Dans un graphe pondéré, $A\\to B$ vaut $3$, $B\\to C$ vaut $4$, $A\\to C$ vaut $9$. Plus courte distance $A\\to C$ ?", en: "Shortest path $A\\to C$ with $AB=3, BC=4, AC=9$?" }, answers: ["7"], hint: { fr: "$3 + 4 < 9$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Nombre d'arêtes pour les degrés $1, 2, 3, 4$ ?", en: "Edges for degrees $1,2,3,4$?" }, answers: ["5"], hint: { fr: "$10 / 2$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Arêtes dans $K_7$ ?", en: "Edges in $K_7$?" }, answers: ["21"], hint: { fr: "$7\\times 6/2$.", en: "$21$." }, solution: { fr: "$21$.", en: "$21$." } },
        { question: { fr: "Arêtes dans un arbre à $15$ sommets ?", en: "Edges in a $15$-vertex tree?" }, answers: ["14"], hint: { fr: "$14$.", en: "$14$." }, solution: { fr: "$14$.", en: "$14$." } },
        { question: { fr: "Degrés $3, 3, 3, 3$ : chaîne eulérienne ? (1/0)", en: "Degrees $3,3,3,3$: Eulerian trail? (1/0)" }, answers: ["0"], hint: { fr: "$4$ sommets impairs.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
        { question: { fr: "Nombre de chemins de longueur $2$ de $1$ vers $1$ dans $K_5$ ?", en: "Length-2 closed walks at a vertex in $K_5$?" }, answers: ["4"], hint: { fr: "$4$ voisins.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } }
      ]
    }
  },

  // ======================= PRÉPA SUP (+2 MPSI, +2 PCSI) =======================
  {
    yearId: "mpsi",
    themeId: "mpsi-analyse",
    chapter: {
      id: "mpsi-fonctions-usuelles",
      title: { fr: "Fonctions usuelles : réciproques trigonométriques et hyperboliques", en: "Standard Functions: Inverse Trig & Hyperbolic Functions" },
      subtitle: { fr: "$\\arcsin, \\arccos, \\arctan$, $\\text{ch}, \\text{sh}, \\text{th}$ et leurs dérivées", en: "$\\arcsin, \\arccos, \\arctan$, $\\cosh, \\sinh, \\tanh$ & derivatives" },
      sections: [
        {
          title: { fr: "1. Fonctions circulaires réciproques et fonctions hyperboliques", en: "1. Inverse Trigonometric & Hyperbolic Functions" },
          content: {
            fr: "**Fonctions trigonométriques réciproques :**\n- $\\arcsin : [-1, 1] \\to [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$, dérivée $\\frac{1}{\\sqrt{1 - x^2}}$ ; $\\arccos : [-1, 1] \\to [0, \\pi]$, avec **$\\arcsin x + \\arccos x = \\frac{\\pi}{2}$**.\n- $\\arctan : \\mathbb{R} \\to ]-\\frac{\\pi}{2}, \\frac{\\pi}{2}[$, dérivée $\\frac{1}{1 + x^2}$, et pour $x > 0$ : **$\\arctan x + \\arctan(1/x) = \\frac{\\pi}{2}$**.\n\n**Fonctions hyperboliques :**\n$$\\text{ch}(x) = \\frac{e^x + e^{-x}}{2} \\; ; \\; \\text{sh}(x) = \\frac{e^x - e^{-x}}{2} \\; ; \\; \\text{ch}^2(x) - \\text{sh}^2(x) = 1.$$",
            en: "**Inverse trig:** $\\arcsin x + \\arccos x = \\pi/2$, $(\\arctan x)' = 1/(1+x^2)$. **Hyperbolic:** $\\cosh^2 x - \\sinh^2 x = 1$."
          },
          tip: { fr: "Attention : $\\arcsin(\\sin x) = x$ UNIQUEMENT si $x \\in [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$ ! Sinon, ramène d'abord l'angle dans le bon intervalle.", en: "$\\arcsin(\\sin x) = x$ ONLY for $x \\in [-\\pi/2, \\pi/2]$!" },
          formula: "$$(\\arctan x)' = \\frac{1}{1+x^2} \\; ; \\; \\arcsin x + \\arccos x = \\frac{\\pi}{2} \\; ; \\; \\text{ch}^2 x - \\text{sh}^2 x = 1$$",
          example: {
            problem: { fr: "Calculer $\\text{ch}(\\ln 2)$ et la dérivée de $f(x) = \\arctan(2x)$ en $x = 0$.", en: "Compute $\\cosh(\\ln 2)$ and $f'(0)$ for $f(x) = \\arctan(2x)$." },
            steps: [
              { title: { fr: "Calculer $\\text{ch}(\\ln 2)$", en: "Compute $\\cosh(\\ln 2)$" }, detail: { fr: "$\\text{ch}(\\ln 2) = \\frac{2 + 1/2}{2} = \\frac{5}{4} = 1{,}25$.", en: "$5/4 = 1.25$." } },
              { title: { fr: "Dériver $\\arctan(2x)$", en: "Differentiate" }, detail: { fr: "$f'(x) = \\frac{2}{1 + 4x^2}$, d'où $f'(0) = 2$.", en: "$f'(0) = 2$." } }
            ],
            conclusion: { fr: "$\\text{ch}(\\ln 2) = 1{,}25$ et $f'(0) = 2$.", en: "$1.25$ and $2$." }
          },
          exercises: [
            { question: { fr: "Calculer $\\text{ch}(0)$.", en: "$\\cosh(0)$?" }, answers: ["1"], hint: { fr: "$(1+1)/2$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Calculer $\\text{sh}(0)$.", en: "$\\sinh(0)$?" }, answers: ["0"], hint: { fr: "$(1-1)/2$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Calculer $\\text{ch}(\\ln 3)$ (fraction ou décimal).", en: "$\\cosh(\\ln 3)$?" }, answers: ["5/3", "1.667"], hint: { fr: "$(3 + 1/3)/2 = 5/3$.", en: "$5/3$." }, solution: { fr: "$5/3$.", en: "$5/3$." } },
            { question: { fr: "Calculer $\\text{sh}(\\ln 2)$.", en: "$\\sinh(\\ln 2)$?" }, answers: ["0.75", "3/4"], hint: { fr: "$(2 - 1/2)/2 = 3/4$.", en: "$0.75$." }, solution: { fr: "$0{,}75$.", en: "$0.75$." } },
            { question: { fr: "Valeur de $\\text{ch}^2(5) - \\text{sh}^2(5)$ ?", en: "$\\cosh^2(5) - \\sinh^2(5)$?" }, answers: ["1"], hint: { fr: "$1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Dérivée de $\\arctan(x)$ en $x = 1$ ?", en: "Derivative of $\\arctan x$ at $x=1$?" }, answers: ["0.5", "1/2"], hint: { fr: "$1/(1+1)$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "Valeur de $\\cos(\\arccos(0{,}4))$ ?", en: "$\\cos(\\arccos(0.4))$?" }, answers: ["0.4", "2/5"], hint: { fr: "$0{,}4$.", en: "$0.4$." }, solution: { fr: "$0{,}4$.", en: "$0.4$." } },
            { question: { fr: "Limite de $\\text{th}(x)$ en $+\\infty$ ?", en: "$\\lim_{x\\to+\\infty} \\tanh(x)$?" }, answers: ["1"], hint: { fr: "$1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Calculer $\\int_0^1 \\frac{dx}{1 + x^2}$ (en multiples de $\\pi$, donner le coeff devant $\\pi$, ex. `1/4`).", en: "$\\int_0^1 dx/(1+x^2)$ divided by $\\pi$?" }, answers: ["0.25", "1/4"], hint: { fr: "$\\arctan(1) = \\pi/4$.", en: "$1/4$." }, solution: { fr: "$1/4$ (soit $\\pi/4$).", en: "$1/4$." } },
            { question: { fr: "Calculer $\\text{th}(\\ln 2)$ (fraction).", en: "$\\tanh(\\ln 2)$?" }, answers: ["0.6", "3/5"], hint: { fr: "$(2 - 1/2)/(2 + 1/2) = 3/5$.", en: "$0.6$." }, solution: { fr: "$3/5 = 0{,}6$.", en: "$0.6$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "$\\text{ch}(\\ln 2)$ ?", en: "$\\cosh(\\ln 2)$?" }, answers: ["1.25", "5/4"], hint: { fr: "$5/4$.", en: "$1.25$." }, solution: { fr: "$1{,}25$.", en: "$1.25$." } },
        { question: { fr: "Dérivée de $\\arctan(3x)$ en $x = 0$ ?", en: "Derivative of $\\arctan(3x)$ at $0$?" }, answers: ["3"], hint: { fr: "$3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
        { question: { fr: "$\\text{ch}^2(x) - \\text{sh}^2(x)$ ?", en: "$\\cosh^2 x - \\sinh^2 x$?" }, answers: ["1"], hint: { fr: "$1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "$\\lim_{x\\to -\\infty} \\text{th}(x)$ ?", en: "$\\lim_{x\\to-\\infty}\\tanh(x)$?" }, answers: ["-1"], hint: { fr: "$-1$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } },
        { question: { fr: "Dérivée de $\\arcsin(x)$ en $x = 0$ ?", en: "Derivative of $\\arcsin x$ at $0$?" }, answers: ["1"], hint: { fr: "$1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
      ]
    }
  },
  {
    yearId: "mpsi",
    themeId: "mpsi-analyse",
    chapter: {
      id: "mpsi-edo-fractions",
      title: { fr: "Équations différentielles linéaires (ordres 1 et 2)", en: "Linear Differential Equations (1st & 2nd Order)" },
      subtitle: { fr: "EDO d'ordre 1 (variation de la constante) et d'ordre 2 à coefficients constants", en: "1st-order ODEs (variation of parameters) & 2nd-order constant-coefficient ODEs" },
      sections: [
        {
          title: { fr: "1. Résolution des EDO linéaires d'ordres 1 et 2", en: "1. Solving 1st & 2nd-Order Linear ODEs" },
          content: {
            fr: "**EDO linéaire d'ordre 1 : $y' + a(x)y = b(x)$ :**\nLes solutions de l'équation homogène $y' + a(x)y = 0$ sont $y_h(x) = C e^{-A(x)}$ (où $A$ est une primitive de $a$). On trouve une solution particulière par **variation de la constante** : en posant $y_p(x) = C(x)e^{-A(x)}$, on obtient $C'(x) = b(x)e^{A(x)}$.\n\n**EDO linéaire d'ordre 2 à coefficients constants : $ay'' + by' + cy = d(x)$ :**\nOn résout l'équation caractéristique $ar^2 + br + c = 0$ de discriminant $\\Delta = b^2 - 4ac$ :\n- $\\Delta > 0$ : $y_h(x) = C_1 e^{r_1 x} + C_2 e^{r_2 x}$.\n- $\\Delta = 0$ : $y_h(x) = (C_1 x + C_2) e^{r_0 x}$.\n- $\\Delta < 0$ ($r = \\alpha \\pm i\\beta$) : $y_h(x) = e^{\\alpha x}(C_1\\cos(\\beta x) + C_2\\sin(\\beta x))$.",
            en: "**1st-order linear ODE:** $y_h = Ce^{-A(x)}$, particular solution via variation of parameters ($C'(x) = b(x)e^{A(x)}$). **2nd-order constant-coefficient ODE:** solve $ar^2+br+c=0$."
          },
          tip: { fr: "Pour la DES d'une fraction dont $\\deg P \\ge \\deg Q$, commence TOUJOURS par la **division euclidienne** pour extraire la partie entière !", en: "Always extract the polynomial part via Euclidean division first when $\\deg P \\ge \\deg Q$!" },
          formula: "$$y_h(x) = C e^{-A(x)} \\quad ; \\quad \\frac{1}{(X-a)(X-b)} = \\frac{1}{a-b}\\left(\\frac{1}{X-a} - \\frac{1}{X-b}\\right)$$",
          example: {
            problem: { fr: "Décomposer $F(X) = \\frac{2}{X^2 - 1}$ en éléments simples puis calculer $\\int_2^3 \\frac{2}{x^2 - 1}\\,dx$ (exprimer $e^I$).", en: "Decompose $\\frac{2}{X^2-1}$ into partial fractions." },
            steps: [
              { title: { fr: "Factoriser le dénominateur et appliquer le cache-pôle", en: "Apply cover-up rule" }, detail: { fr: "$\\frac{2}{(X-1)(X+1)} = \\frac{\\alpha}{X-1} + \\frac{\\beta}{X+1}$ avec $\\alpha = \\frac{2}{2} = 1$ et $\\beta = \\frac{2}{-2} = -1$.", en: "$\\alpha = 1, \\beta = -1$." } },
              { title: { fr: "Intégrer entre $2$ et $3$", en: "Integrate" }, detail: { fr: "$\\left[\\ln\\frac{x-1}{x+1}\\right]_2^3 = \\ln(1/2) - \\ln(1/3) = \\ln(3/2)$, donc $e^I = 1{,}5$.", en: "$I = \\ln(3/2)$." } }
            ],
            conclusion: { fr: "$F(X) = \\frac{1}{X-1} - \\frac{1}{X+1}$ et $e^I = 1{,}5$.", en: "$\\frac{1}{X-1} - \\frac{1}{X+1}$." }
          },
          exercises: [
            { question: { fr: "Coefficient $\\alpha$ dans $\\frac{1}{X(X-1)} = \\frac{\\alpha}{X-1} + \\frac{\\beta}{X}$ ?", en: "$\\alpha$ in $\\frac{1}{X(X-1)} = \\frac{\\alpha}{X-1} + \\frac{\\beta}{X}$?" }, answers: ["1"], hint: { fr: "Évaluer $1/X$ en $1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Coefficient $\\beta$ dans $\\frac{1}{X(X-1)} = \\frac{1}{X-1} + \\frac{\\beta}{X}$ ?", en: "$\\beta$ above?" }, answers: ["-1"], hint: { fr: "Évaluer $1/(X-1)$ en $0$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } },
            { question: { fr: "Coefficient $\\alpha$ dans $\\frac{5X + 1}{(X-1)(X+2)} = \\frac{\\alpha}{X-1} + \\frac{\\beta}{X+2}$ ?", en: "$\\alpha$ in $(5X+1)/((X-1)(X+2))$?" }, answers: ["2"], hint: { fr: "$(5+1)/(1+2) = 6/3$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Solution particulière constante de $y' + 3y = 12$ ?", en: "Constant particular solution of $y'+3y=12$?" }, answers: ["4"], hint: { fr: "$3y = 12$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Pour $y' - 2y = 0$ avec $y(0) = 5$, valeur de $y(\\ln 3)$ ?", en: "For $y'-2y=0, y(0)=5$, find $y(\\ln 3)$." }, answers: ["45"], hint: { fr: "$5 e^{2\\ln 3} = 5 \\times 9$.", en: "$45$." }, solution: { fr: "$45$.", en: "$45$." } },
            { question: { fr: "Somme des racines de l'équation caractéristique de $y'' - 7y' + 10y = 0$ ?", en: "Sum of characteristic roots of $y''-7y'+10y=0$?" }, answers: ["7"], hint: { fr: "$7$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
            { question: { fr: "Dimension de l'espace des solutions de $y'' + 4y' + 4y = 0$ ?", en: "Dimension of solution space of $y''+4y'+4y=0$?" }, answers: ["2"], hint: { fr: "Ordre 2.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Partie entière (constante) de $\\frac{3X^2 + 1}{X^2 - 4}$ ?", en: "Polynomial part of $(3X^2+1)/(X^2-4)$?" }, answers: ["3"], hint: { fr: "$3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Somme télescopique $\\sum_{k=1}^{9} \\frac{1}{k(k+1)}$ (décimal) ?", en: "Telescoping sum $\\sum_{k=1}^9 1/(k(k+1))$?" }, answers: ["0.9", "9/10"], hint: { fr: "$1 - 1/10$.", en: "$0.9$." }, solution: { fr: "$0{,}9$.", en: "$0.9$." } },
            { question: { fr: "Solution particulière constante de $y'' + 2y' + 5y = 15$ ?", en: "Constant solution of $y''+2y'+5y=15$?" }, answers: ["3"], hint: { fr: "$15/5$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "$\\alpha$ dans $\\frac{4}{(X-1)(X+1)} = \\frac{\\alpha}{X-1} + \\frac{\\beta}{X+1}$ ?", en: "$\\alpha$ in $4/(X^2-1)$?" }, answers: ["2"], hint: { fr: "$4/2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "Solution constante de $2y' + 4y = 20$ ?", en: "Constant solution of $2y'+4y=20$?" }, answers: ["5"], hint: { fr: "$5$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Somme $\\sum_{k=1}^{4} \\frac{1}{k(k+1)}$ ?", en: "Sum $\\sum_{k=1}^4 1/(k(k+1))$?" }, answers: ["0.8", "4/5"], hint: { fr: "$1 - 1/5$.", en: "$0.8$." }, solution: { fr: "$0{,}8$.", en: "$0.8$." } },
        { question: { fr: "Partie entière de $\\frac{5X + 3}{X - 1}$ ?", en: "Polynomial part of $(5X+3)/(X-1)$?" }, answers: ["5"], hint: { fr: "$5$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Pour $y' + y = 0$ avec $y(0) = 8$, valeur de $y(\\ln 2)$ ?", en: "For $y'+y=0, y(0)=8$, find $y(\\ln 2)$." }, answers: ["4"], hint: { fr: "$8 / 2$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } }
      ]
    }
  },
  {
    yearId: "pcsi",
    themeId: "pcsi-proba",
    chapter: {
      id: "pcsi-logique-denombrement",
      title: { fr: "Logique, ensembles et applications", en: "Logic, Sets & Maps" },
      subtitle: { fr: "Quantificateurs, raisonnements (récurrence, absurde), injection, surjection, bijection et relations", en: "Quantifiers, proof techniques, injectivity, surjectivity, bijections & relations" },
      sections: [
        {
          title: { fr: "1. Raisonnements logiques, ensembles et applications", en: "1. Logical Proofs, Sets & Maps" },
          content: {
            fr: "**Logique et quantificateurs :**\nLa négation de $\\forall x \\in E,\\; P(x)$ est $\\exists x \\in E,\\; \\neg P(x)$. L'implication $P \\implies Q$ équivaut à sa contraposée $\\neg Q \\implies \\neg P$ et à $(\\neg P) \\lor Q$.\n\n**Applications $f : E \\to F$ :**\n- **Injective** : $f(x) = f(y) \\implies x = y$ (au plus un antécédent).\n- **Surjective** : $\\forall y \\in F,\\; \\exists x \\in E,\\; f(x) = y$ (au moins un antécédent).\n- **Bijective** : injective et surjective (admet une réciproque $f^{-1}$ telle que $f \\circ f^{-1} = \\text{id}_F$ et $f^{-1} \\circ f = \\text{id}_E$).",
            en: "**Logic & Maps:** Negating quantifiers, contrapositive, injectivity, surjectivity, bijectivity, and inverse map $f^{-1}$."
          },
          tip: { fr: "Identité réflexe en PCSI : $k\\binom{n}{k} = n\\binom{n-1}{k-1}$ permet de calculer $\\sum_{k=0}^n k\\binom{n}{k} = n 2^{n-1}$ en une ligne !", en: "$k\\binom{n}{k} = n\\binom{n-1}{k-1}$ immediately gives $\\sum k\\binom{n}{k} = n 2^{n-1}$!" },
          formula: "$$(a+b)^n = \\sum_{k=0}^n \\binom{n}{k} a^k b^{n-k} \\quad ; \\quad k\\binom{n}{k} = n\\binom{n-1}{k-1}$$",
          example: {
            problem: { fr: "Calculer $\\sum_{k=0}^4 \\binom{4}{k} 2^k$ et $\\sum_{k=0}^4 k\\binom{4}{k}$.", en: "Compute $\\sum_{k=0}^4 \\binom{4}{k} 2^k$ and $\\sum_{k=0}^4 k\\binom{4}{k}$." },
            steps: [
              { title: { fr: "Binôme de Newton", en: "Binomial theorem" }, detail: { fr: "$\\sum_{k=0}^4 \\binom{4}{k} 2^k 1^{4-k} = (2+1)^4 = 81$.", en: "$3^4 = 81$." } },
              { title: { fr: "Dérivation ou identité du comité", en: "Committee identity" }, detail: { fr: "$\\sum_{k=0}^4 k\\binom{4}{k} = 4 \\cdot 2^3 = 32$.", en: "$4 \\times 8 = 32$." } }
            ],
            conclusion: { fr: "Les deux sommes valent $81$ et $32$.", en: "$81$ and $32$." }
          },
          exercises: [
            { question: { fr: "Calculer $\\binom{6}{2}$.", en: "$\\binom{6}{2}$?" }, answers: ["15"], hint: { fr: "$6\\times 5/2$.", en: "$15$." }, solution: { fr: "$15$.", en: "$15$." } },
            { question: { fr: "Calculer $\\sum_{k=0}^5 \\binom{5}{k}$.", en: "$\\sum_{k=0}^5 \\binom{5}{k}$?" }, answers: ["32"], hint: { fr: "$2^5$.", en: "$32$." }, solution: { fr: "$32$.", en: "$32$." } },
            { question: { fr: "Calculer $\\sum_{k=0}^5 (-1)^k \\binom{5}{k}$.", en: "$\\sum_{k=0}^5 (-1)^k \\binom{5}{k}$?" }, answers: ["0"], hint: { fr: "$(1-1)^5$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Calculer $\\sum_{k=0}^3 \\binom{3}{k} 3^k$.", en: "$\\sum_{k=0}^3 \\binom{3}{k} 3^k$?" }, answers: ["64"], hint: { fr: "$(1+3)^3 = 4^3$.", en: "$64$." }, solution: { fr: "$64$.", en: "$64$." } },
            { question: { fr: "Calculer $\\sum_{k=0}^5 k\\binom{5}{k}$.", en: "$\\sum_{k=0}^5 k\\binom{5}{k}$?" }, answers: ["80"], hint: { fr: "$5 \\times 2^4$.", en: "$80$." }, solution: { fr: "$80$.", en: "$80$." } },
            { question: { fr: "Nombre de bijections d'un ensemble de taille $5$ sur lui-même ?", en: "Bijections on a 5-element set?" }, answers: ["120"], hint: { fr: "$5!$.", en: "$120$." }, solution: { fr: "$120$.", en: "$120$." } },
            { question: { fr: "Nombre de parties à $3$ éléments d'un ensemble de taille $6$ ?", en: "3-subsets of a 6-element set?" }, answers: ["20"], hint: { fr: "$\\binom{6}{3}$.", en: "$20$." }, solution: { fr: "$20$.", en: "$20$." } },
            { question: { fr: "Nombre de mots de $4$ lettres tirées parmi $\\{A, B, C\\}$ avec répétition ?", en: "4-letter words over $\\{A,B,C\\}$?" }, answers: ["81"], hint: { fr: "$3^4$.", en: "$81$." }, solution: { fr: "$81$.", en: "$81$." } },
            { question: { fr: "Si $|A|=6, |B|=7, |A\\cap B|=3$, calculer $|A\\cup B|$.", en: "$|A\\cup B|$ for $6, 7, 3$?" }, answers: ["10"], hint: { fr: "$6+7-3$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } },
            { question: { fr: "Somme $\\binom{7}{0} + \\binom{7}{2} + \\binom{7}{4} + \\binom{7}{6}$ (indices pairs) ?", en: "Sum of even-index binomial coeffs for $n=7$?" }, answers: ["64"], hint: { fr: "$2^{n-1} = 2^6$.", en: "$64$." }, solution: { fr: "$64$.", en: "$64$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "$\\binom{7}{2}$ ?", en: "$\\binom{7}{2}$?" }, answers: ["21"], hint: { fr: "$21$.", en: "$21$." }, solution: { fr: "$21$.", en: "$21$." } },
        { question: { fr: "$\\sum_{k=0}^6 \\binom{6}{k}$ ?", en: "$\\sum_{k=0}^6 \\binom{6}{k}$?" }, answers: ["64"], hint: { fr: "$64$.", en: "$64$." }, solution: { fr: "$64$.", en: "$64$." } },
        { question: { fr: "$\\sum_{k=0}^4 k\\binom{4}{k}$ ?", en: "$\\sum_{k=0}^4 k\\binom{4}{k}$?" }, answers: ["32"], hint: { fr: "$32$.", en: "$32$." }, solution: { fr: "$32$.", en: "$32$." } },
        { question: { fr: "$(1+2)^3$ ?", en: "$(1+2)^3$?" }, answers: ["27"], hint: { fr: "$27$.", en: "$27$." }, solution: { fr: "$27$.", en: "$27$." } },
        { question: { fr: "Nombre d'injections de $\\{1,2,3\\}$ dans $\\{1,2,3,4\\}$ ?", en: "Injections from size 3 to size 4?" }, answers: ["24"], hint: { fr: "$4\\times 3\\times 2$.", en: "$24$." }, solution: { fr: "$24$.", en: "$24$." } }
      ]
    }
  },
  {
    yearId: "pcsi",
    themeId: "pcsi-analyse",
    chapter: {
      id: "pcsi-derivation-taylor",
      title: { fr: "Dérivation, théorème de Rolle, TAF et formule de Taylor", en: "Differentiation, Rolle, Mean Value & Taylor Theorems" },
      subtitle: { fr: "Rolle, accroissements finis (TAF / IAF), classe $\\mathcal{C}^k$, Leibniz et Taylor-Lagrange", en: "Rolle, MVT, Leibniz rule & Taylor-Lagrange inequality" },
      sections: [
        {
          title: { fr: "1. Rolle, accroissements finis, Leibniz et Taylor", en: "1. Rolle, MVT, Leibniz & Taylor" },
          content: {
            fr: "**Théorèmes clés de la dérivation :**\n- **Rolle :** $f$ continue sur $[a,b]$, dérivable sur $]a,b[$, $f(a)=f(b) \\implies \\exists c \\in ]a,b[,\\; f'(c) = 0$.\n- **TAF / IAF :** $\\exists c \\in ]a,b[,\\; f(b)-f(a) = f'(c)(b-a)$. Si $|f'| \\le M$, alors **$|f(b)-f(a)| \\le M|b-a|$** ($M$-lipschitzienne).\n- **Leibniz :** $(uv)^{(n)} = \\sum_{k=0}^n \\binom{n}{k} u^{(k)} v^{(n-k)}$.",
            en: "**Rolle & MVT:** $f(b)-f(a) = f'(c)(b-a)$, hence $|f'|\\le M \\implies |f(b)-f(a)|\\le M|b-a|$. **Leibniz:** $(uv)^{(n)} = \\sum_{k=0}^n \\binom{n}{k} u^{(k)} v^{(n-k)}$."
          },
          tip: { fr: "L'IAF appliquée à $\\sin$ donne $|\\sin x - \\sin y| \\le |x - y|$ (en particulier $|\\sin x| \\le |x|$) !", en: "MVT on $\\sin$ immediately yields $|\\sin x - \\sin y| \\le |x - y|$!" },
          formula: "$$|f(b) - f(a)| \\le M|b - a| \\quad ; \\quad (uv)^{(n)} = \\sum_{k=0}^n \\binom{n}{k} u^{(k)} v^{(n-k)}$$",
          example: {
            problem: { fr: "Calculer la dérivée $n$-ième de $f(x) = x e^x$ en $x = 0$ pour $n = 5$ par la formule de Leibniz.", en: "Compute $f^{(5)}(0)$ for $f(x) = x e^x$ via Leibniz's rule." },
            steps: [
              { title: { fr: "Appliquer Leibniz avec $u(x) = x$ et $v(x) = e^x$", en: "Apply Leibniz" }, detail: { fr: "Seuls $k = 0$ ($u=x$) et $k = 1$ ($u'=1$) sont non nuls : $f^{(n)}(x) = x e^x + n e^x = (x + n)e^x$.", en: "$f^{(n)}(x) = (x+n)e^x$." } },
              { title: { fr: "Évaluer en $x = 0$ pour $n = 5$", en: "Evaluate at $x=0, n=5$" }, detail: { fr: "$f^{(5)}(0) = 5 e^0 = 5$.", en: "$5$." } }
            ],
            conclusion: { fr: "$f^{(5)}(0) = 5$.", en: "$5$." }
          },
          exercises: [
            { question: { fr: "Pour $f(x) = x^2$ sur $[1, 3]$, valeur de $c$ donnée par le TAF ($f'(c) = \\frac{f(3)-f(1)}{2}$) ?", en: "MVT point $c$ for $x^2$ on $[1,3]$?" }, answers: ["2"], hint: { fr: "$2c = 8/2 = 4$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Pour $f(x) = x e^x$, calculer $f^{(7)}(0)$ par Leibniz.", en: "$f^{(7)}(0)$ for $x e^x$?" }, answers: ["7"], hint: { fr: "$(x+7)e^x$ en $0$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
            { question: { fr: "Constante de Lipschitz optimale de $x \\mapsto \\sin(3x)$ sur $\\mathbb{R}$ ?", en: "Optimal Lipschitz constant of $\\sin(3x)$?" }, answers: ["3"], hint: { fr: "$\\sup |3\\cos(3x)| = 3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Constante de Lipschitz optimale de $\\arctan(x)$ sur $\\mathbb{R}$ ?", en: "Optimal Lipschitz constant of $\\arctan x$?" }, answers: ["1"], hint: { fr: "$\\sup \\frac{1}{1+x^2} = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Dérivée $4$-ième de $x^4$ ?", en: "4th derivative of $x^4$?" }, answers: ["24"], hint: { fr: "$4!$.", en: "$24$." }, solution: { fr: "$24$.", en: "$24$." } },
            { question: { fr: "Dérivée $5$-ième de $x^4$ ?", en: "5th derivative of $x^4$?" }, answers: ["0"], hint: { fr: "$0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Si $P$ a $4$ racines réelles distinctes, nombre minimal de racines de $P'$ par Rolle ?", en: "Minimum roots of $P'$ if $P$ has $4$ distinct real roots?" }, answers: ["3"], hint: { fr: "$4 - 1 = 3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Pour $f(x) = x^2 e^x$, calculer $f''(0)$ par Leibniz.", en: "$f''(0)$ for $x^2 e^x$?" }, answers: ["2"], hint: { fr: "$\\binom{2}{2} \\cdot 2 \\cdot 1 = 2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Dérivée $3$-ième de $e^{2x}$ en $x = 0$ ?", en: "3rd derivative of $e^{2x}$ at $0$?" }, answers: ["8"], hint: { fr: "$2^3$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
            { question: { fr: "Pour $f(x) = x(x-4)$ sur $[0, 4]$, valeur de $c$ donnée par Rolle ?", en: "Rolle point $c$ for $x(x-4)$ on $[0,4]$?" }, answers: ["2"], hint: { fr: "$2c - 4 = 0$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Pour $f(x) = x e^x$, $f^{(10)}(0)$ ?", en: "$f^{(10)}(0)$ for $x e^x$?" }, answers: ["10"], hint: { fr: "$10$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } },
        { question: { fr: "Constante de Lipschitz de $\\cos(5x)$ ?", en: "Lipschitz constant of $\\cos(5x)$?" }, answers: ["5"], hint: { fr: "$5$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Si $P$ a $6$ racines réelles distinctes, au moins combien de racines pour $P''$ ?", en: "Min roots of $P''$ if $P$ has $6$ distinct real roots?" }, answers: ["4"], hint: { fr: "$6 - 2$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
        { question: { fr: "Dérivée $4$-ième de $e^{3x}$ en $0$ ?", en: "4th derivative of $e^{3x}$ at $0$?" }, answers: ["81"], hint: { fr: "$3^4$.", en: "$81$." }, solution: { fr: "$81$.", en: "$81$." } },
        { question: { fr: "Point $c$ du TAF pour $x^2$ sur $[2, 6]$ ?", en: "MVT point $c$ for $x^2$ on $[2,6]$?" }, answers: ["4"], hint: { fr: "$4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } }
      ]
    }
  },

  // ======================= PRÉPA SPÉ (+2 MP, +2 PC, +2 PSI) =======================
  {
    yearId: "mp",
    themeId: "mp-analyse",
    chapter: {
      id: "mp-integrales-impropres-cvd",
      title: { fr: "Intégration sur un intervalle quelconque et convergence dominée", en: "Improper Integrals & Dominated Convergence Theorem" },
      subtitle: { fr: "Intégrabilité, critères de Riemann, théorème de convergence dominée (TCD) et intégration terme à terme", en: "Integrability, Riemann benchmarks, DCT & term-by-term integration" },
      sections: [
        {
          title: { fr: "1. Intégrabilité et théorème de convergence dominée (TCD)", en: "1. Integrability & Dominated Convergence" },
          content: {
            fr: "**Théorème de convergence dominée (TCD) :**\nSi $(f_n)$ est une suite de fonctions continues par morceaux sur $I$ telle que :\n1. $f_n \\to f$ simplement sur $I$ ($f$ cpm),\n2. **Domination** : $\\exists \\varphi$ intégrable sur $I$ telle que $\\forall n,\\; |f_n| \\le \\varphi$,\nalors $f$ est intégrable sur $I$ et **$\\lim_{n\\to+\\infty} \\int_I f_n = \\int_I f$**.",
            en: "**Dominated Convergence (DCT):** If $f_n \\to f$ pointwise and $|f_n| \\le \\varphi$ with $\\varphi$ integrable on $I$, then $\\lim \\int_I f_n = \\int_I f$."
          },
          tip: { fr: "La domination $\\varphi$ doit être **indépendante de $n$** et **intégrable sur $I$** — c'est le point vérifié en priorité par tous les correcteurs de concours !", en: "The dominating function $\\varphi$ MUST be independent of $n$ and integrable on $I$!" },
          formula: "$$|f_n(t)| \\le \\varphi(t) \\; (\\varphi \\in L^1(I)) \\implies \\lim_{n\\to+\\infty} \\int_I f_n(t)\\,dt = \\int_I f(t)\\,dt$$",
          example: {
            problem: { fr: "Calculer $\\lim_{n\\to+\\infty} \\int_0^{+\\infty} \\frac{e^{-t}}{1 + t/n}\\,dt$ par le TCD.", en: "Compute $\\lim_{n\\to\\infty} \\int_0^{+\\infty} \\frac{e^{-t}}{1+t/n}\\,dt$ via DCT." },
            steps: [
              { title: { fr: "Convergence simple et domination", en: "Pointwise limit & domination" }, detail: { fr: "$f_n(t) \\to e^{-t}$ et $|f_n(t)| \\le e^{-t} = \\varphi(t)$ intégrable sur $[0,+\\infty[$.", en: "$|f_n(t)| \\le e^{-t} \\in L^1([0,+\\infty[)$." } },
              { title: { fr: "Appliquer le TCD", en: "Apply DCT" }, detail: { fr: "Limite $= \\int_0^{+\\infty} e^{-t}\\,dt = 1$.", en: "Limit $= 1$." } }
            ],
            conclusion: { fr: "La limite vaut $1$.", en: "Limit is $1$." }
          },
          exercises: [
            { question: { fr: "Calculer $\\int_0^{+\\infty} e^{-3t}\\,dt$ (fraction).", en: "$\\int_0^{+\\infty} e^{-3t}\\,dt$?" }, answers: ["1/3", "0.333"], hint: { fr: "$1/3$.", en: "$1/3$." }, solution: { fr: "$1/3$.", en: "$1/3$." } },
            { question: { fr: "Calculer $\\int_1^{+\\infty} \\frac{dt}{t^3}$ (décimal ou fraction).", en: "$\\int_1^{+\\infty} dt/t^3$?" }, answers: ["0.5", "1/2"], hint: { fr: "$1 / (3-1)$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "Calculer $\\int_0^1 \\frac{dt}{\\sqrt{t}}$.", en: "$\\int_0^1 dt/\\sqrt{t}$?" }, answers: ["2"], hint: { fr: "$[2\\sqrt{t}]_0^1$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\int_0^{+\\infty} \\frac{4 e^{-2t}}{1 + t^2/n}\\,dt$ (TCD).", en: "$\\lim \\int_0^{+\\infty} 4e^{-2t}/(1+t^2/n)\\,dt$?" }, answers: ["2"], hint: { fr: "$\\int_0^{+\\infty} 4e^{-2t}\\,dt = 2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Valeur de $\\Gamma(4) = \\int_0^{+\\infty} t^3 e^{-t}\\,dt$ ?", en: "$\\Gamma(4)$?" }, answers: ["6"], hint: { fr: "$3!$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "L'intégrale $\\int_1^{+\\infty} \\frac{dt}{\\sqrt{t}}$ converge-t-elle ? (1/0)", en: "Does $\\int_1^{+\\infty} dt/\\sqrt{t}$ converge? (1/0)" }, answers: ["0"], hint: { fr: "$\\alpha = 1/2 \\le 1$.", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } },
            { question: { fr: "L'intégrale $\\int_0^1 \\frac{dt}{t^{2/3}}$ converge-t-elle ? (1/0)", en: "Does $\\int_0^1 dt/t^{2/3}$ converge? (1/0)" }, answers: ["1"], hint: { fr: "$2/3 < 1$.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
            { question: { fr: "Calculer $\\int_0^{+\\infty} t e^{-t}\\,dt$.", en: "$\\int_0^{+\\infty} t e^{-t}\\,dt$?" }, answers: ["1"], hint: { fr: "$\\Gamma(2) = 1!$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\int_0^1 \\frac{3x^2}{1 + x^n}\\,dx$ (TCD).", en: "$\\lim \\int_0^1 3x^2/(1+x^n)\\,dx$?" }, answers: ["1"], hint: { fr: "$\\int_0^1 3x^2\\,dx = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Calculer $\\int_0^{+\\infty} \\frac{dt}{(1+t)^2}$.", en: "$\\int_0^{+\\infty} dt/(1+t)^2$?" }, answers: ["1"], hint: { fr: "$[-1/(1+t)]_0^{+\\infty} = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "$\\int_1^{+\\infty} \\frac{dt}{t^5}$ ?", en: "$\\int_1^{+\\infty} dt/t^5$?" }, answers: ["0.25", "1/4"], hint: { fr: "$1/4$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
        { question: { fr: "$\\Gamma(5)$ ?", en: "$\\Gamma(5)$?" }, answers: ["24"], hint: { fr: "$4!$.", en: "$24$." }, solution: { fr: "$24$.", en: "$24$." } },
        { question: { fr: "$\\lim_{n\\to+\\infty} \\int_0^{+\\infty} e^{-t} \\cos(t/n)\\,dt$ ?", en: "$\\lim \\int_0^{+\\infty} e^{-t}\\cos(t/n)\\,dt$?" }, answers: ["1"], hint: { fr: "$1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "$\\int_0^1 \\frac{dt}{t^{3/4}}$ ?", en: "$\\int_0^1 dt/t^{3/4}$?" }, answers: ["4"], hint: { fr: "$1/(1 - 3/4) = 4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
        { question: { fr: "$\\int_0^{+\\infty} 2 e^{-4t}\\,dt$ ?", en: "$\\int_0^{+\\infty} 2e^{-4t}\\,dt$?" }, answers: ["0.5", "1/2"], hint: { fr: "$2/4$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } }
      ]
    }
  },
  {
    yearId: "mp",
    themeId: "mp-analyse",
    chapter: {
      id: "mp-fonctions-generatrices",
      title: { fr: "Variables aléatoires discrètes et fonctions génératrices", en: "Discrete Random Variables & Probability Generating Functions" },
      subtitle: { fr: "$G_X(t) = E(t^X)$, $G_X'(1) = E(X)$, somme d'indépendantes et loi faible des grands nombres", en: "PGF $G_X(t) = E(t^X)$, moments via derivatives & WLLN" },
      sections: [
        {
          title: { fr: "1. Fonction génératrice $G_X(t)$ et somme de VA indépendantes", en: "1. PGF $G_X(t)$ & Sums of Independent RVs" },
          content: {
            fr: "**Fonction génératrice d'une VA à valeurs dans $\\mathbb{N}$ :**\n$$G_X(t) = E(t^X) = \\sum_{n=0}^{+\\infty} P(X=n)\\,t^n \\quad (R \\ge 1).$$\n- $G_X(1) = 1$ ; **$G_X'(1) = E(X)$** ; $G_X''(1) = E(X(X-1))$, d'où $V(X) = G_X''(1) + G_X'(1) - (G_X'(1))^2$.\n- Si $X$ et $Y$ sont **indépendantes**, alors **$G_{X+Y}(t) = G_X(t) \\cdot G_Y(t)$** !",
            en: "**PGF:** $G_X(t) = \\sum P(X=n)t^n$ has $G_X'(1) = E(X)$, $G_X''(1) = E(X(X-1))$, and $G_{X+Y} = G_X G_Y$ for independent $X, Y$."
          },
          tip: { fr: "Pour prouver que la somme de deux lois de Poisson indépendantes $\\mathcal{P}(\\lambda)$ et $\\mathcal{P}(\\mu)$ suit $\\mathcal{P}(\\lambda+\\mu)$, multiplie simplement leurs fonctions génératrices $e^{\\lambda(t-1)} e^{\\mu(t-1)}$ !", en: "Multiplying PGFs immediately proves $\\mathcal{P}(\\lambda) + \\mathcal{P}(\\mu) \\sim \\mathcal{P}(\\lambda+\\mu)$!" },
          formula: "$$G_X(t) = \\sum_{n=0}^{+\\infty} P(X=n) t^n \\quad ; \\quad G_X'(1) = E(X) \\quad ; \\quad G_{X+Y} = G_X G_Y$$",
          example: {
            problem: { fr: "Pour $X \\sim \\mathcal{P}(\\lambda)$, $G_X(t) = e^{\\lambda(t-1)}$. Retrouver $E(X)$ et $V(X)$ pour $\\lambda = 3$.", en: "From $G_X(t) = e^{3(t-1)}$, compute $E(X)$ and $V(X)$." },
            steps: [
              { title: { fr: "Dériver deux fois en $t = 1$", en: "Differentiate twice at $t=1$" }, detail: { fr: "$G_X'(t) = 3 e^{3(t-1)} \\implies E(X) = 3$ ; $G_X''(1) = 9$.", en: "$G_X'(1)=3, G_X''(1)=9$." } },
              { title: { fr: "Calculer la variance", en: "Compute variance" }, detail: { fr: "$V(X) = 9 + 3 - 3^2 = 3$.", en: "$V(X) = 3$." } }
            ],
            conclusion: { fr: "$E(X) = 3$ et $V(X) = 3$.", en: "$E(X) = V(X) = 3$." }
          },
          exercises: [
            { question: { fr: "Valeur de $G_X(1)$ pour toute variable aléatoire $X$ à valeurs dans $\\mathbb{N}$ ?", en: "$G_X(1)$ for any $\\mathbb{N}$-valued RV?" }, answers: ["1"], hint: { fr: "Somme des probabilités $= 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Si $G_X(t) = \\frac{1}{4} + \\frac{1}{2}t + \\frac{1}{4}t^2$, calculer $E(X) = G_X'(1)$.", en: "Find $E(X)$ if $G_X(t) = (1+t)^2/4$." }, answers: ["1"], hint: { fr: "$1/2 + 1/2 = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Si $G_X(t) = e^{5(t-1)}$, que vaut $E(X)$ ?", en: "$E(X)$ if $G_X(t) = e^{5(t-1)}$?" }, answers: ["5"], hint: { fr: "$5$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Si $X \\sim \\mathcal{P}(2)$ et $Y \\sim \\mathcal{P}(7)$ indépendantes, espérance de $X + Y$ ?", en: "$E(X+Y)$ for independent $\\mathcal{P}(2), \\mathcal{P}(7)$?" }, answers: ["9"], hint: { fr: "$2 + 7$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
            { question: { fr: "Valeur de $G_X(0)$ si $P(X = 0) = 0{,}3$ ?", en: "$G_X(0)$ if $P(X=0)=0.3$?" }, answers: ["0.3", "3/10"], hint: { fr: "$G_X(0) = P(X=0)$.", en: "$0.3$." }, solution: { fr: "$0{,}3$.", en: "$0.3$." } },
            { question: { fr: "Si $G_X'(1) = 4$ et $G_X''(1) = 20$, calculer $V(X) = G_X''(1) + G_X'(1) - E(X)^2$.", en: "$V(X)$ if $G_X'(1)=4, G_X''(1)=20$?" }, answers: ["8"], hint: { fr: "$20 + 4 - 16$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
            { question: { fr: "Si $X \\sim \\mathcal{B}(10, 0{,}5)$, $G_X(t) = (0{,}5 + 0{,}5 t)^{10}$. Valeur de $G_X'(1)$ ?", en: "$G_X'(1)$ for $\\mathcal{B}(10, 0.5)$?" }, answers: ["5"], hint: { fr: "$10 \\times 0{,}5$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Pour $X \\sim \\mathcal{G}(0{,}25)$ ($G_X(t) = \\frac{p t}{1 - (1-p)t}$), calculer $G_X'(1)$.", en: "$G_X'(1)$ for $\\mathcal{G}(0.25)$?" }, answers: ["4"], hint: { fr: "$1 / 0{,}25$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Si $G_X(t) = t^3$ (constante $X = 3$), calculer $V(X)$.", en: "$V(X)$ if $G_X(t) = t^3$?" }, answers: ["0"], hint: { fr: "VA constante.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Si $X_1, \\dots, X_n$ sont iid de variance $4$, variance de la moyenne $\\bar{X}_n$ pour $n = 16$ ?", en: "Variance of sample mean of $16$ iid RVs with variance $4$?" }, answers: ["0.25", "1/4"], hint: { fr: "$4 / 16$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "$G_X(1)$ ?", en: "$G_X(1)$?" }, answers: ["1"], hint: { fr: "$1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "$E(X)$ si $G_X(t) = (0{,}4 + 0{,}6 t)^5$ ?", en: "$E(X)$ if $G_X(t) = (0.4+0.6t)^5$?" }, answers: ["3"], hint: { fr: "$5 \\times 0{,}6$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
        { question: { fr: "$V(X)$ si $G_X'(1) = 3$ et $G_X''(1) = 12$ ?", en: "$V(X)$ if $G_X'(1)=3, G_X''(1)=12$?" }, answers: ["6"], hint: { fr: "$12 + 3 - 9$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
        { question: { fr: "$P(X = 0)$ si $G_X(t) = e^{2(t-1)}$ ($e^{-2}$, écrire `0.135` ou `1/e^2`) ?", en: "$G_X(0)$ if $G_X(t) = 0.2 + 0.8t$?" }, answers: ["0.135", "1/e^2", "e^-2"], hint: { fr: "$e^{-2} \\approx 0{,}135$.", en: "$e^{-2}$." }, solution: { fr: "$e^{-2} \\approx 0{,}135$.", en: "$e^{-2}$." } },
        { question: { fr: "$V(\\bar{X}_{25})$ si $V(X_i) = 5$ ?", en: "$V(\\bar{X}_{25})$ if $V(X_i)=5$?" }, answers: ["0.2", "1/5"], hint: { fr: "$5 / 25$.", en: "$0.2$." }, solution: { fr: "$0{,}2$.", en: "$0.2$." } }
      ]
    }
  },
  {
    yearId: "pc",
    themeId: "pc-analyse",
    chapter: {
      id: "pc-integrales-parametres",
      title: { fr: "Intégrales à paramètres : continuité et dérivation", en: "Parameter-Dependent Integrals: Continuity & Differentiation" },
      subtitle: { fr: "Continuité et dérivation sous le signe intégral (Leibniz), transformée de Laplace", en: "Continuity & Leibniz differentiation under the integral sign" },
      sections: [
        {
          title: { fr: "1. Continuité et dérivation sous le signe intégral", en: "1. Continuity & Differentiation Under the Integral" },
          content: {
            fr: "**Théorème de dérivation sous le signe intégral (Leibniz) :**\nPour $F(x) = \\int_I f(x, t)\\,dt$, si $t \\mapsto f(x,t)$ est intégrable, $x \\mapsto f(x,t)$ est $\\mathcal{C}^1$, et s'il existe $\\varphi$ intégrable sur $I$ (indépendante de $x$) telle que $\\left|\\frac{\\partial f}{\\partial x}(x, t)\\right| \\le \\varphi(t)$ (domination locale en $x$), alors $F$ est $\\mathcal{C}^1$ et :\n$$F'(x) = \\int_I \\frac{\\partial f}{\\partial x}(x, t)\\,dt.$$",
            en: "**Leibniz rule:** If $|\\partial_x f(x,t)| \\le \\varphi(t) \\in L^1(I)$ locally in $x$, then $F'(x) = \\int_I \\partial_x f(x,t)\\,dt$."
          },
          tip: { fr: "Toujours dominer sur un **segment $[a, b]$** inclus dans l'intervalle d'étude (ex. $x \\ge a > 0$) lorsque la domination globale échoue au bord $0$ !", en: "Dominate on compact subintervals $[a, b]$ whenever global domination fails at the boundary!" },
          formula: "$$F(x) = \\int_I f(x, t)\\,dt \\implies F'(x) = \\int_I \\frac{\\partial f}{\\partial x}(x, t)\\,dt$$",
          example: {
            problem: { fr: "Pour $F(x) = \\int_0^{+\\infty} e^{-xt}\\,dt = \\frac{1}{x}$ ($x > 0$), calculer $F'(x)$ et en déduire $\\int_0^{+\\infty} t e^{-2t}\\,dt$.", en: "Differentiate $F(x) = \\int_0^{+\\infty} e^{-xt}\\,dt = 1/x$ to find $\\int_0^{+\\infty} t e^{-2t}\\,dt$." },
            steps: [
              { title: { fr: "Dériver sous le signe intégral sur $[a, +\\infty[$ ($a > 0$)", en: "Differentiate under the integral" }, detail: { fr: "$F'(x) = -\\int_0^{+\\infty} t e^{-xt}\\,dt = -\\frac{1}{x^2}$.", en: "$F'(x) = -1/x^2$." } },
              { title: { fr: "Évaluer en $x = 2$", en: "Evaluate at $x=2$" }, detail: { fr: "$\\int_0^{+\\infty} t e^{-2t}\\,dt = \\frac{1}{2^2} = 0{,}25$.", en: "$0.25$." } }
            ],
            conclusion: { fr: "$\\int_0^{+\\infty} t e^{-2t}\\,dt = 0{,}25$.", en: "$0.25$." }
          },
          exercises: [
            { question: { fr: "Calculer $\\int_0^{+\\infty} t e^{-t}\\,dt$.", en: "$\\int_0^{+\\infty} t e^{-t}\\,dt$?" }, answers: ["1"], hint: { fr: "$1/1^2$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Calculer $\\int_0^{+\\infty} t e^{-2t}\\,dt$.", en: "$\\int_0^{+\\infty} t e^{-2t}\\,dt$?" }, answers: ["0.25", "1/4"], hint: { fr: "$1/4$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
            { question: { fr: "Pour $F(x) = \\int_0^1 e^{xt}\\,dt$, calculer $F'(0)$.", en: "$F'(0)$ for $F(x) = \\int_0^1 e^{xt}\\,dt$?" }, answers: ["0.5", "1/2"], hint: { fr: "$\\int_0^1 t\\,dt = 1/2$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "Pour $F(x) = \\int_0^1 (1 + xt)^2\\,dt$, calculer $F'(0)$.", en: "$F'(0)$ for $\\int_0^1 (1+xt)^2 dt$?" }, answers: ["1"], hint: { fr: "$\\int_0^1 2t\\,dt = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Pour $F(x) = \\int_0^1 \\ln(1 + xt)\\,dt$, calculer $F'(0)$.", en: "$F'(0)$ for $\\int_0^1 \\ln(1+xt)dt$?" }, answers: ["0.5", "1/2"], hint: { fr: "$\\int_0^1 t\\,dt$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "Calculer $\\int_0^{+\\infty} t^2 e^{-2t}\\,dt$ ($= \\frac{2!}{2^3}$).", en: "$\\int_0^{+\\infty} t^2 e^{-2t}\\,dt$?" }, answers: ["0.25", "1/4"], hint: { fr: "$2 / 8 = 1/4$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
            { question: { fr: "Limite en $+\\infty$ de $F(x) = \\int_0^1 \\frac{dt}{1 + x t^2}$ (TCD) ?", en: "$\\lim_{x\\to+\\infty} \\int_0^1 dt/(1+xt^2)$?" }, answers: ["0"], hint: { fr: "$0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Valeur de $F(0)$ pour $F(x) = \\int_0^2 (3 + x t)\\,dt$ ?", en: "$F(0)$ for $\\int_0^2 (3+xt)dt$?" }, answers: ["6"], hint: { fr: "$3 \\times 2$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Valeur de $F'(x)$ pour $F(x) = \\int_0^2 (3 + x t)\\,dt$ ?", en: "$F'(x)$ above?" }, answers: ["2"], hint: { fr: "$\\int_0^2 t\\,dt = 2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Pour $G(x) = \\int_0^x e^{t^2}\\,dt$, calculer $G'(0)$.", en: "$G'(0)$ for $\\int_0^x e^{t^2}dt$?" }, answers: ["1"], hint: { fr: "$e^0 = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "$\\int_0^{+\\infty} t e^{-5t}\\,dt$ ?", en: "$\\int_0^{+\\infty} t e^{-5t}\\,dt$?" }, answers: ["0.04", "1/25"], hint: { fr: "$1/25$.", en: "$0.04$." }, solution: { fr: "$0{,}04$.", en: "$0.04$." } },
        { question: { fr: "$F'(0)$ pour $F(x) = \\int_0^2 e^{xt}\\,dt$ ?", en: "$F'(0)$ for $\\int_0^2 e^{xt}dt$?" }, answers: ["2"], hint: { fr: "$\\int_0^2 t\\,dt = 2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "$\\int_0^{+\\infty} t^2 e^{-t}\\,dt$ ?", en: "$\\int_0^{+\\infty} t^2 e^{-t}\\,dt$?" }, answers: ["2"], hint: { fr: "$2!$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "$\\lim_{x\\to+\\infty} \\int_0^1 e^{-xt}\\,dt$ ?", en: "$\\lim_{x\\to+\\infty} \\int_0^1 e^{-xt}dt$?" }, answers: ["0"], hint: { fr: "$0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
        { question: { fr: "$F'(0)$ pour $F(x) = \\int_0^1 \\sin(xt)\\,dt$ ?", en: "$F'(0)$ for $\\int_0^1 \\sin(xt)dt$?" }, answers: ["0.5", "1/2"], hint: { fr: "$\\int_0^1 t\\,dt$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } }
      ]
    }
  },
  {
    yearId: "pc",
    themeId: "pc-algebre",
    chapter: {
      id: "pc-isometries-lgn",
      title: { fr: "Endomorphismes orthogonaux (isométries) et matrices orthogonales", en: "Orthogonal Endomorphisms & Orthogonal Matrices" },
      subtitle: { fr: "Groupe orthogonal $O_n(\\mathbb{R})$, $SO_n(\\mathbb{R})$, rotations 2D/3D et réflexions", en: "Orthogonal group $O_n(\\mathbb{R})$, $SO_n(\\mathbb{R})$, 2D/3D rotations & reflections" },
      sections: [
        {
          title: { fr: "1. Isométries vectorielles $O_n(\\mathbb{R})$, rotations et réflexions", en: "1. Orthogonal Group $O_n(\\mathbb{R})$, Rotations & Reflections" },
          content: {
            fr: "**Groupe orthogonal $O_n(\\mathbb{R})$ :**\nUne matrice $P \\in \\mathcal{M}_n(\\mathbb{R})$ est orthogonale ssi $P^T P = I_n$ (soit $P^{-1} = P^T$), ce qui équivaut à ce que ses colonnes forment une base orthonormée ou que $\\|PX\\| = \\|X\\|$ pour tout $X$. On a $\\det(P) = \\pm 1$ ($SO_n(\\mathbb{R})$ : isométries directes, $\\det = +1$).\n\n**Classification en dimensions 2 et 3 :**\n- En dimension $2$ : $SO_2(\\mathbb{R})$ = rotations d'angle $\\theta$ ; $O_2 \\setminus SO_2$ = réflexions orthogonales ($\\text{Tr} = 0, \\det = -1$).\n- En dimension $3$ : toute matrice de $SO_3(\\mathbb{R})$ est une rotation autour d'un axe dirigé par $\\ker(R - I_3)$, d'angle $\\theta$ vérifiant $\\text{Tr}(R) = 1 + 2\\cos\\theta$.",
            en: "**Orthogonal group:** $P^T P = I_n$, $\\det P = \\pm 1$. In 2D: rotations ($\\det=+1$) and reflections ($\\det=-1, \\text{Tr}=0$). In 3D: rotations satisfy $\\text{Tr}(R) = 1 + 2\\cos\\theta$."
          },
          tip: { fr: "En dimension $2$, toute matrice orthogonale directe est une rotation $\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix}$, et toute orthogonale indirecte ($\\det = -1$) est une **réflexion** de trace nulle !", en: "In 2D, $\\det = -1$ orthogonal matrices are always reflections with trace $0$!" },
          formula: "$$P^T P = I_n \\; ; \\; \\text{Tr}(R_{\\theta}^{3D}) = 1 + 2\\cos\\theta \\; ; \\; P(|\\bar{X}_n - m| \\ge \\varepsilon) \\le \\frac{\\sigma^2}{n\\varepsilon^2}$$",
          example: {
            problem: { fr: "Une rotation 3D $R \\in SO_3(\\mathbb{R})$ a pour trace $2$. Calculer $\\cos\\theta$.", en: "A 3D rotation has trace $2$. Find $\\cos\\theta$." },
            steps: [
              { title: { fr: "Utiliser $\\text{Tr}(R) = 1 + 2\\cos\\theta$", en: "Use trace formula" }, detail: { fr: "$1 + 2\\cos\\theta = 2 \\implies \\cos\\theta = 0{,}5$ ($\\theta = \\pm \\pi/3$).", en: "$\\cos\\theta = 0.5$." } }
            ],
            conclusion: { fr: "$\\cos\\theta = 0{,}5$.", en: "$0.5$." }
          },
          exercises: [
            { question: { fr: "Déterminant d'une rotation $R \\in SO_3(\\mathbb{R})$ ?", en: "$\\det$ of a 3D rotation?" }, answers: ["1"], hint: { fr: "$1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Trace d'une réflexion orthogonale dans $\\mathbb{R}^2$ ?", en: "Trace of a 2D reflection?" }, answers: ["0"], hint: { fr: "$1 + (-1) = 0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Trace d'une rotation 3D d'angle $\\pi/2$ ?", en: "Trace of a 3D $\\pi/2$ rotation?" }, answers: ["1"], hint: { fr: "$1 + 2\\cos(\\pi/2)$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Trace d'une rotation 3D d'angle $\\pi$ (demi-tour) ?", en: "Trace of a 3D half-turn?" }, answers: ["-1"], hint: { fr: "$1 + 2(-1)$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } },
            { question: { fr: "Si $P \\in O_4(\\mathbb{R})$ et $\\|X\\| = 7$, que vaut $\\|P X\\|$ ?", en: "$\\|PX\\|$ if $P \\in O_4(\\mathbb{R})$ and $\\|X\\|=7$?" }, answers: ["7"], hint: { fr: "Conservation de la norme.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
            { question: { fr: "Trace d'une réflexion par rapport à un plan dans $\\mathbb{R}^3$ ?", en: "Trace of a reflection across a plane in $\\mathbb{R}^3$?" }, answers: ["1"], hint: { fr: "$1 + 1 - 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Majorant de Bienaymé-Tchebychev $\\frac{\\sigma^2}{n\\varepsilon^2}$ pour $\\sigma^2 = 1$, $n = 100$, $\\varepsilon = 0{,}5$ ?", en: "Chebyshev bound for $\\sigma^2=1, n=100, \\varepsilon=0.5$?" }, answers: ["0.04", "1/25"], hint: { fr: "$1 / 25$.", en: "$0.04$." }, solution: { fr: "$0{,}04$.", en: "$0.04$." } },
            { question: { fr: "Nombre $n$ minimal pour que $\\frac{1}{n (0{,}1)^2} \\le 0{,}05$ ?", en: "Minimum $n$ for $1/(0.01 n) \\le 0.05$?" }, answers: ["2000"], hint: { fr: "$100 / 0{,}05 = 2000$.", en: "$2000$." }, solution: { fr: "$2000$.", en: "$2000$." } },
            { question: { fr: "Module de toute valeur propre complexe d'une matrice orthogonale ?", en: "Modulus of any complex eigenvalue of an orthogonal matrix?" }, answers: ["1"], hint: { fr: "$1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Déterminant d'une réflexion dans $\\mathbb{R}^n$ ?", en: "$\\det$ of a hyperplane reflection?" }, answers: ["-1"], hint: { fr: "$-1$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "$\\cos\\theta$ d'une rotation 3D de trace $1$ ?", en: "$\\cos\\theta$ of 3D rotation with trace $1$?" }, answers: ["0"], hint: { fr: "$0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
        { question: { fr: "Trace d'une rotation 3D d'angle $\\pi/3$ ?", en: "Trace of 3D $\\pi/3$ rotation?" }, answers: ["2"], hint: { fr: "$1 + 2(0{,}5)$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "Majorant $\\frac{\\sigma^2}{n\\varepsilon^2}$ pour $\\sigma^2=4, n=400, \\varepsilon=0{,}5$ ?", en: "Chebyshev bound for $\\sigma^2=4, n=400, \\varepsilon=0.5$?" }, answers: ["0.04", "1/25"], hint: { fr: "$4 / 100$.", en: "$0.04$." }, solution: { fr: "$0{,}04$.", en: "$0.04$." } },
        { question: { fr: "$\\|P^{-1} X\\|$ si $P \\in O_3(\\mathbb{R})$ et $\\|X\\| = 9$ ?", en: "$\\|P^{-1}X\\|$ for $P\\in O_3, \\|X\\|=9$?" }, answers: ["9"], hint: { fr: "$9$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
        { question: { fr: "$\\det(-I_3)$ ?", en: "$\\det(-I_3)$?" }, answers: ["-1"], hint: { fr: "$(-1)^3$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } }
      ]
    }
  },
  {
    yearId: "psi",
    themeId: "psi-analyse",
    chapter: {
      id: "psi-series-integrales-cvd",
      title: { fr: "Intégrales généralisées et théorème de convergence dominée", en: "Improper Integrals & Dominated Convergence Theorem" },
      subtitle: { fr: "Critères de Riemann, intégrabilité, comparaison et théorème de convergence dominée (TCD)", en: "Riemann tests, integrability, comparison & Dominated Convergence Theorem" },
      sections: [
        {
          title: { fr: "1. Intégrales sur un intervalle quelconque et convergence dominée", en: "1. Improper Integrals & Dominated Convergence" },
          content: {
            fr: "**Intégrales généralisées (Riemann et intégrabilité) :**\n- En $+\\infty$ : $\\int_1^{+\\infty} \\frac{dt}{t^\\alpha}$ converge $\\iff \\alpha > 1$. En $0^+$ : $\\int_0^1 \\frac{dt}{t^\\alpha}$ converge $\\iff \\alpha < 1$.\n- Une fonction $f$ continue par morceaux sur $I$ est **intégrable** sur $I$ ssi $\\int_I |f(t)|\\,dt < +\\infty$ (critères de comparaison et d'équivalents pour fonctions positives).\n\n**Théorème de Convergence Dominée (TCD) :**\nSi $f_n \\to f$ simplement sur $I$ et s'il existe une fonction $\\varphi$ intégrable sur $I$ telle que $|f_n| \\le \\varphi$ pour tout $n$, alors $\\lim_{n\\to+\\infty} \\int_I f_n(t)\\,dt = \\int_I f(t)\\,dt$.",
            en: "**Improper integrals:** Riemann tests at $+\\infty$ ($\\alpha > 1$) and $0^+$ ($\\alpha < 1$), integrability, and Dominated Convergence Theorem ($|f_n| \\le \\varphi \\in L^1 \\implies \\lim \\int f_n = \\int f$)."
          },
          tip: { fr: "Pour une série à termes de signe quelconque, teste d'abord la **convergence absolue** $\\sum |u_n|$ ; si elle échoue, utilise le CSSA ou un développement asymptotique !", en: "Test absolute convergence first; if it fails, try alternating series (CSSA) or asymptotic expansion!" },
          formula: "$$\\sum f(n) \\text{ cv} \\iff \\int_1^{+\\infty} f(t)\\,dt \\text{ cv} \\quad ; \\quad |R_N| \\le a_{N+1} \\; (\\text{CSSA})$$",
          example: {
            problem: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\frac{2^n}{3^n}$ et un majorant du reste $|R_9|$ de $\\sum_{n=1}^{+\\infty} \\frac{(-1)^{n-1}}{n}$.", en: "Compute $\\sum (2/3)^n$ and bound $|R_9|$ for $\\sum (-1)^{n-1}/n$." },
            steps: [
              { title: { fr: "Série géométrique", en: "Geometric series" }, detail: { fr: "$\\frac{1}{1 - 2/3} = 3$.", en: "$3$." } },
              { title: { fr: "CSSA pour le reste $R_9$", en: "CSSA remainder" }, detail: { fr: "$|R_9| \\le a_{10} = \\frac{1}{10} = 0{,}1$.", en: "$|R_9| \\le 0.1$." } }
            ],
            conclusion: { fr: "Somme $= 3$ et $|R_9| \\le 0{,}1$.", en: "$3$ and $0.1$." }
          },
          exercises: [
            { question: { fr: "Somme $\\sum_{n=0}^{+\\infty} \\frac{1}{4^n}$ (fraction) ?", en: "$\\sum_{n=0}^{+\\infty} 4^{-n}$?" }, answers: ["4/3", "1.333"], hint: { fr: "$1/(1-1/4)$.", en: "$4/3$." }, solution: { fr: "$4/3$.", en: "$4/3$." } },
            { question: { fr: "Majorant CSSA de $|R_4|$ pour $\\sum_{n=1}^{+\\infty} \\frac{(-1)^n}{n^2}$ ?", en: "CSSA bound on $|R_4|$ for $\\sum (-1)^n/n^2$?" }, answers: ["0.04", "1/25"], hint: { fr: "$1/5^2$.", en: "$0.04$." }, solution: { fr: "$0{,}04$.", en: "$0.04$." } },
            { question: { fr: "Calculer $\\int_1^{+\\infty} \\frac{dt}{t^4}$ (fraction).", en: "$\\int_1^{+\\infty} dt/t^4$?" }, answers: ["1/3", "0.333"], hint: { fr: "$1/3$.", en: "$1/3$." }, solution: { fr: "$1/3$.", en: "$1/3$." } },
            { question: { fr: "La série $\\sum_{n\\ge 2} \\frac{1}{n\\ln n}$ converge-t-elle ? (1/0)", en: "Does $\\sum 1/(n\\ln n)$ converge? (1/0)" }, answers: ["0"], hint: { fr: "Primitive $\\ln(\\ln t) \\to +\\infty$.", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } },
            { question: { fr: "La série $\\sum_{n\\ge 2} \\frac{1}{n(\\ln n)^2}$ converge-t-elle ? (1/0)", en: "Does $\\sum 1/(n(\\ln n)^2)$ converge? (1/0)" }, answers: ["1"], hint: { fr: "Primitive $-1/\\ln t$ converge.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
            { question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\int_0^{+\\infty} \\frac{2e^{-t}}{1 + t/n}\\,dt$ (TCD).", en: "$\\lim \\int_0^{+\\infty} 2e^{-t}/(1+t/n)\\,dt$?" }, answers: ["2"], hint: { fr: "$2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Somme $\\sum_{n=1}^{+\\infty} \\frac{1}{n(n+1)}$ ?", en: "$\\sum_{n=1}^{+\\infty} 1/(n(n+1))$?" }, answers: ["1"], hint: { fr: "Télescopique.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\frac{(\\ln 3)^n}{n!}$.", en: "$\\sum_{n=0}^{+\\infty} (\\ln 3)^n/n!$?" }, answers: ["3"], hint: { fr: "$e^{\\ln 3}$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Calculer $\\int_0^1 \\frac{dt}{\\sqrt{t}}$.", en: "$\\int_0^1 dt/\\sqrt{t}$?" }, answers: ["2"], hint: { fr: "$2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Pour $\\sum_{n\\ge 1} \\frac{1}{n^\\alpha}$, valeur seuil de $\\alpha$ séparant divergence et convergence ?", en: "Threshold $\\alpha$ for $\\sum 1/n^\\alpha$?" }, answers: ["1"], hint: { fr: "$1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "$\\sum_{n=0}^{+\\infty} (3/5)^n$ ?", en: "$\\sum_{n=0}^{+\\infty} (3/5)^n$?" }, answers: ["2.5", "5/2"], hint: { fr: "$1/(2/5)$.", en: "$2.5$." }, solution: { fr: "$2{,}5$.", en: "$2.5$." } },
        { question: { fr: "Majorant CSSA de $|R_3|$ pour $\\sum_{n\\ge 1} \\frac{(-1)^n}{2n}$ ?", en: "CSSA bound on $|R_3|$ for $\\sum (-1)^n/(2n)$?" }, answers: ["0.125", "1/8"], hint: { fr: "$1/8$.", en: "$0.125$." }, solution: { fr: "$0{,}125$.", en: "$0.125$." } },
        { question: { fr: "$\\int_0^{+\\infty} 3 e^{-3t}\\,dt$ ?", en: "$\\int_0^{+\\infty} 3e^{-3t}\\,dt$?" }, answers: ["1"], hint: { fr: "$1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "$\\sum_{n\\ge 2} \\frac{1}{n\\ln n}$ converge ? (1/0)", en: "$\\sum 1/(n\\ln n)$ converges? (1/0)" }, answers: ["0"], hint: { fr: "$0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
        { question: { fr: "$\\sum_{n=0}^{+\\infty} \\frac{(\\ln 4)^n}{n!}$ ?", en: "$\\sum (\\ln 4)^n/n!$?" }, answers: ["4"], hint: { fr: "$4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } }
      ]
    }
  },
  {
    yearId: "psi",
    themeId: "psi-algebre",
    chapter: {
      id: "psi-couples-va-generatrices",
      title: { fr: "Couples de variables aléatoires et fonctions génératrices", en: "Joint Discrete Random Variables & PGFs" },
      subtitle: { fr: "Lois marginales, covariance $\\text{Cov}(X,Y)$, Cauchy-Schwarz probabiliste et $G_X(t)$", en: "Marginal laws, covariance, correlation & probability generating functions" },
      sections: [
        {
          title: { fr: "1. Couples de VA, covariance et fonctions génératrices", en: "1. Joint RVs, Covariance & PGFs" },
          content: {
            fr: "**Covariance et variance d'une somme :**\n$$\\text{Cov}(X, Y) = E(XY) - E(X)E(Y) \\quad ; \\quad V(X + Y) = V(X) + V(Y) + 2\\,\\text{Cov}(X, Y).$$\nSi $X$ et $Y$ sont indépendantes, $\\text{Cov}(X, Y) = 0$ (attention : la réciproque est fausse !). Par Cauchy-Schwarz, $|\\text{Cov}(X, Y)| \\le \\sigma(X)\\sigma(Y)$.\n\n**Fonction génératrice :** $G_X(t) = E(t^X)$, $G_X'(1) = E(X)$ et $G_{X+Y} = G_X G_Y$ si $X \\perp Y$.",
            en: "**Covariance:** $\\text{Cov}(X,Y) = E(XY) - E(X)E(Y)$, $V(X+Y) = V(X)+V(Y)+2\\text{Cov}(X,Y)$. **PGF:** $G_X'(1) = E(X)$."
          },
          tip: { fr: "Retiens bien $V(X - Y) = V(X) + V(Y) - 2\\,\\text{Cov}(X, Y)$ : le signe devant $V(Y)$ reste toujours **plus** !", en: "In $V(X-Y) = V(X) + V(Y) - 2\\text{Cov}(X,Y)$, the sign before $V(Y)$ is ALWAYS plus!" },
          formula: "$$\\text{Cov}(X, Y) = E(XY) - E(X)E(Y) \\quad ; \\quad V(X + Y) = V(X) + V(Y) + 2\\,\\text{Cov}(X, Y)$$",
          example: {
            problem: { fr: "Sachant $V(X) = 4$, $V(Y) = 9$ et $\\text{Cov}(X, Y) = 3$, calculer $V(X + Y)$ et le coefficient de corrélation $\\rho(X, Y)$.", en: "Given $V(X)=4, V(Y)=9, \\text{Cov}(X,Y)=3$, compute $V(X+Y)$ and correlation $\\rho$." },
            steps: [
              { title: { fr: "Variance de la somme", en: "Variance of sum" }, detail: { fr: "$V(X + Y) = 4 + 9 + 2(3) = 19$.", en: "$19$." } },
              { title: { fr: "Corrélation $\\rho = \\text{Cov} / (\\sigma_X \\sigma_Y)$", en: "Correlation" }, detail: { fr: "$\\rho = \\frac{3}{2 \\times 3} = 0{,}5$.", en: "$0.5$." } }
            ],
            conclusion: { fr: "$V(X+Y) = 19$ et $\\rho(X,Y) = 0{,}5$.", en: "$19$ and $0.5$." }
          },
          exercises: [
            { question: { fr: "Calculer $\\text{Cov}(X, Y)$ si $E(XY) = 14$, $E(X) = 3$ et $E(Y) = 4$.", en: "$\\text{Cov}(X,Y)$ if $E(XY)=14, E(X)=3, E(Y)=4$?" }, answers: ["2"], hint: { fr: "$14 - 12$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Si $V(X) = 5, V(Y) = 7$ et $\\text{Cov}(X, Y) = 2$, calculer $V(X + Y)$.", en: "$V(X+Y)$ for $5, 7, 2$?" }, answers: ["16"], hint: { fr: "$5 + 7 + 4$.", en: "$16$." }, solution: { fr: "$16$.", en: "$16$." } },
            { question: { fr: "Dans l'exercice précédent, calculer $V(X - Y)$.", en: "$V(X-Y)$ above?" }, answers: ["8"], hint: { fr: "$5 + 7 - 4$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
            { question: { fr: "Si $X$ et $Y$ sont indépendantes avec $V(X) = 3$ et $V(Y) = 6$, calculer $V(X - Y)$.", en: "$V(X-Y)$ for independent $V(X)=3, V(Y)=6$?" }, answers: ["9"], hint: { fr: "$3 + 6$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
            { question: { fr: "Calculer $\\text{Cov}(X, X)$ sachant $V(X) = 11$.", en: "$\\text{Cov}(X,X)$ if $V(X)=11$?" }, answers: ["11"], hint: { fr: "$\\text{Cov}(X,X) = V(X)$.", en: "$11$." }, solution: { fr: "$11$.", en: "$11$." } },
            { question: { fr: "Calculer $\\text{Cov}(2X, 3Y)$ si $\\text{Cov}(X, Y) = 4$.", en: "$\\text{Cov}(2X, 3Y)$ if $\\text{Cov}(X,Y)=4$?" }, answers: ["24"], hint: { fr: "$2 \\times 3 \\times 4$.", en: "$24$." }, solution: { fr: "$24$.", en: "$24$." } },
            { question: { fr: "Corrélation $\\rho(X, 5X + 1)$ (relation affine croissante) ?", en: "Correlation $\\rho(X, 5X+1)$?" }, answers: ["1"], hint: { fr: "$+1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Si $G_X(t) = e^{4(t-1)}$, calculer $E(X)$.", en: "$E(X)$ if $G_X(t) = e^{4(t-1)}$?" }, answers: ["4"], hint: { fr: "$4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Si $X$ et $Y$ indépendantes avec $E(X) = 5$ et $E(Y) = 6$, calculer $E(XY)$.", en: "$E(XY)$ for independent $E(X)=5, E(Y)=6$?" }, answers: ["30"], hint: { fr: "$5 \\times 6$.", en: "$30$." }, solution: { fr: "$30$.", en: "$30$." } },
            { question: { fr: "Si $\\sigma(X) = 2$, $\\sigma(Y) = 5$ et $\\text{Cov}(X,Y) = -5$, calculer $\\rho(X, Y)$.", en: "Correlation if $\\sigma_X=2, \\sigma_Y=5, \\text{Cov}=-5$?" }, answers: ["-0.5", "-1/2"], hint: { fr: "$-5 / 10$.", en: "$-0.5$." }, solution: { fr: "$-0{,}5$.", en: "$-0.5$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "$\\text{Cov}(X,Y)$ si $E(XY)=20, E(X)=4, E(Y)=4$ ?", en: "$\\text{Cov}(X,Y)$ for $20, 4, 4$?" }, answers: ["4"], hint: { fr: "$20 - 16$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
        { question: { fr: "$V(X + Y)$ si $V(X)=3, V(Y)=5, \\text{Cov}(X,Y)=1$ ?", en: "$V(X+Y)$ for $3, 5, 1$?" }, answers: ["10"], hint: { fr: "$3+5+2$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } },
        { question: { fr: "$\\text{Cov}(3X, -2Y)$ si $\\text{Cov}(X,Y) = 2$ ?", en: "$\\text{Cov}(3X,-2Y)$ if $\\text{Cov}=2$?" }, answers: ["-12"], hint: { fr: "$-6 \\times 2$.", en: "$-12$." }, solution: { fr: "$-12$.", en: "$-12$." } },
        { question: { fr: "$\\rho(X, -2X + 7)$ ?", en: "$\\rho(X, -2X+7)$?" }, answers: ["-1"], hint: { fr: "$-1$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } },
        { question: { fr: "$E(X)$ si $G_X(t) = (0{,}5 + 0{,}5t)^8$ ?", en: "$E(X)$ if $G_X(t) = (0.5+0.5t)^8$?" }, answers: ["4"], hint: { fr: "$4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } }
      ]
    }
  }
];
