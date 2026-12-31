// Revision Space Data: Flashcards, Flash MCQ Tests & Mind Maps for all 24 chapters (FR & EN + LaTeX)
window.RevisionAPI = (function() {
  // Handcrafted bespoke data for every chapter
  const DATA = {
    "2nde-ensembles": {
      flashcards: [
        { q: { fr: "Ordre d'inclusion des 5 grands ensembles de nombres ?", en: "Inclusion order of the 5 main number sets?" }, a: { fr: "$\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$", en: "$\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$" } },
        { q: { fr: "Différence entre $I \\cap J$ et $I \\cup J$ ?", en: "Difference between $I \\cap J$ and $I \\cup J$?" }, a: { fr: "$I \\cap J$ : réels dans $I$ **et** $J$.\n$I \\cup J$ : réels dans $I$ **ou** $J$.", en: "$I \\cap J$: in $I$ **and** $J$.\n$I \\cup J$: in $I$ **or** $J$." } },
        { q: { fr: "Que signifie l'inégalité $|x - a| \\le r$ ?", en: "What does $|x - a| \\le r$ mean?" }, a: { fr: "La distance entre $x$ et $a$ est $\\le r$, soit $x \\in [a - r ; a + r]$.", en: "Distance between $x$ and $a$ is $\\le r$, i.e. $x \\in [a - r ; a + r]$." } },
        { q: { fr: "Comment calculer le centre et le rayon de $[a ; b]$ ?", en: "How to find midpoint and radius of $[a ; b]$?" }, a: { fr: "Centre $= \\frac{a+b}{2}$ et rayon $r = \\frac{b-a}{2}$.", en: "Midpoint $= \\frac{a+b}{2}$ and radius $r = \\frac{b-a}{2}$." } },
        { q: { fr: "$\\frac{1}{3}$ appartient-il à $\\mathbb{D}$ ?", en: "Does $\\frac{1}{3}$ belong to $\\mathbb{D}$?" }, a: { fr: "**Non**, son écriture décimale est infinie ($0{,}333\\dots$). Il appartient à $\\mathbb{Q}$.", en: "**No**, its decimal expansion never ends. It belongs to $\\mathbb{Q}$." } }
      ],
      mcqs: [
        { q: { fr: "Quel nombre n'appartient PAS à $\\mathbb{Q}$ ?", en: "Which number is NOT in $\\mathbb{Q}$?" }, options: ["$-\\frac{7}{3}$", "$0{,}125$", "$\\sqrt{2}$", "$\\sqrt{9}$"], correct: 2, exp: { fr: "$\\sqrt{2}$ est irrationnel, alors que $\\sqrt{9} = 3 \\in \\mathbb{N}$.", en: "$\\sqrt{2}$ is irrational, while $\\sqrt{9} = 3$." } },
        { q: { fr: "L'inégalité $|x - 3| \\le 5$ équivaut à :", en: "$|x - 3| \\le 5$ is equivalent to:" }, options: ["$x \\in [-2 ; 8]$", "$x \\in [3 ; 8]$", "$x \\in [-5 ; 5]$", "$x \\in [-8 ; 2]$"], correct: 0, exp: { fr: "$[3 - 5 ; 3 + 5] = [-2 ; 8]$.", en: "$[3 - 5 ; 3 + 5] = [-2 ; 8]$." } },
        { q: { fr: "Que vaut $[1 ; 6] \\cap [4 ; 9]$ ?", en: "What is $[1 ; 6] \\cap [4 ; 9]$?" }, options: ["$[1 ; 9]$", "$[4 ; 6]$", "$[1 ; 4]$", "$[6 ; 9]$"], correct: 1, exp: { fr: "La partie commune aux deux intervalles est $[4 ; 6]$.", en: "The overlap is $[4 ; 6]$." } },
        { q: { fr: "Combien vaut $|-4| + |2 - 7|$ ?", en: "What is $|-4| + |2 - 7|$?" }, options: ["$1$", "$-1$", "$9$", "$11$"], correct: 2, exp: { fr: "$4 + 5 = 9$.", en: "$4 + 5 = 9$." } },
        { q: { fr: "Le centre de l'intervalle $[-5 ; 9]$ est :", en: "The midpoint of $[-5 ; 9]$ is:" }, options: ["$7$", "$2$", "$4$", "$-2$"], correct: 1, exp: { fr: "$\\frac{-5 + 9}{2} = 2$.", en: "$\\frac{-5 + 9}{2} = 2$." } }
      ],
      mindmap: {
        center: { fr: "Ensembles & Valeur absolue", en: "Sets & Absolute Value" },
        branches: [
          { title: { fr: "Ensembles", en: "Number Sets" }, color: "#a855f7", nodes: ["$\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$", { fr: "$\\sqrt{2}, \\pi \\in \\mathbb{R} \\setminus \\mathbb{Q}$", en: "$\\sqrt{2}, \\pi$ irrational" }] },
          { title: { fr: "Intervalles", en: "Intervals" }, color: "#38bdf8", nodes: [{ fr: "$[a;b]$ fermé · $]a;b[$ ouvert", en: "$[a;b]$ closed · $]a;b[$ open" }, { fr: "Longueur $b-a$, centre $\\frac{a+b}{2}$", en: "Length $b-a$, midpoint $\\frac{a+b}{2}$" }] },
          { title: { fr: "Opérations", en: "Operations" }, color: "#ec4899", nodes: [{ fr: "$I \\cap J$ : commun (ET)", en: "$I \\cap J$: overlap (AND)" }, { fr: "$I \\cup J$ : ensemble (OU)", en: "$I \\cup J$: combined (OR)" }] },
          { title: { fr: "Valeur absolue", en: "Absolute Value" }, color: "#22c55e", nodes: ["$|x - a| = \\text{dist}(x, a)$", "$|x - a| \\le r \\iff x \\in [a-r ; a+r]$"] }
        ]
      }
    },
    "2nde-arithmetique": {
      flashcards: [
        { q: { fr: "Écriture générale d'un entier pair / impair ?", en: "General form of even / odd integers?" }, a: { fr: "Pair : $2k$. Impair : $2k + 1$ ($k \\in \\mathbb{Z}$).", en: "Even: $2k$. Odd: $2k + 1$ ($k \\in \\mathbb{Z}$)." } },
        { q: { fr: "Définition d'un nombre premier ?", en: "Definition of a prime number?" }, a: { fr: "Entier $p \\ge 2$ admettant exactement **deux diviseurs positifs** : $1$ et $p$.", en: "Integer $p \\ge 2$ with exactly **two positive divisors**: $1$ and $p$." } },
        { q: { fr: "$1$ est-il premier ? Quel est le seul premier pair ?", en: "Is $1$ prime? Only even prime?" }, a: { fr: "$1$ n'est **pas** premier. **$2$** est le seul premier pair.", en: "$1$ is **not** prime. **$2$** is the only even prime." } },
        { q: { fr: "Condition sur le reste dans $a = bq + r$ ?", en: "Condition on remainder in $a = bq + r$?" }, a: { fr: "$0 \\le r < b$.", en: "$0 \\le r < b$." } },
        { q: { fr: "Comment prouver que $n$ est premier rapidement ?", en: "Fast way to check if $n$ is prime?" }, a: { fr: "Tester la divisibilité par tous les premiers $p \\le \\sqrt{n}$.", en: "Test divisibility by primes $p \\le \\sqrt{n}$." } }
      ],
      mcqs: [
        { q: { fr: "Quel nombre est premier ?", en: "Which number is prime?" }, options: ["$1$", "$21$", "$29$", "$39$"], correct: 2, exp: { fr: "$21=3\\times 7$, $39=3\\times 13$, $1$ n'est pas premier. $29$ est premier.", en: "$29$ has only $1$ and $29$ as divisors." } },
        { q: { fr: "Décomposition en facteurs premiers de $72$ :", en: "Prime factorization of $72$:" }, options: ["$2^2 \\times 3^3$", "$2^3 \\times 3^2$", "$8 \\times 9$", "$2^4 \\times 3$"], correct: 1, exp: { fr: "$72 = 8 \\times 9 = 2^3 \\times 3^2$.", en: "$72 = 8 \\times 9 = 2^3 \\times 3^2$." } },
        { q: { fr: "Le carré d'un entier impair est toujours :", en: "The square of an odd integer is always:" }, options: [{ fr: "Pair", en: "Even" }, { fr: "Impair", en: "Odd" }, { fr: "Premier", en: "Prime" }, { fr: "Multiple de $3$", en: "Multiple of $3$" }], correct: 1, exp: { fr: "$(2k+1)^2 = 2(2k^2+2k) + 1$.", en: "$(2k+1)^2 = 2(2k^2+2k) + 1$." } },
        { q: { fr: "Reste de la division de $47$ par $6$ :", en: "Remainder of $47$ divided by $6$:" }, options: ["$1$", "$3$", "$5$", "$7$"], correct: 2, exp: { fr: "$47 = 6 \\times 7 + 5$.", en: "$47 = 6 \\times 7 + 5$." } },
        { q: { fr: "Forme irréductible de $\\frac{45}{75}$ :", en: "Reduced form of $\\frac{45}{75}$:" }, options: ["$\\frac{9}{15}$", "$\\frac{3}{5}$", "$\\frac{5}{8}$", "$\\frac{2}{3}$"], correct: 1, exp: { fr: "On divise par $\\text{PGCD}(45,75)=15$.", en: "Divide by $\\gcd(45,75) = 15$." } }
      ],
      mindmap: {
        center: { fr: "Arithmétique", en: "Arithmetic" },
        branches: [
          { title: { fr: "Divisibilité", en: "Divisibility" }, color: "#a855f7", nodes: ["$a = k \\cdot b$", { fr: "Division : $a = bq + r$, $0 \\le r < b$", en: "Division: $a = bq + r$, $0 \\le r < b$" }] },
          { title: { fr: "Parité", en: "Parity" }, color: "#38bdf8", nodes: [{ fr: "Pair : $2k$", en: "Even: $2k$" }, { fr: "Impair : $2k + 1$", en: "Odd: $2k + 1$" }] },
          { title: { fr: "Nombres premiers", en: "Primes" }, color: "#ec4899", nodes: ["$2, 3, 5, 7, 11, 13, 17, 19\\dots$", { fr: "Test jusqu'à $\\sqrt{n}$", en: "Test up to $\\sqrt{n}$" }] },
          { title: { fr: "Applications", en: "Applications" }, color: "#22c55e", nodes: [{ fr: "Décomposition unique", en: "Unique factorization" }, { fr: "Fractions irréductibles & PGCD", en: "Reduced fractions & GCD" }] }
        ]
      }
    },
    "2nde-calcul-litteral": {
      flashcards: [
        { q: { fr: "Les 3 identités remarquables ?", en: "The 3 notable algebraic identities?" }, a: { fr: "$(a+b)^2 = a^2+2ab+b^2$\n$(a-b)^2 = a^2-2ab+b^2$\n$a^2-b^2 = (a-b)(a+b)$", en: "$(a+b)^2 = a^2+2ab+b^2$\n$(a-b)^2 = a^2-2ab+b^2$\n$a^2-b^2 = (a-b)(a+b)$" } },
        { q: { fr: "Règle du produit nul ?", en: "Zero-Product Property?" }, a: { fr: "$A \\cdot B = 0 \\iff A = 0 \\text{ ou } B = 0$.", en: "$A \\cdot B = 0 \\iff A = 0 \\text{ or } B = 0$." } },
        { q: { fr: "Règle d'or pour une inéquation ?", en: "Golden rule for inequalities?" }, a: { fr: "Multiplier ou diviser par un **négatif inverse le sens** de l'inégalité.", en: "Multiplying/dividing by a **negative flips the sign**." } },
        { q: { fr: "Condition pour $\\frac{A(x)}{B(x)} = 0$ ?", en: "Condition for $\\frac{A(x)}{B(x)} = 0$?" }, a: { fr: "$A(x) = 0$ **et** $B(x) \\neq 0$.", en: "$A(x) = 0$ **and** $B(x) \\neq 0$." } }
      ],
      mcqs: [
        { q: { fr: "Forme développée de $(2x - 3)^2$ :", en: "Expanded form of $(2x - 3)^2$:" }, options: ["$4x^2 - 9$", "$4x^2 - 6x + 9$", "$4x^2 - 12x + 9$", "$2x^2 - 12x + 9$"], correct: 2, exp: { fr: "$(2x)^2 - 2(2x)(3) + 3^2 = 4x^2 - 12x + 9$.", en: "$(2x)^2 - 2(2x)(3) + 3^2 = 4x^2 - 12x + 9$." } },
        { q: { fr: "Factorisation de $9x^2 - 16$ :", en: "Factorization of $9x^2 - 16$:" }, options: ["$(3x-4)^2$", "$(3x-4)(3x+4)$", "$(9x-4)(9x+4)$", "$(3x-8)(3x+2)$"], correct: 1, exp: { fr: "$(3x)^2 - 4^2 = (3x-4)(3x+4)$.", en: "$(3x)^2 - 4^2 = (3x-4)(3x+4)$." } },
        { q: { fr: "Solutions de $(x - 5)(2x + 6) = 0$ :", en: "Solutions of $(x - 5)(2x + 6) = 0$:" }, options: ["$5$ et $3$", "$-5$ et $3$", "$5$ et $-3$", "$5$ et $-6$"], correct: 2, exp: { fr: "$x = 5$ ou $2x = -6 \\iff x = -3$.", en: "$x = 5$ or $x = -3$." } },
        { q: { fr: "L'inéquation $-2x \\ge 8$ équivaut à :", en: "$-2x \\ge 8$ is equivalent to:" }, options: ["$x \\ge -4$", "$x \\le -4$", "$x \\le 4$", "$x \\ge 4$"], correct: 1, exp: { fr: "Diviser par $-2 < 0$ inverse le sens : $x \\le -4$.", en: "Dividing by $-2 < 0$ flips the sign: $x \\le -4$." } }
      ],
      mindmap: {
        center: { fr: "Calcul littéral & Équations", en: "Algebra & Equations" },
        branches: [
          { title: { fr: "Identités", en: "Identities" }, color: "#a855f7", nodes: ["$(a\\pm b)^2 = a^2 \\pm 2ab + b^2$", "$a^2 - b^2 = (a-b)(a+b)$"] },
          { title: { fr: "Produit nul", en: "Zero Product" }, color: "#38bdf8", nodes: ["$A \\cdot B = 0 \\iff A=0 \\text{ ou } B=0$", { fr: "Passer à $=0$ puis factoriser", en: "Set $=0$, then factor" }] },
          { title: { fr: "Quotients", en: "Quotients" }, color: "#ec4899", nodes: ["$A/B = 0 \\iff A=0 \\text{ et } B \\neq 0$", { fr: "Exclure valeurs interdites", en: "Exclude $B=0$" }] },
          { title: { fr: "Inéquations", en: "Inequalities" }, color: "#22c55e", nodes: [{ fr: "Diviser par $<0$ inverse le sens", en: "Divide by $<0$ flips sign" }] }
        ]
      }
    },
    "2nde-fonctions-generalites": {
      flashcards: [
        { q: { fr: "Image vs Antécédent de $y$ ?", en: "Image vs Preimage?" }, a: { fr: "Image de $a$ : calculer $f(a)$ (unique).\nAntécédent de $y$ : résoudre $f(x) = y$ (0, 1 ou plusieurs).", en: "Image of $a$: compute $f(a)$.\nPreimage of $y$: solve $f(x) = y$." } },
        { q: { fr: "Définition d'une fonction paire / impaire ?", en: "Even vs Odd function?" }, a: { fr: "Paire : $f(-x) = f(x)$ (symétrie axe $y$).\nImpaire : $f(-x) = -f(x)$ (symétrie origine $O$).", en: "Even: $f(-x)=f(x)$ ($y$-axis).\nOdd: $f(-x)=-f(x)$ (origin)." } },
        { q: { fr: "Lien entre croissance et ordre ?", en: "Increasing function & order?" }, a: { fr: "Croissante : conserve l'ordre ($a \\le b \\implies f(a) \\le f(b)$).\nDécroissante : inverse l'ordre.", en: "Increasing preserves order; decreasing reverses order." } }
      ],
      mcqs: [
        { q: { fr: "Si $f$ est impaire et $f(3) = -5$, alors $f(-3) =$", en: "If $f$ is odd and $f(3) = -5$, then $f(-3) =$" }, options: ["$-5$", "$5$", "$0$", "$-3$"], correct: 1, exp: { fr: "$f(-3) = -f(3) = -(-5) = 5$.", en: "$f(-3) = -f(3) = 5$." } },
        { q: { fr: "Valeur interdite de $f(x) = \\frac{1}{2x - 8}$ :", en: "Excluded value of $f(x) = \\frac{1}{2x - 8}$:" }, options: ["$0$", "$2$", "$4$", "$-4$"], correct: 2, exp: { fr: "$2x - 8 = 0 \\iff x = 4$.", en: "$2x - 8 = 0 \\iff x = 4$." } },
        { q: { fr: "Minimum sur $\\mathbb{R}$ de $f(x) = (x - 3)^2 + 7$ :", en: "Minimum on $\\mathbb{R}$ of $(x - 3)^2 + 7$:" }, options: ["$3$", "$-3$", "$7$", "$0$"], correct: 2, exp: { fr: "$(x-3)^2 \\ge 0 \\implies f(x) \\ge 7$.", en: "$(x-3)^2 \\ge 0 \\implies f(x) \\ge 7$." } },
        { q: { fr: "Pour $f(x) = 3x - 2$, l'antécédent de $10$ est :", en: "For $f(x) = 3x - 2$, the preimage of $10$ is:" }, options: ["$28$", "$4$", "$3$", "$6$"], correct: 1, exp: { fr: "$3x - 2 = 10 \\iff 3x = 12 \\iff x = 4$.", en: "$3x = 12 \\iff x = 4$." } }
      ],
      mindmap: {
        center: { fr: "Fonctions & Variations", en: "Functions & Variations" },
        branches: [
          { title: { fr: "Lecture", en: "Reading" }, color: "#a855f7", nodes: [{ fr: "Image : $y = f(x)$ (axe $y$)", en: "Image: $y=f(x)$" }, { fr: "Antécédent : $f(x)=y$ (axe $x$)", en: "Preimage: solve $f(x)=y$" }] },
          { title: { fr: "Variations", en: "Monotonicity" }, color: "#38bdf8", nodes: [{ fr: "Croissante : garde l'ordre", en: "Increasing: preserves order" }, { fr: "Décroissante : inverse l'ordre", en: "Decreasing: reverses order" }] },
          { title: { fr: "Extremums", en: "Extrema" }, color: "#ec4899", nodes: [{ fr: "Min / Max sur un intervalle", en: "Min / Max on $I$" }, "$(x-a)^2 + b \\ge b$"] },
          { title: { fr: "Parité", en: "Parity" }, color: "#22c55e", nodes: ["$f(-x)=f(x)$ (paire)", "$f(-x)=-f(x)$ (impaire)"] }
        ]
      }
    },
    "2nde-fonctions-ref": {
      flashcards: [
        { q: { fr: "Que vaut $\\sqrt{x^2}$ pour tout réel $x$ ?", en: "What is $\\sqrt{x^2}$ for any real $x$?" }, a: { fr: "$\\sqrt{x^2} = |x|$ (toujours positif !).", en: "$\\sqrt{x^2} = |x|$ (always nonnegative!)." } },
        { q: { fr: "Variations de la fonction carré $x \\mapsto x^2$ ?", en: "Monotonicity of $x \\mapsto x^2$?" }, a: { fr: "Décroissante sur $]-\\infty ; 0]$, croissante sur $[0 ; +\\infty[$.", en: "Decreasing on $(-\\infty, 0]$, increasing on $[0, +\\infty)$." } },
        { q: { fr: "Domaine et variations de $x \\mapsto \\frac{1}{x}$ ?", en: "Domain & variations of $1/x$?" }, a: { fr: "Définie sur $\\mathbb{R}^*$, décroissante sur $]-\\infty ; 0[$ et sur $]0 ; +\\infty[$.", en: "Defined on $\\mathbb{R}^*$, decreasing on $(-\\infty,0)$ and $(0,+\\infty)$." } },
        { q: { fr: "Parité et variations de $x \\mapsto x^3$ ?", en: "Parity & monotonicity of $x^3$?" }, a: { fr: "Impaire et strictement croissante sur $\\mathbb{R}$.", en: "Odd and strictly increasing on $\\mathbb{R}$." } }
      ],
      mcqs: [
        { q: { fr: "Que vaut $\\sqrt{(-7)^2}$ ?", en: "What is $\\sqrt{(-7)^2}$?" }, options: ["$-7$", "$7$", "$49$", "Impossible"], correct: 1, exp: { fr: "$\\sqrt{(-7)^2} = |-7| = 7$.", en: "$|-7| = 7$." } },
        { q: { fr: "Si $x \\in [-3 ; 2]$, alors $x^2 \\in$", en: "If $x \\in [-3 ; 2]$, then $x^2 \\in$" }, options: ["$[4 ; 9]$", "$[0 ; 9]$", "$[0 ; 4]$", "$[-9 ; 4]$"], correct: 1, exp: { fr: "$0 \\in [-3;2]$ donc min $= 0$ et max $= (-3)^2 = 9$.", en: "Min is $0$ (at $x=0$) and max is $(-3)^2=9$." } },
        { q: { fr: "Solution de $x^3 = -64$ :", en: "Solution of $x^3 = -64$:" }, options: ["$4$", "$-4$", "$-8$", "Aucune"], correct: 1, exp: { fr: "$(-4)^3 = -64$.", en: "$(-4)^3 = -64$." } },
        { q: { fr: "Si $2 \\le x \\le 5$, alors :", en: "If $2 \\le x \\le 5$, then:" }, options: ["$\\frac{1}{2} \\le \\frac{1}{x} \\le \\frac{1}{5}$", "$\\frac{1}{5} \\le \\frac{1}{x} \\le \\frac{1}{2}$", "$\\frac{1}{x} \\ge 2$", "$\\frac{1}{x} \\le -\\frac{1}{5}$"], correct: 1, exp: { fr: "La fonction inverse renverse l'ordre sur $]0;+\\infty[$.", en: "$1/x$ reverses inequalities on $(0,+\\infty)$." } }
      ],
      mindmap: {
        center: { fr: "Fonctions de référence", en: "Reference Functions" },
        branches: [
          { title: { fr: "Carré $x^2$", en: "Square $x^2$" }, color: "#a855f7", nodes: [{ fr: "Parabole, paire", en: "Parabola, even" }, { fr: "$\\searrow$ sur $]-\\infty;0]$, $\\nearrow$ sur $[0;+\\infty[$", en: "$\\searrow$ on $(-\\infty,0]$, $\\nearrow$ on $[0,+\\infty)$" }] },
          { title: { fr: "Racine $\\sqrt{x}$", en: "Square root $\\sqrt{x}$" }, color: "#38bdf8", nodes: ["$D = [0;+\\infty[$, $\\nearrow$", "$\\sqrt{x^2} = |x|$"] },
          { title: { fr: "Inverse $1/x$", en: "Reciprocal $1/x$" }, color: "#ec4899", nodes: [{ fr: "Hyperbole, impaire, $x \\neq 0$", en: "Hyperbola, odd, $x \\neq 0$" }, { fr: "Inverse l'ordre", en: "Reverses order" }] },
          { title: { fr: "Cube $x^3$", en: "Cube $x^3$" }, color: "#22c55e", nodes: [{ fr: "Impaire, $\\nearrow$ sur $\\mathbb{R}$", en: "Odd, $\\nearrow$ on $\\mathbb{R}$" }] }
        ]
      }
    },
    "2nde-vecteurs": {
      flashcards: [
        { q: { fr: "Coordonnées du vecteur $\\overrightarrow{AB}$ ?", en: "Coordinates of $\\overrightarrow{AB}$?" }, a: { fr: "$(x_B - x_A ; y_B - y_A)$ (Arrivée − Départ).", en: "$(x_B - x_A ; y_B - y_A)$ (Head − Tail)." } },
        { q: { fr: "Formule de la distance $AB$ en repère orthonormé ?", en: "Distance formula $AB$?" }, a: { fr: "$AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$.", en: "$AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$." } },
        { q: { fr: "Critère de colinéarité de $\\vec{u}(x;y)$ et $\\vec{v}(x';y')$ ?", en: "Collinearity criterion?" }, a: { fr: "$\\det(\\vec{u}, \\vec{v}) = xy' - yx' = 0$.", en: "$\\det(\\vec{u}, \\vec{v}) = xy' - yx' = 0$." } }
      ],
      mcqs: [
        { q: { fr: "Pour $A(1;2)$ et $B(4;6)$, $AB =$", en: "For $A(1;2)$ and $B(4;6)$, $AB =$" }, options: ["$7$", "$5$", "$25$", "$\\sqrt{7}$"], correct: 1, exp: { fr: "$\\sqrt{3^2 + 4^2} = 5$.", en: "$\\sqrt{3^2 + 4^2} = 5$." } },
        { q: { fr: "$\\det(\\vec{u}, \\vec{v})$ pour $\\vec{u}(2;3)$ et $\\vec{v}(4;5)$ :", en: "$\\det$ of $\\vec{u}(2;3)$ and $\\vec{v}(4;5)$:" }, options: ["$22$", "$-2$", "$2$", "$0$"], correct: 1, exp: { fr: "$2(5) - 3(4) = 10 - 12 = -2$.", en: "$10 - 12 = -2$." } },
        { q: { fr: "Milieu de $A(-2;5)$ et $B(6;1)$ :", en: "Midpoint of $A(-2;5)$ and $B(6;1)$:" }, options: ["$(4;3)$", "$(2;3)$", "$(2;6)$", "$(4;2)$"], correct: 1, exp: { fr: "$(\\frac{-2+6}{2} ; \\frac{5+1}{2}) = (2;3)$.", en: "$(2;3)$." } },
        { q: { fr: "Vecteurs colinéaires avec $\\vec{u}(2;5)$ :", en: "Collinear with $\\vec{u}(2;5)$:" }, options: ["$(5;2)$", "$(-4;-10)$", "$(4;8)$", "$(-5;2)$"], correct: 1, exp: { fr: "$(-4;-10) = -2\\vec{u}$.", en: "$(-4;-10) = -2\\vec{u}$." } }
      ],
      mindmap: {
        center: { fr: "Vecteurs du plan", en: "2D Vectors" },
        branches: [
          { title: { fr: "Coordonnées", en: "Coordinates" }, color: "#a855f7", nodes: ["$\\overrightarrow{AB}(x_B-x_A ; y_B-y_A)$", "$I\\left(\\frac{x_A+x_B}{2};\\frac{y_A+y_B}{2}\\right)$"] },
          { title: { fr: "Norme", en: "Norm" }, color: "#38bdf8", nodes: ["$\\|\\vec{u}\\| = \\sqrt{x^2+y^2}$", "$\\|k\\vec{u}\\| = |k|\\|\\vec{u}\\|$"] },
          { title: { fr: "Colinéarité", en: "Collinearity" }, color: "#ec4899", nodes: ["$\\det = xy' - yx' = 0$", "$\\vec{v} = k\\vec{u}$"] },
          { title: { fr: "Géométrie", en: "Geometry" }, color: "#22c55e", nodes: [{ fr: "Droites parallèles", en: "Parallel lines" }, { fr: "Points alignés", en: "Collinear points" }] }
        ]
      }
    },
    "2nde-droites": {
      flashcards: [
        { q: { fr: "Formule du coefficient directeur $m$ de $(AB)$ ?", en: "Slope formula $m$ of $(AB)$?" }, a: { fr: "$m = \\frac{y_B - y_A}{x_B - x_A}$ ($x_A \\neq x_B$).", en: "$m = \\frac{y_B - y_A}{x_B - x_A}$." } },
        { q: { fr: "Vecteur directeur de la droite $ax + by + c = 0$ ?", en: "Direction vector of $ax + by + c = 0$?" }, a: { fr: "$\\vec{u}(-b ; a)$.", en: "$\\vec{u}(-b ; a)$." } },
        { q: { fr: "Condition pour que $y = mx + p$ et $y = m'x + p'$ soient parallèles ?", en: "When are $y=mx+p$ and $y=m'x+p'$ parallel?" }, a: { fr: "$m = m'$ (même coefficient directeur).", en: "$m = m'$ (equal slopes)." } }
      ],
      mcqs: [
        { q: { fr: "Vecteur directeur de $2x - 5y + 1 = 0$ :", en: "Direction vector of $2x - 5y + 1 = 0$:" }, options: ["$(2;-5)$", "$(5;2)$", "$(-5;2)$", "$(2;5)$"], correct: 1, exp: { fr: "$\\vec{u}(-b;a) = (5;2)$.", en: "$(-b;a) = (5;2)$." } },
        { q: { fr: "Pente de la droite passant par $(1;2)$ et $(3;8)$ :", en: "Slope through $(1;2)$ and $(3;8)$:" }, options: ["$2$", "$3$", "$4$", "$6$"], correct: 1, exp: { fr: "$\\frac{8-2}{3-1} = 3$.", en: "$6/2 = 3$." } },
        { q: { fr: "Intersection de $y = 2x$ et $y = x + 4$ :", en: "Intersection of $y = 2x$ and $y = x + 4$:" }, options: ["$(4;8)$", "$(2;4)$", "$(8;4)$", "$(4;4)$"], correct: 0, exp: { fr: "$2x = x + 4 \\implies x = 4, y = 8$.", en: "$x = 4, y = 8$." } },
        { q: { fr: "Équation réduite de $4x + 2y - 6 = 0$ :", en: "Slope-intercept form of $4x + 2y - 6 = 0$:" }, options: ["$y = 2x - 3$", "$y = -2x + 3$", "$y = -4x + 6$", "$y = 2x + 3$"], correct: 1, exp: { fr: "$2y = -4x + 6 \\iff y = -2x + 3$.", en: "$y = -2x + 3$." } }
      ],
      mindmap: {
        center: { fr: "Droites & Systèmes", en: "Lines & Systems" },
        branches: [
          { title: { fr: "Équation réduite", en: "Slope-Intercept" }, color: "#a855f7", nodes: ["$y = mx + p$", "$m = \\frac{y_B-y_A}{x_B-x_A}$"] },
          { title: { fr: "Cartésienne", en: "Cartesian" }, color: "#38bdf8", nodes: ["$ax + by + c = 0$", "$\\vec{u}(-b ; a)$"] },
          { title: { fr: "Position relative", en: "Relative Position" }, color: "#ec4899", nodes: [{ fr: "Parallèles : $m = m'$", en: "Parallel: $m = m'$" }, { fr: "Sécantes : $m \\neq m'$", en: "Intersecting: $m \\neq m'$" }] },
          { title: { fr: "Systèmes $2\\times 2$", en: "2×2 Systems" }, color: "#22c55e", nodes: [{ fr: "Substitution", en: "Substitution" }, { fr: "Combinaison linéaire", en: "Elimination" }] }
        ]
      }
    },
    "2nde-probabilites": {
      flashcards: [
        { q: { fr: "Probabilité de l'événement contraire $\\overline{A}$ ?", en: "Probability of complement $\\overline{A}$?" }, a: { fr: "$P(\\overline{A}) = 1 - P(A)$.", en: "$P(\\overline{A}) = 1 - P(A)$." } },
        { q: { fr: "Formule de la réunion $P(A \\cup B)$ ?", en: "Union formula $P(A \\cup B)$?" }, a: { fr: "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.", en: "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$." } },
        { q: { fr: "Que signifie « $A$ et $B$ incompatibles » ?", en: "What does mutually exclusive mean?" }, a: { fr: "$A \\cap B = \\emptyset$, donc $P(A \\cap B) = 0$ et $P(A \\cup B) = P(A) + P(B)$.", en: "$A \\cap B = \\emptyset$, so $P(A \\cup B) = P(A) + P(B)$." } }
      ],
      mcqs: [
        { q: { fr: "Si $P(A)=0{,}6$, $P(B)=0{,}5$, $P(A\\cap B)=0{,}2$, alors $P(A\\cup B) =$", en: "If $P(A)=0.6, P(B)=0.5, P(A\\cap B)=0.2$, $P(A\\cup B)=$" }, options: ["$1{,}1$", "$0{,}9$", "$0{,}8$", "$0{,}3$"], correct: 1, exp: { fr: "$0{,}6 + 0{,}5 - 0{,}2 = 0{,}9$.", en: "$0.9$." } },
        { q: { fr: "Avec deux pièces équilibrées, $P(\\text{au moins 1 Pile}) =$", en: "Two fair coins: $P(\\text{at least 1 Heads}) =$" }, options: ["$0{,}25$", "$0{,}5$", "$0{,}75$", "$1$"], correct: 2, exp: { fr: "$1 - 0{,}25 = 0{,}75$.", en: "$0.75$." } },
        { q: { fr: "Si $P(\\overline{A}) = 0{,}38$, alors $P(A) =$", en: "If $P(\\overline{A}) = 0.38$, then $P(A) =$" }, options: ["$0{,}62$", "$0{,}72$", "$0{,}38$", "$1{,}38$"], correct: 0, exp: { fr: "$1 - 0{,}38 = 0{,}62$.", en: "$0.62$." } },
        { q: { fr: "Un événement impossible a pour probabilité :", en: "An impossible event has probability:" }, options: ["$-1$", "$0$", "$0{,}5$", "$1$"], correct: 1, exp: { fr: "$0 \\le P(A) \\le 1$, impossible $= 0$.", en: "$0$." } }
      ],
      mindmap: {
        center: { fr: "Probabilités (2nde)", en: "Finite Probability" },
        branches: [
          { title: { fr: "Équiprobabilité", en: "Equiprobability" }, color: "#a855f7", nodes: ["$P(A) = \\frac{\\text{Card}(A)}{\\text{Card}(\\Omega)}$", "$0 \\le P(A) \\le 1$"] },
          { title: { fr: "Contraire", en: "Complement" }, color: "#38bdf8", nodes: ["$P(\\overline{A}) = 1 - P(A)$", { fr: "Astuce « au moins un »", en: "\"At least one\" trick" }] },
          { title: { fr: "Union / Inter", en: "Union / Inter" }, color: "#ec4899", nodes: ["$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$"] },
          { title: { fr: "Incompatibles", en: "Disjoint" }, color: "#22c55e", nodes: ["$A \\cap B = \\emptyset \\implies P(A\\cap B)=0$"] }
        ]
      }
    },
    "1ere-second-degre": {
      flashcards: [
        { q: { fr: "Formule du discriminant $\\Delta$ et des racines ?", en: "Discriminant $\\Delta$ and roots?" }, a: { fr: "$\\Delta = b^2 - 4ac$. Si $\\Delta > 0$ : $x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$.", en: "$\\Delta = b^2 - 4ac$; if $\\Delta > 0$, $x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$." } },
        { q: { fr: "Règle du signe de $ax^2 + bx + c$ ?", en: "Sign rule for $ax^2 + bx + c$?" }, a: { fr: "Signe de **$a$** à l'extérieur des racines (et partout si $\\Delta \\le 0$), signe de **$-a$** entre $x_1$ et $x_2$.", en: "Sign of $a$ outside the roots; opposite sign between roots." } },
        { q: { fr: "Somme $S$ et produit $P$ des racines ?", en: "Sum and product of roots (Vieta)?" }, a: { fr: "$S = x_1 + x_2 = -\\frac{b}{a}$ et $P = x_1 x_2 = \\frac{c}{a}$.", en: "$S = -b/a$ and $P = c/a$." } },
        { q: { fr: "Abscisse $\\alpha$ du sommet de la parabole ?", en: "Vertex $x$-coordinate $\\alpha$?" }, a: { fr: "$\\alpha = -\\frac{b}{2a}$ et $\\beta = f(\\alpha)$.", en: "$\\alpha = -\\frac{b}{2a}$ and $\\beta = f(\\alpha)$." } }
      ],
      mcqs: [
        { q: { fr: "Si $\\Delta < 0$ et $a > 0$, alors $ax^2+bx+c$ est :", en: "If $\\Delta < 0$ and $a > 0$, then $ax^2+bx+c$ is:" }, options: [{ fr: "Toujours $> 0$", en: "Always $> 0$" }, { fr: "Toujours $< 0$", en: "Always $< 0$" }, { fr: "Change de signe", en: "Changes sign" }, { fr: "Nul en un point", en: "Zero once" }], correct: 0, exp: { fr: "Sans racine réelle, il garde partout le signe de $a > 0$.", en: "No real roots, always same sign as $a > 0$." } },
        { q: { fr: "Discriminant de $x^2 - 4x + 4 = 0$ :", en: "Discriminant of $x^2 - 4x + 4 = 0$:" }, options: ["$16$", "$32$", "$0$", "$-16$"], correct: 2, exp: { fr: "$16 - 4(1)(4) = 0$.", en: "$0$." } },
        { q: { fr: "Produit des racines de $2x^2 - 7x + 6 = 0$ :", en: "Product of roots of $2x^2 - 7x + 6 = 0$:" }, options: ["$6$", "$3$", "$-3$", "$3{,}5$"], correct: 1, exp: { fr: "$c/a = 6/2 = 3$.", en: "$6/2 = 3$." } },
        { q: { fr: "Sommet de $f(x) = -2(x - 5)^2 + 9$ :", en: "Vertex of $-2(x - 5)^2 + 9$:" }, options: ["$(-5;9)$", "$(5;9)$", "$(5;-9)$", "$(-2;9)$"], correct: 1, exp: { fr: "Forme canonique $a(x-\\alpha)^2+\\beta \\implies (5;9)$.", en: "$(5;9)$." } }
      ],
      mindmap: {
        center: { fr: "Second degré", en: "Quadratics" },
        branches: [
          { title: { fr: "Discriminant", en: "Discriminant" }, color: "#a855f7", nodes: ["$\\Delta = b^2 - 4ac$", "$\\Delta>0$: 2 racines · $\\Delta=0$: 1 · $\\Delta<0$: 0"] },
          { title: { fr: "Forme canonique", en: "Vertex Form" }, color: "#38bdf8", nodes: ["$a(x-\\alpha)^2 + \\beta$", "$\\alpha = -\\frac{b}{2a}$, $\\beta = f(\\alpha)$"] },
          { title: { fr: "Signe", en: "Sign Rule" }, color: "#ec4899", nodes: [{ fr: "Signe de $a$ à l'extérieur", en: "Sign of $a$ outside" }, { fr: "Signe de $-a$ entre $x_1, x_2$", en: "Opposite between roots" }] },
          { title: { fr: "Viète", en: "Vieta" }, color: "#22c55e", nodes: ["$x_1 + x_2 = -b/a$", "$x_1 x_2 = c/a$"] }
        ]
      }
    },
    "1ere-suites": {
      flashcards: [
        { q: { fr: "Terme général d'une suite arithmétique ?", en: "Arithmetic sequence formula?" }, a: { fr: "$u_n = u_0 + nr$ (ou $u_p + (n-p)r$).", en: "$u_n = u_0 + nr$." } },
        { q: { fr: "Terme général d'une suite géométrique ?", en: "Geometric sequence formula?" }, a: { fr: "$v_n = v_0 \\cdot q^n$ (ou $v_p \\cdot q^{n-p}$).", en: "$v_n = v_0 \\cdot q^n$." } },
        { q: { fr: "Somme $1 + 2 + \\dots + n$ ?", en: "Sum $1 + 2 + \\dots + n$?" }, a: { fr: "$\\frac{n(n+1)}{2}$.", en: "$\\frac{n(n+1)}{2}$." } },
        { q: { fr: "Somme $1 + q + q^2 + \\dots + q^n$ ($q \\neq 1$) ?", en: "Geometric sum $\\sum_{k=0}^n q^k$?" }, a: { fr: "$\\frac{1 - q^{n+1}}{1 - q}$.", en: "$\\frac{1 - q^{n+1}}{1 - q}$." } }
      ],
      mcqs: [
        { q: { fr: "Suite arithmétique $u_0=3, r=5$. Valeur de $u_{10}$ ?", en: "Arithmetic $u_0=3, r=5$. Value of $u_{10}$?" }, options: ["$48$", "$53$", "$50$", "$35$"], correct: 1, exp: { fr: "$3 + 10 \\times 5 = 53$.", en: "$53$." } },
        { q: { fr: "Une baisse de $15\\%$ correspond à la raison $q =$", en: "A $15\\%$ drop corresponds to $q =$" }, options: ["$1{,}15$", "$0{,}15$", "$0{,}85$", "$-0{,}15$"], correct: 2, exp: { fr: "$1 - 0{,}15 = 0{,}85$.", en: "$0.85$." } },
        { q: { fr: "Somme $1 + 2 + 4 + 8 + 16$ :", en: "Sum $1 + 2 + 4 + 8 + 16$:" }, options: ["$30$", "$31$", "$32$", "$63$"], correct: 1, exp: { fr: "$2^5 - 1 = 31$.", en: "$31$." } },
        { q: { fr: "Somme $1 + 2 + \\dots + 10$ :", en: "Sum $1 + 2 + \\dots + 10$:" }, options: ["$45$", "$50$", "$55$", "$60$"], correct: 2, exp: { fr: "$10 \\times 11 / 2 = 55$.", en: "$55$." } }
      ],
      mindmap: {
        center: { fr: "Suites numériques", en: "Sequences" },
        branches: [
          { title: { fr: "Arithmétiques", en: "Arithmetic" }, color: "#a855f7", nodes: ["$u_{n+1} = u_n + r$", "$u_n = u_0 + nr$"] },
          { title: { fr: "Géométriques", en: "Geometric" }, color: "#38bdf8", nodes: ["$v_{n+1} = q \\cdot v_n$", "$v_n = v_0 \\cdot q^n$"] },
          { title: { fr: "Sommes", en: "Sums" }, color: "#ec4899", nodes: ["$\\sum_{k=1}^n k = \\frac{n(n+1)}{2}$", "$\\sum_{k=0}^n q^k = \\frac{1-q^{n+1}}{1-q}$"] },
          { title: { fr: "Pourcentages", en: "Percentages" }, color: "#22c55e", nodes: ["$+t\\% \\to q = 1+t/100$", "$-t\\% \\to q = 1-t/100$"] }
        ]
      }
    },
    "1ere-derivation": {
      flashcards: [
        { q: { fr: "Équation de la tangente à $\\mathcal{C}_f$ en $a$ ?", en: "Tangent line equation at $a$?" }, a: { fr: "$y = f'(a)(x - a) + f(a)$.", en: "$y = f'(a)(x - a) + f(a)$." } },
        { q: { fr: "Dérivée d'un produit $(uv)'$ ?", en: "Product rule $(uv)'$?" }, a: { fr: "$(uv)' = u'v + uv'$.", en: "$(uv)' = u'v + uv'$." } },
        { q: { fr: "Dérivée d'un quotient $(u/v)'$ ?", en: "Quotient rule $(u/v)'$?" }, a: { fr: "$\\frac{u'v - uv'}{v^2}$.", en: "$\\frac{u'v - uv'}{v^2}$." } },
        { q: { fr: "Dérivées de $x^n$, $\\frac{1}{x}$ et $\\sqrt{x}$ ?", en: "Derivatives of $x^n$, $1/x$, $\\sqrt{x}$?" }, a: { fr: "$nx^{n-1}$, $-\\frac{1}{x^2}$, $\\frac{1}{2\\sqrt{x}}$.", en: "$nx^{n-1}$, $-1/x^2$, $1/(2\\sqrt{x})$." } }
      ],
      mcqs: [
        { q: { fr: "Dérivée de $f(x) = 3x^2 - 5x + 4$ :", en: "Derivative of $3x^2 - 5x + 4$:" }, options: ["$6x - 5$", "$3x - 5$", "$6x + 4$", "$6x^2 - 5$"], correct: 0, exp: { fr: "$3(2x) - 5 + 0 = 6x - 5$.", en: "$6x - 5$." } },
        { q: { fr: "Si la tangente en $x = 2$ est horizontale, alors :", en: "If the tangent at $x = 2$ is horizontal:" }, options: ["$f(2) = 0$", "$f'(2) = 0$", "$f'(2) = 1$", "$f'(0) = 2$"], correct: 1, exp: { fr: "Pente nulle $\\iff f'(2) = 0$.", en: "Slope is $0 \\iff f'(2) = 0$." } },
        { q: { fr: "Si $f'(x) < 0$ sur $I$, alors $f$ est :", en: "If $f'(x) < 0$ on $I$, then $f$ is:" }, options: [{ fr: "Négative", en: "Negative" }, { fr: "Croissante", en: "Increasing" }, { fr: "Décroissante", en: "Decreasing" }, { fr: "Constante", en: "Constant" }], correct: 2, exp: { fr: "Dérivée négative $\\implies$ fonction décroissante.", en: "Negative derivative $\\implies$ decreasing." } },
        { q: { fr: "Dérivée de $\\sqrt{x}$ en $x = 9$ :", en: "Derivative of $\\sqrt{x}$ at $x = 9$:" }, options: ["$\\frac{1}{3}$", "$\\frac{1}{6}$", "$3$", "$\\frac{1}{18}$"], correct: 1, exp: { fr: "$\\frac{1}{2\\sqrt{9}} = \\frac{1}{6}$.", en: "$1/6$." } }
      ],
      mindmap: {
        center: { fr: "Dérivation", en: "Differentiation" },
        branches: [
          { title: { fr: "Tangente", en: "Tangent" }, color: "#a855f7", nodes: ["$y = f'(a)(x-a) + f(a)$", { fr: "Horizontale $\\iff f'(a)=0$", en: "Horizontal $\\iff f'(a)=0$" }] },
          { title: { fr: "Usuelles", en: "Basic Rules" }, color: "#38bdf8", nodes: ["$(x^n)'=nx^{n-1}$", "$(1/x)'=-1/x^2$ · $(\\sqrt{x})'=\\frac{1}{2\\sqrt{x}}$"] },
          { title: { fr: "Opérations", en: "Operations" }, color: "#ec4899", nodes: ["$(uv)' = u'v + uv'$", "$(u/v)' = \\frac{u'v - uv'}{v^2}$"] },
          { title: { fr: "Variations", en: "Variations" }, color: "#22c55e", nodes: ["$f' \\ge 0 \\implies f \\nearrow$", "$f' \\le 0 \\implies f \\searrow$"] }
        ]
      }
    },
    "1ere-exponentielle": {
      flashcards: [
        { q: { fr: "Signe et variations de $e^x$ sur $\\mathbb{R}$ ?", en: "Sign & monotonicity of $e^x$?" }, a: { fr: "Toujours **strictement positive** ($e^x > 0$) et strictement croissante.", en: "Always **strictly positive** and strictly increasing." } },
        { q: { fr: "Dérivée de $e^{ax+b}$ ?", en: "Derivative of $e^{ax+b}$?" }, a: { fr: "$(e^{ax+b})' = a e^{ax+b}$.", en: "$(e^{ax+b})' = a e^{ax+b}$." } },
        { q: { fr: "Relations algébriques de $e^x$ ?", en: "Algebraic laws of $e^x$?" }, a: { fr: "$e^{a+b} = e^a e^b$, $e^{-a} = 1/e^a$, $(e^a)^n = e^{na}$, $e^0 = 1$.", en: "$e^{a+b} = e^a e^b$, $e^{-a} = 1/e^a$, $e^0 = 1$." } }
      ],
      mcqs: [
        { q: { fr: "Dérivée de $f(x) = e^{-3x+1}$ :", en: "Derivative of $e^{-3x+1}$:" }, options: ["$e^{-3x+1}$", "$-3e^{-3x+1}$", "$3e^{-3x+1}$", "$-3e^{-3}$"], correct: 1, exp: { fr: "$(e^{ax+b})' = a e^{ax+b}$ avec $a = -3$.", en: "$-3e^{-3x+1}$." } },
        { q: { fr: "L'équation $e^x = -1$ possède :", en: "$e^x = -1$ has:" }, options: ["$0$ solution", "$1$ solution", "$2$ solutions", "$x = 0$"], correct: 0, exp: { fr: "$e^x > 0$ pour tout réel $x$.", en: "$e^x > 0$ always." } },
        { q: { fr: "Simplifier $\\frac{(e^2)^3}{e^4}$ :", en: "Simplify $\\frac{(e^2)^3}{e^4}$:" }, options: ["$e$", "$e^2$", "$e^{10}$", "$1$"], correct: 1, exp: { fr: "$e^{6 - 4} = e^2$.", en: "$e^2$." } },
        { q: { fr: "Solution de $e^{2x - 6} = 1$ :", en: "Solution of $e^{2x - 6} = 1$:" }, options: ["$0$", "$3$", "$6$", "$-3$"], correct: 1, exp: { fr: "$2x - 6 = 0 \\iff x = 3$.", en: "$x = 3$." } }
      ],
      mindmap: {
        center: { fr: "Exponentielle $e^x$", en: "Exponential $e^x$" },
        branches: [
          { title: { fr: "Propriétés", en: "Properties" }, color: "#a855f7", nodes: ["$e^0 = 1$, $e^x > 0$", { fr: "Strictement croissante", en: "Strictly increasing" }] },
          { title: { fr: "Calculs", en: "Algebra" }, color: "#38bdf8", nodes: ["$e^{a+b}=e^a e^b$", "$e^{-a}=1/e^a$, $(e^a)^n=e^{na}$"] },
          { title: { fr: "Dérivation", en: "Derivative" }, color: "#ec4899", nodes: ["$(e^x)' = e^x$", "$(e^{ax+b})' = a e^{ax+b}$"] },
          { title: { fr: "Équations", en: "Equations" }, color: "#22c55e", nodes: ["$e^A = e^B \\iff A = B$", "$1 = e^0$"] }
        ]
      }
    },
    "1ere-trigonometrie": {
      flashcards: [
        { q: { fr: "Correspondance degrés / radians ?", en: "Degrees to radians conversion?" }, a: { fr: "$180^\\circ = \\pi$, $90^\\circ = \\frac{\\pi}{2}$, $60^\\circ = \\frac{\\pi}{3}$, $45^\\circ = \\frac{\\pi}{4}$, $30^\\circ = \\frac{\\pi}{6}$.", en: "$180^\\circ = \\pi$, $90^\\circ = \\pi/2$, $60^\\circ = \\pi/3$, $45^\\circ = \\pi/4$, $30^\\circ = \\pi/6$." } },
        { q: { fr: "Identité fondamentale de trigonométrie ?", en: "Fundamental trig identity?" }, a: { fr: "$\\cos^2(x) + \\sin^2(x) = 1$.", en: "$\\cos^2(x) + \\sin^2(x) = 1$." } },
        { q: { fr: "Valeurs de $\\cos(\\frac{\\pi}{3})$ et $\\sin(\\frac{\\pi}{6})$ ?", en: "Values of $\\cos(\\pi/3)$ and $\\sin(\\pi/6)$?" }, a: { fr: "Toutes deux valent $\\frac{1}{2}$ !", en: "Both equal $\\frac{1}{2}$!" } }
      ],
      mcqs: [
        { q: { fr: "Que vaut $\\frac{2\\pi}{3}$ rad en degrés ?", en: "What is $\\frac{2\\pi}{3}$ rad in degrees?" }, options: ["$60^\\circ$", "$90^\\circ$", "$120^\\circ$", "$150^\\circ$"], correct: 2, exp: { fr: "$2 \\times 60^\\circ = 120^\\circ$.", en: "$120^\\circ$." } },
        { q: { fr: "Que vaut $\\cos(\\pi)$ ?", en: "What is $\\cos(\\pi)$?" }, options: ["$0$", "$1$", "$-1$", "$\\frac{1}{2}$"], correct: 2, exp: { fr: "En $\\pi$, le point du cercle est $(-1 ; 0)$.", en: "$-1$." } },
        { q: { fr: "Parité de $\\cos$ et $\\sin$ :", en: "Parity of $\\cos$ and $\\sin$:" }, options: [{ fr: "Toutes deux paires", en: "Both even" }, { fr: "$\\cos$ paire, $\\sin$ impaire", en: "$\\cos$ even, $\\sin$ odd" }, { fr: "$\\cos$ impaire, $\\sin$ paire", en: "$\\cos$ odd, $\\sin$ even" }, { fr: "Toutes deux impaires", en: "Both odd" }], correct: 1, exp: { fr: "$\\cos(-x)=\\cos(x)$ et $\\sin(-x)=-\\sin(x)$.", en: "$\\cos$ is even, $\\sin$ is odd." } },
        { q: { fr: "Que vaut $\\sin(\\frac{\\pi}{4})$ ?", en: "What is $\\sin(\\pi/4)$?" }, options: ["$\\frac{1}{2}$", "$\\frac{\\sqrt{2}}{2}$", "$\\frac{\\sqrt{3}}{2}$", "$1$"], correct: 1, exp: { fr: "$\\cos(\\pi/4) = \\sin(\\pi/4) = \\frac{\\sqrt{2}}{2}$.", en: "$\\frac{\\sqrt{2}}{2}$." } }
      ],
      mindmap: {
        center: { fr: "Trigonométrie", en: "Trigonometry" },
        branches: [
          { title: { fr: "Radians", en: "Radians" }, color: "#a855f7", nodes: ["$180^\\circ = \\pi$", "$360^\\circ = 2\\pi$"] },
          { title: { fr: "Cercle unité", en: "Unit Circle" }, color: "#38bdf8", nodes: ["$M(\\cos x ; \\sin x)$", "$\\cos^2 x + \\sin^2 x = 1$"] },
          { title: { fr: "Valeurs clés", en: "Exact Values" }, color: "#ec4899", nodes: ["$\\frac{\\pi}{6}, \\frac{\\pi}{4}, \\frac{\\pi}{3}$", "$\\frac{1}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}$"] },
          { title: { fr: "Parité", en: "Parity" }, color: "#22c55e", nodes: ["$\\cos(-x)=\\cos x$", "$\\sin(-x)=-\\sin x$"] }
        ]
      }
    },
    "1ere-produit-scalaire": {
      flashcards: [
        { q: { fr: "Deux expressions du produit scalaire $\\vec{u}\\cdot\\vec{v}$ ?", en: "Two formulas for $\\vec{u}\\cdot\\vec{v}$?" }, a: { fr: "$xx' + yy'$ et $\\|\\vec{u}\\|\\|\\vec{v}\\|\\cos\\theta$.", en: "$xx' + yy'$ and $\\|\\vec{u}\\|\\|\\vec{v}\\|\\cos\\theta$." } },
        { q: { fr: "Critère d'orthogonalité ?", en: "Orthogonality criterion?" }, a: { fr: "$\\vec{u} \\perp \\vec{v} \\iff \\vec{u}\\cdot\\vec{v} = 0$.", en: "$\\vec{u} \\perp \\vec{v} \\iff \\vec{u}\\cdot\\vec{v} = 0$." } },
        { q: { fr: "Équation du cercle de centre $(x_0;y_0)$ et rayon $R$ ?", en: "Circle equation?" }, a: { fr: "$(x - x_0)^2 + (y - y_0)^2 = R^2$.", en: "$(x - x_0)^2 + (y - y_0)^2 = R^2$." } },
        { q: { fr: "Théorème d'Al-Kashi ?", en: "Law of Cosines?" }, a: { fr: "$BC^2 = AB^2 + AC^2 - 2 AB \\cdot AC \\cos(\\widehat{A})$.", en: "$a^2 = b^2 + c^2 - 2bc\\cos\\widehat{A}$." } }
      ],
      mcqs: [
        { q: { fr: "Vecteur orthogonal à $\\vec{u}(3 ; -2)$ :", en: "Vector orthogonal to $\\vec{u}(3 ; -2)$:" }, options: ["$(3;2)$", "$(2;3)$", "$(-2;3)$", "$(6;-4)$"], correct: 1, exp: { fr: "$3(2) + (-2)(3) = 0$.", en: "$6 - 6 = 0$." } },
        { q: { fr: "Centre et rayon de $(x+2)^2 + (y-5)^2 = 16$ :", en: "Center & radius of $(x+2)^2 + (y-5)^2 = 16$:" }, options: ["$(2;-5), R=16$", "$(-2;5), R=4$", "$(-2;5), R=16$", "$(2;-5), R=4$"], correct: 1, exp: { fr: "Centre $(-2;5)$ et $R = \\sqrt{16} = 4$.", en: "Center $(-2;5)$, $R = 4$." } },
        { q: { fr: "Vecteur normal à la droite $4x - 7y + 2 = 0$ :", en: "Normal vector to $4x - 7y + 2 = 0$:" }, options: ["$(7;4)$", "$(4;-7)$", "$(-4;-7)$", "$(4;2)$"], correct: 1, exp: { fr: "$\\vec{n}(a;b) = (4;-7)$.", en: "$(4;-7)$." } },
        { q: { fr: "Si $\\|\\vec{u}\\|=3, \\|\\vec{v}\\|=4$ et angle $= \\frac{\\pi}{2}$, $\\vec{u}\\cdot\\vec{v} =$", en: "If $\\|\\vec{u}\\|=3, \\|\\vec{v}\\|=4$, angle $\\pi/2$, $\\vec{u}\\cdot\\vec{v}=$" }, options: ["$12$", "$7$", "$0$", "$-12$"], correct: 2, exp: { fr: "$\\cos(\\pi/2) = 0$.", en: "$0$." } }
      ],
      mindmap: {
        center: { fr: "Produit scalaire", en: "Dot Product" },
        branches: [
          { title: { fr: "Formules", en: "Formulas" }, color: "#a855f7", nodes: ["$xx' + yy'$", "$\\|\\vec{u}\\|\\|\\vec{v}\\|\\cos\\theta$"] },
          { title: { fr: "Orthogonalité", en: "Orthogonality" }, color: "#38bdf8", nodes: ["$\\vec{u}\\cdot\\vec{v} = 0$", { fr: "Droite : $\\vec{n}(a;b)$ normal", en: "Line normal: $\\vec{n}(a;b)$" }] },
          { title: { fr: "Cercle", en: "Circle" }, color: "#ec4899", nodes: ["$(x-x_0)^2+(y-y_0)^2=R^2$"] },
          { title: { fr: "Al-Kashi", en: "Law of Cosines" }, color: "#22c55e", nodes: ["$a^2=b^2+c^2-2bc\\cos\\widehat{A}$"] }
        ]
      }
    },
    "1ere-proba-cond": {
      flashcards: [
        { q: { fr: "Définition de $P_A(B)$ ?", en: "Definition of $P_A(B)$?" }, a: { fr: "$P_A(B) = \\frac{P(A \\cap B)}{P(A)}$ ($P(A) > 0$).", en: "$P_A(B) = \\frac{P(A\\cap B)}{P(A)}$." } },
        { q: { fr: "Formule des probabilités totales ?", en: "Law of Total Probability?" }, a: { fr: "$P(B) = P(A)P_A(B) + P(\\overline{A})P_{\\overline{A}}(B)$.", en: "$P(B) = P(A)P_A(B) + P(\\overline{A})P_{\\overline{A}}(B)$." } },
        { q: { fr: "Condition d'indépendance de $A$ et $B$ ?", en: "Independence condition?" }, a: { fr: "$P(A \\cap B) = P(A) \\times P(B)$.", en: "$P(A \\cap B) = P(A) \\cdot P(B)$." } },
        { q: { fr: "Formule et linéarité de l'espérance $E(X)$ ?", en: "Expected value & linearity?" }, a: { fr: "$E(X) = \\sum x_i P(X=x_i)$ et $E(aX+b) = aE(X)+b$.", en: "$E(X) = \\sum x_i p_i$ and $E(aX+b) = aE(X)+b$." } }
      ],
      mcqs: [
        { q: { fr: "Si $P(A)=0{,}5$ et $P(A\\cap B)=0{,}15$, alors $P_A(B) =$", en: "If $P(A)=0.5$ and $P(A\\cap B)=0.15$, $P_A(B)=$" }, options: ["$0{,}075$", "$0{,}3$", "$0{,}35$", "$0{,}65$"], correct: 1, exp: { fr: "$0{,}15 / 0{,}5 = 0{,}3$.", en: "$0.3$." } },
        { q: { fr: "Si $A$ et $B$ sont indépendants avec $P(A)=0{,}4, P(B)=0{,}5$, alors $P(A\\cap B) =$", en: "If $A,B$ independent with $P(A)=0.4, P(B)=0.5$, $P(A\\cap B)=$" }, options: ["$0{,}9$", "$0{,}2$", "$0{,}1$", "$0{,}45$"], correct: 1, exp: { fr: "$0{,}4 \\times 0{,}5 = 0{,}2$.", en: "$0.2$." } },
        { q: { fr: "Si $E(X) = 6$, alors $E(3X - 4) =$", en: "If $E(X)=6$, then $E(3X - 4)=$" }, options: ["$14$", "$18$", "$6$", "$22$"], correct: 0, exp: { fr: "$3(6) - 4 = 14$.", en: "$14$." } },
        { q: { fr: "Un jeu est dit équitable lorsque :", en: "A game is fair when:" }, options: ["$E(X) > 0$", "$E(X) = 0$", "$E(X) = 1$", "$P(X=0)=0{,}5$"], correct: 1, exp: { fr: "Gain moyen nul $\\iff E(X) = 0$.", en: "$E(X) = 0$." } }
      ],
      mindmap: {
        center: { fr: "Proba conditionnelles", en: "Conditional Prob." },
        branches: [
          { title: { fr: "Conditionnelle", en: "Conditional" }, color: "#a855f7", nodes: ["$P_A(B) = \\frac{P(A\\cap B)}{P(A)}$", "$P(A\\cap B)=P(A)P_A(B)$"] },
          { title: { fr: "Proba totales", en: "Total Prob." }, color: "#38bdf8", nodes: ["$P(B)=P(A)P_A(B)+P(\\overline{A})P_{\\overline{A}}(B)$"] },
          { title: { fr: "Indépendance", en: "Independence" }, color: "#ec4899", nodes: ["$P(A\\cap B) = P(A)P(B)$", "$P_A(B) = P(B)$"] },
          { title: { fr: "Espérance", en: "Expectation" }, color: "#22c55e", nodes: ["$E(X) = \\sum x_i p_i$", "$E(aX+b)=aE(X)+b$"] }
        ]
      }
    },
    "term-limites-suites": {
      flashcards: [
        { q: { fr: "Limite de $q^n$ selon $q$ ?", en: "Limit of $q^n$ by $q$?" }, a: { fr: "$|q|<1 \\to 0$ ; $q=1 \\to 1$ ; $q>1 \\to +\\infty$ ; $q \\le -1$ : pas de limite.", en: "$|q|<1 \\to 0$; $q=1 \\to 1$; $q>1 \\to +\\infty$; $q \\le -1$: diverges." } },
        { q: { fr: "Les 3 étapes d'une récurrence ?", en: "3 steps of induction?" }, a: { fr: "1. Initialisation · 2. Hérédité · 3. Conclusion.", en: "1. Base case · 2. Inductive step · 3. Conclusion." } },
        { q: { fr: "Énoncé du théorème des gendarmes ?", en: "Squeeze Theorem?" }, a: { fr: "Si $v_n \\le u_n \\le w_n$ et $\\lim v_n = \\lim w_n = \\ell$, alors $\\lim u_n = \\ell$.", en: "If $v_n \\le u_n \\le w_n$ and $\\lim v_n = \\lim w_n = \\ell$, then $\\lim u_n = \\ell$." } }
      ],
      mcqs: [
        { q: { fr: "$\\lim_{n\\to+\\infty} \\frac{8n - 1}{2n + 3} =$", en: "$\\lim_{n\\to+\\infty} \\frac{8n - 1}{2n + 3} =$" }, options: ["$0$", "$4$", "$+\\infty$", "$-1/3$"], correct: 1, exp: { fr: "Rapport des termes dominants : $8/2 = 4$.", en: "$8/2 = 4$." } },
        { q: { fr: "$\\lim_{n\\to+\\infty} (0{,}99)^n =$", en: "$\\lim_{n\\to+\\infty} (0.99)^n =$" }, options: ["$1$", "$0{,}99$", "$0$", "$+\\infty$"], correct: 2, exp: { fr: "Comme $0 < 0{,}99 < 1$, la limite est $0$.", en: "$|0.99| < 1 \\implies 0$." } },
        { q: { fr: "Si $u_{n+1} = 0{,}5 u_n + 3$ converge vers $\\ell$, alors $\\ell =$", en: "If $u_{n+1} = 0.5 u_n + 3 \\to \\ell$, then $\\ell =$" }, options: ["$3$", "$6$", "$1{,}5$", "$0$"], correct: 1, exp: { fr: "$\\ell = 0{,}5\\ell + 3 \\implies 0{,}5\\ell = 3 \\implies \\ell = 6$.", en: "$\\ell = 6$." } },
        { q: { fr: "$\\lim_{n\\to+\\infty} \\frac{\\sin(n)}{n} =$", en: "$\\lim_{n\\to+\\infty} \\frac{\\sin(n)}{n} =$" }, options: ["$1$", "$-1$", "$0$", "Pas de limite"], correct: 2, exp: { fr: "Par les gendarmes : $-1/n \\le \\sin(n)/n \\le 1/n \\to 0$.", en: "Squeeze theorem gives $0$." } }
      ],
      mindmap: {
        center: { fr: "Limites de suites", en: "Sequence Limits" },
        branches: [
          { title: { fr: "Géométriques", en: "Geometric" }, color: "#a855f7", nodes: ["$|q|<1 \\implies q^n \\to 0$", "$q>1 \\implies q^n \\to +\\infty$"] },
          { title: { fr: "Formes indét.", en: "Indeterminate" }, color: "#38bdf8", nodes: [{ fr: "Factoriser terme dominant", en: "Factor leading term" }] },
          { title: { fr: "Gendarmes", en: "Squeeze Thm" }, color: "#ec4899", nodes: ["$v_n \\le u_n \\le w_n \\implies \\lim u_n = \\ell$"] },
          { title: { fr: "Récurrence", en: "Induction" }, color: "#22c55e", nodes: [{ fr: "Init → Hérédité → Conclusion", en: "Base → Step → Conclusion" }] }
        ]
      }
    },
    "term-logarithme": {
      flashcards: [
        { q: { fr: "Domaine et valeurs clés de $\\ln$ ?", en: "Domain & key values of $\\ln$?" }, a: { fr: "Définie sur $]0;+\\infty[$ ; $\\ln(1)=0$, $\\ln(e)=1$.", en: "Domain $(0,+\\infty)$; $\\ln(1)=0$, $\\ln(e)=1$." } },
        { q: { fr: "Dérivée de $\\ln(u)$ ($u > 0$) ?", en: "Derivative of $\\ln(u)$?" }, a: { fr: "$(\\ln u)' = \\frac{u'}{u}$.", en: "$(\\ln u)' = \\frac{u'}{u}$." } },
        { q: { fr: "Croissances comparées avec $\\ln$ ?", en: "Growth rates with $\\ln$?" }, a: { fr: "$\\lim_{+\\infty} \\frac{\\ln x}{x} = 0$ et $\\lim_{0^+} x\\ln x = 0$.", en: "$\\lim_{+\\infty} \\frac{\\ln x}{x} = 0$ and $\\lim_{0^+} x\\ln x = 0$." } }
      ],
      mcqs: [
        { q: { fr: "Simplifier $\\ln(e^5) - \\ln(1)$ :", en: "Simplify $\\ln(e^5) - \\ln(1)$:" }, options: ["$4$", "$5$", "$e^5$", "$0$"], correct: 1, exp: { fr: "$5 - 0 = 5$.", en: "$5$." } },
        { q: { fr: "Dérivée de $f(x) = \\ln(x^2 + 1)$ :", en: "Derivative of $\\ln(x^2 + 1)$:" }, options: ["$\\frac{1}{x^2+1}$", "$\\frac{2x}{x^2+1}$", "$\\frac{1}{2x}$", "$2x\\ln(x^2+1)$"], correct: 1, exp: { fr: "$u'/u = \\frac{2x}{x^2+1}$.", en: "$\\frac{2x}{x^2+1}$." } },
        { q: { fr: "Solution de $\\ln(x) = 3$ :", en: "Solution of $\\ln(x) = 3$:" }, options: ["$3e$", "$e^3$", "$\\ln(3)$", "$3$"], correct: 1, exp: { fr: "$x = e^3$.", en: "$x = e^3$." } },
        { q: { fr: "$\\lim_{x\\to+\\infty} \\frac{\\ln(x)}{x} =$", en: "$\\lim_{x\\to+\\infty} \\frac{\\ln(x)}{x} =$" }, options: ["$+\\infty$", "$1$", "$0$", "$-\\infty$"], correct: 2, exp: { fr: "Croissance comparée : $x$ l'emporte sur $\\ln x$.", en: "$0$." } }
      ],
      mindmap: {
        center: { fr: "Logarithme $\\ln$", en: "Natural Log $\\ln$" },
        branches: [
          { title: { fr: "Définition", en: "Definition" }, color: "#a855f7", nodes: ["$y=e^x \\iff x=\\ln y$", "$D = ]0;+\\infty[$"] },
          { title: { fr: "Algèbre", en: "Log Laws" }, color: "#38bdf8", nodes: ["$\\ln(ab)=\\ln a + \\ln b$", "$\\ln(a^n) = n\\ln a$"] },
          { title: { fr: "Dérivée", en: "Derivative" }, color: "#ec4899", nodes: ["$(\\ln x)' = 1/x$", "$(\\ln u)' = u'/u$"] },
          { title: { fr: "Limites", en: "Limits" }, color: "#22c55e", nodes: ["$\\frac{\\ln x}{x} \\to 0$", "$x\\ln x \\xrightarrow{0^+} 0$"] }
        ]
      }
    },
    "term-integrales": {
      flashcards: [
        { q: { fr: "Théorème fondamental du calcul intégral ?", en: "Fundamental Theorem of Calculus?" }, a: { fr: "$\\int_a^b f(x)\\,dx = F(b) - F(a)$ où $F' = f$.", en: "$\\int_a^b f(x)\\,dx = F(b) - F(a)$ with $F' = f$." } },
        { q: { fr: "Solutions générales de $y' = ay + b$ ($a \\neq 0$) ?", en: "General solution of $y' = ay + b$?" }, a: { fr: "$y(x) = C e^{ax} - \\frac{b}{a}$ ($C \\in \\mathbb{R}$).", en: "$y(x) = C e^{ax} - \\frac{b}{a}$." } },
        { q: { fr: "Formule de la valeur moyenne sur $[a ; b]$ ?", en: "Average value on $[a;b]$?" }, a: { fr: "$\\mu = \\frac{1}{b - a}\\int_a^b f(x)\\,dx$.", en: "$\\mu = \\frac{1}{b-a}\\int_a^b f(x)\\,dx$." } }
      ],
      mcqs: [
        { q: { fr: "$\\int_0^2 3x^2\\,dx =$", en: "$\\int_0^2 3x^2\\,dx =$" }, options: ["$6$", "$8$", "$12$", "$4$"], correct: 1, exp: { fr: "$[x^3]_0^2 = 8$.", en: "$8$." } },
        { q: { fr: "Solution constante de $y' = 4y - 12$ :", en: "Constant solution of $y' = 4y - 12$:" }, options: ["$-3$", "$3$", "$4$", "$12$"], correct: 1, exp: { fr: "$4y = 12 \\implies y = 3$.", en: "$y = 3$." } },
        { q: { fr: "Une primitive de $\\frac{1}{x}$ sur $]0;+\\infty[$ est :", en: "An antiderivative of $1/x$ on $(0,+\\infty)$ is:" }, options: ["$-\\frac{1}{x^2}$", "$\\ln(x)$", "$e^x$", "$\\sqrt{x}$"], correct: 1, exp: { fr: "$(\\ln x)' = 1/x$.", en: "$\\ln(x)$." } },
        { q: { fr: "$\\int_1^e \\frac{1}{x}\\,dx =$", en: "$\\int_1^e \\frac{1}{x}\\,dx =$" }, options: ["$0$", "$1$", "$e$", "$e-1$"], correct: 1, exp: { fr: "$\\ln(e) - \\ln(1) = 1$.", en: "$1$." } }
      ],
      mindmap: {
        center: { fr: "Intégrales & Équa Diff", en: "Integrals & ODEs" },
        branches: [
          { title: { fr: "Primitives", en: "Antiderivatives" }, color: "#a855f7", nodes: ["$F' = f$", "$x^n \\to \\frac{x^{n+1}}{n+1}$, $1/x \\to \\ln x$"] },
          { title: { fr: "Calcul intégral", en: "Integrals" }, color: "#38bdf8", nodes: ["$\\int_a^b f = F(b) - F(a)$", { fr: "Aire sous $\\mathcal{C}_f$ ($f \\ge 0$)", en: "Area under $\\mathcal{C}_f$" }] },
          { title: { fr: "Équa Diff", en: "ODEs" }, color: "#ec4899", nodes: ["$y'=ay \\to Ce^{ax}$", "$y'=ay+b \\to Ce^{ax} - b/a$"] },
          { title: { fr: "Moyenne", en: "Average Value" }, color: "#22c55e", nodes: ["$\\mu = \\frac{1}{b-a}\\int_a^b f(x)\\,dx$"] }
        ]
      }
    },
    "term-combinatoire": {
      flashcards: [
        { q: { fr: "Formule de $\\binom{n}{k}$ ?", en: "Formula for $\\binom{n}{k}$?" }, a: { fr: "$\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$.", en: "$\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$." } },
        { q: { fr: "Nombre total de parties d'un ensemble à $n$ éléments ?", en: "Total subsets of an $n$-set?" }, a: { fr: "$2^n = \\sum_{k=0}^n \\binom{n}{k}$.", en: "$2^n$." } },
        { q: { fr: "Relation de Pascal ?", en: "Pascal's identity?" }, a: { fr: "$\\binom{n}{k} + \\binom{n}{k+1} = \\binom{n+1}{k+1}$.", en: "$\\binom{n}{k} + \\binom{n}{k+1} = \\binom{n+1}{k+1}$." } }
      ],
      mcqs: [
        { q: { fr: "Que vaut $\\binom{6}{2}$ ?", en: "What is $\\binom{6}{2}$?" }, options: ["$12$", "$15$", "$30$", "$36$"], correct: 1, exp: { fr: "$6\\times 5 / 2 = 15$.", en: "$15$." } },
        { q: { fr: "Que vaut $5!$ ?", en: "What is $5!$?" }, options: ["$25$", "$60$", "$120$", "$720$"], correct: 2, exp: { fr: "$5\\times 4\\times 3\\times 2\\times 1 = 120$.", en: "$120$." } },
        { q: { fr: "$\\binom{10}{8}$ est égal à :", en: "$\\binom{10}{8}$ equals:" }, options: ["$\\binom{10}{2}$", "$\\binom{8}{2}$", "$80$", "$100$"], correct: 0, exp: { fr: "Symétrie : $\\binom{n}{k} = \\binom{n}{n-k}$.", en: "$\\binom{10}{2} = 45$." } },
        { q: { fr: "Nombre de sous-ensembles d'un ensemble à $5$ éléments :", en: "Subsets of a $5$-element set:" }, options: ["$10$", "$25$", "$32$", "$120$"], correct: 2, exp: { fr: "$2^5 = 32$.", en: "$32$." } }
      ],
      mindmap: {
        center: { fr: "Combinatoire", en: "Combinatorics" },
        branches: [
          { title: { fr: "Permutations", en: "Permutations" }, color: "#a855f7", nodes: ["$n! = n(n-1)\\cdots 1$", "$0! = 1$"] },
          { title: { fr: "Combinaisons", en: "Combinations" }, color: "#38bdf8", nodes: ["$\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$", { fr: "Sans ordre, sans répétition", en: "Unordered, no repeats" }] },
          { title: { fr: "Pascal", en: "Pascal" }, color: "#ec4899", nodes: ["$\\binom{n}{k}=\\binom{n}{n-k}$", "$\\binom{n}{k}+\\binom{n}{k+1}=\\binom{n+1}{k+1}$"] },
          { title: { fr: "Parties", en: "Subsets" }, color: "#22c55e", nodes: ["$\\sum \\binom{n}{k} = 2^n$"] }
        ]
      }
    },
    "term-geometrie-espace": {
      flashcards: [
        { q: { fr: "Équation cartésienne d'un plan de vecteur normal $\\vec{n}(a;b;c)$ ?", en: "Plane equation with normal $\\vec{n}(a;b;c)$?" }, a: { fr: "$ax + by + cz + d = 0$.", en: "$ax + by + cz + d = 0$." } },
        { q: { fr: "Produit scalaire 3D de $\\vec{u}(x;y;z)$ et $\\vec{v}(x';y';z')$ ?", en: "3D dot product?" }, a: { fr: "$xx' + yy' + zz'$.", en: "$xx' + yy' + zz'$." } },
        { q: { fr: "Distance d'un point $A$ au plan $ax+by+cz+d=0$ ?", en: "Point-to-plane distance?" }, a: { fr: "$\\frac{|ax_A + by_A + cz_A + d|}{\\sqrt{a^2 + b^2 + c^2}}$.", en: "$\\frac{|ax_A + by_A + cz_A + d|}{\\sqrt{a^2 + b^2 + c^2}}$." } }
      ],
      mcqs: [
        { q: { fr: "Vecteur normal au plan $3x - y + 4z - 5 = 0$ :", en: "Normal vector to $3x - y + 4z - 5 = 0$:" }, options: ["$(3;1;4)$", "$(3;-1;4)$", "$(3;-1;-5)$", "$(-1;4;-5)$"], correct: 1, exp: { fr: "On lit les coefficients de $x, y, z$ : $(3;-1;4)$.", en: "$(3;-1;4)$." } },
        { q: { fr: "Norme de $\\vec{u}(2;3;6)$ :", en: "Norm of $\\vec{u}(2;3;6)$:" }, options: ["$11$", "$7$", "$49$", "$6$"], correct: 1, exp: { fr: "$\\sqrt{4+9+36} = 7$.", en: "$7$." } },
        { q: { fr: "Deux plans sont perpendiculaires si leurs vecteurs normaux sont :", en: "Two planes are perpendicular iff their normals are:" }, options: [{ fr: "Colinéaires", en: "Collinear" }, { fr: "Orthogonaux", en: "Orthogonal" }, { fr: "Égaux", en: "Equal" }, { fr: "Opposés", en: "Opposite" }], correct: 1, exp: { fr: "$\\vec{n}_1 \\cdot \\vec{n}_2 = 0$.", en: "$\\vec{n}_1 \\cdot \\vec{n}_2 = 0$." } },
        { q: { fr: "$\\vec{u}(1;-2;3) \\cdot \\vec{v}(2;1;0) =$", en: "$\\vec{u}(1;-2;3) \\cdot \\vec{v}(2;1;0) =$" }, options: ["$0$", "$4$", "$-4$", "$3$"], correct: 0, exp: { fr: "$2 - 2 + 0 = 0$.", en: "$0$." } }
      ],
      mindmap: {
        center: { fr: "Géométrie 3D", en: "3D Geometry" },
        branches: [
          { title: { fr: "Produit scalaire", en: "3D Dot Product" }, color: "#a855f7", nodes: ["$xx'+yy'+zz'$", "$\\|\\vec{u}\\|=\\sqrt{x^2+y^2+z^2}$"] },
          { title: { fr: "Plans", en: "Planes" }, color: "#38bdf8", nodes: ["$ax+by+cz+d=0$", "$\\vec{n}(a;b;c) \\perp \\mathcal{P}$"] },
          { title: { fr: "Positions", en: "Positions" }, color: "#ec4899", nodes: [{ fr: "Parallèles : $\\vec{n}_1, \\vec{n}_2$ colin.", en: "Parallel: collinear normals" }, { fr: "Perpend. : $\\vec{n}_1\\cdot\\vec{n}_2=0$", en: "Perp: $\\vec{n}_1\\cdot\\vec{n}_2=0$" }] },
          { title: { fr: "Distance", en: "Distance" }, color: "#22c55e", nodes: ["$d(A,\\mathcal{P})=\\frac{|ax_A+by_A+cz_A+d|}{\\sqrt{a^2+b^2+c^2}}$"] }
        ]
      }
    },
    "term-binomiale": {
      flashcards: [
        { q: { fr: "Espérance et variance de $X \\sim \\mathcal{B}(n, p)$ ?", en: "Mean & variance of $\\mathcal{B}(n, p)$?" }, a: { fr: "$E(X) = np$, $V(X) = np(1-p)$, $\\sigma(X) = \\sqrt{np(1-p)}$.", en: "$E(X)=np$, $V(X)=np(1-p)$." } },
        { q: { fr: "Probabilité $P(X = k)$ pour $\\mathcal{B}(n, p)$ ?", en: "$P(X = k)$ for $\\mathcal{B}(n, p)$?" }, a: { fr: "$\\binom{n}{k} p^k (1-p)^{n-k}$.", en: "$\\binom{n}{k} p^k (1-p)^{n-k}$." } },
        { q: { fr: "3 conditions d'une loi binomiale ?", en: "3 conditions for Binomial?" }, a: { fr: "$n$ répétitions **identiques** et **indépendantes** d'une épreuve à **2 issues**.", en: "$n$ **identical**, **independent** **2-outcome** trials." } }
      ],
      mcqs: [
        { q: { fr: "Pour $X \\sim \\mathcal{B}(40 ; 0{,}25)$, $E(X) =$", en: "For $\\mathcal{B}(40, 0.25)$, $E(X) =$" }, options: ["$4$", "$10$", "$20$", "$7{,}5$"], correct: 1, exp: { fr: "$40 \\times 0{,}25 = 10$.", en: "$10$." } },
        { q: { fr: "Pour $X \\sim \\mathcal{B}(100 ; 0{,}5)$, $\\sigma(X) =$", en: "For $\\mathcal{B}(100, 0.5)$, $\\sigma(X) =$" }, options: ["$25$", "$5$", "$50$", "$10$"], correct: 1, exp: { fr: "$\\sqrt{100 \\times 0{,}5 \\times 0{,}5} = \\sqrt{25} = 5$.", en: "$5$." } },
        { q: { fr: "Pour $X \\sim \\mathcal{B}(3 ; 0{,}5)$, $P(X = 0) =$", en: "For $\\mathcal{B}(3, 0.5)$, $P(X = 0) =$" }, options: ["$0{,}5$", "$0{,}25$", "$0{,}125$", "$0{,}375$"], correct: 2, exp: { fr: "$(0{,}5)^3 = 1/8 = 0{,}125$.", en: "$0.125$." } },
        { q: { fr: "Si $X$ et $Y$ sont indépendantes, $V(X + Y) =$", en: "If $X, Y$ are independent, $V(X + Y) =$" }, options: ["$V(X)V(Y)$", "$V(X) + V(Y)$", "$V(X) - V(Y)$", "$2V(X)$"], correct: 1, exp: { fr: "Additivité des variances pour variables indépendantes.", en: "$V(X) + V(Y)$." } }
      ],
      mindmap: {
        center: { fr: "Loi Binomiale $\\mathcal{B}(n,p)$", en: "Binomial $\\mathcal{B}(n,p)$" },
        branches: [
          { title: { fr: "Conditions", en: "Conditions" }, color: "#a855f7", nodes: [{ fr: "2 issues (Succès/Échec)", en: "2 outcomes" }, { fr: "$n$ essais indépendants", en: "$n$ independent trials" }] },
          { title: { fr: "Loi", en: "PMF" }, color: "#38bdf8", nodes: ["$P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}$"] },
          { title: { fr: "Paramètres", en: "Parameters" }, color: "#ec4899", nodes: ["$E(X) = np$", "$V(X) = np(1-p)$"] },
          { title: { fr: "Écart-type", en: "Std Dev" }, color: "#22c55e", nodes: ["$\\sigma(X)=\\sqrt{np(1-p)}$"] }
        ]
      }
    },
    "exp-complexes-algebre": {
      flashcards: [
        { q: { fr: "Relation fondamentale de $i$ et $z\\overline{z}$ ?", en: "Fundamental $i$ & $z\\overline{z}$?" }, a: { fr: "$i^2 = -1$ et $z\\overline{z} = a^2 + b^2 = |z|^2$.", en: "$i^2 = -1$ and $z\\overline{z} = |z|^2$." } },
        { q: { fr: "Formule de Moivre et identité d'Euler ?", en: "De Moivre & Euler's identity?" }, a: { fr: "$(e^{i\\theta})^n = e^{in\\theta}$ et $e^{i\\pi} + 1 = 0$.", en: "$(e^{i\\theta})^n = e^{in\\theta}$ and $e^{i\\pi} + 1 = 0$." } },
        { q: { fr: "Racines $n$-ièmes de l'unité ($z^n = 1$) ?", en: "$n$th roots of unity?" }, a: { fr: "$e^{i\\frac{2k\\pi}{n}}$ pour $k \\in \\{0, \\dots, n-1\\}$ ($n$ sommets d'un polygone régulier).", en: "$e^{i 2k\\pi/n}$ ($k = 0,\\dots,n-1$)." } }
      ],
      mcqs: [
        { q: { fr: "Module de $z = 3 - 4i$ :", en: "Modulus of $3 - 4i$:" }, options: ["$7$", "$5$", "$25$", "$-1$"], correct: 1, exp: { fr: "$\\sqrt{9 + 16} = 5$.", en: "$5$." } },
        { q: { fr: "Que vaut $e^{i\\pi}$ ?", en: "What is $e^{i\\pi}$?" }, options: ["$1$", "$-1$", "$i$", "$-i$"], correct: 1, exp: { fr: "$\\cos(\\pi) + i\\sin(\\pi) = -1$.", en: "$-1$." } },
        { q: { fr: "Que vaut $(2 + 3i)(2 - 3i)$ ?", en: "What is $(2 + 3i)(2 - 3i)$?" }, options: ["$-5$", "$13$", "$4 - 9i$", "$5$"], correct: 1, exp: { fr: "$2^2 + 3^2 = 13$.", en: "$13$." } },
        { q: { fr: "Module de $(1 + i)^4$ :", en: "Modulus of $(1 + i)^4$:" }, options: ["$2$", "$4$", "$8$", "$16$"], correct: 1, exp: { fr: "$(\\sqrt{2})^4 = 4$.", en: "$4$." } }
      ],
      mindmap: {
        center: { fr: "Nombres Complexes $\\mathbb{C}$", en: "Complex Numbers $\\mathbb{C}$" },
        branches: [
          { title: { fr: "Algébrique", en: "Algebraic" }, color: "#a855f7", nodes: ["$z = a + ib$, $i^2=-1$", "$\\overline{z} = a - ib$"] },
          { title: { fr: "Module", en: "Modulus" }, color: "#38bdf8", nodes: ["$|z| = \\sqrt{a^2+b^2}$", "$z\\overline{z} = |z|^2$"] },
          { title: { fr: "Exponentielle", en: "Exponential" }, color: "#ec4899", nodes: ["$z = r e^{i\\theta}$", "$e^{i\\pi} + 1 = 0$"] },
          { title: { fr: "Racines unité", en: "Roots of Unity" }, color: "#22c55e", nodes: ["$z^n = 1 \\to e^{i2k\\pi/n}$", { fr: "Somme $= 0$ ($n\\ge 2$)", en: "Sum $= 0$ ($n\\ge 2$)" }] }
        ]
      }
    },
    "exp-congruences-bezout": {
      flashcards: [
        { q: { fr: "Définition de $a \\equiv b \\pmod{n}$ ?", en: "Definition of $a \\equiv b \\pmod{n}$?" }, a: { fr: "$n$ divise $a - b$ ($a$ et $b$ ont le même reste modulo $n$).", en: "$n \\mid (a - b)$ (same remainder mod $n$)." } },
        { q: { fr: "Théorème de Bézout ?", en: "Bézout's Theorem?" }, a: { fr: "$\\gcd(a,b) = 1 \\iff \\exists (u,v)\\in\\mathbb{Z}^2,\\; au + bv = 1$.", en: "$\\gcd(a,b)=1 \\iff \\exists u,v\\in\\mathbb{Z},\\; au+bv=1$." } },
        { q: { fr: "Petit théorème de Fermat ?", en: "Fermat's Little Theorem?" }, a: { fr: "Si $p$ est premier et $p \\nmid a$, alors $a^{p-1} \\equiv 1 \\pmod{p}$.", en: "If $p$ is prime and $p \\nmid a$, $a^{p-1} \\equiv 1 \\pmod{p}$." } }
      ],
      mcqs: [
        { q: { fr: "Reste de $4^{100}$ modulo $5$ :", en: "Remainder of $4^{100} \\bmod 5$:" }, options: ["$0$", "$1$", "$4$", "$2$"], correct: 1, exp: { fr: "$4 \\equiv -1 \\pmod{5} \\implies (-1)^{100} = 1$.", en: "$1$." } },
        { q: { fr: "Inverse de $3$ modulo $5$ ($3x \\equiv 1 \\pmod{5}$) :", en: "Inverse of $3$ mod $5$:" }, options: ["$1$", "$2$", "$3$", "$4$"], correct: 1, exp: { fr: "$3 \\times 2 = 6 \\equiv 1 \\pmod{5}$.", en: "$2$." } },
        { q: { fr: "Par Fermat, $2^6 \\pmod{7} \\equiv$", en: "By Fermat, $2^6 \\bmod 7 \\equiv$" }, options: ["$0$", "$1$", "$2$", "$6$"], correct: 1, exp: { fr: "$7$ premier $\\implies 2^{7-1} \\equiv 1 \\pmod{7}$.", en: "$1$." } },
        { q: { fr: "$\\text{PGCD}(54, 42) =$", en: "$\\gcd(54, 42) =$" }, options: ["$3$", "$6$", "$12$", "$14$"], correct: 1, exp: { fr: "$54=9\\times 6, 42=7\\times 6$.", en: "$6$." } }
      ],
      mindmap: {
        center: { fr: "Arithmétique experte", en: "Number Theory" },
        branches: [
          { title: { fr: "Congruences", en: "Congruences" }, color: "#a855f7", nodes: ["$a \\equiv b \\pmod n$", "$a^k \\equiv b^k \\pmod n$"] },
          { title: { fr: "Bézout", en: "Bézout" }, color: "#38bdf8", nodes: ["$\\gcd(a,b)=1 \\iff au+bv=1$"] },
          { title: { fr: "Gauss", en: "Gauss" }, color: "#ec4899", nodes: ["$a\\mid bc$ & $\\gcd(a,b)=1 \\implies a\\mid c$"] },
          { title: { fr: "Fermat", en: "Fermat" }, color: "#22c55e", nodes: ["$a^{p-1} \\equiv 1 \\pmod p$ ($p$ premier)"] }
        ]
      }
    },
    "exp-matrices-markov": {
      flashcards: [
        { q: { fr: "Condition d'inversibilité d'une matrice $2\\times 2$ ?", en: "When is a $2\\times 2$ matrix invertible?" }, a: { fr: "$\\det(A) = ad - bc \\neq 0$.", en: "$\\det(A) = ad - bc \\neq 0$." } },
        { q: { fr: "Propriété des lignes d'une matrice de transition ?", en: "Row property of a Markov matrix?" }, a: { fr: "Coefficients $\\ge 0$ et la somme de chaque **ligne** vaut **$1$**.", en: "Entries $\\ge 0$ and each **row sums to $1$**." } },
        { q: { fr: "Équation d'un état stable (distribution invariante) ?", en: "Stationary distribution equation?" }, a: { fr: "$\\pi M = \\pi$ avec $\\sum \\pi_i = 1$.", en: "$\\pi M = \\pi$ with $\\sum \\pi_i = 1$." } }
      ],
      mcqs: [
        { q: { fr: "$\\det\\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix} =$", en: "$\\det\\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix} =$" }, options: ["$26$", "$14$", "$-14$", "$8$"], correct: 1, exp: { fr: "$20 - 6 = 14$.", en: "$14$." } },
        { q: { fr: "Si $\\det(A) = 3$ et $\\det(B) = 4$, alors $\\det(AB) =$", en: "If $\\det(A)=3, \\det(B)=4$, then $\\det(AB)=$" }, options: ["$7$", "$12$", "$1$", "$81$"], correct: 1, exp: { fr: "$\\det(AB) = \\det(A)\\det(B) = 12$.", en: "$12$." } },
        { q: { fr: "Dans une matrice de transition $M = \\begin{pmatrix} 0{,}65 & p \\\\ 0{,}4 & 0{,}6 \\end{pmatrix}$, $p =$", en: "In transition matrix $M = \\begin{pmatrix} 0.65 & p \\\\ 0.4 & 0.6 \\end{pmatrix}$, $p =$" }, options: ["$0{,}6$", "$0{,}35$", "$0{,}45$", "$0{,}25$"], correct: 1, exp: { fr: "$1 - 0{,}65 = 0{,}35$.", en: "$0.35$." } },
        { q: { fr: "Dans un graphe de matrice $A$, $A^3$ donne le nombre de chemins de longueur :", en: "In a graph with matrix $A$, $A^3$ counts walks of length:" }, options: ["$1$", "$2$", "$3$", "$9$"], correct: 2, exp: { fr: "$A^k$ compte les chemins de longueur $k$.", en: "$3$." } }
      ],
      mindmap: {
        center: { fr: "Matrices & Markov", en: "Matrices & Markov" },
        branches: [
          { title: { fr: "Matrices $2\\times 2$", en: "2×2 Matrices" }, color: "#a855f7", nodes: ["$\\det(A)=ad-bc$", { fr: "$AB \\neq BA$ en général", en: "$AB \\neq BA$ in general" }] },
          { title: { fr: "Inverse", en: "Inverse" }, color: "#38bdf8", nodes: ["$A^{-1}=\\frac{1}{\\det A}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$"] },
          { title: { fr: "Markov", en: "Markov Chains" }, color: "#ec4899", nodes: [{ fr: "Somme chaque ligne $= 1$", en: "Each row sums to $1$" }, "$\\pi_n = \\pi_0 M^n$"] },
          { title: { fr: "État stable", en: "Steady State" }, color: "#22c55e", nodes: ["$\\pi M = \\pi$ & $\\sum \\pi_i = 1$"] }
        ]
      }
    }
  };

  function getChapterRevision(chapterId) {
    return DATA[chapterId] || DATA["2nde-ensembles"];
  }

  function getYearFlashcards(yearId) {
    const chapters = window.CurriculumAPI.getAllChapters().filter((c) => c.yearId === yearId);
    const out = [];
    for (const ch of chapters) {
      const d = DATA[ch.id];
      if (!d) continue;
      for (const fc of d.flashcards) {
        out.push(Object.assign({}, fc, { chapterTitle: ch.title, chapterId: ch.id }));
      }
    }
    return out;
  }

  function getYearMCQs(yearId) {
    const chapters = window.CurriculumAPI.getAllChapters().filter((c) => c.yearId === yearId);
    const out = [];
    for (const ch of chapters) {
      const d = DATA[ch.id];
      if (!d) continue;
      for (const m of d.mcqs) {
        out.push(Object.assign({}, m, { chapterTitle: ch.title, chapterId: ch.id }));
      }
    }
    return out;
  }

  return {
    getChapterRevision,
    getYearFlashcards,
    getYearMCQs
  };
})();
