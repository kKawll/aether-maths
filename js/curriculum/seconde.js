// Programme officiel de Seconde (2nde) — 10 exercices par partie de cours
window.CURRICULUM_SECONDE = {
  id: "seconde",
  shortName: { fr: "2nde", en: "2nde" },
  name: { fr: "Seconde", en: "Seconde (10th Grade)" },
  themes: [
    {
      id: "2nde-arithmetic",
      name: { fr: "Nombres, Calculs & Arithmétique", en: "Numbers, Algebra & Arithmetic" },
      icon: "∑",
      chapters: [
        {
          id: "2nde-ensembles",
          title: { fr: "Ensembles de nombres, intervalles et valeur absolue", en: "Number Sets, Intervals & Absolute Value" },
          subtitle: { fr: "De $\\mathbb{N}$ à $\\mathbb{R}$, distance et encadrements", en: "From $\\mathbb{N}$ to $\\mathbb{R}$, distances & intervals" },
          sections: [
            {
              title: { fr: "1. Les ensembles de nombres et intervalles", en: "1. Number Sets & Real Intervals" },
              content: {
                fr: "En mathématiques, on classe les nombres par ensembles emboîtés : les entiers naturels $\\mathbb{N} = \\{0, 1, 2, \\dots\\}$, les entiers relatifs $\\mathbb{Z}$, les décimaux $\\mathbb{D}$, les rationnels $\\mathbb{Q}$ (fractions $\\frac{a}{b}$) et les réels $\\mathbb{R}$.\nUn **intervalle** décrit tous les réels compris entre deux bornes. Un crochet fermé $[a;b]$ inclut la borne, un crochet ouvert $]a;b[$ l'exclut.",
                en: "Numbers are organized into nested sets: natural numbers $\\mathbb{N} = \\{0, 1, 2, \\dots\\}$, integers $\\mathbb{Z}$, decimals $\\mathbb{D}$, rationals $\\mathbb{Q}$ (fractions $\\frac{a}{b}$), and real numbers $\\mathbb{R}$.\nAn **interval** represents all real numbers between two bounds. A closed bracket $[a;b]$ includes the endpoint; an open bracket $]a;b[$ excludes it."
              },
              formula: "$$\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$$",
              example: {
                fr: "L'intersection $[1;5] \\cap [3;8]$ contient les réels communs aux deux intervalles, soit $[3;5]$. Sa longueur est $5 - 3 = 2$.",
                en: "The intersection $[1;5] \\cap [3;8]$ contains real numbers belonging to both intervals, which is $[3;5]$. Its length is $5 - 3 = 2$."
              },
              exercises: [
                {
                  question: { fr: "Quelle est la longueur de l'intervalle $[-4 ; 7]$ ?", en: "What is the length of the interval $[-4 ; 7]$?" },
                  answers: ["11"],
                  hint: { fr: "La longueur d'un intervalle $[a;b]$ vaut $b - a$.", en: "The length of an interval $[a;b]$ is $b - a$." },
                  solution: { fr: "$7 - (-4) = 11$.", en: "$7 - (-4) = 11$." }
                },
                {
                  question: { fr: "Combien y a-t-il d'entiers relatifs dans l'intervalle $[-2 ; 3[$ ?", en: "How many integers lie in $[-2 ; 3[$?" },
                  answers: ["5"],
                  hint: { fr: "$-2$ est inclus mais $3$ est exclu.", en: "$-2$ is included while $3$ is excluded." },
                  solution: { fr: "$-2, -1, 0, 1, 2$ soit $5$ entiers.", en: "$-2, -1, 0, 1, 2$, so $5$ integers." }
                },
                {
                  question: { fr: "Quel est le centre (milieu) de l'intervalle $[2 ; 10]$ ?", en: "What is the midpoint of $[2 ; 10]$?" },
                  answers: ["6"],
                  hint: { fr: "$\\frac{a+b}{2}$.", en: "$\\frac{a+b}{2}$." },
                  solution: { fr: "$\\frac{2+10}{2} = 6$.", en: "$\\frac{2+10}{2} = 6$." }
                },
                {
                  question: { fr: "Quelle est la longueur de l'intersection $[0 ; 9] \\cap [4 ; 12]$ ?", en: "What is the length of $[0 ; 9] \\cap [4 ; 12]$?" },
                  answers: ["5"],
                  hint: { fr: "L'intersection est $[4 ; 9]$.", en: "The intersection is $[4 ; 9]$." },
                  solution: { fr: "$9 - 4 = 5$.", en: "$9 - 4 = 5$." }
                },
                {
                  question: { fr: "Combien d'entiers naturels ($\\mathbb{N}$) appartiennent à $]-2 ; 4]$ ?", en: "How many natural numbers ($\\mathbb{N}$) lie in $]-2 ; 4]$?" },
                  answers: ["5"],
                  hint: { fr: "$\\mathbb{N}$ commence à $0$ : $0, 1, 2, 3, 4$.", en: "$\\mathbb{N}$ starts at $0$: $0, 1, 2, 3, 4$." },
                  solution: { fr: "$0, 1, 2, 3, 4$, soit $5$ entiers naturels.", en: "$0, 1, 2, 3, 4$, giving $5$." }
                },
                {
                  question: { fr: "Quelle est la longueur de la réunion $[1 ; 5] \\cup [3 ; 10]$ ?", en: "What is the length of the union $[1 ; 5] \\cup [3 ; 10]$?" },
                  answers: ["9"],
                  hint: { fr: "La réunion forme l'intervalle $[1 ; 10]$.", en: "The union forms $[1 ; 10]$." },
                  solution: { fr: "$10 - 1 = 9$.", en: "$10 - 1 = 9$." }
                },
                {
                  question: { fr: "Quel est le plus grand entier strictement inférieur à $\\frac{17}{3}$ ?", en: "What is the largest integer strictly less than $\\frac{17}{3}$?" },
                  answers: ["5"],
                  hint: { fr: "$\\frac{17}{3} \\approx 5{,}67$.", en: "$\\frac{17}{3} \\approx 5.67$." },
                  solution: { fr: "$5 < \\frac{17}{3} < 6$, donc $5$.", en: "$5$." }
                },
                {
                  question: { fr: "Quel est le centre de l'intervalle $[-7 ; 3]$ ?", en: "What is the center of $[-7 ; 3]$?" },
                  answers: ["-2"],
                  hint: { fr: "$\\frac{-7 + 3}{2}$.", en: "$\\frac{-7 + 3}{2}$." },
                  solution: { fr: "$\\frac{-4}{2} = -2$.", en: "$-2$." }
                },
                {
                  question: { fr: "Quel est le plus petit entier appartenant à $]-3{,}4 ; 2]$ ?", en: "What is the smallest integer in $]-3.4 ; 2]$?" },
                  answers: ["-3"],
                  hint: { fr: "$-4 < -3{,}4 < -3$.", en: "$-4 < -3.4 < -3$." },
                  solution: { fr: "$-3$ est le plus petit entier supérieur à $-3{,}4$.", en: "$-3$." }
                },
                {
                  question: { fr: "Si l'intervalle $[a ; 14]$ a pour centre $9$, quelle est la valeur de $a$ ?", en: "If $[a ; 14]$ has midpoint $9$, what is $a$?" },
                  answers: ["4"],
                  hint: { fr: "$\\frac{a + 14}{2} = 9$.", en: "$\\frac{a + 14}{2} = 9$." },
                  solution: { fr: "$a + 14 = 18 \\iff a = 4$.", en: "$a = 4$." }
                }
              ]
            },
            {
              title: { fr: "2. Valeur absolue et distance entre deux réels", en: "2. Absolute Value & Distance" },
              content: {
                fr: "La **valeur absolue** d'un réel $x$, notée $|x|$, est sa distance à $0$ sur la droite graduée : $|x| = x$ si $x \\ge 0$ et $|x| = -x$ si $x < 0$.\nPlus généralement, $|x - a|$ représente la distance entre $x$ et $a$. Ainsi, l'inégalité $|x - a| \\le r$ équivaut à $x \\in [a - r ; a + r]$.",
                en: "The **absolute value** of a real number $x$, denoted $|x|$, is its distance from $0$: $|x| = x$ if $x \\ge 0$ and $|x| = -x$ if $x < 0$.\nMore generally, $|x - a|$ is the distance between $x$ and $a$. Thus, $|x - a| \\le r$ is equivalent to $x \\in [a - r ; a + r]$."
              },
              formula: "$$|x - a| \\le r \\iff x \\in [a - r ; a + r]$$",
              example: {
                fr: "$|x - 5| \\le 2 \\iff x \\in [5 - 2 ; 5 + 2] = [3 ; 7]$.",
                en: "$|x - 5| \\le 2 \\iff x \\in [5 - 2 ; 5 + 2] = [3 ; 7]$."
              },
              exercises: [
                {
                  question: { fr: "Calculer $|-7| + |3 - 8|$.", en: "Compute $|-7| + |3 - 8|$." },
                  answers: ["12"],
                  hint: { fr: "$|-7| = 7$ et $|-5| = 5$.", en: "$|-7| = 7$ and $|-5| = 5$." },
                  solution: { fr: "$7 + 5 = 12$.", en: "$12$." }
                },
                {
                  question: { fr: "Si $|x - 4| \\le 3$, quelle est la plus grande valeur possible pour $x$ ?", en: "If $|x - 4| \\le 3$, what is the largest possible value of $x$?" },
                  answers: ["7"],
                  hint: { fr: "Utilisez $a + r$.", en: "Use $a + r$." },
                  solution: { fr: "$x \\in [1 ; 7]$, max $= 7$.", en: "$7$." }
                },
                {
                  question: { fr: "Écrire $[2 ; 8]$ sous la forme $|x - a| \\le r$. Quelle est la valeur de $r$ ?", en: "Write $[2 ; 8]$ as $|x - a| \\le r$. Find $r$." },
                  answers: ["3"],
                  hint: { fr: "$r = \\frac{8 - 2}{2}$.", en: "$r = \\frac{8 - 2}{2}$." },
                  solution: { fr: "$r = 3$ (et $a = 5$).", en: "$r = 3$." }
                },
                {
                  question: { fr: "Quelle est la distance entre $-11$ et $-4$ ?", en: "What is the distance between $-11$ and $-4$?" },
                  answers: ["7"],
                  hint: { fr: "$|-4 - (-11)|$.", en: "$|-4 - (-11)|$." },
                  solution: { fr: "$|7| = 7$.", en: "$7$." }
                },
                {
                  question: { fr: "Si $|x + 3| \\le 5$, quelle est la plus petite valeur possible de $x$ ?", en: "If $|x + 3| \\le 5$, what is the smallest possible value of $x$?" },
                  answers: ["-8"],
                  hint: { fr: "$a = -3$ et $r = 5$.", en: "$a = -3$ and $r = 5$." },
                  solution: { fr: "$-3 - 5 = -8$.", en: "$-8$." }
                },
                {
                  question: { fr: "Calculer $|2 - 9| - |-4|$.", en: "Compute $|2 - 9| - |-4|$." },
                  answers: ["3"],
                  hint: { fr: "$7 - 4$.", en: "$7 - 4$." },
                  solution: { fr: "$7 - 4 = 3$.", en: "$3$." }
                },
                {
                  question: { fr: "Quelle est la plus grande solution de $|x - 6| = 4$ ?", en: "What is the largest solution of $|x - 6| = 4$?" },
                  answers: ["10"],
                  hint: { fr: "$x - 6 = 4$ ou $x - 6 = -4$.", en: "$x - 6 = \\pm 4$." },
                  solution: { fr: "Les solutions sont $2$ et $10$, donc $10$.", en: "$10$." }
                },
                {
                  question: { fr: "Quelle est la somme des deux solutions de $|x - 5| = 2$ ?", en: "What is the sum of the two solutions of $|x - 5| = 2$?" },
                  answers: ["10"],
                  hint: { fr: "Les solutions sont $3$ et $7$.", en: "Solutions are $3$ and $7$." },
                  solution: { fr: "$3 + 7 = 10$.", en: "$10$." }
                },
                {
                  question: { fr: "Écrire $[-6 ; 4]$ sous la forme $|x - a| \\le r$. Quelle est la valeur de $a$ ?", en: "Write $[-6 ; 4]$ as $|x - a| \\le r$. Find $a$." },
                  answers: ["-1"],
                  hint: { fr: "$a = \\frac{-6 + 4}{2}$.", en: "$a = \\frac{-6 + 4}{2}$." },
                  solution: { fr: "$a = -1$ (et $r = 5$).", en: "$a = -1$." }
                },
                {
                  question: { fr: "Calculer $|\\pi - 4| + |\\pi - 2|$ (valeur entière exacte).", en: "Compute $|\\pi - 4| + |\\pi - 2|$ (exact integer)." },
                  answers: ["2"],
                  hint: { fr: "$\\pi - 4 < 0$ et $\\pi - 2 > 0$.", en: "$\\pi - 4 < 0$ and $\\pi - 2 > 0$." },
                  solution: { fr: "$(4 - \\pi) + (\\pi - 2) = 2$.", en: "$2$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "Quelle est la distance entre les réels $-6$ et $9$ ?", en: "What is the distance between $-6$ and $9$?" },
              answers: ["15"],
              hint: { fr: "Calculez $|9 - (-6)|$.", en: "Compute $|9 - (-6)|$." },
              solution: { fr: "$|9 - (-6)| = 15$.", en: "$15$." }
            },
            {
              question: { fr: "Combien d'entiers naturels appartiennent à l'intervalle $[-3 ; 4]$ ?", en: "How many natural numbers ($\\mathbb{N}$) belong to $[-3 ; 4]$?" },
              answers: ["5"],
              hint: { fr: "$0, 1, 2, 3, 4$.", en: "$0, 1, 2, 3, 4$." },
              solution: { fr: "$5$.", en: "$5$." }
            },
            {
              question: { fr: "Si $|x + 2| \\le 5$, quelle est la plus petite valeur possible de $x$ ?", en: "If $|x + 2| \\le 5$, what is the smallest possible value of $x$?" },
              answers: ["-7"],
              hint: { fr: "Centre $-2$, rayon $5$.", en: "Center $-2$, radius $5$." },
              solution: { fr: "$-2 - 5 = -7$.", en: "$-7$." }
            },
            {
              question: { fr: "Calculer $|2\\pi - 7| + |2\\pi - 5|$ (valeur exacte entière).", en: "Compute $|2\\pi - 7| + |2\\pi - 5|$ (exact integer)." },
              answers: ["2"],
              hint: { fr: "$2\\pi \\approx 6{,}28$.", en: "$2\\pi \\approx 6.28$." },
              solution: { fr: "$(7 - 2\\pi) + (2\\pi - 5) = 2$.", en: "$2$." }
            },
            {
              question: { fr: "Quelle est la longueur de l'intersection $[-1 ; 6] \\cap [2 ; 10]$ ?", en: "What is the length of $[-1 ; 6] \\cap [2 ; 10]$?" },
              answers: ["4"],
              hint: { fr: "L'intersection est $[2 ; 6]$.", en: "The intersection is $[2 ; 6]$." },
              solution: { fr: "$6 - 2 = 4$.", en: "$4$." }
            }
          ]
        },
        {
          id: "2nde-arithmetique",
          title: { fr: "Arithmétique : divisibilité et nombres premiers", en: "Arithmetic: Divisibility & Prime Numbers" },
          subtitle: { fr: "Multiples, diviseurs, parité et décomposition", en: "Multiples, divisors, parity & prime factorization" },
          sections: [
            {
              title: { fr: "1. Multiples, diviseurs et parité", en: "1. Multiples, Divisors & Parity" },
              content: {
                fr: "Un entier $a$ est un **multiple** d'un entier $b$ s'il existe un entier $k \\in \\mathbb{Z}$ tel que $a = k \\times b$. On dit alors que $b$ **divise** $a$.\nUn entier est **pair** s'il s'écrit $2k$, et **impair** s'il s'écrit $2k + 1$ ($k \\in \\mathbb{Z}$).",
                en: "An integer $a$ is a **multiple** of $b$ if there exists $k \\in \\mathbb{Z}$ such that $a = k \\times b$. We also say $b$ **divides** $a$.\nAn integer is **even** if it can be written as $2k$, and **odd** if it can be written as $2k + 1$."
              },
              formula: "$$a = k \\cdot b \\quad (k \\in \\mathbb{Z})$$",
              example: {
                fr: "Le carré d'un entier impair $(2k+1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$ est toujours impair.",
                en: "The square of an odd integer $(2k+1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$ is always odd."
              },
              exercises: [
                {
                  question: { fr: "Combien de diviseurs positifs possède l'entier $12$ ?", en: "How many positive divisors does $12$ have?" },
                  answers: ["6"],
                  hint: { fr: "$1, 2, 3, 4, 6, 12$.", en: "$1, 2, 3, 4, 6, 12$." },
                  solution: { fr: "$6$ diviseurs.", en: "$6$ divisors." }
                },
                {
                  question: { fr: "Quel est le plus grand diviseur commun de $36$ et $48$ ?", en: "What is $\\gcd(36, 48)$?" },
                  answers: ["12"],
                  hint: { fr: "$36 = 3 \\times 12$, $48 = 4 \\times 12$.", en: "$36 = 3 \\times 12$, $48 = 4 \\times 12$." },
                  solution: { fr: "$12$.", en: "$12$." }
                },
                {
                  question: { fr: "Quel est le reste de la division euclidienne de $47$ par $6$ ?", en: "Remainder of $47$ divided by $6$?" },
                  answers: ["5"],
                  hint: { fr: "$47 = 6 \\times 7 + r$.", en: "$47 = 6 \\times 7 + r$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "Quel est le quotient de la division euclidienne de $53$ par $8$ ?", en: "Quotient of the Euclidean division of $53$ by $8$?" },
                  answers: ["6"],
                  hint: { fr: "$8 \\times 6 = 48$ et $8 \\times 7 = 56$.", en: "$8 \\times 6 = 48$ and $8 \\times 7 = 56$." },
                  solution: { fr: "$53 = 8 \\times 6 + 5$, quotient $= 6$.", en: "$6$." }
                },
                {
                  question: { fr: "Combien de diviseurs positifs possède l'entier $18$ ?", en: "How many positive divisors does $18$ have?" },
                  answers: ["6"],
                  hint: { fr: "$1, 2, 3, 6, 9, 18$.", en: "$1, 2, 3, 6, 9, 18$." },
                  solution: { fr: "$6$.", en: "$6$." }
                },
                {
                  question: { fr: "Quel est le plus petit multiple commun (PPCM) de $6$ et $8$ ?", en: "What is $\\text{LCM}(6, 8)$?" },
                  answers: ["24"],
                  hint: { fr: "Multiples de $8$ : $8, 16, 24\\dots$", en: "Multiples of $8$: $8, 16, 24\\dots$" },
                  solution: { fr: "$24$.", en: "$24$." }
                },
                {
                  question: { fr: "Quel est le reste de la division de $100$ par $9$ ?", en: "Remainder of $100$ divided by $9$?" },
                  answers: ["1"],
                  hint: { fr: "$100 = 9 \\times 11 + 1$.", en: "$100 = 9 \\times 11 + 1$." },
                  solution: { fr: "$1$.", en: "$1$." }
                },
                {
                  question: { fr: "Combien y a-t-il de multiples de $7$ compris entre $1$ et $50$ ?", en: "How many multiples of $7$ lie between $1$ and $50$?" },
                  answers: ["7"],
                  hint: { fr: "$7 \\times 1$ jusqu'à $7 \\times 7 = 49$.", en: "$7 \\times 1$ up to $7 \\times 7 = 49$." },
                  solution: { fr: "$7$ multiples.", en: "$7$ multiples." }
                },
                {
                  question: { fr: "Pour quel chiffre $c$ le nombre $34c$ est-il divisible à la fois par $2$ et par $5$ ?", en: "For which digit $c$ is $34c$ divisible by both $2$ and $5$?" },
                  answers: ["0"],
                  hint: { fr: "Un multiple de $10$ se termine par...", en: "A multiple of $10$ ends in..." },
                  solution: { fr: "$c = 0$.", en: "$0$." }
                },
                {
                  question: { fr: "Quelle est la somme de tous les diviseurs positifs de $6$ ?", en: "What is the sum of all positive divisors of $6$?" },
                  answers: ["12"],
                  hint: { fr: "$1 + 2 + 3 + 6$.", en: "$1 + 2 + 3 + 6$." },
                  solution: { fr: "$1 + 2 + 3 + 6 = 12$.", en: "$12$." }
                }
              ]
            },
            {
              title: { fr: "2. Nombres premiers et décomposition", en: "2. Prime Numbers & Factorization" },
              content: {
                fr: "Un entier naturel $p \\ge 2$ est **premier** s'il n'admet que deux diviseurs positifs : $1$ et lui-même ($2, 3, 5, 7, 11, 13, 17, 19, \\dots$).\nTout entier $n \\ge 2$ se décompose de manière unique (à l'ordre près) en un **produit de facteurs premiers**.",
                en: "An integer $p \\ge 2$ is **prime** if its only positive divisors are $1$ and itself ($2, 3, 5, 7, 11, 13, 17, 19, \\dots$).\nEvery integer $n \\ge 2$ has a unique **prime factorization** (up to ordering)."
              },
              formula: "$$360 = 2^3 \\times 3^2 \\times 5$$",
              example: {
                fr: "Pour simplifier $\\frac{84}{126}$, on décompose : $84 = 2^2 \\times 3 \\times 7$ et $126 = 2 \\times 3^2 \\times 7$, donc $\\frac{84}{126} = \\frac{2}{3}$.",
                en: "To simplify $\\frac{84}{126}$: $84 = 2^2 \\times 3 \\times 7$ and $126 = 2 \\times 3^2 \\times 7$, hence $\\frac{84}{126} = \\frac{2}{3}$."
              },
              exercises: [
                {
                  question: { fr: "Quel est le plus grand facteur premier de $70$ ?", en: "What is the largest prime factor of $70$?" },
                  answers: ["7"],
                  hint: { fr: "$70 = 2 \\times 5 \\times 7$.", en: "$70 = 2 \\times 5 \\times 7$." },
                  solution: { fr: "$7$.", en: "$7$." }
                },
                {
                  question: { fr: "Dans $72 = 2^a \\times 3^b$, quelle est la valeur de $a$ ?", en: "In $72 = 2^a \\times 3^b$, what is $a$?" },
                  answers: ["3"],
                  hint: { fr: "$72 = 8 \\times 9$.", en: "$72 = 8 \\times 9$." },
                  solution: { fr: "$a = 3$.", en: "$a = 3$." }
                },
                {
                  question: { fr: "Rendre irréductible la fraction $\\frac{45}{75}$ (format a/b).", en: "Reduce $\\frac{45}{75}$ to lowest terms (a/b)." },
                  answers: ["3/5"],
                  hint: { fr: "Divisez par $15$.", en: "Divide by $15$." },
                  solution: { fr: "$\\frac{3}{5}$.", en: "$3/5$." }
                },
                {
                  question: { fr: "Quel est le seul nombre premier pair ?", en: "What is the only even prime number?" },
                  answers: ["2"],
                  hint: { fr: "Tout autre pair est divisible par $2$.", en: "Every other even number is divisible by $2$." },
                  solution: { fr: "$2$.", en: "$2$." }
                },
                {
                  question: { fr: "Quel est le plus petit nombre premier supérieur à $20$ ?", en: "What is the smallest prime greater than $20$?" },
                  answers: ["23"],
                  hint: { fr: "$21 = 3\\times 7$, $22 = 2\\times 11$.", en: "$21=3\\times 7$, $22=2\\times 11$." },
                  solution: { fr: "$23$.", en: "$23$." }
                },
                {
                  question: { fr: "Dans $108 = 2^a \\times 3^b$, quelle est la valeur de $b$ ?", en: "In $108 = 2^a \\times 3^b$, what is $b$?" },
                  answers: ["3"],
                  hint: { fr: "$108 = 4 \\times 27$.", en: "$108 = 4 \\times 27$." },
                  solution: { fr: "$108 = 2^2 \\times 3^3$, donc $b = 3$.", en: "$b = 3$." }
                },
                {
                  question: { fr: "Quel est le plus grand facteur premier de $65$ ?", en: "What is the largest prime factor of $65$?" },
                  answers: ["13"],
                  hint: { fr: "$65 = 5 \\times 13$.", en: "$65 = 5 \\times 13$." },
                  solution: { fr: "$13$.", en: "$13$." }
                },
                {
                  question: { fr: "Combien de nombres premiers sont compris entre $1$ et $10$ ?", en: "How many primes lie between $1$ and $10$?" },
                  answers: ["4"],
                  hint: { fr: "$2, 3, 5, 7$.", en: "$2, 3, 5, 7$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Simplifier $\\frac{42}{63}$ sous forme irréductible.", en: "Reduce $\\frac{42}{63}$ to lowest terms." },
                  answers: ["2/3"],
                  hint: { fr: "Divisez par $21$.", en: "Divide by $21$." },
                  solution: { fr: "$\\frac{2}{3}$.", en: "$2/3$." }
                },
                {
                  question: { fr: "Combien de diviseurs positifs possède $2^3 \\times 5 = 40$ ?", en: "How many positive divisors does $2^3 \\times 5 = 40$ have?" },
                  answers: ["8"],
                  hint: { fr: "$(3+1)(1+1) = 8$.", en: "$(3+1)(1+1) = 8$." },
                  solution: { fr: "$8$ diviseurs : $1, 2, 4, 5, 8, 10, 20, 40$.", en: "$8$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "Combien y a-t-il de nombres premiers strictement inférieurs à $20$ ?", en: "How many primes are strictly less than $20$?" },
              answers: ["8"],
              hint: { fr: "$2, 3, 5, 7, 11, 13, 17, 19$.", en: "$2, 3, 5, 7, 11, 13, 17, 19$." },
              solution: { fr: "$8$.", en: "$8$." }
            },
            {
              question: { fr: "Dans $180 = 2^a \\times 3^b \\times 5^c$, combien vaut $a + b + c$ ?", en: "In $180 = 2^a \\times 3^b \\times 5^c$, find $a+b+c$." },
              answers: ["5"],
              hint: { fr: "$180 = 2^2 \\times 3^2 \\times 5^1$.", en: "$180 = 2^2 \\times 3^2 \\times 5^1$." },
              solution: { fr: "$2+2+1 = 5$.", en: "$5$." }
            },
            {
              question: { fr: "Quel est le PPCM de $12$ et $18$ ?", en: "What is $\\text{LCM}(12, 18)$?" },
              answers: ["36"],
              hint: { fr: "$18, 36\\dots$", en: "$18, 36\\dots$" },
              solution: { fr: "$36$.", en: "$36$." }
            },
            {
              question: { fr: "Simplifier $\\frac{84}{120}$ sous forme irréductible.", en: "Reduce $\\frac{84}{120}$." },
              answers: ["7/10"],
              hint: { fr: "Divisez par $12$.", en: "Divide by $12$." },
              solution: { fr: "$7/10$.", en: "$7/10$." }
            },
            {
              question: { fr: "Combien de diviseurs positifs possède $p^4$ où $p$ est premier ?", en: "How many positive divisors does $p^4$ have ($p$ prime)?" },
              answers: ["5"],
              hint: { fr: "$1, p, p^2, p^3, p^4$.", en: "$1, p, p^2, p^3, p^4$." },
              solution: { fr: "$5$.", en: "$5$." }
            }
          ]
        },
        {
          id: "2nde-calcul-litteral",
          title: { fr: "Calcul littéral, identités remarquables et équations", en: "Algebraic Expressions, Identities & Equations" },
          subtitle: { fr: "Développer, factoriser, équations produit et quotient", en: "Expanding, factoring, product & quotient equations" },
          sections: [
            {
              title: { fr: "1. Identités remarquables et factorisation", en: "1. Notable Identities & Factoring" },
              content: {
                fr: "Les trois **identités remarquables** permettent de développer ou de factoriser rapidement une expression algébrique. Factoriser consiste à transformer une somme en un produit.",
                en: "The three **notable algebraic identities** let you expand or factor expressions quickly. Factoring transforms a sum into a product."
              },
              formula: "$$(a+b)^2 = a^2 + 2ab + b^2 \\quad ; \\quad (a-b)^2 = a^2 - 2ab + b^2 \\quad ; \\quad a^2 - b^2 = (a-b)(a+b)$$",
              example: {
                fr: "$x^2 - 25 = x^2 - 5^2 = (x - 5)(x + 5)$.",
                en: "$x^2 - 25 = x^2 - 5^2 = (x - 5)(x + 5)$."
              },
              exercises: [
                {
                  question: { fr: "En développant $(x + 4)^2$, quel est le coefficient de $x$ ?", en: "In $(x + 4)^2$, what is the coefficient of $x$?" },
                  answers: ["8"],
                  hint: { fr: "$2ab = 2(x)(4)$.", en: "$2ab = 8x$." },
                  solution: { fr: "$8$.", en: "$8$." }
                },
                {
                  question: { fr: "Calculer astucieusement $51^2 - 49^2$.", en: "Compute $51^2 - 49^2$." },
                  answers: ["200"],
                  hint: { fr: "$(51-49)(51+49)$.", en: "$(51-49)(51+49)$." },
                  solution: { fr: "$2 \\times 100 = 200$.", en: "$200$." }
                },
                {
                  question: { fr: "Si $x^2 - 12x + c = (x - 6)^2$, que vaut $c$ ?", en: "If $x^2 - 12x + c = (x - 6)^2$, find $c$." },
                  answers: ["36"],
                  hint: { fr: "$6^2$.", en: "$6^2$." },
                  solution: { fr: "$36$.", en: "$36$." }
                },
                {
                  question: { fr: "Calculer $21^2 - 19^2$.", en: "Compute $21^2 - 19^2$." },
                  answers: ["80"],
                  hint: { fr: "$(21-19)(21+19) = 2 \\times 40$.", en: "$2 \\times 40$." },
                  solution: { fr: "$80$.", en: "$80$." }
                },
                {
                  question: { fr: "En développant $(3x - 2)^2$, quel est le coefficient de $x^2$ ?", en: "In $(3x - 2)^2$, what is the coefficient of $x^2$?" },
                  answers: ["9"],
                  hint: { fr: "$(3x)^2 = 9x^2$.", en: "$(3x)^2 = 9x^2$." },
                  solution: { fr: "$9$.", en: "$9$." }
                },
                {
                  question: { fr: "En développant $(2x + 5)^2$, quel est le coefficient de $x$ ?", en: "In $(2x + 5)^2$, what is the coefficient of $x$?" },
                  answers: ["20"],
                  hint: { fr: "$2(2x)(5) = 20x$.", en: "$2(2x)(5)$." },
                  solution: { fr: "$20$.", en: "$20$." }
                },
                {
                  question: { fr: "Calculer $(10 + 1)(10 - 1)$.", en: "Compute $(10 + 1)(10 - 1)$." },
                  answers: ["99"],
                  hint: { fr: "$10^2 - 1^2$.", en: "$10^2 - 1^2$." },
                  solution: { fr: "$100 - 1 = 99$.", en: "$99$." }
                },
                {
                  question: { fr: "Si $(x + a)^2 = x^2 + 14x + 49$, que vaut $a$ ?", en: "If $(x + a)^2 = x^2 + 14x + 49$, find $a$." },
                  answers: ["7"],
                  hint: { fr: "$2a = 14$.", en: "$2a = 14$." },
                  solution: { fr: "$a = 7$.", en: "$7$." }
                },
                {
                  question: { fr: "Calculer $35^2 - 25^2$.", en: "Compute $35^2 - 25^2$." },
                  answers: ["600"],
                  hint: { fr: "$(35-25)(35+25) = 10 \\times 60$.", en: "$10 \\times 60$." },
                  solution: { fr: "$600$.", en: "$600$." }
                },
                {
                  question: { fr: "En développant $(x - 5)(x + 5) + 30$, quel est le terme constant ?", en: "In $(x - 5)(x + 5) + 30$, what is the constant term?" },
                  answers: ["5"],
                  hint: { fr: "$x^2 - 25 + 30$.", en: "$x^2 - 25 + 30$." },
                  solution: { fr: "$-25 + 30 = 5$.", en: "$5$." }
                }
              ]
            },
            {
              title: { fr: "2. Équations produit nul et inéquations", en: "2. Zero-Product Equations & Inequalities" },
              content: {
                fr: "Un produit de facteurs est nul si et seulement si **au moins un de ses facteurs est nul** : $A \\times B = 0 \\iff A = 0 \\text{ ou } B = 0$.\nPour résoudre une inéquation, attention : multiplier ou diviser par un **nombre négatif change le sens** de l'inégalité.",
                en: "A product is zero if and only if **at least one of its factors is zero**: $A \\times B = 0 \\iff A = 0 \\text{ or } B = 0$.\nWhen solving inequalities, multiplying or dividing by a **negative number flips the inequality sign**."
              },
              formula: "$$A(x) \\cdot B(x) = 0 \\iff A(x) = 0 \\text{ ou } B(x) = 0$$",
              example: {
                fr: "$(2x - 6)(x + 5) = 0 \\iff x = 3 \\text{ ou } x = -5$.",
                en: "$(2x - 6)(x + 5) = 0 \\iff x = 3 \\text{ or } x = -5$."
              },
              exercises: [
                {
                  question: { fr: "Résoudre $3x - 7 = 8$. Donner $x$.", en: "Solve $3x - 7 = 8$. Give $x$." },
                  answers: ["5"],
                  hint: { fr: "$3x = 15$.", en: "$3x = 15$." },
                  solution: { fr: "$x = 5$.", en: "$5$." }
                },
                {
                  question: { fr: "Somme des deux solutions de $(x - 4)(x + 9) = 0$ ?", en: "Sum of the two solutions of $(x - 4)(x + 9) = 0$?" },
                  answers: ["-5"],
                  hint: { fr: "$4 + (-9)$.", en: "$4 + (-9)$." },
                  solution: { fr: "$-5$.", en: "$-5$." }
                },
                {
                  question: { fr: "Résoudre $x^2 = 49$. Donner la solution positive.", en: "Solve $x^2 = 49$. Give the positive solution." },
                  answers: ["7"],
                  hint: { fr: "$\\sqrt{49}$.", en: "$\\sqrt{49}$." },
                  solution: { fr: "$7$.", en: "$7$." }
                },
                {
                  question: { fr: "Résoudre $5x + 3 = 2x + 18$. Donner $x$.", en: "Solve $5x + 3 = 2x + 18$. Give $x$." },
                  answers: ["5"],
                  hint: { fr: "$3x = 15$.", en: "$3x = 15$." },
                  solution: { fr: "$x = 5$.", en: "$5$." }
                },
                {
                  question: { fr: "Quelle est la plus grande solution de $(2x - 8)(x - 1) = 0$ ?", en: "Largest solution of $(2x - 8)(x - 1) = 0$?" },
                  answers: ["4"],
                  hint: { fr: "$x = 4$ ou $x = 1$.", en: "$x = 4$ or $x = 1$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Résoudre $\\frac{x + 6}{x - 1} = 0$. Donner $x$.", en: "Solve $\\frac{x + 6}{x - 1} = 0$. Give $x$." },
                  answers: ["-6"],
                  hint: { fr: "Le numérateur s'annule : $x + 6 = 0$.", en: "$x + 6 = 0$." },
                  solution: { fr: "$x = -6$.", en: "$-6$." }
                },
                {
                  question: { fr: "Si $-3x + 12 \\ge 0$, quelle est la plus grande valeur possible de $x$ ?", en: "If $-3x + 12 \\ge 0$, what is the largest possible value of $x$?" },
                  answers: ["4"],
                  hint: { fr: "$-3x \\ge -12 \\iff x \\le 4$.", en: "$x \\le 4$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Résoudre $x^2 - 16 = 0$. Donner la solution négative.", en: "Solve $x^2 - 16 = 0$. Give the negative solution." },
                  answers: ["-4"],
                  hint: { fr: "$(x-4)(x+4) = 0$.", en: "$(x-4)(x+4) = 0$." },
                  solution: { fr: "$-4$.", en: "$-4$." }
                },
                {
                  question: { fr: "Résoudre $x(x - 7) = 0$. Donner la solution non nulle.", en: "Solve $x(x - 7) = 0$. Give the nonzero solution." },
                  answers: ["7"],
                  hint: { fr: "$x = 0$ ou $x - 7 = 0$.", en: "$x = 0$ or $x = 7$." },
                  solution: { fr: "$7$.", en: "$7$." }
                },
                {
                  question: { fr: "Si $4x - 2 < 10$, quel est le plus grand entier vérifiant cette inéquation ?", en: "If $4x - 2 < 10$, what is the largest integer solution?" },
                  answers: ["2"],
                  hint: { fr: "$4x < 12 \\iff x < 3$ (strictement !).", en: "$x < 3$ (strictly!)." },
                  solution: { fr: "Le plus grand entier strictement inférieur à $3$ est $2$.", en: "$2$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "Développer $(2x - 3)^2$. Quel est le terme constant ?", en: "Expand $(2x - 3)^2$. Constant term?" },
              answers: ["9"],
              hint: { fr: "$(-3)^2$.", en: "$(-3)^2$." },
              solution: { fr: "$9$.", en: "$9$." }
            },
            {
              question: { fr: "Résoudre $(2x - 10)(3x + 6) = 0$. Plus grande solution ?", en: "Solve $(2x - 10)(3x + 6) = 0$. Largest solution?" },
              answers: ["5"],
              hint: { fr: "$5$ et $-2$.", en: "$5$ and $-2$." },
              solution: { fr: "$5$.", en: "$5$." }
            },
            {
              question: { fr: "Résoudre $\\frac{x - 3}{x + 2} = 0$. Donner $x$.", en: "Solve $\\frac{x - 3}{x + 2} = 0$." },
              answers: ["3"],
              hint: { fr: "$x - 3 = 0$.", en: "$x - 3 = 0$." },
              solution: { fr: "$3$.", en: "$3$." }
            },
            {
              question: { fr: "Calculer $102^2 - 98^2$.", en: "Compute $102^2 - 98^2$." },
              answers: ["800"],
              hint: { fr: "$4 \\times 200$.", en: "$4 \\times 200$." },
              solution: { fr: "$800$.", en: "$800$." }
            },
            {
              question: { fr: "Si $-2x + 6 \\ge 0$, quelle est la plus grande valeur de $x$ ?", en: "If $-2x + 6 \\ge 0$, largest value of $x$?" },
              answers: ["3"],
              hint: { fr: "$x \\le 3$.", en: "$x \\le 3$." },
              solution: { fr: "$3$.", en: "$3$." }
            }
          ]
        }
      ]
    },
    {
      id: "2nde-analysis",
      name: { fr: "Fonctions & Analyse", en: "Functions & Analysis" },
      icon: "f(x)",
      chapters: [
        {
          id: "2nde-fonctions-generalites",
          title: { fr: "Généralités sur les fonctions (courbes et lectures graphiques)", en: "Functions: Images, Preimages & Graphs" },
          subtitle: { fr: "Domaine de définition, images, antécédents et courbe représentative", en: "Domain, images, preimages & function graphs" },
          sections: [
            {
              title: { fr: "1. Image, antécédent et domaine de définition", en: "1. Image, Preimage & Domain" },
              content: {
                fr: "Une **fonction** $f$ définie sur un ensemble $D_f$ associe à chaque réel $x \\in D_f$ un unique réel $f(x)$, appelé **image** de $x$.\nInversement, un réel $x$ tel que $f(x) = y$ est un **antécédent** de $y$.",
                en: "A **function** $f$ defined on $D_f$ assigns to each $x \\in D_f$ a unique real number $f(x)$, called the **image** of $x$.\nAny $x$ satisfying $f(x) = y$ is a **preimage** of $y$."
              },
              formula: "$$M(x ; y) \\in \\mathcal{C}_f \\iff y = f(x)$$",
              example: {
                fr: "Pour $f(x) = 2x - 5$, $f(3) = 1$, et l'antécédent de $7$ vérifie $2x - 5 = 7 \\iff x = 6$.",
                en: "For $f(x) = 2x - 5$, $f(3) = 1$, and the preimage of $7$ is $x = 6$."
              },
              exercises: [
                {
                  question: { fr: "Soit $f(x) = x^2 - 3x + 2$. Calculer $f(4)$.", en: "Let $f(x) = x^2 - 3x + 2$. Compute $f(4)$." },
                  answers: ["6"],
                  hint: { fr: "$16 - 12 + 2$.", en: "$16 - 12 + 2$." },
                  solution: { fr: "$6$.", en: "$6$." }
                },
                {
                  question: { fr: "Soit $g(x) = 4x - 5$. Quel est l'antécédent de $11$ ?", en: "Let $g(x) = 4x - 5$. Find the preimage of $11$." },
                  answers: ["4"],
                  hint: { fr: "$4x - 5 = 11$.", en: "$4x - 5 = 11$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Valeur interdite de $h(x) = \\frac{1}{x - 5}$ ?", en: "Excluded value of $h(x) = \\frac{1}{x - 5}$?" },
                  answers: ["5"],
                  hint: { fr: "$x - 5 = 0$.", en: "$x - 5 = 0$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "Soit $f(x) = 3x + 7$. Calculer $f(-2)$.", en: "Let $f(x) = 3x + 7$. Compute $f(-2)$." },
                  answers: ["1"],
                  hint: { fr: "$-6 + 7$.", en: "$-6 + 7$." },
                  solution: { fr: "$1$.", en: "$1$." }
                },
                {
                  question: { fr: "Soit $f(x) = 2x^2 - 1$. Calculer $f(-3)$.", en: "Let $f(x) = 2x^2 - 1$. Compute $f(-3)$." },
                  answers: ["17"],
                  hint: { fr: "$2(9) - 1$.", en: "$2(9) - 1$." },
                  solution: { fr: "$17$.", en: "$17$." }
                },
                {
                  question: { fr: "Pour $f(x) = 5x + 2$, trouver l'antécédent de $-8$.", en: "For $f(x) = 5x + 2$, find the preimage of $-8$." },
                  answers: ["-2"],
                  hint: { fr: "$5x = -10$.", en: "$5x = -10$." },
                  solution: { fr: "$-2$.", en: "$-2$." }
                },
                {
                  question: { fr: "Le point $A(3 ; y)$ appartient à la courbe de $f(x) = x^2 + 4$. Trouver $y$.", en: "Point $A(3 ; y)$ is on $f(x) = x^2 + 4$. Find $y$." },
                  answers: ["13"],
                  hint: { fr: "$y = f(3)$.", en: "$y = f(3)$." },
                  solution: { fr: "$13$.", en: "$13$." }
                },
                {
                  question: { fr: "Valeur interdite de $f(x) = \\frac{2x}{3x + 9}$ ?", en: "Excluded value of $f(x) = \\frac{2x}{3x + 9}$?" },
                  answers: ["-3"],
                  hint: { fr: "$3x + 9 = 0$.", en: "$3x + 9 = 0$." },
                  solution: { fr: "$-3$.", en: "$-3$." }
                },
                {
                  question: { fr: "Calculer l'image de $0$ par $f(x) = (x - 4)(x + 2)$.", en: "Compute $f(0)$ for $f(x) = (x - 4)(x + 2)$." },
                  answers: ["-8"],
                  hint: { fr: "$(-4)(2)$.", en: "$(-4)(2)$." },
                  solution: { fr: "$-8$.", en: "$-8$." }
                },
                {
                  question: { fr: "Quel est l'antécédent positif de $25$ par la fonction $x \\mapsto x^2$ ?", en: "Positive preimage of $25$ under $x \\mapsto x^2$?" },
                  answers: ["5"],
                  hint: { fr: "$5^2 = 25$.", en: "$5^2 = 25$." },
                  solution: { fr: "$5$.", en: "$5$." }
                }
              ]
            },
            {
              title: { fr: "2. Sens de variation et parité", en: "2. Monotonicity & Parity" },
              content: {
                fr: "Une fonction $f$ est **croissante** sur $I$ si $a \\le b \\implies f(a) \\le f(b)$, et **décroissante** si elle inverse l'ordre.\nElle est **paire** si $f(-x) = f(x)$ et **impaire** si $f(-x) = -f(x)$.",
                en: "A function $f$ is **increasing** on $I$ if $a \\le b \\implies f(a) \\le f(b)$, and **decreasing** if it reverses order.\nIt is **even** if $f(-x) = f(x)$ and **odd** if $f(-x) = -f(x)$."
              },
              formula: "$$\\text{Paire : } f(-x) = f(x) \\quad ; \\quad \\text{Impaire : } f(-x) = -f(x)$$",
              example: {
                fr: "$f(x) = -3x + 7$ a une pente négative ($-3 < 0$), elle est donc strictement décroissante sur $\\mathbb{R}$.",
                en: "$f(x) = -3x + 7$ has slope $-3 < 0$, so it is strictly decreasing on $\\mathbb{R}$."
              },
              exercises: [
                {
                  question: { fr: "Minimum de $f(x) = (x - 2)^2 + 5$ sur $\\mathbb{R}$ ?", en: "Minimum of $f(x) = (x - 2)^2 + 5$ on $\\mathbb{R}$?" },
                  answers: ["5"],
                  hint: { fr: "$(x-2)^2 \\ge 0$.", en: "$(x-2)^2 \\ge 0$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "Si $f$ est paire et $f(3) = -7$, que vaut $f(-3)$ ?", en: "If $f$ is even and $f(3) = -7$, find $f(-3)$." },
                  answers: ["-7"],
                  hint: { fr: "$f(-x) = f(x)$.", en: "$f(-x) = f(x)$." },
                  solution: { fr: "$-7$.", en: "$-7$." }
                },
                {
                  question: { fr: "Si $g$ est impaire et $g(2) = 9$, que vaut $g(-2)$ ?", en: "If $g$ is odd and $g(2) = 9$, find $g(-2)$." },
                  answers: ["-9"],
                  hint: { fr: "$g(-x) = -g(x)$.", en: "$g(-x) = -g(x)$." },
                  solution: { fr: "$-9$.", en: "$-9$." }
                },
                {
                  question: { fr: "Pour quelle valeur de $x$ le minimum de $(x + 4)^2 - 3$ est-il atteint ?", en: "At what $x$ is the minimum of $(x + 4)^2 - 3$ attained?" },
                  answers: ["-4"],
                  hint: { fr: "Quand $x + 4 = 0$.", en: "When $x + 4 = 0$." },
                  solution: { fr: "$-4$.", en: "$-4$." }
                },
                {
                  question: { fr: "Maximum de $f(x) = 12 - (x - 5)^2$ sur $\\mathbb{R}$ ?", en: "Maximum of $f(x) = 12 - (x - 5)^2$ on $\\mathbb{R}$?" },
                  answers: ["12"],
                  hint: { fr: "$-(x-5)^2 \\le 0$.", en: "$-(x-5)^2 \\le 0$." },
                  solution: { fr: "$12$.", en: "$12$." }
                },
                {
                  question: { fr: "Si $f$ est paire et $f(-5) = 11$, que vaut $f(5)$ ?", en: "If $f$ is even and $f(-5) = 11$, find $f(5)$." },
                  answers: ["11"],
                  hint: { fr: "$f(5) = f(-5)$.", en: "$f(5) = f(-5)$." },
                  solution: { fr: "$11$.", en: "$11$." }
                },
                {
                  question: { fr: "Si $g$ est impaire et $g(-4) = -6$, que vaut $g(4)$ ?", en: "If $g$ is odd and $g(-4) = -6$, find $g(4)$." },
                  answers: ["6"],
                  hint: { fr: "$g(4) = -g(-4)$.", en: "$g(4) = -g(-4)$." },
                  solution: { fr: "$6$.", en: "$6$." }
                },
                {
                  question: { fr: "Sur $[1 ; 5]$, $f(x) = 2x + 3$ est croissante. Quel est son maximum sur $[1 ; 5]$ ?", en: "On $[1 ; 5]$, $f(x) = 2x + 3$ is increasing. What is its maximum?" },
                  answers: ["13"],
                  hint: { fr: "Calculez $f(5)$.", en: "Compute $f(5)$." },
                  solution: { fr: "$2(5) + 3 = 13$.", en: "$13$." }
                },
                {
                  question: { fr: "Sur $[0 ; 4]$, $f(x) = -3x + 10$ est décroissante. Quel est son minimum sur $[0 ; 4]$ ?", en: "On $[0 ; 4]$, $f(x) = -3x + 10$ is decreasing. What is its minimum?" },
                  answers: ["-2"],
                  hint: { fr: "Calculez $f(4)$.", en: "Compute $f(4)$." },
                  solution: { fr: "$-12 + 10 = -2$.", en: "$-2$." }
                },
                {
                  question: { fr: "Si $f$ est paire et $g$ impaire avec $f(2) = 5$ et $g(2) = 3$, calculer $f(-2) + g(-2)$.", en: "If $f$ is even, $g$ odd, $f(2) = 5$, $g(2) = 3$, compute $f(-2) + g(-2)$." },
                  answers: ["2"],
                  hint: { fr: "$5 + (-3)$.", en: "$5 + (-3)$." },
                  solution: { fr: "$2$.", en: "$2$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "Soit $f(x) = -2x^2 + 3$. Calculer $f(-2)$.", en: "Let $f(x) = -2x^2 + 3$. Compute $f(-2)$." },
              answers: ["-5"],
              hint: { fr: "$-2(4) + 3$.", en: "$-2(4) + 3$." },
              solution: { fr: "$-5$.", en: "$-5$." }
            },
            {
              question: { fr: "Pour $f(x) = 3x + 4$, trouver l'antécédent de $-5$.", en: "For $f(x) = 3x + 4$, preimage of $-5$?" },
              answers: ["-3"],
              hint: { fr: "$3x = -9$.", en: "$3x = -9$." },
              solution: { fr: "$-3$.", en: "$-3$." }
            },
            {
              question: { fr: "Maximum de $f(x) = 10 - (x + 1)^2$ sur $\\mathbb{R}$ ?", en: "Maximum of $f(x) = 10 - (x + 1)^2$?" },
              answers: ["10"],
              hint: { fr: "$-(x+1)^2 \\le 0$.", en: "$-(x+1)^2 \\le 0$." },
              solution: { fr: "$10$.", en: "$10$." }
            },
            {
              question: { fr: "Si $f$ est impaire sur $\\mathbb{R}$, que vaut nécessairement $f(0)$ ?", en: "If $f$ is odd on $\\mathbb{R}$, what is $f(0)$?" },
              answers: ["0"],
              hint: { fr: "$f(0) = -f(0)$.", en: "$f(0) = -f(0)$." },
              solution: { fr: "$0$.", en: "$0$." }
            },
            {
              question: { fr: "Le point $A(2 ; k)$ est sur la courbe de $f(x) = 5x - 3$. Trouver $k$.", en: "$A(2 ; k)$ lies on $f(x) = 5x - 3$. Find $k$." },
              answers: ["7"],
              hint: { fr: "$f(2)$.", en: "$f(2)$." },
              solution: { fr: "$7$.", en: "$7$." }
            }
          ]
        },
        {
          id: "2nde-fonctions-ref",
          title: { fr: "Fonctions de référence : carré, inverse, racine, cube", en: "Reference Functions: Square, Reciprocal, Root & Cube" },
          subtitle: { fr: "Variations, courbes et comparaisons", en: "Graphs, monotonicity & inequalities" },
          sections: [
            {
              title: { fr: "1. Fonction carré et fonction racine carrée", en: "1. Square & Square Root Functions" },
              content: {
                fr: "La **fonction carré** $x \\mapsto x^2$ est décroissante sur $]-\\infty ; 0]$ et croissante sur $[0 ; +\\infty[$.\nLa **fonction racine carrée** $x \\mapsto \\sqrt{x}$ est définie et strictement croissante sur $[0 ; +\\infty[$.",
                en: "The **square function** $x \\mapsto x^2$ decreases on $(-\\infty, 0]$ and increases on $[0, +\\infty)$.\nThe **square root function** $x \\mapsto \\sqrt{x}$ is strictly increasing on $[0, +\\infty)$."
              },
              formula: "$$\\forall x \\ge 0, \\quad (\\sqrt{x})^2 = x \\quad ; \\quad \\forall x \\in \\mathbb{R}, \\quad \\sqrt{x^2} = |x|$$",
              example: {
                fr: "Sur $\\mathbb{R}$, $x^2 \\le 9 \\iff x \\in [-3 ; 3]$.",
                en: "On $\\mathbb{R}$, $x^2 \\le 9 \\iff x \\in [-3, 3]$."
              },
              exercises: [
                {
                  question: { fr: "Résoudre $\\sqrt{x} = 6$. Donner $x$.", en: "Solve $\\sqrt{x} = 6$." },
                  answers: ["36"],
                  hint: { fr: "$6^2$.", en: "$6^2$." },
                  solution: { fr: "$36$.", en: "$36$." }
                },
                {
                  question: { fr: "Calculer $\\sqrt{(-9)^2}$.", en: "Compute $\\sqrt{(-9)^2}$." },
                  answers: ["9"],
                  hint: { fr: "$\\sqrt{x^2} = |x|$.", en: "$\\sqrt{x^2} = |x|$." },
                  solution: { fr: "$9$.", en: "$9$." }
                },
                {
                  question: { fr: "Si $x \\in [-4 ; -1]$, quelle est la plus grande valeur de $x^2$ ?", en: "If $x \\in [-4 ; -1]$, max value of $x^2$?" },
                  answers: ["16"],
                  hint: { fr: "$(-4)^2 = 16$.", en: "$(-4)^2 = 16$." },
                  solution: { fr: "$16$.", en: "$16$." }
                },
                {
                  question: { fr: "Calculer $\\sqrt{81} + \\sqrt{16}$.", en: "Compute $\\sqrt{81} + \\sqrt{16}$." },
                  answers: ["13"],
                  hint: { fr: "$9 + 4$.", en: "$9 + 4$." },
                  solution: { fr: "$13$.", en: "$13$." }
                },
                {
                  question: { fr: "Si $x \\in [-5 ; 2]$, quelle est la valeur minimale de $x^2$ ?", en: "If $x \\in [-5 ; 2]$, min value of $x^2$?" },
                  answers: ["0"],
                  hint: { fr: "$0 \\in [-5 ; 2]$.", en: "$0 \\in [-5 ; 2]$." },
                  solution: { fr: "$0$.", en: "$0$." }
                },
                {
                  question: { fr: "Résoudre $\\sqrt{x + 3} = 4$. Donner $x$.", en: "Solve $\\sqrt{x + 3} = 4$." },
                  answers: ["13"],
                  hint: { fr: "$x + 3 = 16$.", en: "$x + 3 = 16$." },
                  solution: { fr: "$13$.", en: "$13$." }
                },
                {
                  question: { fr: "Calculer $(\\sqrt{7})^2 - (-3)^2$.", en: "Compute $(\\sqrt{7})^2 - (-3)^2$." },
                  answers: ["-2"],
                  hint: { fr: "$7 - 9$.", en: "$7 - 9$." },
                  solution: { fr: "$-2$.", en: "$-2$." }
                },
                {
                  question: { fr: "Si $x \\in [4 ; 25]$, quelle est la plus grande valeur de $\\sqrt{x}$ ?", en: "If $x \\in [4 ; 25]$, max value of $\\sqrt{x}$?" },
                  answers: ["5"],
                  hint: { fr: "$\\sqrt{25}$.", en: "$\\sqrt{25}$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "Combien de solutions réelles possède l'équation $x^2 = -4$ ?", en: "How many real solutions does $x^2 = -4$ have?" },
                  answers: ["0"],
                  hint: { fr: "Un carré est toujours positif ou nul.", en: "A square is always nonnegative." },
                  solution: { fr: "$0$.", en: "$0$." }
                },
                {
                  question: { fr: "Calculer $\\sqrt{50} \\times \\sqrt{2}$.", en: "Compute $\\sqrt{50} \\times \\sqrt{2}$." },
                  answers: ["10"],
                  hint: { fr: "$\\sqrt{50 \\times 2} = \\sqrt{100}$.", en: "$\\sqrt{100}$." },
                  solution: { fr: "$10$.", en: "$10$." }
                }
              ]
            },
            {
              title: { fr: "2. Fonction inverse et fonction cube", en: "2. Reciprocal & Cube Functions" },
              content: {
                fr: "La **fonction inverse** $x \\mapsto \\frac{1}{x}$ est définie sur $\\mathbb{R}^*$, impaire, et strictement décroissante sur $]-\\infty ; 0[$ et $]0 ; +\\infty[$.\nLa **fonction cube** $x \\mapsto x^3$ est impaire et strictement croissante sur $\\mathbb{R}$.",
                en: "The **reciprocal function** $x \\mapsto \\frac{1}{x}$ is odd and strictly decreasing on $(-\\infty, 0)$ and $(0, +\\infty)$.\nThe **cube function** $x \\mapsto x^3$ is odd and strictly increasing on $\\mathbb{R}$."
              },
              formula: "$$0 < a < b \\implies \\frac{1}{a} > \\frac{1}{b} \\quad ; \\quad a < b \\iff a^3 < b^3$$",
              example: {
                fr: "$x^3 = -27 \\iff x = -3$.",
                en: "$x^3 = -27 \\iff x = -3$."
              },
              exercises: [
                {
                  question: { fr: "Résoudre $x^3 = 64$. Donner $x$.", en: "Solve $x^3 = 64$." },
                  answers: ["4"],
                  hint: { fr: "$4^3 = 64$.", en: "$4^3 = 64$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Résoudre $\\frac{1}{x} = 0{,}25$. Donner $x$.", en: "Solve $\\frac{1}{x} = 0.25$." },
                  answers: ["4"],
                  hint: { fr: "$0{,}25 = 1/4$.", en: "$0.25 = 1/4$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Calculer $(-2)^3 + \\frac{1}{0{,}5}$.", en: "Compute $(-2)^3 + \\frac{1}{0.5}$." },
                  answers: ["-6"],
                  hint: { fr: "$-8 + 2$.", en: "$-8 + 2$." },
                  solution: { fr: "$-6$.", en: "$-6$." }
                },
                {
                  question: { fr: "Résoudre $x^3 = -8$. Donner $x$.", en: "Solve $x^3 = -8$." },
                  answers: ["-2"],
                  hint: { fr: "$(-2)^3 = -8$.", en: "$(-2)^3 = -8$." },
                  solution: { fr: "$-2$.", en: "$-2$." }
                },
                {
                  question: { fr: "Calculer $3^3 - 2^3$.", en: "Compute $3^3 - 2^3$." },
                  answers: ["19"],
                  hint: { fr: "$27 - 8$.", en: "$27 - 8$." },
                  solution: { fr: "$19$.", en: "$19$." }
                },
                {
                  question: { fr: "Si $x \\in [5 ; 10]$, quelle est la plus petite valeur de $\\frac{1}{x}$ ?", en: "If $x \\in [5 ; 10]$, min value of $\\frac{1}{x}$?" },
                  answers: ["0.1", "1/10"],
                  hint: { fr: "$\\frac{1}{10}$.", en: "$1/10$." },
                  solution: { fr: "$0{,}1$.", en: "$0.1$." }
                },
                {
                  question: { fr: "Résoudre $\\frac{1}{x} = -2$. Donner $x$.", en: "Solve $\\frac{1}{x} = -2$." },
                  answers: ["-0.5", "-1/2"],
                  hint: { fr: "$x = -\\frac{1}{2}$.", en: "$x = -1/2$." },
                  solution: { fr: "$-0{,}5$.", en: "$-0.5$." }
                },
                {
                  question: { fr: "Si $x \\in [-2 ; 3]$, quelle est la valeur maximale de $x^3$ ?", en: "If $x \\in [-2 ; 3]$, max value of $x^3$?" },
                  answers: ["27"],
                  hint: { fr: "$3^3$.", en: "$3^3$." },
                  solution: { fr: "$27$.", en: "$27$." }
                },
                {
                  question: { fr: "Calculer $\\frac{1}{1/5} + (-1)^3$.", en: "Compute $\\frac{1}{1/5} + (-1)^3$." },
                  answers: ["4"],
                  hint: { fr: "$5 - 1$.", en: "$5 - 1$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Résoudre $x^3 = 1000$. Donner $x$.", en: "Solve $x^3 = 1000$." },
                  answers: ["10"],
                  hint: { fr: "$10^3 = 1000$.", en: "$10^3 = 1000$." },
                  solution: { fr: "$10$.", en: "$10$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "Résoudre $\\sqrt{2x - 1} = 3$. Donner $x$.", en: "Solve $\\sqrt{2x - 1} = 3$." },
              answers: ["5"],
              hint: { fr: "$2x - 1 = 9$.", en: "$2x - 1 = 9$." },
              solution: { fr: "$5$.", en: "$5$." }
            },
            {
              question: { fr: "Résoudre $x^3 = -125$. Donner $x$.", en: "Solve $x^3 = -125$." },
              answers: ["-5"],
              hint: { fr: "$(-5)^3$.", en: "$(-5)^3$." },
              solution: { fr: "$-5$.", en: "$-5$." }
            },
            {
              question: { fr: "Si $x \\in [-3 ; 2]$, quelle est la valeur minimale de $x^2$ ?", en: "If $x \\in [-3 ; 2]$, min of $x^2$?" },
              answers: ["0"],
              hint: { fr: "$0 \\in [-3 ; 2]$.", en: "$0 \\in [-3 ; 2]$." },
              solution: { fr: "$0$.", en: "$0$." }
            },
            {
              question: { fr: "Si $x \\in [2 ; 4]$, plus grande valeur de $\\frac{1}{x}$ ?", en: "If $x \\in [2 ; 4]$, max of $\\frac{1}{x}$?" },
              answers: ["0.5", "1/2"],
              hint: { fr: "$1/2$.", en: "$1/2$." },
              solution: { fr: "$0{,}5$.", en: "$0.5$." }
            },
            {
              question: { fr: "Pour quel réel strictement positif $x$ a-t-on $x^2 = x^3$ ?", en: "For which $x > 0$ does $x^2 = x^3$?" },
              answers: ["1"],
              hint: { fr: "$x^2(x-1) = 0$.", en: "$x^2(x-1) = 0$." },
              solution: { fr: "$1$.", en: "$1$." }
            }
          ]
        }
      ]
    },
    {
      id: "2nde-geometry",
      name: { fr: "Géométrie du plan", en: "Plane Geometry" },
      icon: "△",
      chapters: [
        {
          id: "2nde-vecteurs",
          title: { fr: "Vecteurs du plan et repérage", en: "2D Vectors & Coordinate Geometry" },
          subtitle: { fr: "Coordonnées, colinéarité, déterminant et distance", en: "Coordinates, collinearity, determinant & distance" },
          sections: [
            {
              title: { fr: "1. Coordonnées, milieu et distance", en: "1. Coordinates, Midpoint & Distance" },
              content: {
                fr: "Dans un repère orthonormé, $\\overrightarrow{AB}(x_B - x_A ; y_B - y_A)$ et $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$.",
                en: "In an orthonormal coordinate system, $\\overrightarrow{AB}(x_B - x_A ; y_B - y_A)$ and $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$."
              },
              formula: "$$AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2} \\quad ; \\quad I\\left(\\frac{x_A+x_B}{2} ; \\frac{y_A+y_B}{2}\\right)$$",
              example: {
                fr: "Si $A(1;2)$ et $B(4;6)$, alors $\\overrightarrow{AB}(3;4)$ et $AB = 5$.",
                en: "If $A(1;2)$ and $B(4;6)$, then $\\overrightarrow{AB}(3;4)$ and $AB = 5$."
              },
              exercises: [
                {
                  question: { fr: "Soient $A(2;1)$ et $B(5;5)$. Calculer $AB$.", en: "Let $A(2;1)$ and $B(5;5)$. Compute $AB$." },
                  answers: ["5"],
                  hint: { fr: "$\\sqrt{3^2 + 4^2}$.", en: "$\\sqrt{3^2 + 4^2}$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "Soient $A(-2;4)$ et $B(6;10)$. Ordonnée $y_I$ du milieu $I$ de $[AB]$ ?", en: "$y$-coordinate of midpoint of $A(-2;4)$ and $B(6;10)$?" },
                  answers: ["7"],
                  hint: { fr: "$\\frac{4+10}{2}$.", en: "$\\frac{4+10}{2}$." },
                  solution: { fr: "$7$.", en: "$7$." }
                },
                {
                  question: { fr: "Si $\\vec{u}(2;-3)$ et $\\vec{v}(5;7)$, abscisse de $\\vec{u} + \\vec{v}$ ?", en: "$x$-coordinate of $\\vec{u}(2;-3) + \\vec{v}(5;7)$?" },
                  answers: ["7"],
                  hint: { fr: "$2 + 5$.", en: "$2 + 5$." },
                  solution: { fr: "$7$.", en: "$7$." }
                },
                {
                  question: { fr: "Calculer la distance entre $O(0;0)$ et $M(5;12)$.", en: "Distance between $O(0;0)$ and $M(5;12)$?" },
                  answers: ["13"],
                  hint: { fr: "$\\sqrt{25 + 144}$.", en: "$\\sqrt{169}$." },
                  solution: { fr: "$13$.", en: "$13$." }
                },
                {
                  question: { fr: "Soient $A(3;2)$ et $B(9;5)$. Abscisse de $\\overrightarrow{AB}$ ?", en: "$x$-coordinate of $\\overrightarrow{AB}$ for $A(3;2), B(9;5)$?" },
                  answers: ["6"],
                  hint: { fr: "$9 - 3$.", en: "$9 - 3$." },
                  solution: { fr: "$6$.", en: "$6$." }
                },
                {
                  question: { fr: "Si $\\vec{u}(4;-1)$, quelle est l'ordonnée de $3\\vec{u}$ ?", en: "If $\\vec{u}(4;-1)$, what is the $y$-coordinate of $3\\vec{u}$?" },
                  answers: ["-3"],
                  hint: { fr: "$3 \\times (-1)$.", en: "$3 \\times (-1)$." },
                  solution: { fr: "$-3$.", en: "$-3$." }
                },
                {
                  question: { fr: "Abscisse du milieu de $A(-5;2)$ et $B(1;8)$ ?", en: "$x$-coordinate of midpoint of $A(-5;2)$ and $B(1;8)$?" },
                  answers: ["-2"],
                  hint: { fr: "$\\frac{-5 + 1}{2}$.", en: "$\\frac{-5 + 1}{2}$." },
                  solution: { fr: "$-2$.", en: "$-2$." }
                },
                {
                  question: { fr: "Calculer $AB$ pour $A(1;1)$ et $B(9;7)$.", en: "Compute $AB$ for $A(1;1)$ and $B(9;7)$." },
                  answers: ["10"],
                  hint: { fr: "$\\sqrt{8^2 + 6^2}$.", en: "$\\sqrt{64 + 36}$." },
                  solution: { fr: "$10$.", en: "$10$." }
                },
                {
                  question: { fr: "Si $\\vec{u}(3;4)$ et $\\vec{v}(1;-2)$, ordonnée de $2\\vec{u} - \\vec{v}$ ?", en: "$y$-coordinate of $2\\vec{u} - \\vec{v}$ for $\\vec{u}(3;4), \\vec{v}(1;-2)$?" },
                  answers: ["10"],
                  hint: { fr: "$2(4) - (-2)$.", en: "$8 + 2$." },
                  solution: { fr: "$10$.", en: "$10$." }
                },
                {
                  question: { fr: "Si $I(4;3)$ est le milieu de $[AB]$ avec $A(2;1)$, quelle est l'ordonnée $y_B$ de $B$ ?", en: "If $I(4;3)$ is midpoint of $[AB]$ with $A(2;1)$, find $y_B$." },
                  answers: ["5"],
                  hint: { fr: "$\\frac{1 + y_B}{2} = 3$.", en: "$1 + y_B = 6$." },
                  solution: { fr: "$5$.", en: "$5$." }
                }
              ]
            },
            {
              title: { fr: "2. Déterminant et colinéarité", en: "2. Determinant & Collinearity" },
              content: {
                fr: "Deux vecteurs $\\vec{u}(x;y)$ et $\\vec{v}(x';y')$ sont **colinéaires** si et seulement si $\\det(\\vec{u}, \\vec{v}) = xy' - yx' = 0$.",
                en: "Two vectors $\\vec{u}(x;y)$ and $\\vec{v}(x';y')$ are **collinear** iff $\\det(\\vec{u}, \\vec{v}) = xy' - yx' = 0$."
              },
              formula: "$$\\det(\\vec{u}, \\vec{v}) = xy' - yx' = 0 \\iff \\vec{u} \\text{ et } \\vec{v} \\text{ colinéaires}$$",
              example: {
                fr: "Pour $\\vec{u}(2;3)$ et $\\vec{v}(4;6)$, $\\det = 12 - 12 = 0$, donc colinéaires.",
                en: "For $\\vec{u}(2;3)$ and $\\vec{v}(4;6)$, $\\det = 0$, so collinear."
              },
              exercises: [
                {
                  question: { fr: "Calculer $\\det(\\vec{u}, \\vec{v})$ pour $\\vec{u}(3;2)$ et $\\vec{v}(5;4)$.", en: "Compute $\\det(\\vec{u}, \\vec{v})$ for $\\vec{u}(3;2), \\vec{v}(5;4)$." },
                  answers: ["2"],
                  hint: { fr: "$12 - 10$.", en: "$12 - 10$." },
                  solution: { fr: "$2$.", en: "$2$." }
                },
                {
                  question: { fr: "Pour quel $m$ les vecteurs $\\vec{u}(2;5)$ et $\\vec{v}(6;m)$ sont-ils colinéaires ?", en: "For what $m$ are $\\vec{u}(2;5)$ and $\\vec{v}(6;m)$ collinear?" },
                  answers: ["15"],
                  hint: { fr: "$2m = 30$.", en: "$2m = 30$." },
                  solution: { fr: "$15$.", en: "$15$." }
                },
                {
                  question: { fr: "Quelle est la norme $\\|\\vec{w}\\|$ de $\\vec{w}(6;8)$ ?", en: "What is $\\|\\vec{w}\\|$ for $\\vec{w}(6;8)$?" },
                  answers: ["10"],
                  hint: { fr: "$\\sqrt{36 + 64}$.", en: "$\\sqrt{100}$." },
                  solution: { fr: "$10$.", en: "$10$." }
                },
                {
                  question: { fr: "Calculer $\\det(\\vec{u}, \\vec{v})$ pour $\\vec{u}(4;-1)$ et $\\vec{v}(2;3)$.", en: "Compute $\\det$ of $\\vec{u}(4;-1)$ and $\\vec{v}(2;3)$." },
                  answers: ["14"],
                  hint: { fr: "$4(3) - (-1)(2)$.", en: "$12 + 2$." },
                  solution: { fr: "$14$.", en: "$14$." }
                },
                {
                  question: { fr: "Trouver $k$ pour que $\\vec{u}(3;-2)$ et $\\vec{v}(k;6)$ soient colinéaires.", en: "Find $k$ so $\\vec{u}(3;-2)$ and $\\vec{v}(k;6)$ are collinear." },
                  answers: ["-9"],
                  hint: { fr: "$18 + 2k = 0$.", en: "$18 + 2k = 0$." },
                  solution: { fr: "$-9$.", en: "$-9$." }
                },
                {
                  question: { fr: "Calculer $\\det(\\vec{u}, \\vec{v})$ pour $\\vec{u}(5;5)$ et $\\vec{v}(2;2)$.", en: "Compute $\\det$ of $\\vec{u}(5;5)$ and $\\vec{v}(2;2)$." },
                  answers: ["0"],
                  hint: { fr: "$10 - 10$.", en: "$10 - 10$." },
                  solution: { fr: "$0$.", en: "$0$." }
                },
                {
                  question: { fr: "Pour quel $x$ les vecteurs $\\vec{u}(x;4)$ et $\\vec{v}(3;12)$ sont-ils colinéaires ?", en: "For what $x$ are $\\vec{u}(x;4)$ and $\\vec{v}(3;12)$ collinear?" },
                  answers: ["1"],
                  hint: { fr: "$12x - 12 = 0$.", en: "$12x = 12$." },
                  solution: { fr: "$1$.", en: "$1$." }
                },
                {
                  question: { fr: "Calculer $\\det(\\vec{u}, \\vec{v})$ pour $\\vec{u}(-3;4)$ et $\\vec{v}(2;-5)$.", en: "Compute $\\det$ of $\\vec{u}(-3;4)$ and $\\vec{v}(2;-5)$." },
                  answers: ["7"],
                  hint: { fr: "$(-3)(-5) - 4(2)$.", en: "$15 - 8$." },
                  solution: { fr: "$7$.", en: "$7$." }
                },
                {
                  question: { fr: "Les points $A(1;1)$, $B(3;4)$ et $C(5;y)$ sont alignés. Trouver $y$.", en: "$A(1;1)$, $B(3;4)$, $C(5;y)$ are collinear. Find $y$." },
                  answers: ["7"],
                  hint: { fr: "$\\overrightarrow{AB}(2;3)$ et $\\overrightarrow{AC}(4;y-1)$.", en: "$2(y-1) = 12$." },
                  solution: { fr: "$y = 7$.", en: "$7$." }
                },
                {
                  question: { fr: "Si $\\vec{v} = -3\\vec{u}$ et $\\|\\vec{u}\\| = 4$, quelle est la norme $\\|\\vec{v}\\|$ ?", en: "If $\\vec{v} = -3\\vec{u}$ and $\\|\\vec{u}\\| = 4$, what is $\\|\\vec{v}\\|$?" },
                  answers: ["12"],
                  hint: { fr: "$|-3| \\times 4$.", en: "$|-3| \\times 4$." },
                  solution: { fr: "$12$.", en: "$12$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "Calculer $AB$ pour $A(-1;2)$ et $B(5;10)$.", en: "Compute $AB$ for $A(-1;2)$ and $B(5;10)$." },
              answers: ["10"],
              hint: { fr: "$\\sqrt{6^2 + 8^2}$.", en: "$\\sqrt{36+64}$." },
              solution: { fr: "$10$.", en: "$10$." }
            },
            {
              question: { fr: "Vecteurs $\\vec{u}(4;k)$ et $\\vec{v}(2;3)$ colinéaires. Trouver $k$.", en: "$\\vec{u}(4;k)$ and $\\vec{v}(2;3)$ collinear. Find $k$." },
              answers: ["6"],
              hint: { fr: "$12 - 2k = 0$.", en: "$12 - 2k = 0$." },
              solution: { fr: "$6$.", en: "$6$." }
            },
            {
              question: { fr: "$I(3;5)$ milieu de $[AB]$ avec $A(1;2)$. Trouver $x_B$.", en: "$I(3;5)$ midpoint of $[AB]$ with $A(1;2)$. Find $x_B$." },
              answers: ["5"],
              hint: { fr: "$1 + x_B = 6$.", en: "$1 + x_B = 6$." },
              solution: { fr: "$5$.", en: "$5$." }
            },
            {
              question: { fr: "Calculer $\\det$ de $\\vec{u}(-2;3)$ et $\\vec{v}(4;-1)$.", en: "Compute $\\det$ of $\\vec{u}(-2;3)$ and $\\vec{v}(4;-1)$." },
              answers: ["-10"],
              hint: { fr: "$2 - 12$.", en: "$2 - 12$." },
              solution: { fr: "$-10$.", en: "$-10$." }
            },
            {
              question: { fr: "$A(0;1)$, $B(2;5)$, $C(4;y)$ alignés. Trouver $y$.", en: "$A(0;1)$, $B(2;5)$, $C(4;y)$ collinear. Find $y$." },
              answers: ["9"],
              hint: { fr: "$2(y-1) = 16$.", en: "$2(y-1) = 16$." },
              solution: { fr: "$9$.", en: "$9$." }
            }
          ]
        },
        {
          id: "2nde-droites",
          title: { fr: "Droites du plan et systèmes linéaires", en: "Lines in the Plane & Linear Systems" },
          subtitle: { fr: "Équation réduite, cartésienne et intersection", en: "Slope-intercept form, Cartesian form & intersections" },
          sections: [
            {
              title: { fr: "1. Équation réduite et équation cartésienne", en: "1. Slope-Intercept & Cartesian Equations" },
              content: {
                fr: "Toute droite non verticale s'écrit $y = mx + p$ avec $m = \\frac{y_B - y_A}{x_B - x_A}$.\nUne droite d'équation cartésienne $ax + by + c = 0$ a pour vecteur directeur $\\vec{u}(-b ; a)$.",
                en: "Any non-vertical line is $y = mx + p$ with slope $m = \\frac{y_B - y_A}{x_B - x_A}$.\nA Cartesian line $ax + by + c = 0$ has direction vector $\\vec{u}(-b ; a)$."
              },
              formula: "$$m = \\frac{y_B - y_A}{x_B - x_A} \\quad ; \\quad ax + by + c = 0 \\implies \\vec{u}(-b ; a)$$",
              example: {
                fr: "$2x - 3y + 6 = 0 \\iff y = \\frac{2}{3}x + 2$.",
                en: "$2x - 3y + 6 = 0 \\iff y = \\frac{2}{3}x + 2$."
              },
              exercises: [
                {
                  question: { fr: "Pente de la droite passant par $A(1;3)$ et $B(4;12)$ ?", en: "Slope through $A(1;3)$ and $B(4;12)$?" },
                  answers: ["3"],
                  hint: { fr: "$\\frac{12-3}{4-1}$.", en: "$9/3$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "Ordonnée à l'origine $p$ de $y = 2x + p$ passant par $(3;11)$ ?", en: "$y$-intercept $p$ of $y = 2x + p$ through $(3;11)$?" },
                  answers: ["5"],
                  hint: { fr: "$11 = 6 + p$.", en: "$11 = 6 + p$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "Abscisse du point où $3x + 2y - 12 = 0$ coupe l'axe des abscisses ($y=0$) ?", en: "$x$-intercept of $3x + 2y - 12 = 0$?" },
                  answers: ["4"],
                  hint: { fr: "$3x = 12$.", en: "$3x = 12$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Pente de la droite passant par $(0;5)$ et $(2;1)$ ?", en: "Slope through $(0;5)$ and $(2;1)$?" },
                  answers: ["-2"],
                  hint: { fr: "$\\frac{1 - 5}{2 - 0}$.", en: "$-4/2$." },
                  solution: { fr: "$-2$.", en: "$-2$." }
                },
                {
                  question: { fr: "Ordonnée du point où $2x + 3y - 18 = 0$ coupe l'axe des ordonnées ($x=0$) ?", en: "$y$-intercept of $2x + 3y - 18 = 0$?" },
                  answers: ["6"],
                  hint: { fr: "$3y = 18$.", en: "$3y = 18$." },
                  solution: { fr: "$6$.", en: "$6$." }
                },
                {
                  question: { fr: "Dans l'équation réduite de $6x - 2y + 4 = 0$, quelle est la pente $m$ ?", en: "Slope $m$ of $6x - 2y + 4 = 0$?" },
                  answers: ["3"],
                  hint: { fr: "$2y = 6x + 4$.", en: "$y = 3x + 2$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "Le point $(4 ; y)$ appartient à $y = -x + 9$. Trouver $y$.", en: "Point $(4 ; y)$ is on $y = -x + 9$. Find $y$." },
                  answers: ["5"],
                  hint: { fr: "$-4 + 9$.", en: "$-4 + 9$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "Pente d'une droite parallèle à $y = -4x + 7$ ?", en: "Slope of a line parallel to $y = -4x + 7$?" },
                  answers: ["-4"],
                  hint: { fr: "Deux droites parallèles ont le même coefficient directeur.", en: "Parallel lines have equal slopes." },
                  solution: { fr: "$-4$.", en: "$-4$." }
                },
                {
                  question: { fr: "La droite $2x + y + c = 0$ passe par $(3 ; 1)$. Trouver $c$.", en: "Line $2x + y + c = 0$ passes through $(3;1)$. Find $c$." },
                  answers: ["-7"],
                  hint: { fr: "$6 + 1 + c = 0$.", en: "$7 + c = 0$." },
                  solution: { fr: "$-7$.", en: "$-7$." }
                },
                {
                  question: { fr: "Pente de la droite passant par $(-3 ; -2)$ et $(1 ; 6)$ ?", en: "Slope through $(-3;-2)$ and $(1;6)$?" },
                  answers: ["2"],
                  hint: { fr: "$\\frac{6 - (-2)}{1 - (-3)} = \\frac{8}{4}$.", en: "$8/4$." },
                  solution: { fr: "$2$.", en: "$2$." }
                }
              ]
            },
            {
              title: { fr: "2. Systèmes linéaires et intersection de droites", en: "2. Linear Systems & Line Intersections" },
              content: {
                fr: "Le point d'intersection de deux droites sécantes est l'unique solution du **système $2\\times 2$**.",
                en: "The intersection of two non-parallel lines is the unique solution of their **2×2 linear system**."
              },
              formula: "$$\\begin{cases} ax + by = c \\\\ a'x + b'y = c' \\end{cases} \\quad \\text{unique solution} \\iff ab' - ba' \\neq 0$$",
              example: {
                fr: "Pour $x + y = 7$ et $x - y = 3$, $2x = 10 \\iff x = 5$ et $y = 2$.",
                en: "For $x + y = 7$ and $x - y = 3$, $x = 5$ and $y = 2$."
              },
              exercises: [
                {
                  question: { fr: "Résoudre $\\begin{cases} x + y = 10 \\\\ x - y = 4 \\end{cases}$. Donner $x$.", en: "Solve $x + y = 10, x - y = 4$. Give $x$." },
                  answers: ["7"],
                  hint: { fr: "$2x = 14$.", en: "$2x = 14$." },
                  solution: { fr: "$7$.", en: "$7$." }
                },
                {
                  question: { fr: "Abscisse de l'intersection de $y = 2x + 1$ et $y = -x + 10$ ?", en: "$x$-coord of intersection of $y = 2x + 1$ and $y = -x + 10$?" },
                  answers: ["3"],
                  hint: { fr: "$3x = 9$.", en: "$3x = 9$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "Pour quel $m$ les droites $y = mx + 2$ et $6x - 2y + 5 = 0$ sont-elles parallèles ?", en: "For what $m$ are $y = mx + 2$ and $6x - 2y + 5 = 0$ parallel?" },
                  answers: ["3"],
                  hint: { fr: "$y = 3x + 2{,}5$.", en: "$y = 3x + 2.5$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "Résoudre $\\begin{cases} x + y = 12 \\\\ x - y = 2 \\end{cases}$. Donner $y$.", en: "Solve $x + y = 12, x - y = 2$. Give $y$." },
                  answers: ["5"],
                  hint: { fr: "$x = 7$, donc $y = 12 - 7$.", en: "$x = 7 \\implies y = 5$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "Abscisse de l'intersection de $y = 4x - 3$ et $y = x + 9$ ?", en: "$x$-coord of intersection of $y = 4x - 3$ and $y = x + 9$?" },
                  answers: ["4"],
                  hint: { fr: "$3x = 12$.", en: "$3x = 12$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Résoudre $\\begin{cases} 3x + y = 13 \\\\ x - y = 3 \\end{cases}$. Donner $x$.", en: "Solve $3x + y = 13, x - y = 3$. Give $x$." },
                  answers: ["4"],
                  hint: { fr: "Additionnez : $4x = 16$.", en: "Add: $4x = 16$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Ordonnée de l'intersection de $y = 2x + 3$ et $x = 5$ ?", en: "$y$-coord of intersection of $y = 2x + 3$ and $x = 5$?" },
                  answers: ["13"],
                  hint: { fr: "$2(5) + 3$.", en: "$10 + 3$." },
                  solution: { fr: "$13$.", en: "$13$." }
                },
                {
                  question: { fr: "Résoudre $\\begin{cases} 2x + 3y = 12 \\\\ y = 2 \\end{cases}$. Donner $x$.", en: "Solve $2x + 3y = 12$ with $y = 2$. Give $x$." },
                  answers: ["3"],
                  hint: { fr: "$2x + 6 = 12$.", en: "$2x = 6$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "Si $x + 2y = 11$ et $x = 3$, que vaut $y$ ?", en: "If $x + 2y = 11$ and $x = 3$, find $y$." },
                  answers: ["4"],
                  hint: { fr: "$2y = 8$.", en: "$2y = 8$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Abscisse de l'intersection de $y = 5x - 10$ et de l'axe des abscisses ($y = 0$) ?", en: "$x$-intercept of $y = 5x - 10$?" },
                  answers: ["2"],
                  hint: { fr: "$5x = 10$.", en: "$5x = 10$." },
                  solution: { fr: "$2$.", en: "$2$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "Pente de la droite passant par $(-2;1)$ et $(2;9)$ ?", en: "Slope through $(-2;1)$ and $(2;9)$?" },
              answers: ["2"],
              hint: { fr: "$8/4$.", en: "$8/4$." },
              solution: { fr: "$2$.", en: "$2$." }
            },
            {
              question: { fr: "Résoudre $\\begin{cases} 2x + y = 11 \\\\ x - y = 1 \\end{cases}$. Donner $x$.", en: "Solve $2x+y=11, x-y=1$. Give $x$." },
              answers: ["4"],
              hint: { fr: "$3x = 12$.", en: "$3x = 12$." },
              solution: { fr: "$4$.", en: "$4$." }
            },
            {
              question: { fr: "Ordonnée de l'intersection de $y = 3x - 2$ et $y = x + 6$ ?", en: "$y$-coord of intersection of $y=3x-2$ and $y=x+6$?" },
              answers: ["10"],
              hint: { fr: "$x = 4$, puis $y$.", en: "$x = 4 \\implies y = 10$." },
              solution: { fr: "$10$.", en: "$10$." }
            },
            {
              question: { fr: "Pente $m$ de $4x + 2y - 10 = 0$ ?", en: "Slope $m$ of $4x + 2y - 10 = 0$?" },
              answers: ["-2"],
              hint: { fr: "$y = -2x + 5$.", en: "$y = -2x + 5$." },
              solution: { fr: "$-2$.", en: "$-2$." }
            },
            {
              question: { fr: "$(k ; 7)$ appartient à $y = 2x - 3$. Trouver $k$.", en: "$(k ; 7)$ is on $y = 2x - 3$. Find $k$." },
              answers: ["5"],
              hint: { fr: "$2k = 10$.", en: "$2k = 10$." },
              solution: { fr: "$5$.", en: "$5$." }
            }
          ]
        }
      ]
    },
    {
      id: "2nde-probability",
      name: { fr: "Probabilités & Statistiques", en: "Probability & Statistics" },
      icon: "ℙ",
      chapters: [
        {
          id: "2nde-probabilites",
          title: { fr: "Probabilités sur un ensemble fini", en: "Finite Probability Spaces" },
          subtitle: { fr: "Équiprobabilité, union, intersection et événement contraire", en: "Equiprobability, union, intersection & complement" },
          sections: [
            {
              title: { fr: "1. Vocabulaire et équiprobabilité", en: "1. Outcomes & Equiprobability" },
              content: {
                fr: "En situation d'**équiprobabilité**, $P(A) = \\frac{\\text{Card}(A)}{\\text{Card}(\\Omega)}$ et $P(\\overline{A}) = 1 - P(A)$.",
                en: "In an **equiprobable** space, $P(A) = \\frac{\\text{Card}(A)}{\\text{Card}(\\Omega)}$ and $P(\\overline{A}) = 1 - P(A)$."
              },
              formula: "$$P(A) = \\frac{\\text{Card}(A)}{\\text{Card}(\\Omega)} \\quad ; \\quad P(\\overline{A}) = 1 - P(A)$$",
              example: {
                fr: "Avec un dé à $6$ faces, $P(\\{3, 6\\}) = \\frac{2}{6} = \\frac{1}{3}$.",
                en: "On a $6$-sided die, $P(\\{3, 6\\}) = \\frac{2}{6} = \\frac{1}{3}$."
              },
              exercises: [
                {
                  question: { fr: "Urne : $3$ rouges, $7$ bleues. Probabilité de tirer une rouge ?", en: "Urn: $3$ red, $7$ blue. Probability of red?" },
                  answers: ["0.3", "3/10"],
                  hint: { fr: "$3/10$.", en: "$3/10$." },
                  solution: { fr: "$0{,}3$.", en: "$0.3$." }
                },
                {
                  question: { fr: "Si $P(A) = 0{,}35$, que vaut $P(\\overline{A})$ ?", en: "If $P(A) = 0.35$, find $P(\\overline{A})$." },
                  answers: ["0.65", "13/20"],
                  hint: { fr: "$1 - 0{,}35$.", en: "$1 - 0.35$." },
                  solution: { fr: "$0{,}65$.", en: "$0.65$." }
                },
                {
                  question: { fr: "Dé équilibré à $6$ faces : probabilité d'obtenir $> 4$ ?", en: "Fair $6$-sided die: probability of rolling $> 4$?" },
                  answers: ["1/3", "2/6"],
                  hint: { fr: "$\\{5, 6\\}$.", en: "$\\{5, 6\\}$." },
                  solution: { fr: "$1/3$.", en: "$1/3$." }
                },
                {
                  question: { fr: "Dé équilibré à $6$ faces : probabilité d'obtenir un nombre pair ?", en: "Fair $6$-sided die: probability of an even roll?" },
                  answers: ["0.5", "1/2", "3/6"],
                  hint: { fr: "$\\{2, 4, 6\\}$.", en: "$\\{2, 4, 6\\}$." },
                  solution: { fr: "$0{,}5$.", en: "$0.5$." }
                },
                {
                  question: { fr: "Urne de $20$ boules dont $5$ vertes. Probabilité de NE PAS tirer une verte ?", en: "Urn of $20$ balls, $5$ green. Probability of NOT green?" },
                  answers: ["0.75", "3/4", "15/20"],
                  hint: { fr: "$1 - 5/20 = 15/20$.", en: "$15/20$." },
                  solution: { fr: "$0{,}75$.", en: "$0.75$." }
                },
                {
                  question: { fr: "Dans un jeu de $32$ cartes, probabilité de tirer un cœur ?", en: "In a $32$-card deck, probability of drawing a heart?" },
                  answers: ["0.25", "1/4", "8/32"],
                  hint: { fr: "$8/32$.", en: "$8/32$." },
                  solution: { fr: "$1/4 = 0{,}25$.", en: "$0.25$." }
                },
                {
                  question: { fr: "Si $P(\\overline{B}) = 0{,}18$, que vaut $P(B)$ ?", en: "If $P(\\overline{B}) = 0.18$, find $P(B)$." },
                  answers: ["0.82", "41/50"],
                  hint: { fr: "$1 - 0{,}18$.", en: "$1 - 0.18$." },
                  solution: { fr: "$0{,}82$.", en: "$0.82$." }
                },
                {
                  question: { fr: "On choisit un entier au hasard entre $1$ et $10$ inclus. Probabilité d'obtenir un multiple de $5$ ?", en: "Pick an integer from $1$ to $10$. Probability of a multiple of $5$?" },
                  answers: ["0.2", "1/5", "2/10"],
                  hint: { fr: "$5$ et $10$.", en: "$5$ and $10$." },
                  solution: { fr: "$2/10 = 0{,}2$.", en: "$0.2$." }
                },
                {
                  question: { fr: "On lance deux dés équilibrés. Combien y a-t-il d'issues équiprobables au total ?", en: "Roll two fair $6$-sided dice. Total number of ordered outcomes?" },
                  answers: ["36"],
                  hint: { fr: "$6 \\times 6$.", en: "$6 \\times 6$." },
                  solution: { fr: "$36$.", en: "$36$." }
                },
                {
                  question: { fr: "Avec deux dés équilibrés, probabilité d'obtenir un double (ex: $(3,3)$) ? (fraction)", en: "With two fair dice, probability of rolling doubles? (fraction)" },
                  answers: ["1/6", "6/36"],
                  hint: { fr: "$6$ doubles parmi $36$ issues.", en: "$6$ doubles out of $36$." },
                  solution: { fr: "$6/36 = 1/6$.", en: "$1/6$." }
                }
              ]
            },
            {
              title: { fr: "2. Réunion et intersection d'événements", en: "2. Union & Intersection of Events" },
              content: {
                fr: "Pour tous événements $A$ et $B$ : $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.",
                en: "For any events $A$ and $B$: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$."
              },
              formula: "$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$",
              example: {
                fr: "Si $P(A) = 0{,}5$, $P(B) = 0{,}4$ et $P(A \\cap B) = 0{,}2$, alors $P(A \\cup B) = 0{,}7$.",
                en: "If $P(A) = 0.5$, $P(B) = 0.4$, $P(A \\cap B) = 0.2$, then $P(A \\cup B) = 0.7$."
              },
              exercises: [
                {
                  question: { fr: "$P(A)=0{,}6$, $P(B)=0{,}5$, $P(A\\cap B)=0{,}3$. Calculer $P(A\\cup B)$.", en: "$P(A)=0.6, P(B)=0.5, P(A\\cap B)=0.3$. Find $P(A\\cup B)$." },
                  answers: ["0.8", "4/5"],
                  hint: { fr: "$0{,}6 + 0{,}5 - 0{,}3$.", en: "$0.6 + 0.5 - 0.3$." },
                  solution: { fr: "$0{,}8$.", en: "$0.8$." }
                },
                {
                  question: { fr: "$P(A)=0{,}4$, $P(B)=0{,}5$, $P(A\\cup B)=0{,}75$. Calculer $P(A\\cap B)$.", en: "$P(A)=0.4, P(B)=0.5, P(A\\cup B)=0.75$. Find $P(A\\cap B)$." },
                  answers: ["0.15", "3/20"],
                  hint: { fr: "$0{,}4 + 0{,}5 - 0{,}75$.", en: "$0.4 + 0.5 - 0.75$." },
                  solution: { fr: "$0{,}15$.", en: "$0.15$." }
                },
                {
                  question: { fr: "Jeu de $32$ cartes : probabilité d'un cœur ou d'un as ? (fraction)", en: "$32$-card deck: probability of a heart or an ace?" },
                  answers: ["11/32"],
                  hint: { fr: "$(8+4-1)/32$.", en: "$(8+4-1)/32$." },
                  solution: { fr: "$11/32$.", en: "$11/32$." }
                },
                {
                  question: { fr: "$A$ et $B$ incompatibles avec $P(A)=0{,}25$ et $P(B)=0{,}45$. Calculer $P(A\\cup B)$.", en: "$A, B$ disjoint with $P(A)=0.25, P(B)=0.45$. Find $P(A\\cup B)$." },
                  answers: ["0.7", "7/10"],
                  hint: { fr: "$P(A\\cap B) = 0$.", en: "$P(A\\cap B) = 0$." },
                  solution: { fr: "$0{,}7$.", en: "$0.7$." }
                },
                {
                  question: { fr: "$P(A)=0{,}3$, $P(B)=0{,}6$, $P(A\\cap B)=0{,}1$. Calculer $P(A\\cup B)$.", en: "$P(A)=0.3, P(B)=0.6, P(A\\cap B)=0.1$. Find $P(A\\cup B)$." },
                  answers: ["0.8", "4/5"],
                  hint: { fr: "$0{,}3 + 0{,}6 - 0{,}1$.", en: "$0.3 + 0.6 - 0.1$." },
                  solution: { fr: "$0{,}8$.", en: "$0.8$." }
                },
                {
                  question: { fr: "Si $P(A\\cup B) = 0{,}9$, $P(A) = 0{,}5$ et $P(A\\cap B) = 0{,}2$, calculer $P(B)$.", en: "If $P(A\\cup B)=0.9, P(A)=0.5, P(A\\cap B)=0.2$, find $P(B)$." },
                  answers: ["0.6", "3/5"],
                  hint: { fr: "$0{,}9 = 0{,}5 + P(B) - 0{,}2$.", en: "$0.9 = 0.3 + P(B)$." },
                  solution: { fr: "$0{,}6$.", en: "$0.6$." }
                },
                {
                  question: { fr: "Dé à $6$ faces : probabilité d'un nombre pair OU strictement supérieur à $4$ ?", en: "Fair $6$-sided die: probability of even OR $> 4$?" },
                  answers: ["2/3", "4/6"],
                  hint: { fr: "$\\{2, 4, 6\\} \\cup \\{5, 6\\} = \\{2, 4, 5, 6\\}$.", en: "$4$ outcomes out of $6$." },
                  solution: { fr: "$4/6 = 2/3$.", en: "$2/3$." }
                },
                {
                  question: { fr: "Si $P(A\\cup B) = 0{,}85$, quelle est la probabilité de $\\overline{A\\cup B}$ (ni $A$, ni $B$) ?", en: "If $P(A\\cup B) = 0.85$, find $P(\\overline{A\\cup B})$." },
                  answers: ["0.15", "3/20"],
                  hint: { fr: "$1 - 0{,}85$.", en: "$1 - 0.85$." },
                  solution: { fr: "$0{,}15$.", en: "$0.15$." }
                },
                {
                  question: { fr: "Dans un club de $40$ personnes : $25$ font du tennis, $20$ de la natation et $10$ les deux. Combien font au moins un des deux sports ?", en: "Club of $40$: $25$ play tennis, $20$ swim, $10$ do both. How many do at least one?" },
                  answers: ["35"],
                  hint: { fr: "$25 + 20 - 10$.", en: "$25 + 20 - 10$." },
                  solution: { fr: "$35$.", en: "$35$." }
                },
                {
                  question: { fr: "Même club ($40$ personnes, $35$ font au moins un sport) : probabilité qu'une personne ne fasse aucun des deux ? (fraction ou décimal)", en: "Same club ($40$ total, $35$ do at least one): probability of doing neither?" },
                  answers: ["0.125", "1/8", "5/40"],
                  hint: { fr: "$5/40$.", en: "$5/40$." },
                  solution: { fr: "$1/8 = 0{,}125$.", en: "$1/8$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "Jeu de $52$ cartes : probabilité d'un roi ? (fraction irréductible)", en: "$52$-card deck: probability of a king?" },
              answers: ["1/13"],
              hint: { fr: "$4/52$.", en: "$4/52$." },
              solution: { fr: "$1/13$.", en: "$1/13$." }
            },
            {
              question: { fr: "Deux pièces équilibrées : probabilité d'au moins un Pile ?", en: "Two fair coins: probability of at least one Heads?" },
              answers: ["0.75", "3/4"],
              hint: { fr: "$1 - 1/4$.", en: "$1 - 1/4$." },
              solution: { fr: "$0{,}75$.", en: "$0.75$." }
            },
            {
              question: { fr: "$P(A)=0{,}7$, $P(B)=0{,}4$, $P(A\\cap B)=0{,}25$. Calculer $P(A\\cup B)$.", en: "$P(A)=0.7, P(B)=0.4, P(A\\cap B)=0.25$. Find $P(A\\cup B)$." },
              answers: ["0.85", "17/20"],
              hint: { fr: "$0{,}7 + 0{,}4 - 0{,}25$.", en: "$0.7+0.4-0.25$." },
              solution: { fr: "$0{,}85$.", en: "$0.85$." }
            },
            {
              question: { fr: "Si $P(\\overline{A}) = 0{,}22$, que vaut $P(A)$ ?", en: "If $P(\\overline{A}) = 0.22$, find $P(A)$." },
              answers: ["0.78"],
              hint: { fr: "$1 - 0{,}22$.", en: "$1 - 0.22$." },
              solution: { fr: "$0{,}78$.", en: "$0.78$." }
            },
            {
              question: { fr: "Classe de $30$ : $18$ anglais, $15$ espagnol, $8$ les deux. Proba d'au moins une langue ?", en: "Class of $30$: $18$ English, $15$ Spanish, $8$ both. Prob of at least one?" },
              answers: ["5/6", "25/30"],
              hint: { fr: "$(18+15-8)/30$.", en: "$25/30$." },
              solution: { fr: "$5/6$.", en: "$5/6$." }
            }
          ]
        }
      ]
    }
  ]
};
