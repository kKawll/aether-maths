// Programme officiel de Première Spécialité (1ère Spé) — 10 exercices par partie de cours
window.CURRICULUM_PREMIERE = {
  id: "premiere",
  shortName: { fr: "1ère Spé", en: "1ère Spé" },
  name: { fr: "Première Spécialité", en: "Première Spécialité (11th Grade)" },
  themes: [
    {
      id: "1ere-algebra",
      name: { fr: "Algèbre", en: "Algebra" },
      icon: "x²",
      chapters: [
        {
          id: "1ere-second-degre",
          title: { fr: "Polynômes du second degré", en: "Quadratic Polynomials" },
          subtitle: { fr: "Forme canonique, discriminant $\\Delta$, racines et signe", en: "Vertex form, discriminant $\\Delta$, roots & sign" },
          sections: [
            {
              title: { fr: "1. Discriminant et racines réelles", en: "1. Discriminant & Real Roots" },
              content: {
                fr: "Pour un trinôme $ax^2 + bx + c$ ($a \\neq 0$), le **discriminant** vaut $\\Delta = b^2 - 4ac$.\n- Si $\\Delta > 0$ : deux racines $x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$.\n- Si $\\Delta = 0$ : racine double $x_0 = -\\frac{b}{2a}$.\n- Si $\\Delta < 0$ : aucune racine réelle.",
                en: "For $ax^2 + bx + c$ ($a \\neq 0$), the **discriminant** is $\\Delta = b^2 - 4ac$.\n- $\\Delta > 0$: two real roots $x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$.\n- $\\Delta = 0$: double root $x_0 = -\\frac{b}{2a}$.\n- $\\Delta < 0$: no real roots."
              },
              formula: "$$\\Delta = b^2 - 4ac \\quad ; \\quad x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$$",
              example: {
                fr: "Pour $x^2 - 5x + 6 = 0$, $\\Delta = 1$, racines $2$ et $3$.",
                en: "For $x^2 - 5x + 6 = 0$, $\\Delta = 1$, roots $2$ and $3$."
              },
              exercises: [
                {
                  question: { fr: "Calculer $\\Delta$ pour $2x^2 - 3x - 5 = 0$.", en: "Compute $\\Delta$ for $2x^2 - 3x - 5 = 0$." },
                  answers: ["49"],
                  hint: { fr: "$9 + 40$.", en: "$9 + 40$." },
                  solution: { fr: "$49$.", en: "$49$." }
                },
                {
                  question: { fr: "Plus grande racine de $x^2 - 7x + 10 = 0$ ?", en: "Largest root of $x^2 - 7x + 10 = 0$?" },
                  answers: ["5"],
                  hint: { fr: "$\\Delta = 9$.", en: "$\\Delta = 9$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "Racine double de $x^2 - 8x + 16 = 0$ ?", en: "Double root of $x^2 - 8x + 16 = 0$?" },
                  answers: ["4"],
                  hint: { fr: "$(x-4)^2 = 0$.", en: "$(x-4)^2 = 0$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Calculer $\\Delta$ pour $x^2 + 6x + 9 = 0$.", en: "Compute $\\Delta$ for $x^2 + 6x + 9 = 0$." },
                  answers: ["0"],
                  hint: { fr: "$36 - 36$.", en: "$36 - 36$." },
                  solution: { fr: "$0$.", en: "$0$." }
                },
                {
                  question: { fr: "Combien de racines réelles a $x^2 + 2x + 5 = 0$ ?", en: "How many real roots does $x^2 + 2x + 5 = 0$ have?" },
                  answers: ["0"],
                  hint: { fr: "$\\Delta = 4 - 20 = -16 < 0$.", en: "$\\Delta = -16 < 0$." },
                  solution: { fr: "$0$.", en: "$0$." }
                },
                {
                  question: { fr: "Plus petite racine de $x^2 - 3x - 10 = 0$ ?", en: "Smallest root of $x^2 - 3x - 10 = 0$?" },
                  answers: ["-2"],
                  hint: { fr: "$\\Delta = 49$, racines $\\frac{3 \\pm 7}{2}$.", en: "Roots $\\frac{3\\pm 7}{2}$." },
                  solution: { fr: "$-2$.", en: "$-2$." }
                },
                {
                  question: { fr: "Calculer $\\Delta$ pour $3x^2 - 2x + 1 = 0$.", en: "Compute $\\Delta$ for $3x^2 - 2x + 1 = 0$." },
                  answers: ["-8"],
                  hint: { fr: "$4 - 12$.", en: "$4 - 12$." },
                  solution: { fr: "$-8$.", en: "$-8$." }
                },
                {
                  question: { fr: "Racine positive de $x^2 + x - 12 = 0$ ?", en: "Positive root of $x^2 + x - 12 = 0$?" },
                  answers: ["3"],
                  hint: { fr: "$\\Delta = 49$, racines $-4$ et $3$.", en: "Roots $-4$ and $3$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "Racine double de $4x^2 + 12x + 9 = 0$ ?", en: "Double root of $4x^2 + 12x + 9 = 0$?" },
                  answers: ["-1.5", "-3/2"],
                  hint: { fr: "$-\\frac{12}{8}$.", en: "$-12/8$." },
                  solution: { fr: "$-3/2 = -1{,}5$.", en: "$-1.5$." }
                },
                {
                  question: { fr: "Pour quel $c$ l'équation $x^2 - 10x + c = 0$ admet-elle une racine double ?", en: "For what $c$ does $x^2 - 10x + c = 0$ have a double root?" },
                  answers: ["25"],
                  hint: { fr: "$100 - 4c = 0$.", en: "$100 - 4c = 0$." },
                  solution: { fr: "$25$.", en: "$25$." }
                }
              ]
            },
            {
              title: { fr: "2. Somme, produit et forme canonique", en: "2. Vieta's Formulas & Vertex Form" },
              content: {
                fr: "Forme canonique : $a(x - \\alpha)^2 + \\beta$ avec $\\alpha = -\\frac{b}{2a}$.\nSomme et produit des racines : $x_1 + x_2 = -\\frac{b}{a}$ et $x_1 x_2 = \\frac{c}{a}$.",
                en: "Vertex form: $a(x - \\alpha)^2 + \\beta$ with $\\alpha = -\\frac{b}{2a}$.\nSum and product of roots: $x_1 + x_2 = -\\frac{b}{a}$, $x_1 x_2 = \\frac{c}{a}$."
              },
              formula: "$$\\alpha = -\\frac{b}{2a} \\quad ; \\quad x_1 + x_2 = -\\frac{b}{a} \\quad ; \\quad x_1 x_2 = \\frac{c}{a}$$",
              example: {
                fr: "Pour $f(x) = x^2 - 6x + 11$, $\\alpha = 3$ et $\\beta = 2$.",
                en: "For $f(x) = x^2 - 6x + 11$, $\\alpha = 3$ and $\\beta = 2$."
              },
              exercises: [
                {
                  question: { fr: "Abscisse $\\alpha$ du sommet de $y = 2x^2 - 12x + 7$ ?", en: "Vertex $x$-coord $\\alpha$ of $y = 2x^2 - 12x + 7$?" },
                  answers: ["3"],
                  hint: { fr: "$-\\frac{-12}{4}$.", en: "$12/4$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "Produit $x_1 x_2$ des racines de $3x^2 - 10x + 12 = 0$ ?", en: "Product $x_1 x_2$ of roots of $3x^2 - 10x + 12 = 0$?" },
                  answers: ["4"],
                  hint: { fr: "$12/3$.", en: "$12/3$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Sachant $x_1 = 2$ est racine de $x^2 - 9x + 14 = 0$, trouver $x_2$.", en: "Given $x_1 = 2$ is a root of $x^2 - 9x + 14 = 0$, find $x_2$." },
                  answers: ["7"],
                  hint: { fr: "$x_1 + x_2 = 9$.", en: "$x_1 + x_2 = 9$." },
                  solution: { fr: "$7$.", en: "$7$." }
                },
                {
                  question: { fr: "Somme $x_1 + x_2$ des racines de $x^2 + 8x + 15 = 0$ ?", en: "Sum of roots of $x^2 + 8x + 15 = 0$?" },
                  answers: ["-8"],
                  hint: { fr: "$-b/a$.", en: "$-b/a$." },
                  solution: { fr: "$-8$.", en: "$-8$." }
                },
                {
                  question: { fr: "Minimum $\\beta$ de $f(x) = x^2 - 6x + 13$ ?", en: "Minimum $\\beta$ of $f(x) = x^2 - 6x + 13$?" },
                  answers: ["4"],
                  hint: { fr: "$\\alpha = 3$, calculez $f(3)$.", en: "Compute $f(3)$." },
                  solution: { fr: "$9 - 18 + 13 = 4$.", en: "$4$." }
                },
                {
                  question: { fr: "Abscisse du sommet de $y = -x^2 + 8x - 5$ ?", en: "Vertex $x$-coord of $y = -x^2 + 8x - 5$?" },
                  answers: ["4"],
                  hint: { fr: "$-\\frac{8}{-2}$.", en: "$-8/(-2)$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Maximum de $f(x) = -x^2 + 8x - 5$ ?", en: "Maximum of $f(x) = -x^2 + 8x - 5$?" },
                  answers: ["11"],
                  hint: { fr: "Calculez $f(4)$.", en: "Compute $f(4)$." },
                  solution: { fr: "$-16 + 32 - 5 = 11$.", en: "$11$." }
                },
                {
                  question: { fr: "Sachant $x_1 = 1$ est racine évidente de $2x^2 - 7x + 5 = 0$, trouver $x_2$.", en: "Given $x_1 = 1$ is a root of $2x^2 - 7x + 5 = 0$, find $x_2$." },
                  answers: ["2.5", "5/2"],
                  hint: { fr: "$x_1 x_2 = c/a = 5/2$.", en: "$c/a = 5/2$." },
                  solution: { fr: "$2{,}5$.", en: "$2.5$." }
                },
                {
                  question: { fr: "Si $x_1 = -1$ est racine de $3x^2 + 5x + 2 = 0$, trouver $x_2$ (fraction).", en: "If $x_1 = -1$ is a root of $3x^2 + 5x + 2 = 0$, find $x_2$." },
                  answers: ["-2/3"],
                  hint: { fr: "$x_1 x_2 = 2/3$.", en: "$x_1 x_2 = 2/3$." },
                  solution: { fr: "$-2/3$.", en: "$-2/3$." }
                },
                {
                  question: { fr: "Dans la forme canonique $2(x - 1)^2 + 5$, quelle est la valeur de $f(1)$ ?", en: "For $f(x) = 2(x - 1)^2 + 5$, what is $f(1)$?" },
                  answers: ["5"],
                  hint: { fr: "$f(\\alpha) = \\beta$.", en: "$f(\\alpha) = \\beta$." },
                  solution: { fr: "$5$.", en: "$5$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "Calculer $\\Delta$ pour $x^2 + 4x + 5 = 0$.", en: "Compute $\\Delta$ for $x^2 + 4x + 5 = 0$." },
              answers: ["-4"],
              hint: { fr: "$16 - 20$.", en: "$16 - 20$." },
              solution: { fr: "$-4$.", en: "$-4$." }
            },
            {
              question: { fr: "Somme des racines de $2x^2 - 14x + 9 = 0$ ?", en: "Sum of roots of $2x^2 - 14x + 9 = 0$?" },
              answers: ["7"],
              hint: { fr: "$-b/a$.", en: "$-b/a$." },
              solution: { fr: "$7$.", en: "$7$." }
            },
            {
              question: { fr: "Pour quel $m$ le trinôme $x^2 - 6x + m$ a-t-il une racine double ?", en: "For what $m$ does $x^2 - 6x + m$ have a double root?" },
              answers: ["9"],
              hint: { fr: "$36 - 4m = 0$.", en: "$36 - 4m = 0$." },
              solution: { fr: "$9$.", en: "$9$." }
            },
            {
              question: { fr: "Racine positive de $2x^2 - 3x - 2 = 0$ ?", en: "Positive root of $2x^2 - 3x - 2 = 0$?" },
              answers: ["2"],
              hint: { fr: "$\\Delta = 25$.", en: "$\\Delta = 25$." },
              solution: { fr: "$2$.", en: "$2$." }
            },
            {
              question: { fr: "Minimum $\\beta$ de $f(x) = x^2 - 4x + 1$ ?", en: "Minimum of $f(x) = x^2 - 4x + 1$?" },
              answers: ["-3"],
              hint: { fr: "$f(2)$.", en: "$f(2)$." },
              solution: { fr: "$-3$.", en: "$-3$." }
            }
          ]
        },
        {
          id: "1ere-suites",
          title: { fr: "Suites numériques : arithmétiques et géométriques", en: "Arithmetic & Geometric Sequences" },
          subtitle: { fr: "Terme général, variations et sommes des termes", en: "Explicit formulas, monotonicity & partial sums" },
          sections: [
            {
              title: { fr: "1. Suites arithmétiques", en: "1. Arithmetic Sequences" },
              content: {
                fr: "Une suite $(u_n)$ est **arithmétique** de raison $r$ si $u_{n+1} = u_n + r$. Son terme général vaut $u_n = u_0 + nr$.",
                en: "A sequence $(u_n)$ is **arithmetic** with common difference $r$ if $u_{n+1} = u_n + r$. Explicit formula: $u_n = u_0 + nr$."
              },
              formula: "$$u_n = u_0 + n r \\quad ; \\quad \\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}$$",
              example: {
                fr: "Si $u_0 = 4$ et $r = 3$, alors $u_{10} = 34$.",
                en: "If $u_0 = 4$ and $r = 3$, then $u_{10} = 34$."
              },
              exercises: [
                {
                  question: { fr: "Suite arithmétique : $u_0 = 5$, $r = 4$. Calculer $u_8$.", en: "Arithmetic: $u_0 = 5, r = 4$. Compute $u_8$." },
                  answers: ["37"],
                  hint: { fr: "$5 + 32$.", en: "$5 + 32$." },
                  solution: { fr: "$37$.", en: "$37$." }
                },
                {
                  question: { fr: "Suite arithmétique : $u_3 = 10$, $u_7 = 26$. Trouver $r$.", en: "Arithmetic: $u_3 = 10, u_7 = 26$. Find $r$." },
                  answers: ["4"],
                  hint: { fr: "$4r = 16$.", en: "$4r = 16$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Calculer $1 + 2 + \\dots + 20$.", en: "Compute $1 + 2 + \\dots + 20$." },
                  answers: ["210"],
                  hint: { fr: "$\\frac{20 \\times 21}{2}$.", en: "$20 \\times 21 / 2$." },
                  solution: { fr: "$210$.", en: "$210$." }
                },
                {
                  question: { fr: "Suite arithmétique : $u_0 = 12$, $r = -2$. Calculer $u_5$.", en: "Arithmetic: $u_0 = 12, r = -2$. Compute $u_5$." },
                  answers: ["2"],
                  hint: { fr: "$12 - 10$.", en: "$12 - 10$." },
                  solution: { fr: "$2$.", en: "$2$." }
                },
                {
                  question: { fr: "Calculer $1 + 2 + \\dots + 10$.", en: "Compute $1 + 2 + \\dots + 10$." },
                  answers: ["55"],
                  hint: { fr: "$10 \\times 11 / 2$.", en: "$10 \\times 11 / 2$." },
                  solution: { fr: "$55$.", en: "$55$." }
                },
                {
                  question: { fr: "Suite arithmétique : $u_1 = 3$ et $r = 5$. Calculer $u_6$.", en: "Arithmetic: $u_1 = 3, r = 5$. Compute $u_6$." },
                  answers: ["28"],
                  hint: { fr: "$u_6 = u_1 + 5r$.", en: "$3 + 25$." },
                  solution: { fr: "$28$.", en: "$28$." }
                },
                {
                  question: { fr: "Si $u_0 = 2$ et $u_{10} = 52$ (arithmétique), que vaut $r$ ?", en: "If $u_0 = 2, u_{10} = 52$ (arithmetic), find $r$." },
                  answers: ["5"],
                  hint: { fr: "$10r = 50$.", en: "$10r = 50$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "Calculer la somme $2 + 4 + 6 + \\dots + 20$.", en: "Compute $2 + 4 + 6 + \\dots + 20$." },
                  answers: ["110"],
                  hint: { fr: "$2(1 + 2 + \\dots + 10) = 2 \\times 55$.", en: "$2 \\times 55$." },
                  solution: { fr: "$110$.", en: "$110$." }
                },
                {
                  question: { fr: "Si $u_n = 7 + 3n$, pour quel $n$ a-t-on $u_n = 37$ ?", en: "If $u_n = 7 + 3n$, for what $n$ is $u_n = 37$?" },
                  answers: ["10"],
                  hint: { fr: "$3n = 30$.", en: "$3n = 30$." },
                  solution: { fr: "$10$.", en: "$10$." }
                },
                {
                  question: { fr: "Calculer $1 + 2 + \\dots + 50$.", en: "Compute $1 + 2 + \\dots + 50$." },
                  answers: ["1275"],
                  hint: { fr: "$50 \\times 51 / 2 = 25 \\times 51$.", en: "$25 \\times 51$." },
                  solution: { fr: "$1275$.", en: "$1275$." }
                }
              ]
            },
            {
              title: { fr: "2. Suites géométriques", en: "2. Geometric Sequences" },
              content: {
                fr: "Une suite $(v_n)$ est **géométrique** de raison $q$ si $v_{n+1} = q \\cdot v_n$. Son terme général est $v_n = v_0 \\cdot q^n$.",
                en: "A sequence $(v_n)$ is **geometric** with ratio $q$ if $v_{n+1} = q \\cdot v_n$, giving $v_n = v_0 \\cdot q^n$."
              },
              formula: "$$v_n = v_0 \\cdot q^n \\quad ; \\quad 1 + q + q^2 + \\dots + q^n = \\frac{1 - q^{n+1}}{1 - q}$$",
              example: {
                fr: "Si $v_0 = 3$ et $q = 2$, $v_5 = 96$.",
                en: "If $v_0 = 3, q = 2$, $v_5 = 96$."
              },
              exercises: [
                {
                  question: { fr: "Suite géométrique : $v_0 = 2$, $q = 3$. Calculer $v_4$.", en: "Geometric: $v_0 = 2, q = 3$. Compute $v_4$." },
                  answers: ["162"],
                  hint: { fr: "$2 \\times 81$.", en: "$2 \\times 81$." },
                  solution: { fr: "$162$.", en: "$162$." }
                },
                {
                  question: { fr: "Calculer $1 + 2 + 4 + 8 + 16 + 32 + 64$.", en: "Compute $1 + 2 + 4 + 8 + 16 + 32 + 64$." },
                  answers: ["127"],
                  hint: { fr: "$2^7 - 1$.", en: "$2^7 - 1$." },
                  solution: { fr: "$127$.", en: "$127$." }
                },
                {
                  question: { fr: "Suite géométrique positive : $v_2 = 5$, $v_4 = 45$. Trouver $q$.", en: "Positive geometric: $v_2 = 5, v_4 = 45$. Find $q$." },
                  answers: ["3"],
                  hint: { fr: "$q^2 = 9$.", en: "$q^2 = 9$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "Suite géométrique : $v_0 = 80$, $q = 0{,}5$. Calculer $v_3$.", en: "Geometric: $v_0 = 80, q = 0.5$. Compute $v_3$." },
                  answers: ["10"],
                  hint: { fr: "$80 / 8$.", en: "$80 / 8$." },
                  solution: { fr: "$10$.", en: "$10$." }
                },
                {
                  question: { fr: "Calculer $1 + 2 + 4 + 8 + 16$.", en: "Compute $1 + 2 + 4 + 8 + 16$." },
                  answers: ["31"],
                  hint: { fr: "$2^5 - 1$.", en: "$2^5 - 1$." },
                  solution: { fr: "$31$.", en: "$31$." }
                },
                {
                  question: { fr: "Une baisse de $20\\%$ par an correspond à quelle raison $q$ ?", en: "A $20\\%$ annual decrease corresponds to what ratio $q$?" },
                  answers: ["0.8", "4/5"],
                  hint: { fr: "$1 - 0{,}20$.", en: "$1 - 0.20$." },
                  solution: { fr: "$0{,}8$.", en: "$0.8$." }
                },
                {
                  question: { fr: "Si $v_0 = 5$ et $q = 2$, pour quel $n$ a-t-on $v_n = 80$ ?", en: "If $v_0 = 5, q = 2$, for what $n$ is $v_n = 80$?" },
                  answers: ["4"],
                  hint: { fr: "$2^n = 16$.", en: "$2^n = 16$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Calculer $1 + 3 + 9 + 27$.", en: "Compute $1 + 3 + 9 + 27$." },
                  answers: ["40"],
                  hint: { fr: "$(3^4 - 1)/2$.", en: "$(81-1)/2$." },
                  solution: { fr: "$40$.", en: "$40$." }
                },
                {
                  question: { fr: "Suite géométrique : $v_1 = 6$, $v_2 = 18$. Calculer $v_0$.", en: "Geometric: $v_1 = 6, v_2 = 18$. Compute $v_0$." },
                  answers: ["2"],
                  hint: { fr: "$q = 3$, donc $v_0 = 6/3$.", en: "$q = 3 \\implies v_0 = 2$." },
                  solution: { fr: "$2$.", en: "$2$." }
                },
                {
                  question: { fr: "Si $v_n = 4 \\times (-1)^n$, que vaut $v_{99}$ ?", en: "If $v_n = 4 \\times (-1)^n$, what is $v_{99}$?" },
                  answers: ["-4"],
                  hint: { fr: "$99$ est impair.", en: "$99$ is odd." },
                  solution: { fr: "$-4$.", en: "$-4$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "Arithmétique : $r = -3, u_0 = 20$. Calculer $u_6$.", en: "Arithmetic: $r = -3, u_0 = 20$. Find $u_6$." },
              answers: ["2"],
              hint: { fr: "$20 - 18$.", en: "$20 - 18$." },
              solution: { fr: "$2$.", en: "$2$." }
            },
            {
              question: { fr: "Calculer $1 + 2 + \\dots + 100$.", en: "Compute $1 + 2 + \\dots + 100$." },
              answers: ["5050"],
              hint: { fr: "$100 \\times 101 / 2$.", en: "$50 \\times 101$." },
              solution: { fr: "$5050$.", en: "$5050$." }
            },
            {
              question: { fr: "Géométrique : $v_0 = 100, q = 0{,}5$. Calculer $v_2$.", en: "Geometric: $v_0 = 100, q = 0.5$. Find $v_2$." },
              answers: ["25"],
              hint: { fr: "$100 \\times 0{,}25$.", en: "$25$." },
              solution: { fr: "$25$.", en: "$25$." }
            },
            {
              question: { fr: "Calculer $1 + 3 + 9 + 27 + 81$.", en: "Compute $1 + 3 + 9 + 27 + 81$." },
              answers: ["121"],
              hint: { fr: "$(243-1)/2$.", en: "$242/2$." },
              solution: { fr: "$121$.", en: "$121$." }
            },
            {
              question: { fr: "Hausse de $10\\%$ par an : raison $q$ ?", en: "$10\\%$ annual growth: ratio $q$?" },
              answers: ["1.1", "11/10"],
              hint: { fr: "$1 + 0{,}1$.", en: "$1.1$." },
              solution: { fr: "$1{,}1$.", en: "$1.1$." }
            }
          ]
        }
      ]
    },
    {
      id: "1ere-analysis",
      name: { fr: "Analyse", en: "Analysis" },
      icon: "f'",
      chapters: [
        {
          id: "1ere-derivation",
          title: { fr: "Dérivation : nombre dérivé, tangente et variations", en: "Differentiation: Derivatives & Tangents" },
          subtitle: { fr: "Taux d'accroissement, règles de dérivation et étude de fonctions", en: "Difference quotients, derivative rules & monotonicity" },
          sections: [
            {
              title: { fr: "1. Nombre dérivé et équation de la tangente", en: "1. Derivative at a Point & Tangent Line" },
              content: {
                fr: "Le **nombre dérivé** $f'(a)$ est le **coefficient directeur de la tangente** à $\\mathcal{C}_f$ en $a$.",
                en: "The **derivative** $f'(a)$ is the **slope of the tangent line** to $\\mathcal{C}_f$ at $x = a$."
              },
              formula: "$$T_a : y = f'(a)(x - a) + f(a)$$",
              example: {
                fr: "Si $f(2) = 5$ et $f'(2) = 3$, $T_2 : y = 3(x - 2) + 5 = 3x - 1$.",
                en: "If $f(2) = 5, f'(2) = 3$, $T_2 : y = 3x - 1$."
              },
              exercises: [
                {
                  question: { fr: "$f(x) = x^3$ ($f'(x) = 3x^2$). Calculer $f'(2)$.", en: "$f(x) = x^3$ ($f'(x) = 3x^2$). Compute $f'(2)$." },
                  answers: ["12"],
                  hint: { fr: "$3 \\times 4$.", en: "$3 \\times 4$." },
                  solution: { fr: "$12$.", en: "$12$." }
                },
                {
                  question: { fr: "$f(1)=4, f'(1)=2$. Ordonnée à l'origine de la tangente en $1$ ?", en: "$f(1)=4, f'(1)=2$. $y$-intercept of tangent at $1$?" },
                  answers: ["2"],
                  hint: { fr: "$y = 2(x-1)+4 = 2x+2$.", en: "$y = 2x + 2$." },
                  solution: { fr: "$2$.", en: "$2$." }
                },
                {
                  question: { fr: "Tangente horizontale en $a = 3$ : que vaut $f'(3)$ ?", en: "Horizontal tangent at $a = 3$: what is $f'(3)$?" },
                  answers: ["0"],
                  hint: { fr: "Pente nulle.", en: "Zero slope." },
                  solution: { fr: "$0$.", en: "$0$." }
                },
                {
                  question: { fr: "Soit $f(x) = x^2$. Calculer le taux d'accroissement entre $1$ et $3$.", en: "For $f(x) = x^2$, average rate of change from $1$ to $3$?" },
                  answers: ["4"],
                  hint: { fr: "$\\frac{9 - 1}{3 - 1}$.", en: "$8/2$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Si la tangente en $x = 0$ a pour équation $y = 5x - 3$, que vaut $f'(0)$ ?", en: "If tangent at $x = 0$ is $y = 5x - 3$, what is $f'(0)$?" },
                  answers: ["5"],
                  hint: { fr: "C'est la pente de la tangente.", en: "The slope of the tangent." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "Si la tangente en $x = 0$ est $y = 5x - 3$, que vaut $f(0)$ ?", en: "If tangent at $x = 0$ is $y = 5x - 3$, what is $f(0)$?" },
                  answers: ["-3"],
                  hint: { fr: "La tangente passe par $(0 ; f(0))$.", en: "Evaluate tangent at $0$." },
                  solution: { fr: "$-3$.", en: "$-3$." }
                },
                {
                  question: { fr: "Soit $f(x) = 4x - 7$. Calculer $f'(10)$.", en: "Let $f(x) = 4x - 7$. Compute $f'(10)$." },
                  answers: ["4"],
                  hint: { fr: "La dérivée d'une fonction affine $ax+b$ vaut $a$.", en: "Derivative of $ax+b$ is $a$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Si $f(3) = 7$ et $f'(3) = -2$, ordonnée à l'origine de $T_3$ ?", en: "If $f(3) = 7, f'(3) = -2$, $y$-intercept of $T_3$?" },
                  answers: ["13"],
                  hint: { fr: "$y = -2(x - 3) + 7 = -2x + 13$.", en: "$-2(-3) + 7$." },
                  solution: { fr: "$13$.", en: "$13$." }
                },
                {
                  question: { fr: "Soit $f(x) = x^2$. Pente de la tangente au point d'abscisse $-4$ ?", en: "For $f(x) = x^2$, slope of tangent at $x = -4$?" },
                  answers: ["-8"],
                  hint: { fr: "$f'(x) = 2x$.", en: "$2(-4)$." },
                  solution: { fr: "$-8$.", en: "$-8$." }
                },
                {
                  question: { fr: "Soit $f(x) = 5$ (constante). Que vaut $f'(2)$ ?", en: "Let $f(x) = 5$ (constant). What is $f'(2)$?" },
                  answers: ["0"],
                  hint: { fr: "La dérivée d'une constante est nulle.", en: "Derivative of a constant is $0$." },
                  solution: { fr: "$0$.", en: "$0$." }
                }
              ]
            },
            {
              title: { fr: "2. Formules de dérivation et signe de $f'$", en: "2. Differentiation Rules & Monotonicity" },
              content: {
                fr: "Dérivées usuelles : $(x^n)' = n x^{n-1}$, $(\\frac{1}{x})' = -\\frac{1}{x^2}$, $(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}$.\nSi $f' \\ge 0$ sur $I$, alors $f$ est croissante sur $I$.",
                en: "Rules: $(x^n)' = nx^{n-1}$, $(1/x)' = -1/x^2$, $(\\sqrt{x})' = 1/(2\\sqrt{x})$. If $f' \\ge 0$ on $I$, $f$ is increasing on $I$."
              },
              formula: "$$(u \\cdot v)' = u'v + uv' \\quad ; \\quad \\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$$",
              example: {
                fr: "Pour $f(x) = x^3 - 3x$, $f'(x) = 3x^2 - 3 = 3(x-1)(x+1)$.",
                en: "For $f(x) = x^3 - 3x$, $f'(x) = 3(x-1)(x+1)$."
              },
              exercises: [
                {
                  question: { fr: "$f(x) = 2x^3 - 5x + 7$. Calculer $f'(1)$.", en: "$f(x) = 2x^3 - 5x + 7$. Compute $f'(1)$." },
                  answers: ["1"],
                  hint: { fr: "$6(1)^2 - 5$.", en: "$6 - 5$." },
                  solution: { fr: "$1$.", en: "$1$." }
                },
                {
                  question: { fr: "$g(x) = x^2 - 6x + 4$. Pour quel $x$ a-t-on $g'(x) = 0$ ?", en: "$g(x) = x^2 - 6x + 4$. Where does $g'(x) = 0$?" },
                  answers: ["3"],
                  hint: { fr: "$2x - 6 = 0$.", en: "$2x - 6 = 0$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "$h(x) = \\sqrt{x}$. Calculer $h'(4)$.", en: "$h(x) = \\sqrt{x}$. Compute $h'(4)$." },
                  answers: ["0.25", "1/4"],
                  hint: { fr: "$\\frac{1}{2\\sqrt{4}}$.", en: "$1/4$." },
                  solution: { fr: "$0{,}25$.", en: "$0.25$." }
                },
                {
                  question: { fr: "$f(x) = x^4$. Calculer $f'(2)$.", en: "$f(x) = x^4$. Compute $f'(2)$." },
                  answers: ["32"],
                  hint: { fr: "$4x^3$ en $x=2$.", en: "$4(8)$." },
                  solution: { fr: "$32$.", en: "$32$." }
                },
                {
                  question: { fr: "$f(x) = \\frac{1}{x}$. Calculer $f'(2)$.", en: "$f(x) = \\frac{1}{x}$. Compute $f'(2)$." },
                  answers: ["-0.25", "-1/4"],
                  hint: { fr: "$-1/2^2$.", en: "$-1/4$." },
                  solution: { fr: "$-0{,}25$.", en: "$-0.25$." }
                },
                {
                  question: { fr: "$f(x) = 3x^2 - 12x + 1$. En quel $x$ la dérivée s'annule-t-elle ?", en: "$f(x) = 3x^2 - 12x + 1$. Where is $f'(x) = 0$?" },
                  answers: ["2"],
                  hint: { fr: "$6x - 12 = 0$.", en: "$6x = 12$." },
                  solution: { fr: "$2$.", en: "$2$." }
                },
                {
                  question: { fr: "$f(x) = 4\\sqrt{x}$. Calculer $f'(1)$.", en: "$f(x) = 4\\sqrt{x}$. Compute $f'(1)$." },
                  answers: ["2"],
                  hint: { fr: "$\\frac{4}{2\\sqrt{1}}$.", en: "$4/2$." },
                  solution: { fr: "$2$.", en: "$2$." }
                },
                {
                  question: { fr: "$f(x) = (x + 2)(x - 3)$. Calculer $f'(0)$.", en: "$f(x) = (x + 2)(x - 3)$. Compute $f'(0)$." },
                  answers: ["-1"],
                  hint: { fr: "$f(x) = x^2 - x - 6 \\implies f'(x) = 2x - 1$.", en: "$f'(x) = 2x - 1$." },
                  solution: { fr: "$-1$.", en: "$-1$." }
                },
                {
                  question: { fr: "$f(x) = \\frac{2x}{x + 1}$. Calculer $f'(0)$.", en: "$f(x) = \\frac{2x}{x + 1}$. Compute $f'(0)$." },
                  answers: ["2"],
                  hint: { fr: "$f'(x) = \\frac{2}{(x+1)^2}$.", en: "$2/(0+1)^2$." },
                  solution: { fr: "$2$.", en: "$2$." }
                },
                {
                  question: { fr: "$f(x) = x^3 - 3x^2 + 5$. Calculer $f'(2)$.", en: "$f(x) = x^3 - 3x^2 + 5$. Compute $f'(2)$." },
                  answers: ["0"],
                  hint: { fr: "$3(4) - 6(2)$.", en: "$12 - 12$." },
                  solution: { fr: "$0$.", en: "$0$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "$f(x) = x^4 - 4x$. Calculer $f'(2)$.", en: "$f(x) = x^4 - 4x$. Compute $f'(2)$." },
              answers: ["28"],
              hint: { fr: "$4(8) - 4$.", en: "$32 - 4$." },
              solution: { fr: "$28$.", en: "$28$." }
            },
            {
              question: { fr: "$f(x) = \\frac{1}{x}$. Calculer $f'(1)$.", en: "$f(x) = 1/x$. Compute $f'(1)$." },
              answers: ["-1"],
              hint: { fr: "$-1/1^2$.", en: "$-1$." },
              solution: { fr: "$-1$.", en: "$-1$." }
            },
            {
              question: { fr: "$f(x) = (2x + 1)^2$. Calculer $f'(0)$.", en: "$f(x) = (2x + 1)^2$. Compute $f'(0)$." },
              answers: ["4"],
              hint: { fr: "$8x + 4$.", en: "$8x + 4$." },
              solution: { fr: "$4$.", en: "$4$." }
            },
            {
              question: { fr: "Pente de la tangente à $f(x) = x^2 + 2x$ en $x = 1$ ?", en: "Tangent slope to $x^2 + 2x$ at $x = 1$?" },
              answers: ["4"],
              hint: { fr: "$2(1) + 2$.", en: "$4$." },
              solution: { fr: "$4$.", en: "$4$." }
            },
            {
              question: { fr: "$f(x) = \\frac{x + 1}{x + 2}$. Calculer $f'(0)$.", en: "$f(x) = \\frac{x+1}{x+2}$. Compute $f'(0)$." },
              answers: ["0.25", "1/4"],
              hint: { fr: "$1/(x+2)^2$.", en: "$1/4$." },
              solution: { fr: "$0{,}25$.", en: "$0.25$." }
            }
          ]
        },
        {
          id: "1ere-exponentielle",
          title: { fr: "Fonction exponentielle", en: "Exponential Function" },
          subtitle: { fr: "Propriétés algébriques, dérivée et équations avec $e^x$", en: "Algebraic laws, derivatives & equations with $e^x$" },
          sections: [
            {
              title: { fr: "1. Définition et relations fonctionnelles", en: "1. Definition & Algebraic Properties" },
              content: {
                fr: "La **fonction exponentielle** $e^x$ vérifie $f' = f$, $f(0) = 1$, $e^x > 0$ et transforme sommes en produits.",
                en: "The **exponential function** $e^x$ satisfies $f'=f$, $f(0)=1$, $e^x>0$, and converts sums to products."
              },
              formula: "$$e^{a+b} = e^a \\cdot e^b \\quad ; \\quad e^{-a} = \\frac{1}{e^a} \\quad ; \\quad (e^a)^n = e^{na}$$",
              example: {
                fr: "$e^3 \\times e^{-5} = e^{-2}$ et $e^{2x} = e^6 \\iff x = 3$.",
                en: "$e^3 \\times e^{-5} = e^{-2}$ and $e^{2x} = e^6 \\iff x = 3$."
              },
              exercises: [
                {
                  question: { fr: "Simplifier $e^4 \\times e^{-4}$.", en: "Simplify $e^4 \\times e^{-4}$." },
                  answers: ["1"],
                  hint: { fr: "$e^0$.", en: "$e^0$." },
                  solution: { fr: "$1$.", en: "$1$." }
                },
                {
                  question: { fr: "Résoudre $e^{2x - 1} = e^7$. Donner $x$.", en: "Solve $e^{2x - 1} = e^7$." },
                  answers: ["4"],
                  hint: { fr: "$2x - 1 = 7$.", en: "$2x = 8$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Si $\\frac{(e^2)^3}{e^k} = e^2$, trouver $k$.", en: "If $\\frac{(e^2)^3}{e^k} = e^2$, find $k$." },
                  answers: ["4"],
                  hint: { fr: "$6 - k = 2$.", en: "$6 - k = 2$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Résoudre $e^{x + 5} = 1$. Donner $x$.", en: "Solve $e^{x + 5} = 1$." },
                  answers: ["-5"],
                  hint: { fr: "$1 = e^0$.", en: "$x + 5 = 0$." },
                  solution: { fr: "$-5$.", en: "$-5$." }
                },
                {
                  question: { fr: "Si $e^3 \\times e^k = e^{10}$, que vaut $k$ ?", en: "If $e^3 \\times e^k = e^{10}$, find $k$." },
                  answers: ["7"],
                  hint: { fr: "$3 + k = 10$.", en: "$3 + k = 10$." },
                  solution: { fr: "$7$.", en: "$7$." }
                },
                {
                  question: { fr: "Résoudre $e^{3x} = e^{x + 8}$. Donner $x$.", en: "Solve $e^{3x} = e^{x + 8}$." },
                  answers: ["4"],
                  hint: { fr: "$2x = 8$.", en: "$2x = 8$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Si $(e^x)^4 = e^{12}$, trouver $x$.", en: "If $(e^x)^4 = e^{12}$, find $x$." },
                  answers: ["3"],
                  hint: { fr: "$4x = 12$.", en: "$4x = 12$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "Simplifier $\\frac{e^5}{e^5} + e^0$.", en: "Simplify $\\frac{e^5}{e^5} + e^0$." },
                  answers: ["2"],
                  hint: { fr: "$1 + 1$.", en: "$1 + 1$." },
                  solution: { fr: "$2$.", en: "$2$." }
                },
                {
                  question: { fr: "Résoudre $e^{-x} = e^6$. Donner $x$.", en: "Solve $e^{-x} = e^6$." },
                  answers: ["-6"],
                  hint: { fr: "$-x = 6$.", en: "$-x = 6$." },
                  solution: { fr: "$-6$.", en: "$-6$." }
                },
                {
                  question: { fr: "Si $e^{2x} \\times e^3 = e^{11}$, trouver $x$.", en: "If $e^{2x} \\times e^3 = e^{11}$, find $x$." },
                  answers: ["4"],
                  hint: { fr: "$2x + 3 = 11$.", en: "$2x = 8$." },
                  solution: { fr: "$4$.", en: "$4$." }
                }
              ]
            },
            {
              title: { fr: "2. Dérivation de $e^{ax+b}$ et études de signe", en: "2. Derivative of $e^{ax+b}$ & Sign Studies" },
              content: {
                fr: "$(e^{ax+b})' = a e^{ax+b}$. Comme $e^u > 0$, le signe de $P(x)e^u$ est toujours celui de $P(x)$.",
                en: "$(e^{ax+b})' = a e^{ax+b}$. Since $e^u > 0$, the sign of $P(x)e^u$ equals the sign of $P(x)$."
              },
              formula: "$$(e^{ax+b})' = a e^{ax+b} \\quad ; \\quad \\forall x \\in \\mathbb{R},\\; e^x > 0$$",
              example: {
                fr: "Si $f(x) = (x-1)e^x$, $f'(x) = x e^x$.",
                en: "If $f(x) = (x-1)e^x$, $f'(x) = x e^x$."
              },
              exercises: [
                {
                  question: { fr: "$f(x) = e^{3x}$. Calculer $f'(0)$.", en: "$f(x) = e^{3x}$. Compute $f'(0)$." },
                  answers: ["3"],
                  hint: { fr: "$3e^0$.", en: "$3e^0$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "$g(x) = (x - 4)e^x$. Où $g'(x) = 0$ ?", en: "$g(x) = (x - 4)e^x$. Where does $g'(x) = 0$?" },
                  answers: ["3"],
                  hint: { fr: "$(x - 3)e^x = 0$.", en: "$(x - 3)e^x = 0$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "Résoudre $e^{x^2 - 9} = 1$. Solution positive ?", en: "Solve $e^{x^2 - 9} = 1$. Positive solution?" },
                  answers: ["3"],
                  hint: { fr: "$x^2 = 9$.", en: "$x^2 = 9$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "$f(x) = 2e^{-4x}$. Calculer $f'(0)$.", en: "$f(x) = 2e^{-4x}$. Compute $f'(0)$." },
                  answers: ["-8"],
                  hint: { fr: "$2(-4)e^0$.", en: "$-8$." },
                  solution: { fr: "$-8$.", en: "$-8$." }
                },
                {
                  question: { fr: "$f(x) = x e^x$. Où $f'(x) = 0$ ?", en: "$f(x) = x e^x$. Where is $f'(x) = 0$?" },
                  answers: ["-1"],
                  hint: { fr: "$f'(x) = (x+1)e^x$.", en: "$(x+1)e^x = 0$." },
                  solution: { fr: "$-1$.", en: "$-1$." }
                },
                {
                  question: { fr: "$f(x) = e^{5x - 10}$. Calculer $f'(2)$.", en: "$f(x) = e^{5x - 10}$. Compute $f'(2)$." },
                  answers: ["5"],
                  hint: { fr: "$5 e^{10-10} = 5 e^0$.", en: "$5 e^0$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "Résoudre $(x - 6)e^{2x} = 0$. Donner $x$.", en: "Solve $(x - 6)e^{2x} = 0$." },
                  answers: ["6"],
                  hint: { fr: "$e^{2x} > 0$, donc $x - 6 = 0$.", en: "$x - 6 = 0$." },
                  solution: { fr: "$6$.", en: "$6$." }
                },
                {
                  question: { fr: "$f(x) = (x + 2)e^{-x}$. En quel $x$ a-t-on $f'(x) = 0$ ?", en: "$f(x) = (x + 2)e^{-x}$. Where is $f'(x) = 0$?" },
                  answers: ["-1"],
                  hint: { fr: "$f'(x) = (1 - x - 2)e^{-x} = (-x - 1)e^{-x}$.", en: "$(-x-1)e^{-x} = 0$." },
                  solution: { fr: "$-1$.", en: "$-1$." }
                },
                {
                  question: { fr: "$f(x) = 3e^x + 4x$. Calculer $f'(0)$.", en: "$f(x) = 3e^x + 4x$. Compute $f'(0)$." },
                  answers: ["7"],
                  hint: { fr: "$3e^0 + 4$.", en: "$3 + 4$." },
                  solution: { fr: "$7$.", en: "$7$." }
                },
                {
                  question: { fr: "Combien de solutions réelles possède $e^x + 3 = 0$ ?", en: "How many real solutions does $e^x + 3 = 0$ have?" },
                  answers: ["0"],
                  hint: { fr: "$e^x = -3$ est impossible.", en: "$e^x > 0$." },
                  solution: { fr: "$0$.", en: "$0$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "Résoudre $e^{3x + 2} = e^{14}$. Donner $x$.", en: "Solve $e^{3x + 2} = e^{14}$." },
              answers: ["4"],
              hint: { fr: "$3x = 12$.", en: "$3x = 12$." },
              solution: { fr: "$4$.", en: "$4$." }
            },
            {
              question: { fr: "$f(x) = 5e^{-2x}$. Calculer $f'(0)$.", en: "$f(x) = 5e^{-2x}$. Compute $f'(0)$." },
              answers: ["-10"],
              hint: { fr: "$-10 e^0$.", en: "$-10$." },
              solution: { fr: "$-10$.", en: "$-10$." }
            },
            {
              question: { fr: "Simplifier $\\frac{e^5 \\times e^{-2}}{e^3}$.", en: "Simplify $\\frac{e^5 \\times e^{-2}}{e^3}$." },
              answers: ["1"],
              hint: { fr: "$e^0$.", en: "$e^0$." },
              solution: { fr: "$1$.", en: "$1$." }
            },
            {
              question: { fr: "Nombre de solutions réelles de $e^x = -2$ ?", en: "Real solutions of $e^x = -2$?" },
              answers: ["0"],
              hint: { fr: "$e^x > 0$.", en: "$e^x > 0$." },
              solution: { fr: "$0$.", en: "$0$." }
            },
            {
              question: { fr: "$f(x) = (2x - 6)e^x$. Où $f'(x) = 0$ ?", en: "$f(x) = (2x - 6)e^x$. Where is $f'(x) = 0$?" },
              answers: ["2"],
              hint: { fr: "$(2x - 4)e^x = 0$.", en: "$2x - 4 = 0$." },
              solution: { fr: "$2$.", en: "$2$." }
            }
          ]
        },
        {
          id: "1ere-trigonometrie",
          title: { fr: "Trigonométrie : cercle trigonométrique et cos/sin", en: "Trigonometry: Unit Circle & cos/sin" },
          subtitle: { fr: "Radians, valeurs remarquables et identité fondamentale", en: "Radians, exact values & Pythagorean identity" },
          sections: [
            {
              title: { fr: "1. Radians et valeurs remarquables", en: "1. Radians & Exact Values" },
              content: {
                fr: "$180^\\circ = \\pi\\text{ rad}$. Tout point du cercle unité a pour coordonnées $(\\cos x ; \\sin x)$ avec $\\cos^2 x + \\sin^2 x = 1$.",
                en: "$180^\\circ = \\pi\\text{ rad}$. Points on the unit circle have coordinates $(\\cos x ; \\sin x)$ with $\\cos^2 x + \\sin^2 x = 1$."
              },
              formula: "$$\\cos^2(x) + \\sin^2(x) = 1 \\quad ; \\quad \\cos\\frac{\\pi}{3} = \\frac{1}{2} \\quad ; \\quad \\sin\\frac{\\pi}{6} = \\frac{1}{2}$$",
              example: {
                fr: "$60^\\circ = \\frac{\\pi}{3}$, $\\cos(\\pi) = -1$, $\\sin(\\frac{\\pi}{2}) = 1$.",
                en: "$60^\\circ = \\pi/3$, $\\cos(\\pi) = -1$, $\\sin(\\pi/2) = 1$."
              },
              exercises: [
                {
                  question: { fr: "Convertir $\\frac{\\pi}{4}$ rad en degrés.", en: "Convert $\\frac{\\pi}{4}$ rad to degrees." },
                  answers: ["45"],
                  hint: { fr: "$180/4$.", en: "$180/4$." },
                  solution: { fr: "$45$.", en: "$45$." }
                },
                {
                  question: { fr: "Calculer $\\cos(0) + \\sin(\\frac{\\pi}{2})$.", en: "Compute $\\cos(0) + \\sin(\\frac{\\pi}{2})$." },
                  answers: ["2"],
                  hint: { fr: "$1 + 1$.", en: "$1 + 1$." },
                  solution: { fr: "$2$.", en: "$2$." }
                },
                {
                  question: { fr: "Si $\\cos(x) = 0{,}6$ et $x \\in [0 ; \\frac{\\pi}{2}]$, calculer $\\sin(x)$.", en: "If $\\cos(x) = 0.6$ and $x \\in [0 ; \\pi/2]$, compute $\\sin(x)$." },
                  answers: ["0.8", "4/5"],
                  hint: { fr: "$\\sqrt{1 - 0{,}36}$.", en: "$\\sqrt{0.64}$." },
                  solution: { fr: "$0{,}8$.", en: "$0.8$." }
                },
                {
                  question: { fr: "Convertir $\\frac{\\pi}{6}$ rad en degrés.", en: "Convert $\\frac{\\pi}{6}$ rad to degrees." },
                  answers: ["30"],
                  hint: { fr: "$180/6$.", en: "$180/6$." },
                  solution: { fr: "$30$.", en: "$30$." }
                },
                {
                  question: { fr: "Convertir $\\frac{\\pi}{3}$ rad en degrés.", en: "Convert $\\frac{\\pi}{3}$ rad to degrees." },
                  answers: ["60"],
                  hint: { fr: "$180/3$.", en: "$180/3$." },
                  solution: { fr: "$60$.", en: "$60$." }
                },
                {
                  question: { fr: "Calculer $\\cos(\\pi)$.", en: "Compute $\\cos(\\pi)$." },
                  answers: ["-1"],
                  hint: { fr: "Point $(-1 ; 0)$ du cercle unité.", en: "Point $(-1;0)$." },
                  solution: { fr: "$-1$.", en: "$-1$." }
                },
                {
                  question: { fr: "Calculer $2\\sin(\\frac{\\pi}{6}) + 3\\cos(0)$.", en: "Compute $2\\sin(\\frac{\\pi}{6}) + 3\\cos(0)$." },
                  answers: ["4"],
                  hint: { fr: "$2(0{,}5) + 3(1)$.", en: "$1 + 3$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Calculer $\\sin(2\\pi) + \\cos(2\\pi)$.", en: "Compute $\\sin(2\\pi) + \\cos(2\\pi)$." },
                  answers: ["1"],
                  hint: { fr: "$0 + 1$.", en: "$0 + 1$." },
                  solution: { fr: "$1$.", en: "$1$." }
                },
                {
                  question: { fr: "Convertir $\\frac{3\\pi}{4}$ rad en degrés.", en: "Convert $\\frac{3\\pi}{4}$ rad to degrees." },
                  answers: ["135"],
                  hint: { fr: "$3 \\times 45$.", en: "$3 \\times 45$." },
                  solution: { fr: "$135$.", en: "$135$." }
                },
                {
                  question: { fr: "Calculer $\\cos(-\\frac{\\pi}{3})$.", en: "Compute $\\cos(-\\frac{\\pi}{3})$." },
                  answers: ["0.5", "1/2"],
                  hint: { fr: "$\\cos$ est paire : $\\cos(-x) = \\cos(x)$.", en: "$\\cos$ is even." },
                  solution: { fr: "$0{,}5$.", en: "$0.5$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "Convertir $\\frac{2\\pi}{3}$ rad en degrés.", en: "Convert $\\frac{2\\pi}{3}$ rad to degrees." },
              answers: ["120"],
              hint: { fr: "$2 \\times 60$.", en: "$120$." },
              solution: { fr: "$120$.", en: "$120$." }
            },
            {
              question: { fr: "Calculer $\\cos(\\pi) + 2\\cos(\\frac{\\pi}{3})$.", en: "Compute $\\cos(\\pi) + 2\\cos(\\frac{\\pi}{3})$." },
              answers: ["0"],
              hint: { fr: "$-1 + 1$.", en: "$0$." },
              solution: { fr: "$0$.", en: "$0$." }
            },
            {
              question: { fr: "Calculer $\\sin^2(5) + \\cos^2(5)$.", en: "Compute $\\sin^2(5) + \\cos^2(5)$." },
              answers: ["1"],
              hint: { fr: "Identité fondamentale.", en: "Pythagorean identity." },
              solution: { fr: "$1$.", en: "$1$." }
            },
            {
              question: { fr: "Que vaut $\\sin(-\\frac{\\pi}{6})$ ?", en: "What is $\\sin(-\\frac{\\pi}{6})$?" },
              answers: ["-0.5", "-1/2"],
              hint: { fr: "$\\sin$ est impaire.", en: "$\\sin$ is odd." },
              solution: { fr: "$-0{,}5$.", en: "$-0.5$." }
            },
            {
              question: { fr: "Pour quel $k$ a-t-on $270^\\circ = \\frac{k\\pi}{2}$ rad ?", en: "For what $k$ is $270^\\circ = \\frac{k\\pi}{2}$?" },
              answers: ["3"],
              hint: { fr: "$3 \\times 90 = 270$.", en: "$3$." },
              solution: { fr: "$3$.", en: "$3$." }
            }
          ]
        }
      ]
    },
    {
      id: "1ere-geometry",
      name: { fr: "Géométrie", en: "Geometry" },
      icon: "⊥",
      chapters: [
        {
          id: "1ere-produit-scalaire",
          title: { fr: "Produit scalaire dans le plan", en: "Dot Product in the Plane" },
          subtitle: { fr: "Orthogonalité, Al-Kashi et équation de cercle", en: "Orthogonality, Law of Cosines & circle equations" },
          sections: [
            {
              title: { fr: "1. Expressions du produit scalaire et orthogonalité", en: "1. Dot Product Formulas & Orthogonality" },
              content: {
                fr: "En repère orthonormé, $\\vec{u}\\cdot\\vec{v} = xx' + yy' = \\|\\vec{u}\\|\\|\\vec{v}\\|\\cos(\\theta)$. Deux vecteurs sont **orthogonaux** ssi $\\vec{u}\\cdot\\vec{v} = 0$.",
                en: "In orthonormal coords, $\\vec{u}\\cdot\\vec{v} = xx' + yy' = \\|\\vec{u}\\|\\|\\vec{v}\\|\\cos(\\theta)$. Vectors are **orthogonal** iff $\\vec{u}\\cdot\\vec{v} = 0$."
              },
              formula: "$$\\vec{u} \\cdot \\vec{v} = xx' + yy' = \\|\\vec{u}\\|\\|\\vec{v}\\|\\cos\\theta$$",
              example: {
                fr: "$\\vec{u}(2;3)\\cdot\\vec{v}(-6;4) = 0$ donc orthogonaux.",
                en: "$\\vec{u}(2;3)\\cdot\\vec{v}(-6;4) = 0$, so orthogonal."
              },
              exercises: [
                {
                  question: { fr: "Calculer $\\vec{u}\\cdot\\vec{v}$ pour $\\vec{u}(3;-2)$ et $\\vec{v}(4;5)$.", en: "Dot product of $\\vec{u}(3;-2)$ and $\\vec{v}(4;5)$?" },
                  answers: ["2"],
                  hint: { fr: "$12 - 10$.", en: "$12 - 10$." },
                  solution: { fr: "$2$.", en: "$2$." }
                },
                {
                  question: { fr: "Trouver $k$ pour que $\\vec{u}(3;4)$ et $\\vec{v}(k;-6)$ soient orthogonaux.", en: "Find $k$ so $\\vec{u}(3;4) \\perp \\vec{v}(k;-6)$." },
                  answers: ["8"],
                  hint: { fr: "$3k - 24 = 0$.", en: "$3k = 24$." },
                  solution: { fr: "$8$.", en: "$8$." }
                },
                {
                  question: { fr: "$\\|\\vec{u}\\|=4, \\|\\vec{v}\\|=5$, angle $\\frac{\\pi}{3}$. Calculer $\\vec{u}\\cdot\\vec{v}$.", en: "$\\|\\vec{u}\\|=4, \\|\\vec{v}\\|=5$, angle $\\pi/3$. Compute $\\vec{u}\\cdot\\vec{v}$." },
                  answers: ["10"],
                  hint: { fr: "$4\\times 5 \\times 0{,}5$.", en: "$20 \\times 0.5$." },
                  solution: { fr: "$10$.", en: "$10$." }
                },
                {
                  question: { fr: "Calculer $\\vec{u}\\cdot\\vec{v}$ pour $\\vec{u}(5;1)$ et $\\vec{v}(-2;7)$.", en: "Dot product of $\\vec{u}(5;1)$ and $\\vec{v}(-2;7)$?" },
                  answers: ["-3"],
                  hint: { fr: "$-10 + 7$.", en: "$-10 + 7$." },
                  solution: { fr: "$-3$.", en: "$-3$." }
                },
                {
                  question: { fr: "Si $\\vec{u}(4;3)$, que vaut $\\vec{u}\\cdot\\vec{u} = \\|\\vec{u}\\|^2$ ?", en: "If $\\vec{u}(4;3)$, what is $\\vec{u}\\cdot\\vec{u}$?" },
                  answers: ["25"],
                  hint: { fr: "$4^2 + 3^2$.", en: "$16 + 9$." },
                  solution: { fr: "$25$.", en: "$25$." }
                },
                {
                  question: { fr: "Trouver $y$ pour que $\\vec{u}(2;5)$ et $\\vec{v}(-10;y)$ soient orthogonaux.", en: "Find $y$ so $\\vec{u}(2;5) \\perp \\vec{v}(-10;y)$." },
                  answers: ["4"],
                  hint: { fr: "$-20 + 5y = 0$.", en: "$5y = 20$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Si $\\|\\vec{u}\\|=6, \\|\\vec{v}\\|=3$ et angle $= \\pi$, calculer $\\vec{u}\\cdot\\vec{v}$.", en: "If $\\|\\vec{u}\\|=6, \\|\\vec{v}\\|=3$, angle $\\pi$, compute $\\vec{u}\\cdot\\vec{v}$." },
                  answers: ["-18"],
                  hint: { fr: "$\\cos(\\pi) = -1$.", en: "$6 \\times 3 \\times (-1)$." },
                  solution: { fr: "$-18$.", en: "$-18$." }
                },
                {
                  question: { fr: "Si $\\vec{u} \\perp \\vec{v}$, que vaut $\\vec{u}\\cdot\\vec{v}$ ?", en: "If $\\vec{u} \\perp \\vec{v}$, what is $\\vec{u}\\cdot\\vec{v}$?" },
                  answers: ["0"],
                  hint: { fr: "Caractérisation de l'orthogonalité.", en: "Definition of orthogonality." },
                  solution: { fr: "$0$.", en: "$0$." }
                },
                {
                  question: { fr: "Calculer $\\vec{u}\\cdot\\vec{v}$ pour $\\vec{u}(-3;-4)$ et $\\vec{v}(-2;1)$.", en: "Dot product of $\\vec{u}(-3;-4)$ and $\\vec{v}(-2;1)$?" },
                  answers: ["2"],
                  hint: { fr: "$6 - 4$.", en: "$6 - 4$." },
                  solution: { fr: "$2$.", en: "$2$." }
                },
                {
                  question: { fr: "Si $\\|\\vec{u}\\|=5, \\|\\vec{v}\\|=2$ et angle $= 0$, calculer $\\vec{u}\\cdot\\vec{v}$.", en: "If $\\|\\vec{u}\\|=5, \\|\\vec{v}\\|=2$, angle $0$, compute $\\vec{u}\\cdot\\vec{v}$." },
                  answers: ["10"],
                  hint: { fr: "$\\cos(0) = 1$.", en: "$5 \\times 2$." },
                  solution: { fr: "$10$.", en: "$10$." }
                }
              ]
            },
            {
              title: { fr: "2. Équation de cercle et théorème d'Al-Kashi", en: "2. Circle Equation & Law of Cosines" },
              content: {
                fr: "Cercle de centre $(x_0;y_0)$ et rayon $R$ : $(x-x_0)^2 + (y-y_0)^2 = R^2$.\nAl-Kashi : $a^2 = b^2 + c^2 - 2bc\\cos\\widehat{A}$.",
                en: "Circle centered at $(x_0;y_0)$ with radius $R$: $(x-x_0)^2 + (y-y_0)^2 = R^2$. Law of Cosines: $a^2 = b^2 + c^2 - 2bc\\cos\\widehat{A}$."
              },
              formula: "$$(x - x_0)^2 + (y - y_0)^2 = R^2 \\quad ; \\quad a^2 = b^2 + c^2 - 2bc\\cos\\widehat{A}$$",
              example: {
                fr: "$(x-2)^2 + (y+1)^2 = 16$ a pour centre $(2;-1)$ et rayon $4$.",
                en: "$(x-2)^2 + (y+1)^2 = 16$ has center $(2;-1)$ and radius $4$."
              },
              exercises: [
                {
                  question: { fr: "Rayon du cercle $(x - 3)^2 + (y + 5)^2 = 49$ ?", en: "Radius of $(x - 3)^2 + (y + 5)^2 = 49$?" },
                  answers: ["7"],
                  hint: { fr: "$\\sqrt{49}$.", en: "$\\sqrt{49}$." },
                  solution: { fr: "$7$.", en: "$7$." }
                },
                {
                  question: { fr: "Triangle $ABC$ : $AB = 5$, $AC = 8$, $\\widehat{A} = 60^\\circ$. Calculer $BC$.", en: "$AB=5, AC=8, \\widehat{A}=60^\\circ$. Compute $BC$." },
                  answers: ["7"],
                  hint: { fr: "$25 + 64 - 40 = 49$.", en: "$\\sqrt{49}$." },
                  solution: { fr: "$7$.", en: "$7$." }
                },
                {
                  question: { fr: "Droite $3x - 4y + 7 = 0$ : vecteur normal $\\vec{n}(3 ; b)$. Que vaut $b$ ?", en: "Line $3x - 4y + 7 = 0$: normal $\\vec{n}(3 ; b)$. Find $b$." },
                  answers: ["-4"],
                  hint: { fr: "$\\vec{n}(a;b)$.", en: "$b = -4$." },
                  solution: { fr: "$-4$.", en: "$-4$." }
                },
                {
                  question: { fr: "Abscisse du centre du cercle $(x + 4)^2 + (y - 2)^2 = 9$ ?", en: "$x$-coord of center of $(x+4)^2 + (y-2)^2 = 9$?" },
                  answers: ["-4"],
                  hint: { fr: "$x + 4 = x - (-4)$.", en: "$-4$." },
                  solution: { fr: "$-4$.", en: "$-4$." }
                },
                {
                  question: { fr: "Ordonnée du centre du cercle $(x - 1)^2 + (y - 6)^2 = 25$ ?", en: "$y$-coord of center of $(x-1)^2 + (y-6)^2 = 25$?" },
                  answers: ["6"],
                  hint: { fr: "$y_0 = 6$.", en: "$6$." },
                  solution: { fr: "$6$.", en: "$6$." }
                },
                {
                  question: { fr: "Rayon du cercle $x^2 + y^2 = 81$ ?", en: "Radius of $x^2 + y^2 = 81$?" },
                  answers: ["9"],
                  hint: { fr: "$\\sqrt{81}$.", en: "$9$." },
                  solution: { fr: "$9$.", en: "$9$." }
                },
                {
                  question: { fr: "Triangle $ABC$ : $AB = 3$, $AC = 4$, $\\widehat{A} = 90^\\circ$. Calculer $BC$.", en: "$AB=3, AC=4, \\widehat{A}=90^\\circ$. Compute $BC$." },
                  answers: ["5"],
                  hint: { fr: "$\\cos(90^\\circ) = 0$ (Pythagore).", en: "$\\sqrt{9+16}$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "Cercle de diamètre $[AB]$ avec $A(0;0)$ et $B(6;8)$. Quel est son rayon ?", en: "Circle with diameter $[AB]$, $A(0;0), B(6;8)$. Radius?" },
                  answers: ["5"],
                  hint: { fr: "$AB = 10$, rayon $= AB/2$.", en: "$10/2$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "La droite $2x + 5y + c = 0$ passe par $(1;2)$. Trouver $c$.", en: "Line $2x + 5y + c = 0$ passes through $(1;2)$. Find $c$." },
                  answers: ["-12"],
                  hint: { fr: "$2 + 10 + c = 0$.", en: "$-12$." },
                  solution: { fr: "$-12$.", en: "$-12$." }
                },
                {
                  question: { fr: "Rayon du cercle $x^2 - 4x + y^2 = 5$ ?", en: "Radius of $x^2 - 4x + y^2 = 5$?" },
                  answers: ["3"],
                  hint: { fr: "$(x-2)^2 - 4 + y^2 = 5 \\implies R^2 = 9$.", en: "$R^2 = 9$." },
                  solution: { fr: "$3$.", en: "$3$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "Calculer $\\vec{u}\\cdot\\vec{v}$ pour $\\vec{u}(-2;5)$ et $\\vec{v}(3;4)$.", en: "Dot product of $\\vec{u}(-2;5)$ and $\\vec{v}(3;4)$?" },
              answers: ["14"],
              hint: { fr: "$-6 + 20$.", en: "$14$." },
              solution: { fr: "$14$.", en: "$14$." }
            },
            {
              question: { fr: "Trouver $y$ pour $\\vec{u}(5;2) \\perp \\vec{v}(-4;y)$.", en: "Find $y$ for $\\vec{u}(5;2) \\perp \\vec{v}(-4;y)$." },
              answers: ["10"],
              hint: { fr: "$-20 + 2y = 0$.", en: "$10$." },
              solution: { fr: "$10$.", en: "$10$." }
            },
            {
              question: { fr: "Rayon du cercle $x^2 - 6x + y^2 = 7$ ?", en: "Radius of $x^2 - 6x + y^2 = 7$?" },
              answers: ["4"],
              hint: { fr: "$(x-3)^2 + y^2 = 16$.", en: "$R = 4$." },
              solution: { fr: "$4$.", en: "$4$." }
            },
            {
              question: { fr: "$\\|\\vec{u}\\|=3, \\|\\vec{v}\\|=4, \\vec{u}\\cdot\\vec{v}=0$. Calculer $\\|\\vec{u}+\\vec{v}\\|$.", en: "$\\|\\vec{u}\\|=3, \\|\\vec{v}\\|=4, \\vec{u}\\cdot\\vec{v}=0$. Find $\\|\\vec{u}+\\vec{v}\\|$." },
              answers: ["5"],
              hint: { fr: "$\\sqrt{9+16}$.", en: "$5$." },
              solution: { fr: "$5$.", en: "$5$." }
            },
            {
              question: { fr: "Rayon du cercle de diamètre $[AB]$ pour $A(1;0), B(5;0)$ ?", en: "Radius of circle with diameter $A(1;0), B(5;0)$?" },
              answers: ["2"],
              hint: { fr: "$4/2$.", en: "$2$." },
              solution: { fr: "$2$.", en: "$2$." }
            }
          ]
        }
      ]
    },
    {
      id: "1ere-probability",
      name: { fr: "Probabilités", en: "Probability" },
      icon: "ℙ",
      chapters: [
        {
          id: "1ere-proba-cond",
          title: { fr: "Probabilités conditionnelles et variables aléatoires", en: "Conditional Probability & Random Variables" },
          subtitle: { fr: "Probabilités totales, indépendance et espérance", en: "Law of total probability, independence & expectation" },
          sections: [
            {
              title: { fr: "1. Probabilité conditionnelle et indépendance", en: "1. Conditional Probability & Independence" },
              content: {
                fr: "$P_A(B) = \\frac{P(A\\cap B)}{P(A)}$. Indépendance : $P(A\\cap B) = P(A)P(B)$.",
                en: "$P_A(B) = \\frac{P(A\\cap B)}{P(A)}$. Independence: $P(A\\cap B) = P(A)P(B)$."
              },
              formula: "$$P_A(B) = \\frac{P(A \\cap B)}{P(A)} \\quad ; \\quad P(B) = P(A)P_A(B) + P(\\overline{A})P_{\\overline{A}}(B)$$",
              example: {
                fr: "Si $P(A) = 0{,}4$ et $P_A(B) = 0{,}5$, alors $P(A\\cap B) = 0{,}2$.",
                en: "If $P(A)=0.4, P_A(B)=0.5$, then $P(A\\cap B)=0.2$."
              },
              exercises: [
                {
                  question: { fr: "$P(A) = 0{,}5$, $P(A\\cap B) = 0{,}2$. Calculer $P_A(B)$.", en: "$P(A)=0.5, P(A\\cap B)=0.2$. Find $P_A(B)$." },
                  answers: ["0.4", "2/5"],
                  hint: { fr: "$0{,}2 / 0{,}5$.", en: "$0.4$." },
                  solution: { fr: "$0{,}4$.", en: "$0.4$." }
                },
                {
                  question: { fr: "$A, B$ indépendants : $P(A)=0{,}6, P(B)=0{,}25$. Calculer $P(A\\cap B)$.", en: "$A, B$ independent: $P(A)=0.6, P(B)=0.25$. Find $P(A\\cap B)$." },
                  answers: ["0.15", "3/20"],
                  hint: { fr: "$0{,}6 \\times 0{,}25$.", en: "$0.15$." },
                  solution: { fr: "$0{,}15$.", en: "$0.15$." }
                },
                {
                  question: { fr: "$P(A)=0{,}4, P_A(B)=0{,}5, P_{\\overline{A}}(B)=0{,}2$. Calculer $P(B)$.", en: "$P(A)=0.4, P_A(B)=0.5, P_{\\overline{A}}(B)=0.2$. Find $P(B)$." },
                  answers: ["0.32", "8/25"],
                  hint: { fr: "$0{,}20 + 0{,}12$.", en: "$0.32$." },
                  solution: { fr: "$0{,}32$.", en: "$0.32$." }
                },
                {
                  question: { fr: "Si $P(A) = 0{,}8$ et $P_A(B) = 0{,}5$, calculer $P(A\\cap B)$.", en: "If $P(A)=0.8, P_A(B)=0.5$, find $P(A\\cap B)$." },
                  answers: ["0.4", "2/5"],
                  hint: { fr: "$0{,}8 \\times 0{,}5$.", en: "$0.4$." },
                  solution: { fr: "$0{,}4$.", en: "$0.4$." }
                },
                {
                  question: { fr: "Si $P_A(B) = 0{,}35$, que vaut $P_A(\\overline{B})$ ?", en: "If $P_A(B) = 0.35$, what is $P_A(\\overline{B})$?" },
                  answers: ["0.65", "13/20"],
                  hint: { fr: "$1 - 0{,}35$.", en: "$1 - 0.35$." },
                  solution: { fr: "$0{,}65$.", en: "$0.65$." }
                },
                {
                  question: { fr: "$P(A)=0{,}4$, $P(A\\cap B)=0{,}1$. Calculer $P_A(B)$.", en: "$P(A)=0.4, P(A\\cap B)=0.1$. Find $P_A(B)$." },
                  answers: ["0.25", "1/4"],
                  hint: { fr: "$0{,}1 / 0{,}4$.", en: "$0.25$." },
                  solution: { fr: "$0{,}25$.", en: "$0.25$." }
                },
                {
                  question: { fr: "$A$ et $B$ indépendants avec $P(B)=0{,}7$. Que vaut $P_A(B)$ ?", en: "$A, B$ independent with $P(B)=0.7$. What is $P_A(B)$?" },
                  answers: ["0.7", "7/10"],
                  hint: { fr: "Indépendance $\\implies P_A(B) = P(B)$.", en: "$P_A(B) = P(B)$." },
                  solution: { fr: "$0{,}7$.", en: "$0.7$." }
                },
                {
                  question: { fr: "$P(A)=0{,}2, P_A(B)=0{,}8, P_{\\overline{A}}(B)=0{,}3$. Calculer $P(B)$.", en: "$P(A)=0.2, P_A(B)=0.8, P_{\\overline{A}}(B)=0.3$. Find $P(B)$." },
                  answers: ["0.4", "2/5"],
                  hint: { fr: "$0{,}16 + 0{,}24$.", en: "$0.16 + 0.24$." },
                  solution: { fr: "$0{,}4$.", en: "$0.4$." }
                },
                {
                  question: { fr: "$P(A\\cap B)=0{,}12$ et $P(B)=0{,}3$. Calculer $P_B(A)$.", en: "$P(A\\cap B)=0.12, P(B)=0.3$. Find $P_B(A)$." },
                  answers: ["0.4", "2/5"],
                  hint: { fr: "$0{,}12 / 0{,}3$.", en: "$0.4$." },
                  solution: { fr: "$0{,}4$.", en: "$0.4$." }
                },
                {
                  question: { fr: "$A, B$ indépendants : $P(A)=0{,}5, P(B)=0{,}4$. Calculer $P(A\\cup B)$.", en: "$A, B$ independent: $P(A)=0.5, P(B)=0.4$. Find $P(A\\cup B)$." },
                  answers: ["0.7", "7/10"],
                  hint: { fr: "$0{,}5 + 0{,}4 - 0{,}2$.", en: "$0.5 + 0.4 - 0.2$." },
                  solution: { fr: "$0{,}7$.", en: "$0.7$." }
                }
              ]
            },
            {
              title: { fr: "2. Variables aléatoires et espérance", en: "2. Random Variables & Expectation" },
              content: {
                fr: "L'**espérance** $E(X) = \\sum x_i P(X = x_i)$ est la valeur moyenne attendue. Linéarité : $E(aX+b) = aE(X)+b$.",
                en: "The **expected value** $E(X) = \\sum x_i P(X=x_i)$ is the long-run mean. Linearity: $E(aX+b) = aE(X)+b$."
              },
              formula: "$$E(X) = \\sum_{i=1}^{n} x_i P(X = x_i)$$",
              example: {
                fr: "Si $X = 10$ ($p=0{,}3$) et $-2$ ($p=0{,}7$), $E(X) = 1{,}6$.",
                en: "If $X=10$ ($p=0.3$) and $-2$ ($p=0.7$), $E(X) = 1.6$."
              },
              exercises: [
                {
                  question: { fr: "$X$ vaut $0$ ($0{,}5$), $4$ ($0{,}25$) et $8$ ($0{,}25$). Calculer $E(X)$.", en: "$X$: $0$ ($0.5$), $4$ ($0.25$), $8$ ($0.25$). Compute $E(X)$." },
                  answers: ["3"],
                  hint: { fr: "$0 + 1 + 2$.", en: "$3$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "Si $E(X) = 5$, calculer $E(2X + 3)$.", en: "If $E(X) = 5$, compute $E(2X + 3)$." },
                  answers: ["13"],
                  hint: { fr: "$2(5) + 3$.", en: "$13$." },
                  solution: { fr: "$13$.", en: "$13$." }
                },
                {
                  question: { fr: "Gain de $12$ € ($p=1/4$) ou perte de $4$ € ($p=3/4$). Espérance ?", en: "Win $12$ ($p=1/4$) or lose $4$ ($p=3/4$). Expected value?" },
                  answers: ["0"],
                  hint: { fr: "$3 - 3$.", en: "$0$." },
                  solution: { fr: "$0$.", en: "$0$." }
                },
                {
                  question: { fr: "$X$ vaut $2$ ($0{,}4$) et $7$ ($0{,}6$). Calculer $E(X)$.", en: "$X$: $2$ ($0.4$) and $7$ ($0.6$). Compute $E(X)$." },
                  answers: ["5"],
                  hint: { fr: "$0{,}8 + 4{,}2$.", en: "$5$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "Si $E(X) = 10$, calculer $E(X - 4)$.", en: "If $E(X) = 10$, compute $E(X - 4)$." },
                  answers: ["6"],
                  hint: { fr: "$10 - 4$.", en: "$6$." },
                  solution: { fr: "$6$.", en: "$6$." }
                },
                {
                  question: { fr: "Dans une loi de probabilité, $P(X=1)=0{,}3$, $P(X=2)=0{,}45$, $P(X=3)=p$. Trouver $p$.", en: "If $P(X=1)=0.3, P(X=2)=0.45, P(X=3)=p$, find $p$." },
                  answers: ["0.25", "1/4"],
                  hint: { fr: "Somme des probabilités $= 1$.", en: "$1 - 0.75$." },
                  solution: { fr: "$0{,}25$.", en: "$0.25$." }
                },
                {
                  question: { fr: "Si $E(X) = 3$ et $E(Y) = 7$, calculer $E(X + Y)$.", en: "If $E(X)=3, E(Y)=7$, compute $E(X + Y)$." },
                  answers: ["10"],
                  hint: { fr: "$E(X+Y) = E(X) + E(Y)$.", en: "$3 + 7$." },
                  solution: { fr: "$10$.", en: "$10$." }
                },
                {
                  question: { fr: "Pièce équilibrée : on gagne $6$ € sur Pile et $0$ € sur Face. Espérance ?", en: "Fair coin: win $6$ on Heads, $0$ on Tails. Expectation?" },
                  answers: ["3"],
                  hint: { fr: "$6 \\times 0{,}5$.", en: "$3$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "Si $E(X) = -2$, calculer $E(-5X + 1)$.", en: "If $E(X) = -2$, compute $E(-5X + 1)$." },
                  answers: ["11"],
                  hint: { fr: "$(-5)(-2) + 1$.", en: "$10 + 1$." },
                  solution: { fr: "$11$.", en: "$11$." }
                },
                {
                  question: { fr: "$X$ prend $-1$ ($0{,}2$), $0$ ($0{,}3$) et $4$ ($0{,}5$). Calculer $E(X)$.", en: "$X$: $-1$ ($0.2$), $0$ ($0.3$), $4$ ($0.5$). Compute $E(X)$." },
                  answers: ["1.8", "9/5"],
                  hint: { fr: "$-0{,}2 + 0 + 2$.", en: "$1.8$." },
                  solution: { fr: "$1{,}8$.", en: "$1.8$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "$P(A)=0{,}3, P_A(B)=0{,}8$. Calculer $P(A\\cap B)$.", en: "$P(A)=0.3, P_A(B)=0.8$. Find $P(A\\cap B)$." },
              answers: ["0.24", "6/25"],
              hint: { fr: "$0{,}3 \\times 0{,}8$.", en: "$0.24$." },
              solution: { fr: "$0{,}24$.", en: "$0.24$." }
            },
            {
              question: { fr: "$P(A)=0{,}5, P_A(B)=0{,}6, P_{\\overline{A}}(B)=0{,}4$. Calculer $P(B)$.", en: "$P(A)=0.5, P_A(B)=0.6, P_{\\overline{A}}(B)=0.4$. Find $P(B)$." },
              answers: ["0.5", "1/2"],
              hint: { fr: "$0{,}3 + 0{,}2$.", en: "$0.5$." },
              solution: { fr: "$0{,}5$.", en: "$0.5$." }
            },
            {
              question: { fr: "Espérance d'un dé équilibré à $6$ faces ?", en: "Expected value of a fair $6$-sided die?" },
              answers: ["3.5", "7/2"],
              hint: { fr: "$21/6$.", en: "$3.5$." },
              solution: { fr: "$3{,}5$.", en: "$3.5$." }
            },
            {
              question: { fr: "Si $E(X) = 4$, calculer $E(3X - 7)$.", en: "If $E(X)=4$, compute $E(3X - 7)$." },
              answers: ["5"],
              hint: { fr: "$12 - 7$.", en: "$5$." },
              solution: { fr: "$5$.", en: "$5$." }
            },
            {
              question: { fr: "$P(A)=0{,}2, P_A(B)=0{,}5, P(B)=0{,}25$. Calculer $P_B(A)$.", en: "$P(A)=0.2, P_A(B)=0.5, P(B)=0.25$. Find $P_B(A)$." },
              answers: ["0.4", "2/5"],
              hint: { fr: "$0{,}1 / 0{,}25$.", en: "$0.4$." },
              solution: { fr: "$0{,}4$.", en: "$0.4$." }
            }
          ]
        }
      ]
    }
  ]
};
