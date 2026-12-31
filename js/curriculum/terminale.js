// Programme officiel de Terminale Spécialité (Term Spé) — 10 exercices par partie de cours
window.CURRICULUM_TERMINALE = {
  id: "terminale",
  shortName: { fr: "Term Spé", en: "Term Spé" },
  name: { fr: "Terminale Spécialité", en: "Terminale Spécialité (12th Grade)" },
  themes: [
    {
      id: "term-analysis",
      name: { fr: "Analyse", en: "Analysis" },
      icon: "∫",
      chapters: [
        {
          id: "term-limites-suites",
          title: { fr: "Limites de suites et raisonnement par récurrence", en: "Sequence Limits & Mathematical Induction" },
          subtitle: { fr: "Convergence, suites géométriques et théorème des gendarmes", en: "Convergence, geometric limits & squeeze theorem" },
          sections: [
            {
              title: { fr: "1. Limite d'une suite et suites géométriques", en: "1. Sequence Limits & Geometric Convergence" },
              content: {
                fr: "Une suite $(u_n)$ **converge** vers $\\ell$ si ses termes se rapprochent arbitrairement de $\\ell$ quand $n \\to +\\infty$.\nSi $-1 < q < 1$, alors $\\lim q^n = 0$ ; si $q > 1$, alors $\\lim q^n = +\\infty$.",
                en: "A sequence $(u_n)$ **converges** to $\\ell$ if its terms approach $\\ell$ as $n \\to +\\infty$.\nIf $-1 < q < 1$, $\\lim q^n = 0$; if $q > 1$, $\\lim q^n = +\\infty$."
              },
              formula: "$$|q| < 1 \\implies \\lim_{n\\to+\\infty} q^n = 0 \\quad ; \\quad \\lim_{n\\to+\\infty} \\frac{a n + b}{c n + d} = \\frac{a}{c}$$",
              example: {
                fr: "$\\lim_{n\\to+\\infty} \\frac{3n + 1}{n + 5} = 3$.",
                en: "$\\lim_{n\\to+\\infty} \\frac{3n + 1}{n + 5} = 3$."
              },
              exercises: [
                {
                  question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\left(4 + 5 \\times (0{,}7)^n\\right)$.", en: "Compute $\\lim_{n\\to+\\infty} \\left(4 + 5 \\times (0.7)^n\\right)$." },
                  answers: ["4"],
                  hint: { fr: "$(0{,}7)^n \\to 0$.", en: "$(0.7)^n \\to 0$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\frac{6n - 5}{2n + 1}$.", en: "Compute $\\lim_{n\\to+\\infty} \\frac{6n - 5}{2n + 1}$." },
                  answers: ["3"],
                  hint: { fr: "$6/2$.", en: "$6/2$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "$u_{n+1} = 0{,}5 u_n + 4$ converge vers $\\ell$. Calculer $\\ell$.", en: "$u_{n+1} = 0.5 u_n + 4$ converges to $\\ell$. Find $\\ell$." },
                  answers: ["8"],
                  hint: { fr: "$\\ell = 0{,}5\\ell + 4$.", en: "$0.5\\ell = 4$." },
                  solution: { fr: "$8$.", en: "$8$." }
                },
                {
                  question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\frac{10n + 7}{5n - 2}$.", en: "Compute $\\lim_{n\\to+\\infty} \\frac{10n + 7}{5n - 2}$." },
                  answers: ["2"],
                  hint: { fr: "$10/5$.", en: "$10/5$." },
                  solution: { fr: "$2$.", en: "$2$." }
                },
                {
                  question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\left(9 - \\frac{3}{n}\\right)$.", en: "Compute $\\lim_{n\\to+\\infty} \\left(9 - \\frac{3}{n}\\right)$." },
                  answers: ["9"],
                  hint: { fr: "$3/n \\to 0$.", en: "$3/n \\to 0$." },
                  solution: { fr: "$9$.", en: "$9$." }
                },
                {
                  question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\frac{1}{n^2 + 4}$.", en: "Compute $\\lim_{n\\to+\\infty} \\frac{1}{n^2 + 4}$." },
                  answers: ["0"],
                  hint: { fr: "$n^2 + 4 \\to +\\infty$.", en: "$n^2 + 4 \\to +\\infty$." },
                  solution: { fr: "$0$.", en: "$0$." }
                },
                {
                  question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\left(-2 + 10 \\times (0{,}3)^n\\right)$.", en: "Compute $\\lim_{n\\to+\\infty} \\left(-2 + 10 \\times (0.3)^n\\right)$." },
                  answers: ["-2"],
                  hint: { fr: "$(0{,}3)^n \\to 0$.", en: "$(0.3)^n \\to 0$." },
                  solution: { fr: "$-2$.", en: "$-2$." }
                },
                {
                  question: { fr: "$u_{n+1} = 0{,}75 u_n + 5$ converge vers $\\ell$. Calculer $\\ell$.", en: "$u_{n+1} = 0.75 u_n + 5$ converges to $\\ell$. Find $\\ell$." },
                  answers: ["20"],
                  hint: { fr: "$0{,}25\\ell = 5$.", en: "$0.25\\ell = 5$." },
                  solution: { fr: "$20$.", en: "$20$." }
                },
                {
                  question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\frac{3n + 1}{6n + 5}$ (décimal ou fraction).", en: "Compute $\\lim_{n\\to+\\infty} \\frac{3n + 1}{6n + 5}$." },
                  answers: ["0.5", "1/2"],
                  hint: { fr: "$3/6$.", en: "$3/6$." },
                  solution: { fr: "$0{,}5$.", en: "$0.5$." }
                },
                {
                  question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\left(6 + (-0{,}5)^n\\right)$.", en: "Compute $\\lim_{n\\to+\\infty} \\left(6 + (-0.5)^n\\right)$." },
                  answers: ["6"],
                  hint: { fr: "$|-0{,}5| < 1 \\implies (-0{,}5)^n \\to 0$.", en: "$(-0.5)^n \\to 0$." },
                  solution: { fr: "$6$.", en: "$6$." }
                }
              ]
            },
            {
              title: { fr: "2. Récurrence et théorème des gendarmes", en: "2. Induction & Squeeze Theorem" },
              content: {
                fr: "Le **raisonnement par récurrence** comporte 3 étapes : Initialisation, Hérédité, Conclusion.\n**Théorème des gendarmes** : si $v_n \\le u_n \\le w_n$ et $\\lim v_n = \\lim w_n = \\ell$, alors $\\lim u_n = \\ell$.",
                en: "**Induction** has 3 steps: Base case, Inductive step, Conclusion.\n**Squeeze Theorem**: if $v_n \\le u_n \\le w_n$ and $\\lim v_n = \\lim w_n = \\ell$, then $\\lim u_n = \\ell$."
              },
              formula: "$$v_n \\le u_n \\le w_n \\text{ et } \\lim v_n = \\lim w_n = \\ell \\implies \\lim u_n = \\ell$$",
              example: {
                fr: "$-\\frac{1}{n} \\le \\frac{\\sin(n)}{n} \\le \\frac{1}{n} \\implies \\lim \\frac{\\sin(n)}{n} = 0$.",
                en: "$-\\frac{1}{n} \\le \\frac{\\sin(n)}{n} \\le \\frac{1}{n} \\implies \\lim \\frac{\\sin(n)}{n} = 0$."
              },
              exercises: [
                {
                  question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\left(7 + \\frac{(-1)^n}{n}\\right)$.", en: "Compute $\\lim_{n\\to+\\infty} \\left(7 + \\frac{(-1)^n}{n}\\right)$." },
                  answers: ["7"],
                  hint: { fr: "$\\frac{(-1)^n}{n} \\to 0$.", en: "$\\frac{(-1)^n}{n} \\to 0$." },
                  solution: { fr: "$7$.", en: "$7$." }
                },
                {
                  question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\frac{5n^2 + 3n}{n^2 + 1}$.", en: "Compute $\\lim_{n\\to+\\infty} \\frac{5n^2 + 3n}{n^2 + 1}$." },
                  answers: ["5"],
                  hint: { fr: "Termes dominants en $n^2$.", en: "Leading $n^2$ terms." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "Limite de $\\sum_{k=0}^{n} \\left(\\frac{1}{2}\\right)^k$ quand $n \\to +\\infty$ ?", en: "Compute $\\lim_{n\\to+\\infty} \\sum_{k=0}^{n} \\left(\\frac{1}{2}\\right)^k$." },
                  answers: ["2"],
                  hint: { fr: "$\\frac{1}{1 - 1/2}$.", en: "$\\frac{1}{1 - 1/2}$." },
                  solution: { fr: "$2$.", en: "$2$." }
                },
                {
                  question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\frac{\\cos(n)}{n^2 + 1}$.", en: "Compute $\\lim_{n\\to+\\infty} \\frac{\\cos(n)}{n^2 + 1}$." },
                  answers: ["0"],
                  hint: { fr: "$-1 \\le \\cos(n) \\le 1$.", en: "$-1 \\le \\cos(n) \\le 1$." },
                  solution: { fr: "$0$.", en: "$0$." }
                },
                {
                  question: { fr: "Si $3 - \\frac{1}{n} \\le u_n \\le 3 + \\frac{2}{n}$, quelle est $\\lim_{n\\to+\\infty} u_n$ ?", en: "If $3 - \\frac{1}{n} \\le u_n \\le 3 + \\frac{2}{n}$, find $\\lim u_n$." },
                  answers: ["3"],
                  hint: { fr: "Les deux bornes tendent vers $3$.", en: "Both bounds tend to $3$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\frac{4n^2 - n + 2}{2n^2 + 5}$.", en: "Compute $\\lim_{n\\to+\\infty} \\frac{4n^2 - n + 2}{2n^2 + 5}$." },
                  answers: ["2"],
                  hint: { fr: "$4/2$.", en: "$4/2$." },
                  solution: { fr: "$2$.", en: "$2$." }
                },
                {
                  question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\frac{8n + \\sin(n)}{2n}$.", en: "Compute $\\lim_{n\\to+\\infty} \\frac{8n + \\sin(n)}{2n}$." },
                  answers: ["4"],
                  hint: { fr: "$4 + \\frac{\\sin(n)}{2n}$.", en: "$4 + \\frac{\\sin(n)}{2n}$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Calculer $\\sum_{k=0}^{+\\infty} \\left(\\frac{1}{4}\\right)^k$ (fraction).", en: "Compute $\\sum_{k=0}^{+\\infty} (1/4)^k$ (fraction)." },
                  answers: ["4/3"],
                  hint: { fr: "$\\frac{1}{1 - 1/4} = \\frac{1}{3/4}$.", en: "$1/(3/4)$." },
                  solution: { fr: "$4/3$.", en: "$4/3$." }
                },
                {
                  question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\frac{3n + 1}{n^2 + 1}$.", en: "Compute $\\lim_{n\\to+\\infty} \\frac{3n + 1}{n^2 + 1}$." },
                  answers: ["0"],
                  hint: { fr: "Le degré du dénominateur est supérieur.", en: "Denominator degree is higher." },
                  solution: { fr: "$0$.", en: "$0$." }
                },
                {
                  question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\frac{12n^3 + n}{3n^3 - 4}$.", en: "Compute $\\lim_{n\\to+\\infty} \\frac{12n^3 + n}{3n^3 - 4}$." },
                  answers: ["4"],
                  hint: { fr: "$12/3$.", en: "$12/3$." },
                  solution: { fr: "$4$.", en: "$4$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\frac{8n + 3}{4n - 7}$.", en: "Compute $\\lim_{n\\to+\\infty} \\frac{8n + 3}{4n - 7}$." },
              answers: ["2"],
              hint: { fr: "$8/4$.", en: "$8/4$." },
              solution: { fr: "$2$.", en: "$2$." }
            },
            {
              question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\left(10 - 3\\cdot (0{,}4)^n\\right)$.", en: "Compute $\\lim_{n\\to+\\infty} (10 - 3(0.4)^n)$." },
              answers: ["10"],
              hint: { fr: "$(0{,}4)^n \\to 0$.", en: "$(0.4)^n \\to 0$." },
              solution: { fr: "$10$.", en: "$10$." }
            },
            {
              question: { fr: "$u_{n+1} = 0{,}8 u_n + 6$ converge vers $\\ell$. Trouver $\\ell$.", en: "$u_{n+1} = 0.8 u_n + 6$ converges to $\\ell$. Find $\\ell$." },
              answers: ["30"],
              hint: { fr: "$0{,}2\\ell = 6$.", en: "$0.2\\ell = 6$." },
              solution: { fr: "$30$.", en: "$30$." }
            },
            {
              question: { fr: "Calculer $\\lim_{n\\to+\\infty} \\frac{2\\cos(n) + 9n}{3n + 1}$.", en: "Compute $\\lim_{n\\to+\\infty} \\frac{2\\cos(n) + 9n}{3n + 1}$." },
              answers: ["3"],
              hint: { fr: "$9/3$.", en: "$9/3$." },
              solution: { fr: "$3$.", en: "$3$." }
            },
            {
              question: { fr: "Somme infinie $\\sum_{k=0}^{+\\infty} \\left(\\frac{1}{3}\\right)^k$ ?", en: "Infinite sum $\\sum_{k=0}^{+\\infty} (1/3)^k$?" },
              answers: ["1.5", "3/2"],
              hint: { fr: "$\\frac{1}{1-1/3}$.", en: "$3/2$." },
              solution: { fr: "$1{,}5$.", en: "$1.5$." }
            }
          ]
        },
        {
          id: "term-logarithme",
          title: { fr: "Fonction logarithme népérien (ln)", en: "Natural Logarithm Function (ln)" },
          subtitle: { fr: "Réciproque de exp, propriétés algébriques, dérivée et croissances comparées", en: "Inverse of exp, log laws, derivative & growth rates" },
          sections: [
            {
              title: { fr: "1. Définition et propriétés algébriques de $\\ln$", en: "1. Definition & Algebraic Laws of $\\ln$" },
              content: {
                fr: "$y = e^x \\iff x = \\ln(y)$ sur $]0;+\\infty[$. Le logarithme transforme produits en sommes : $\\ln(ab) = \\ln a + \\ln b$.",
                en: "$y = e^x \\iff x = \\ln(y)$ on $(0,+\\infty)$. It converts products into sums: $\\ln(ab) = \\ln a + \\ln b$."
              },
              formula: "$$\\ln(1) = 0 \\; ; \\; \\ln(e) = 1 \\; ; \\; \\ln(ab) = \\ln a + \\ln b \\; ; \\; \\ln(a^n) = n\\ln a$$",
              example: {
                fr: "$\\ln(e^5) = 5$ et $\\ln(8) = 3\\ln(2)$.",
                en: "$\\ln(e^5) = 5$ and $\\ln(8) = 3\\ln(2)$."
              },
              exercises: [
                {
                  question: { fr: "Calculer $\\ln(e^7) - \\ln(e^2)$.", en: "Compute $\\ln(e^7) - \\ln(e^2)$." },
                  answers: ["5"],
                  hint: { fr: "$7 - 2$.", en: "$7 - 2$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "Résoudre $\\ln(2x - 3) = 0$. Donner $x$.", en: "Solve $\\ln(2x - 3) = 0$." },
                  answers: ["2"],
                  hint: { fr: "$2x - 3 = 1$.", en: "$2x - 3 = 1$." },
                  solution: { fr: "$2$.", en: "$2$." }
                },
                {
                  question: { fr: "Si $\\ln(16) = k \\ln(2)$, trouver $k$.", en: "If $\\ln(16) = k\\ln(2)$, find $k$." },
                  answers: ["4"],
                  hint: { fr: "$16 = 2^4$.", en: "$16 = 2^4$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Calculer $\\ln(1) + \\ln(e^4)$.", en: "Compute $\\ln(1) + \\ln(e^4)$." },
                  answers: ["4"],
                  hint: { fr: "$0 + 4$.", en: "$0 + 4$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Calculer $\\ln\\left(\\frac{1}{e^3}\\right)$.", en: "Compute $\\ln(1/e^3)$." },
                  answers: ["-3"],
                  hint: { fr: "$\\ln(e^{-3})$.", en: "$-3$." },
                  solution: { fr: "$-3$.", en: "$-3$." }
                },
                {
                  question: { fr: "Calculer $e^{\\ln(9)}$.", en: "Compute $e^{\\ln(9)}$." },
                  answers: ["9"],
                  hint: { fr: "$e^{\\ln(x)} = x$.", en: "$e^{\\ln(x)} = x$." },
                  solution: { fr: "$9$.", en: "$9$." }
                },
                {
                  question: { fr: "Si $\\ln(27) = k \\ln(3)$, trouver $k$.", en: "If $\\ln(27) = k\\ln(3)$, find $k$." },
                  answers: ["3"],
                  hint: { fr: "$27 = 3^3$.", en: "$27 = 3^3$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "Résoudre $\\ln(3x - 5) = \\ln(7)$. Donner $x$.", en: "Solve $\\ln(3x - 5) = \\ln(7)$." },
                  answers: ["4"],
                  hint: { fr: "$3x - 5 = 7$.", en: "$3x = 12$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Calculer $\\ln(\\sqrt{e})$ (décimal ou fraction).", en: "Compute $\\ln(\\sqrt{e})$." },
                  answers: ["0.5", "1/2"],
                  hint: { fr: "$\\sqrt{e} = e^{1/2}$.", en: "$\\frac{1}{2}\\ln(e)$." },
                  solution: { fr: "$0{,}5$.", en: "$0.5$." }
                },
                {
                  question: { fr: "Calculer $e^{2\\ln(3)}$.", en: "Compute $e^{2\\ln(3)}$." },
                  answers: ["9"],
                  hint: { fr: "$2\\ln(3) = \\ln(3^2) = \\ln(9)$.", en: "$e^{\\ln(9)}$." },
                  solution: { fr: "$9$.", en: "$9$." }
                }
              ]
            },
            {
              title: { fr: "2. Dérivation de $\\ln(u)$ et croissances comparées", en: "2. Derivative of $\\ln(u)$ & Growth Rates" },
              content: {
                fr: "Pour $u > 0$, $(\\ln u)' = \\frac{u'}{u}$. Croissances comparées : $\\lim_{x\\to+\\infty} \\frac{\\ln x}{x} = 0$.",
                en: "For $u > 0$, $(\\ln u)' = \\frac{u'}{u}$. Growth rates: $\\lim_{x\\to+\\infty} \\frac{\\ln x}{x} = 0$."
              },
              formula: "$$(\\ln u)' = \\frac{u'}{u} \\quad ; \\quad \\lim_{x\\to+\\infty} \\frac{\\ln x}{x} = 0 \\quad ; \\quad \\lim_{x\\to+\\infty} \\frac{e^x}{x} = +\\infty$$",
              example: {
                fr: "Pour $f(x) = \\ln(x^2 + 1)$, $f'(x) = \\frac{2x}{x^2 + 1}$.",
                en: "For $f(x) = \\ln(x^2+1)$, $f'(x) = \\frac{2x}{x^2+1}$."
              },
              exercises: [
                {
                  question: { fr: "$f(x) = \\ln(3x + 1)$. Calculer $f'(0)$.", en: "$f(x) = \\ln(3x + 1)$. Compute $f'(0)$." },
                  answers: ["3"],
                  hint: { fr: "$\\frac{3}{3x+1}$.", en: "$3/1$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "Calculer $\\lim_{x\\to+\\infty} \\left(5 + \\frac{\\ln x}{x}\\right)$.", en: "Compute $\\lim_{x\\to+\\infty} (5 + \\frac{\\ln x}{x})$." },
                  answers: ["5"],
                  hint: { fr: "$\\frac{\\ln x}{x} \\to 0$.", en: "$5 + 0$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "$g(x) = x - \\ln(x)$. En quel $x > 0$ a-t-on $g'(x) = 0$ ?", en: "$g(x) = x - \\ln(x)$. Where is $g'(x) = 0$?" },
                  answers: ["1"],
                  hint: { fr: "$1 - 1/x = 0$.", en: "$1 - 1/x = 0$." },
                  solution: { fr: "$1$.", en: "$1$." }
                },
                {
                  question: { fr: "$f(x) = \\ln(x)$. Calculer $f'(2)$.", en: "$f(x) = \\ln(x)$. Compute $f'(2)$." },
                  answers: ["0.5", "1/2"],
                  hint: { fr: "$1/2$.", en: "$1/2$." },
                  solution: { fr: "$0{,}5$.", en: "$0.5$." }
                },
                {
                  question: { fr: "$f(x) = 4\\ln(x) - x$. En quel $x > 0$ a-t-on $f'(x) = 0$ ?", en: "$f(x) = 4\\ln(x) - x$. Where is $f'(x) = 0$?" },
                  answers: ["4"],
                  hint: { fr: "$4/x - 1 = 0$.", en: "$4/x = 1$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "$f(x) = \\ln(2x + 5)$. Calculer $f'(0)$.", en: "$f(x) = \\ln(2x + 5)$. Compute $f'(0)$." },
                  answers: ["0.4", "2/5"],
                  hint: { fr: "$\\frac{2}{2(0)+5}$.", en: "$2/5$." },
                  solution: { fr: "$0{,}4$.", en: "$0.4$." }
                },
                {
                  question: { fr: "Calculer $\\lim_{x\\to+\\infty} \\frac{\\ln(x)}{x^2}$.", en: "Compute $\\lim_{x\\to+\\infty} \\frac{\\ln x}{x^2}$." },
                  answers: ["0"],
                  hint: { fr: "$x^2$ l'emporte sur $\\ln(x)$.", en: "$x^2$ dominates $\\ln x$." },
                  solution: { fr: "$0$.", en: "$0$." }
                },
                {
                  question: { fr: "$f(x) = \\ln(x^2 + 4)$. Calculer $f'(2)$.", en: "$f(x) = \\ln(x^2 + 4)$. Compute $f'(2)$." },
                  answers: ["0.5", "1/2"],
                  hint: { fr: "$\\frac{2(2)}{4+4} = \\frac{4}{8}$.", en: "$4/8$." },
                  solution: { fr: "$0{,}5$.", en: "$0.5$." }
                },
                {
                  question: { fr: "$f(x) = x\\ln(x) - x$. Calculer $f'(e)$.", en: "$f(x) = x\\ln(x) - x$. Compute $f'(e)$." },
                  answers: ["1"],
                  hint: { fr: "$f'(x) = \\ln(x) + 1 - 1 = \\ln(x)$.", en: "$f'(x) = \\ln(x)$." },
                  solution: { fr: "$\\ln(e) = 1$.", en: "$1$." }
                },
                {
                  question: { fr: "Calculer $\\lim_{x\\to+\\infty} \\frac{x}{e^x}$.", en: "Compute $\\lim_{x\\to+\\infty} \\frac{x}{e^x}$." },
                  answers: ["0"],
                  hint: { fr: "$e^x$ l'emporte sur $x$.", en: "$e^x$ dominates $x$." },
                  solution: { fr: "$0$.", en: "$0$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "Simplifier $\\ln(e^3) + \\ln(1/e)$.", en: "Simplify $\\ln(e^3) + \\ln(1/e)$." },
              answers: ["2"],
              hint: { fr: "$3 - 1$.", en: "$3 - 1$." },
              solution: { fr: "$2$.", en: "$2$." }
            },
            {
              question: { fr: "Résoudre $\\ln(x + 4) = \\ln(10)$. Donner $x$.", en: "Solve $\\ln(x + 4) = \\ln(10)$." },
              answers: ["6"],
              hint: { fr: "$x + 4 = 10$.", en: "$6$." },
              solution: { fr: "$6$.", en: "$6$." }
            },
            {
              question: { fr: "$f(x) = \\ln(x^2 + 3)$. Calculer $f'(1)$.", en: "$f(x) = \\ln(x^2 + 3)$. Compute $f'(1)$." },
              answers: ["0.5", "1/2"],
              hint: { fr: "$2/4$.", en: "$1/2$." },
              solution: { fr: "$0{,}5$.", en: "$0.5$." }
            },
            {
              question: { fr: "Calculer $\\lim_{x\\to 0^+} x\\ln(x)$.", en: "Compute $\\lim_{x\\to 0^+} x\\ln(x)$." },
              answers: ["0"],
              hint: { fr: "Croissance comparée en $0^+$.", en: "$0$." },
              solution: { fr: "$0$.", en: "$0$." }
            },
            {
              question: { fr: "Si $\\ln(x) = \\ln(3) + \\ln(5)$, trouver $x$.", en: "If $\\ln(x) = \\ln(3) + \\ln(5)$, find $x$." },
              answers: ["15"],
              hint: { fr: "$3 \\times 5$.", en: "$15$." },
              solution: { fr: "$15$.", en: "$15$." }
            }
          ]
        },
        {
          id: "term-integrales",
          title: { fr: "Calcul intégral et aires sous la courbe", en: "Definite Integrals & Areas Under Curves" },
          subtitle: { fr: "Intégrale d'une fonction continue, IPP, relation de Chasles et valeur moyenne", en: "Definite integrals, IBP, Chasles relation & average value" },
          sections: [
            {
              title: { fr: "1. Primitives et calcul intégral", en: "1. Antiderivatives & Definite Integrals" },
              content: {
                fr: "$F$ est une primitive de $f$ si $F' = f$. Théorème fondamental : $\\int_a^b f(x)\\,dx = F(b) - F(a)$.",
                en: "$F$ is an antiderivative of $f$ if $F' = f$. Fundamental Theorem: $\\int_a^b f(x)\\,dx = F(b) - F(a)$."
              },
              formula: "$$\\int_a^b f(x)\\,dx = \\big[F(x)\\big]_a^b = F(b) - F(a)$$",
              example: {
                fr: "$\\int_0^2 3x^2\\,dx = [x^3]_0^2 = 8$.",
                en: "$\\int_0^2 3x^2\\,dx = [x^3]_0^2 = 8$."
              },
              exercises: [
                {
                  question: { fr: "Calculer $\\int_0^3 2x\\,dx$.", en: "Compute $\\int_0^3 2x\\,dx$." },
                  answers: ["9"],
                  hint: { fr: "$[x^2]_0^3$.", en: "$9$." },
                  solution: { fr: "$9$.", en: "$9$." }
                },
                {
                  question: { fr: "Calculer $\\int_1^2 3x^2\\,dx$.", en: "Compute $\\int_1^2 3x^2\\,dx$." },
                  answers: ["7"],
                  hint: { fr: "$8 - 1$.", en: "$7$." },
                  solution: { fr: "$7$.", en: "$7$." }
                },
                {
                  question: { fr: "Calculer $\\int_1^e \\frac{1}{x}\\,dx$.", en: "Compute $\\int_1^e \\frac{1}{x}\\,dx$." },
                  answers: ["1"],
                  hint: { fr: "$\\ln(e) - \\ln(1)$.", en: "$1$." },
                  solution: { fr: "$1$.", en: "$1$." }
                },
                {
                  question: { fr: "Calculer $\\int_0^4 5\\,dx$.", en: "Compute $\\int_0^4 5\\,dx$." },
                  answers: ["20"],
                  hint: { fr: "$5 \\times (4 - 0)$.", en: "$20$." },
                  solution: { fr: "$20$.", en: "$20$." }
                },
                {
                  question: { fr: "Calculer $\\int_0^2 4x^3\\,dx$.", en: "Compute $\\int_0^2 4x^3\\,dx$." },
                  answers: ["16"],
                  hint: { fr: "$[x^4]_0^2 = 2^4$.", en: "$16$." },
                  solution: { fr: "$16$.", en: "$16$." }
                },
                {
                  question: { fr: "Calculer $\\int_1^3 2x\\,dx$.", en: "Compute $\\int_1^3 2x\\,dx$." },
                  answers: ["8"],
                  hint: { fr: "$3^2 - 1^2$.", en: "$9 - 1$." },
                  solution: { fr: "$8$.", en: "$8$." }
                },
                {
                  question: { fr: "Calculer $\\int_0^{\\ln 5} e^x\\,dx$.", en: "Compute $\\int_0^{\\ln 5} e^x\\,dx$." },
                  answers: ["4"],
                  hint: { fr: "$5 - 1$.", en: "$5 - 1$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Calculer $\\int_1^4 \\frac{1}{2\\sqrt{x}}\\,dx$.", en: "Compute $\\int_1^4 \\frac{1}{2\\sqrt{x}}\\,dx$." },
                  answers: ["1"],
                  hint: { fr: "Primitive : $\\sqrt{x}$, donc $\\sqrt{4} - \\sqrt{1}$.", en: "$2 - 1$." },
                  solution: { fr: "$1$.", en: "$1$." }
                },
                {
                  question: { fr: "Calculer $\\int_0^1 (3x^2 + 2x)\\,dx$.", en: "Compute $\\int_0^1 (3x^2 + 2x)\\,dx$." },
                  answers: ["2"],
                  hint: { fr: "$[x^3 + x^2]_0^1$.", en: "$1 + 1$." },
                  solution: { fr: "$2$.", en: "$2$." }
                },
                {
                  question: { fr: "Calculer $\\int_0^{\\pi} \\sin(x)\\,dx$.", en: "Compute $\\int_0^{\\pi} \\sin(x)\\,dx$." },
                  answers: ["2"],
                  hint: { fr: "$[-\\cos(x)]_0^{\\pi} = -(-1) - (-1)$.", en: "$1 + 1$." },
                  solution: { fr: "$2$.", en: "$2$." }
                }
              ]
            },
            {
              title: { fr: "2. Équations différentielles $y' = ay + b$", en: "2. First-Order Linear ODEs $y' = ay + b$" },
              content: {
                fr: "Les solutions de $y' = ay + b$ ($a \\neq 0$) sont $y(x) = C e^{ax} - \\frac{b}{a}$. Une condition initiale détermine $C$.",
                en: "Solutions of $y' = ay + b$ ($a \\neq 0$) are $y(x) = C e^{ax} - \\frac{b}{a}$. An initial condition fixes $C$."
              },
              formula: "$$y' = ay + b \\iff y(x) = C e^{ax} - \\frac{b}{a} \\quad (C \\in \\mathbb{R})$$",
              example: {
                fr: "$y' = 2y - 6 \\iff y(x) = C e^{2x} + 3$.",
                en: "$y' = 2y - 6 \\iff y(x) = C e^{2x} + 3$."
              },
              exercises: [
                {
                  question: { fr: "Solution constante de $y' = 3y - 12$ ?", en: "Constant solution of $y' = 3y - 12$?" },
                  answers: ["4"],
                  hint: { fr: "$3y = 12$.", en: "$4$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Solution de $y' = 2y$ avec $y(0) = 5$ : que vaut $C$ dans $C e^{2x}$ ?", en: "For $y' = 2y$ with $y(0) = 5$, what is $C$?" },
                  answers: ["5"],
                  hint: { fr: "$C e^0 = 5$.", en: "$5$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "Valeur moyenne de $f(x) = 2x$ sur $[0 ; 4]$ ?", en: "Average value of $f(x) = 2x$ on $[0 ; 4]$?" },
                  answers: ["4"],
                  hint: { fr: "$\\frac{1}{4}[x^2]_0^4$.", en: "$16/4$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Solution constante de $y' = 5y + 15$ ?", en: "Constant solution of $y' = 5y + 15$?" },
                  answers: ["-3"],
                  hint: { fr: "$5y + 15 = 0$.", en: "$-3$." },
                  solution: { fr: "$-3$.", en: "$-3$." }
                },
                {
                  question: { fr: "Si $y(x) = C e^{3x} + 2$ vérifie $y(0) = 9$, trouver $C$.", en: "If $y(x) = C e^{3x} + 2$ with $y(0) = 9$, find $C$." },
                  answers: ["7"],
                  hint: { fr: "$C + 2 = 9$.", en: "$7$." },
                  solution: { fr: "$7$.", en: "$7$." }
                },
                {
                  question: { fr: "Si $y' = -0{,}5y + 4$, quelle est la limite de $y(x)$ quand $x \\to +\\infty$ ?", en: "For $y' = -0.5y + 4$, what is $\\lim_{x\\to+\\infty} y(x)$?" },
                  answers: ["8"],
                  hint: { fr: "$y(x) = C e^{-0{,}5x} + 8$ et $e^{-0{,}5x} \\to 0$.", en: "$-b/a = 8$." },
                  solution: { fr: "$8$.", en: "$8$." }
                },
                {
                  question: { fr: "Solution constante de $y' + 4y = 20$ ?", en: "Constant solution of $y' + 4y = 20$?" },
                  answers: ["5"],
                  hint: { fr: "$4y = 20$.", en: "$5$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "Si $y' = 4y$ et $y(0) = 3$, que vaut $y'(0)$ ?", en: "If $y' = 4y$ and $y(0) = 3$, what is $y'(0)$?" },
                  answers: ["12"],
                  hint: { fr: "$y'(0) = 4 y(0)$.", en: "$4(3)$." },
                  solution: { fr: "$12$.", en: "$12$." }
                },
                {
                  question: { fr: "Valeur moyenne de $f(x) = 3x^2$ sur $[0 ; 2]$ ?", en: "Average value of $f(x) = 3x^2$ on $[0 ; 2]$?" },
                  answers: ["4"],
                  hint: { fr: "$\\frac{1}{2}[x^3]_0^2 = 8/2$.", en: "$8/2$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Si $y(x) = C e^{-2x} - 5$ vérifie $y(0) = 1$, trouver $C$.", en: "If $y(x) = C e^{-2x} - 5$ with $y(0) = 1$, find $C$." },
                  answers: ["6"],
                  hint: { fr: "$C - 5 = 1$.", en: "$6$." },
                  solution: { fr: "$6$.", en: "$6$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "Calculer $\\int_0^2 (2x + 1)\\,dx$.", en: "Compute $\\int_0^2 (2x + 1)\\,dx$." },
              answers: ["6"],
              hint: { fr: "$[x^2 + x]_0^2$.", en: "$6$." },
              solution: { fr: "$6$.", en: "$6$." }
            },
            {
              question: { fr: "Calculer $\\int_0^{\\ln 3} e^x\\,dx$.", en: "Compute $\\int_0^{\\ln 3} e^x\\,dx$." },
              answers: ["2"],
              hint: { fr: "$3 - 1$.", en: "$2$." },
              solution: { fr: "$2$.", en: "$2$." }
            },
            {
              question: { fr: "Solution constante de $y' = -2y + 10$ ?", en: "Constant solution of $y' = -2y + 10$?" },
              answers: ["5"],
              hint: { fr: "$10/2$.", en: "$5$." },
              solution: { fr: "$5$.", en: "$5$." }
            },
            {
              question: { fr: "$y(x) = C e^{-x} + 4$ avec $y(0) = 10$. Trouver $C$.", en: "$y(x) = C e^{-x} + 4$, $y(0) = 10$. Find $C$." },
              answers: ["6"],
              hint: { fr: "$C + 4 = 10$.", en: "$6$." },
              solution: { fr: "$6$.", en: "$6$." }
            },
            {
              question: { fr: "Calculer $\\int_{-2}^{2} x^3\\,dx$.", en: "Compute $\\int_{-2}^{2} x^3\\,dx$." },
              answers: ["0"],
              hint: { fr: "Fonction impaire.", en: "Odd function." },
              solution: { fr: "$0$.", en: "$0$." }
            }
          ]
        }
      ]
    },
    {
      id: "term-algebra-geo",
      name: { fr: "Combinatoire & Géométrie 3D", en: "Combinatorics & 3D Geometry" },
      icon: "🧊",
      chapters: [
        {
          id: "term-combinatoire",
          title: { fr: "Combinatoire et dénombrement", en: "Combinatorics & Counting" },
          subtitle: { fr: "Permutations, factorielles et coefficients binomiaux $\\binom{n}{k}$", en: "Permutations, factorials & binomial coefficients" },
          sections: [
            {
              title: { fr: "1. Factorielle et combinaisons $\\binom{n}{k}$", en: "1. Factorials & Combinations $\\binom{n}{k}$" },
              content: {
                fr: "Permutations : $n!$. Combinaisons sans ordre : $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$. Nombre de parties d'un ensemble à $n$ éléments : $2^n$.",
                en: "Permutations: $n!$. Unordered subsets: $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$. Total subsets of an $n$-set: $2^n$."
              },
              formula: "$$\\binom{n}{k} = \\frac{n!}{k!(n-k)!} \\quad ; \\quad \\binom{n}{k} + \\binom{n}{k+1} = \\binom{n+1}{k+1}$$",
              example: {
                fr: "$\\binom{5}{2} = 10$.",
                en: "$\\binom{5}{2} = 10$."
              },
              exercises: [
                {
                  question: { fr: "Calculer $5!$.", en: "Compute $5!$." },
                  answers: ["120"],
                  hint: { fr: "$5\\times 4\\times 3\\times 2\\times 1$.", en: "$120$." },
                  solution: { fr: "$120$.", en: "$120$." }
                },
                {
                  question: { fr: "Calculer $\\binom{6}{2}$.", en: "Compute $\\binom{6}{2}$." },
                  answers: ["15"],
                  hint: { fr: "$30/2$.", en: "$15$." },
                  solution: { fr: "$15$.", en: "$15$." }
                },
                {
                  question: { fr: "Nombre de parties d'un ensemble à $4$ éléments ?", en: "Number of subsets of a $4$-element set?" },
                  answers: ["16"],
                  hint: { fr: "$2^4$.", en: "$16$." },
                  solution: { fr: "$16$.", en: "$16$." }
                },
                {
                  question: { fr: "Calculer $4!$.", en: "Compute $4!$." },
                  answers: ["24"],
                  hint: { fr: "$4\\times 3\\times 2\\times 1$.", en: "$24$." },
                  solution: { fr: "$24$.", en: "$24$." }
                },
                {
                  question: { fr: "Calculer $\\binom{5}{3}$.", en: "Compute $\\binom{5}{3}$." },
                  answers: ["10"],
                  hint: { fr: "$\\binom{5}{2} = 10$.", en: "$10$." },
                  solution: { fr: "$10$.", en: "$10$." }
                },
                {
                  question: { fr: "Calculer $\\binom{9}{1}$.", en: "Compute $\\binom{9}{1}$." },
                  answers: ["9"],
                  hint: { fr: "$\\binom{n}{1} = n$.", en: "$9$." },
                  solution: { fr: "$9$.", en: "$9$." }
                },
                {
                  question: { fr: "Calculer $\\binom{7}{0}$.", en: "Compute $\\binom{7}{0}$." },
                  answers: ["1"],
                  hint: { fr: "$\\binom{n}{0} = 1$.", en: "$1$." },
                  solution: { fr: "$1$.", en: "$1$." }
                },
                {
                  question: { fr: "Calculer $\\frac{7!}{5!}$.", en: "Compute $\\frac{7!}{5!}$." },
                  answers: ["42"],
                  hint: { fr: "$7 \\times 6$.", en: "$42$." },
                  solution: { fr: "$42$.", en: "$42$." }
                },
                {
                  question: { fr: "Combien de paires (sans ordre) peut-on choisir parmi $8$ joueurs ?", en: "How many unordered pairs can be chosen from $8$ players?" },
                  answers: ["28"],
                  hint: { fr: "$\\binom{8}{2} = 8\\times 7 / 2$.", en: "$28$." },
                  solution: { fr: "$28$.", en: "$28$." }
                },
                {
                  question: { fr: "Calculer $\\binom{6}{3}$.", en: "Compute $\\binom{6}{3}$." },
                  answers: ["20"],
                  hint: { fr: "$\\frac{6\\times 5\\times 4}{6}$.", en: "$20$." },
                  solution: { fr: "$20$.", en: "$20$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "Calculer $\\binom{7}{3}$.", en: "Compute $\\binom{7}{3}$." },
              answers: ["35"],
              hint: { fr: "$35$.", en: "$35$." },
              solution: { fr: "$35$.", en: "$35$." }
            },
            {
              question: { fr: "Anagrammes du mot MATH ?", en: "Permutations of MATH?" },
              answers: ["24"],
              hint: { fr: "$4!$.", en: "$4!$." },
              solution: { fr: "$24$.", en: "$24$." }
            },
            {
              question: { fr: "Calculer $\\binom{8}{6}$.", en: "Compute $\\binom{8}{6}$." },
              answers: ["28"],
              hint: { fr: "$\\binom{8}{2}$.", en: "$28$." },
              solution: { fr: "$28$.", en: "$28$." }
            },
            {
              question: { fr: "Codes à 3 chiffres (0–9, répétitions permises) ?", en: "3-digit codes (0–9, repeats allowed)?" },
              answers: ["1000"],
              hint: { fr: "$10^3$.", en: "$1000$." },
              solution: { fr: "$1000$.", en: "$1000$." }
            },
            {
              question: { fr: "Calculer $\\sum_{k=0}^{5} \\binom{5}{k}$.", en: "Compute $\\sum_{k=0}^{5} \\binom{5}{k}$." },
              answers: ["32"],
              hint: { fr: "$2^5$.", en: "$32$." },
              solution: { fr: "$32$.", en: "$32$." }
            }
          ]
        },
        {
          id: "term-geometrie-espace",
          title: { fr: "Géométrie dans l'espace : droites et plans", en: "3D Geometry: Vectors, Lines & Planes" },
          subtitle: { fr: "Produit scalaire 3D, vecteur normal et équation cartésienne de plan", en: "3D dot product, normal vectors & plane equations" },
          sections: [
            {
              title: { fr: "1. Produit scalaire 3D et équation d'un plan", en: "1. 3D Dot Product & Plane Equation" },
              content: {
                fr: "En repère orthonormé 3D, $\\vec{u}\\cdot\\vec{v} = xx' + yy' + zz'$. Un plan de vecteur normal $\\vec{n}(a;b;c)$ a pour équation $ax + by + cz + d = 0$.",
                en: "In 3D, $\\vec{u}\\cdot\\vec{v} = xx' + yy' + zz'$. A plane with normal $\\vec{n}(a;b;c)$ has equation $ax + by + cz + d = 0$."
              },
              formula: "$$\\mathcal{P} : ax + by + cz + d = 0 \\iff \\vec{n}(a;b;c) \\perp \\mathcal{P}$$",
              example: {
                fr: "Plan de normal $(1;2;-1)$ passant par $(1;0;2)$ : $x + 2y - z + 1 = 0$.",
                en: "Plane with normal $(1;2;-1)$ through $(1;0;2)$: $x + 2y - z + 1 = 0$."
              },
              exercises: [
                {
                  question: { fr: "Calculer $\\vec{u}\\cdot\\vec{v}$ pour $\\vec{u}(1;-2;3)$ et $\\vec{v}(4;1;2)$.", en: "Dot product of $\\vec{u}(1;-2;3)$ and $\\vec{v}(4;1;2)$?" },
                  answers: ["8"],
                  hint: { fr: "$4 - 2 + 6$.", en: "$8$." },
                  solution: { fr: "$8$.", en: "$8$." }
                },
                {
                  question: { fr: "Le plan $2x - y + 3z + d = 0$ passe par $A(1;4;2)$. Trouver $d$.", en: "Plane $2x - y + 3z + d = 0$ passes through $A(1;4;2)$. Find $d$." },
                  answers: ["-4"],
                  hint: { fr: "$2 - 4 + 6 + d = 0$.", en: "$-4$." },
                  solution: { fr: "$-4$.", en: "$-4$." }
                },
                {
                  question: { fr: "Norme de $\\vec{u}(2;3;6)$ ?", en: "Norm of $\\vec{u}(2;3;6)$?" },
                  answers: ["7"],
                  hint: { fr: "$\\sqrt{4+9+36}$.", en: "$7$." },
                  solution: { fr: "$7$.", en: "$7$." }
                },
                {
                  question: { fr: "Norme de $\\vec{u}(1;2;2)$ ?", en: "Norm of $\\vec{u}(1;2;2)$?" },
                  answers: ["3"],
                  hint: { fr: "$\\sqrt{1+4+4}$.", en: "$3$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "Trouver $z$ pour que $\\vec{u}(2;-1;3)$ et $\\vec{v}(1;5;z)$ soient orthogonaux.", en: "Find $z$ so $\\vec{u}(2;-1;3) \\perp \\vec{v}(1;5;z)$." },
                  answers: ["1"],
                  hint: { fr: "$2 - 5 + 3z = 0$.", en: "$3z = 3$." },
                  solution: { fr: "$1$.", en: "$1$." }
                },
                {
                  question: { fr: "Le plan $x + 3y - 2z + d = 0$ passe par $(2;1;4)$. Trouver $d$.", en: "Plane $x + 3y - 2z + d = 0$ passes through $(2;1;4)$. Find $d$." },
                  answers: ["3"],
                  hint: { fr: "$2 + 3 - 8 + d = 0$.", en: "$d = 3$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "Calculer $\\vec{u}\\cdot\\vec{v}$ pour $\\vec{u}(3;0;-2)$ et $\\vec{v}(4;7;5)$.", en: "Dot product of $\\vec{u}(3;0;-2)$ and $\\vec{v}(4;7;5)$?" },
                  answers: ["2"],
                  hint: { fr: "$12 + 0 - 10$.", en: "$2$." },
                  solution: { fr: "$2$.", en: "$2$." }
                },
                {
                  question: { fr: "Distance entre $A(1;2;3)$ et $B(1;5;7)$ ?", en: "Distance between $A(1;2;3)$ and $B(1;5;7)$?" },
                  answers: ["5"],
                  hint: { fr: "$\\sqrt{0 + 9 + 16}$.", en: "$5$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "Cote $z_I$ du milieu de $A(2;4;1)$ et $B(6;0;9)$ ?", en: "$z$-coord of midpoint of $A(2;4;1)$ and $B(6;0;9)$?" },
                  answers: ["5"],
                  hint: { fr: "$(1+9)/2$.", en: "$5$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "Norme de $\\vec{u}(4;4;2)$ ?", en: "Norm of $\\vec{u}(4;4;2)$?" },
                  answers: ["6"],
                  hint: { fr: "$\\sqrt{16+16+4} = \\sqrt{36}$.", en: "$6$." },
                  solution: { fr: "$6$.", en: "$6$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "Trouver $k$ pour $\\vec{u}(2;1;-3) \\perp \\vec{v}(k;4;2)$.", en: "Find $k$ for $\\vec{u}(2;1;-3) \\perp \\vec{v}(k;4;2)$." },
              answers: ["1"],
              hint: { fr: "$2k - 2 = 0$.", en: "$1$." },
              solution: { fr: "$1$.", en: "$1$." }
            },
            {
              question: { fr: "Distance de $A(3;0;4)$ à l'origine $O$ ?", en: "Distance from $A(3;0;4)$ to $O$?" },
              answers: ["5"],
              hint: { fr: "$\\sqrt{25}$.", en: "$5$." },
              solution: { fr: "$5$.", en: "$5$." }
            },
            {
              question: { fr: "$M(t;2t;t+1)$ appartient au plan $x+y-z = 5$. Trouver $t$.", en: "$M(t;2t;t+1)$ on $x+y-z=5$. Find $t$." },
              answers: ["3"],
              hint: { fr: "$2t - 1 = 5$.", en: "$3$." },
              solution: { fr: "$3$.", en: "$3$." }
            },
            {
              question: { fr: "Plans $2x+4y-6z+1=0$ et $x+2y+mz-5=0$ parallèles. Trouver $m$.", en: "Planes $2x+4y-6z+1=0$ and $x+2y+mz-5=0$ parallel. Find $m$." },
              answers: ["-3"],
              hint: { fr: "Vecteurs normaux colinéaires.", en: "$-3$." },
              solution: { fr: "$-3$.", en: "$-3$." }
            },
            {
              question: { fr: "Distance de $A(2;1;2)$ au plan $x + 2y + 2z - 2 = 0$ ?", en: "Distance from $A(2;1;2)$ to $x+2y+2z-2=0$?" },
              answers: ["2"],
              hint: { fr: "$6/3$.", en: "$2$." },
              solution: { fr: "$2$.", en: "$2$." }
            }
          ]
        }
      ]
    },
    {
      id: "term-probability",
      name: { fr: "Probabilités", en: "Probability" },
      icon: "ℙ",
      chapters: [
        {
          id: "term-binomiale",
          title: { fr: "Schéma de Bernoulli et loi binomiale", en: "Bernoulli Trials & Binomial Distribution" },
          subtitle: { fr: "Succession d'épreuves indépendantes, $\\mathcal{B}(n, p)$, espérance et variance", en: "Independent Bernoulli trials, $\\mathcal{B}(n, p)$, mean & variance" },
          sections: [
            {
              title: { fr: "1. Loi binomiale $\\mathcal{B}(n, p)$", en: "1. Binomial Distribution $\\mathcal{B}(n, p)$" },
              content: {
                fr: "Si $X \\sim \\mathcal{B}(n, p)$, alors $P(X=k) = \\binom{n}{k} p^k (1-p)^{n-k}$, $E(X) = np$ et $V(X) = np(1-p)$.",
                en: "If $X \\sim \\mathcal{B}(n, p)$, $P(X=k) = \\binom{n}{k}p^k(1-p)^{n-k}$, $E(X) = np$, and $V(X) = np(1-p)$."
              },
              formula: "$$P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k} \\quad ; \\quad E(X) = np \\quad ; \\quad V(X) = np(1-p)$$",
              example: {
                fr: "Pour $\\mathcal{B}(10 ; 0{,}3)$, $E(X) = 3$ et $V(X) = 2{,}1$.",
                en: "For $\\mathcal{B}(10, 0.3)$, $E(X)=3$ and $V(X)=2.1$."
              },
              exercises: [
                {
                  question: { fr: "$X \\sim \\mathcal{B}(20 ; 0{,}4)$. Calculer $E(X)$.", en: "$X \\sim \\mathcal{B}(20, 0.4)$. Compute $E(X)$." },
                  answers: ["8"],
                  hint: { fr: "$20 \\times 0{,}4$.", en: "$8$." },
                  solution: { fr: "$8$.", en: "$8$." }
                },
                {
                  question: { fr: "$X \\sim \\mathcal{B}(100 ; 0{,}5)$. Calculer l'écart-type $\\sigma(X)$.", en: "$X \\sim \\mathcal{B}(100, 0.5)$. Compute $\\sigma(X)$." },
                  answers: ["5"],
                  hint: { fr: "$\\sqrt{25}$.", en: "$5$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "$X \\sim \\mathcal{B}(3 ; 0{,}5)$. Calculer $P(X = 2)$.", en: "$X \\sim \\mathcal{B}(3, 0.5)$. Compute $P(X = 2)$." },
                  answers: ["0.375", "3/8"],
                  hint: { fr: "$3 \\times 1/8$.", en: "$3/8$." },
                  solution: { fr: "$0{,}375$.", en: "$0.375$." }
                },
                {
                  question: { fr: "$X \\sim \\mathcal{B}(40 ; 0{,}25)$. Calculer $E(X)$.", en: "$X \\sim \\mathcal{B}(40, 0.25)$. Compute $E(X)$." },
                  answers: ["10"],
                  hint: { fr: "$40 \\times 0{,}25$.", en: "$10$." },
                  solution: { fr: "$10$.", en: "$10$." }
                },
                {
                  question: { fr: "$X \\sim \\mathcal{B}(40 ; 0{,}25)$. Calculer la variance $V(X)$.", en: "$X \\sim \\mathcal{B}(40, 0.25)$. Compute $V(X)$." },
                  answers: ["7.5", "15/2"],
                  hint: { fr: "$10 \\times 0{,}75$.", en: "$7.5$." },
                  solution: { fr: "$7{,}5$.", en: "$7.5$." }
                },
                {
                  question: { fr: "$X \\sim \\mathcal{B}(3 ; 0{,}5)$. Calculer $P(X = 0)$.", en: "$X \\sim \\mathcal{B}(3, 0.5)$. Compute $P(X = 0)$." },
                  answers: ["0.125", "1/8"],
                  hint: { fr: "$(0{,}5)^3$.", en: "$1/8$." },
                  solution: { fr: "$0{,}125$.", en: "$0.125$." }
                },
                {
                  question: { fr: "$X \\sim \\mathcal{B}(2 ; 0{,}4)$. Calculer $P(X = 2)$.", en: "$X \\sim \\mathcal{B}(2, 0.4)$. Compute $P(X = 2)$." },
                  answers: ["0.16", "4/25"],
                  hint: { fr: "$(0{,}4)^2$.", en: "$0.16$." },
                  solution: { fr: "$0{,}16$.", en: "$0.16$." }
                },
                {
                  question: { fr: "$X \\sim \\mathcal{B}(n ; 0{,}5)$ vérifie $E(X) = 18$. Trouver $n$.", en: "$X \\sim \\mathcal{B}(n, 0.5)$ has $E(X) = 18$. Find $n$." },
                  answers: ["36"],
                  hint: { fr: "$0{,}5 n = 18$.", en: "$36$." },
                  solution: { fr: "$36$.", en: "$36$." }
                },
                {
                  question: { fr: "$X \\sim \\mathcal{B}(2 ; 0{,}6)$. Calculer $P(X = 1)$.", en: "$X \\sim \\mathcal{B}(2, 0.6)$. Compute $P(X = 1)$." },
                  answers: ["0.48", "12/25"],
                  hint: { fr: "$2 \\times 0{,}6 \\times 0{,}4$.", en: "$0.48$." },
                  solution: { fr: "$0{,}48$.", en: "$0.48$." }
                },
                {
                  question: { fr: "$X \\sim \\mathcal{B}(25 ; 0{,}2)$. Calculer l'écart-type $\\sigma(X)$.", en: "$X \\sim \\mathcal{B}(25, 0.2)$. Compute $\\sigma(X)$." },
                  answers: ["2"],
                  hint: { fr: "$V(X) = 25 \\times 0{,}2 \\times 0{,}8 = 4$.", en: "$\\sqrt{4} = 2$." },
                  solution: { fr: "$2$.", en: "$2$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "$X \\sim \\mathcal{B}(50 ; 0{,}2)$. Calculer $E(X)$.", en: "$X \\sim \\mathcal{B}(50, 0.2)$. Compute $E(X)$." },
              answers: ["10"],
              hint: { fr: "$50 \\times 0{,}2$.", en: "$10$." },
              solution: { fr: "$10$.", en: "$10$." }
            },
            {
              question: { fr: "$X \\sim \\mathcal{B}(50 ; 0{,}2)$. Calculer $V(X)$.", en: "$X \\sim \\mathcal{B}(50, 0.2)$. Compute $V(X)$." },
              answers: ["8"],
              hint: { fr: "$10 \\times 0{,}8$.", en: "$8$." },
              solution: { fr: "$8$.", en: "$8$." }
            },
            {
              question: { fr: "$X \\sim \\mathcal{B}(2 ; 0{,}5)$. Calculer $P(X \\ge 1)$.", en: "$X \\sim \\mathcal{B}(2, 0.5)$. Compute $P(X \\ge 1)$." },
              answers: ["0.75", "3/4"],
              hint: { fr: "$1 - 0{,}25$.", en: "$0.75$." },
              solution: { fr: "$0{,}75$.", en: "$0.75$." }
            },
            {
              question: { fr: "$X \\sim \\mathcal{B}(n ; 0{,}25)$ avec $E(X) = 15$. Trouver $n$.", en: "$X \\sim \\mathcal{B}(n, 0.25)$ with $E(X) = 15$. Find $n$." },
              answers: ["60"],
              hint: { fr: "$0{,}25 n = 15$.", en: "$60$." },
              solution: { fr: "$60$.", en: "$60$." }
            },
            {
              question: { fr: "$X, Y$ indépendantes : $V(X)=4, V(Y)=5$. Que vaut $V(X+Y)$ ?", en: "$X, Y$ independent: $V(X)=4, V(Y)=5$. Find $V(X+Y)$." },
              answers: ["9"],
              hint: { fr: "$4 + 5$.", en: "$9$." },
              solution: { fr: "$9$.", en: "$9$." }
            }
          ]
        }
      ]
    }
  ]
};
