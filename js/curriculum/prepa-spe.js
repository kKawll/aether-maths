// Programme officiel CPGE 2ème année (Spé) : MP, PC & PSI — 10 exercices par partie + exemple pas à pas
window.CURRICULUM_MP = {
  id: "mp",
  cycle: "prepa",
  prepaYear: 2,
  shortName: { fr: "MP", en: "MP" },
  name: { fr: "Prépa Spé · MP", en: "CPGE Year 2 · MP" },
  themes: [
    {
      id: "mp-algebre",
      name: { fr: "Réduction & Algèbre (MP)", en: "Spectral Reduction (MP)" },
      icon: "λ",
      chapters: [
        {
          id: "mp-reduction",
          title: { fr: "Réduction des endomorphismes et diagonalisation", en: "Endomorphism Reduction & Diagonalization" },
          subtitle: { fr: "Polynôme caractéristique, valeurs propres, $\\text{Tr}(A)$ et $\\det(A)$", en: "Characteristic polynomial, eigenvalues, trace & det" },
          sections: [
            {
              title: { fr: "1. Valeurs propres, polynôme caractéristique et diagonalisation", en: "1. Eigenvalues, Characteristic Polynomial & Diagonalization" },
              content: {
                fr: "**Pourquoi diagonaliser une matrice ?**\nSi $A = P D P^{-1}$ avec $D$ diagonale, alors $A^k = P D^k P^{-1}$ devient trivial à calculer !\n\n**Spectre et polynôme caractéristique :**\n$\\lambda$ est **valeur propre** de $A$ ssi $\\chi_A(\\lambda) = \\det(\\lambda I_n - A) = 0$.\n- Somme des valeurs propres (avec multiplicité) = **$\\text{Tr}(A)$**.\n- Produit des valeurs propres = **$\\det(A)$**.\n- **Critère suffisant** : si $A \\in \\mathcal{M}_n(\\mathbb{K})$ possède **$n$ valeurs propres distinctes**, elle est automatiquement diagonalisable !",
                en: "**Why diagonalize?** If $A = P D P^{-1}$, then $A^k = P D^k P^{-1}$ is effortless.\nEigenvalues are roots of $\\chi_A(\\lambda) = \\det(\\lambda I_n - A)$. Sum of eigenvalues $= \\text{Tr}(A)$, product $= \\det(A)$. $n$ distinct eigenvalues guarantee diagonalizability."
              },
              tip: {
                fr: "Vérifie TOUJOURS tes valeurs propres en 2 secondes : leur somme doit égaler $\\text{Tr}(A)$ et leur produit doit égaler $\\det(A)$ !",
                en: "Always sanity-check your eigenvalues: their sum must equal $\\text{Tr}(A)$ and their product must equal $\\det(A)$!"
              },
              formula: "$$\\chi_A(\\lambda) = \\det(\\lambda I_n - A) \\quad ; \\quad \\sum \\lambda_i = \\text{Tr}(A) \\quad ; \\quad \\prod \\lambda_i = \\det(A)$$",
              example: {
                problem: { fr: "Trouver les valeurs propres de $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$ et vérifier qu'elle est diagonalisable.", en: "Find the eigenvalues of $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$ and check diagonalizability." },
                steps: [
                  { title: { fr: "Calculer trace et déterminant", en: "Compute trace and determinant" }, detail: { fr: "$\\text{Tr}(A) = 4 + 3 = 7$ et $\\det(A) = 12 - 2 = 10$.", en: "$\\text{Tr}(A) = 7$ and $\\det(A) = 10$." } },
                  { title: { fr: "Former le polynôme caractéristique", en: "Write the characteristic polynomial" }, detail: { fr: "Pour une $2\\times 2$, $\\chi_A(\\lambda) = \\lambda^2 - \\text{Tr}(A)\\lambda + \\det(A) = \\lambda^2 - 7\\lambda + 10$.", en: "$\\chi_A(\\lambda) = \\lambda^2 - 7\\lambda + 10$." } },
                  { title: { fr: "Factoriser et conclure", en: "Factor and conclude" }, detail: { fr: "$(\\lambda - 2)(\\lambda - 5) = 0 \\implies \\text{Sp}(A) = \\{2, 5\\}$. Deux valeurs propres distinctes en dimension $2$ : $A$ est diagonalisable.", en: "$\\text{Sp}(A) = \\{2, 5\\}$: 2 distinct eigenvalues in dim $2 \\implies$ diagonalizable." } }
                ],
                conclusion: { fr: "$\\text{Sp}(A) = \\{2 ; 5\\}$ et $A$ est diagonalisable dans $\\mathcal{M}_2(\\mathbb{R})$.", en: "$\\text{Sp}(A) = \\{2, 5\\}$ and $A$ is diagonalizable." }
              },
              exercises: [
                { question: { fr: "Plus grande valeur propre de $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$ ?", en: "Largest eigenvalue of $\\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$?" }, answers: ["5"], hint: { fr: "$\\lambda^2 - 7\\lambda + 10 = 0$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
                { question: { fr: "Somme des valeurs propres de $\\begin{pmatrix} 3 & 9 & -1 \\\\ 0 & 5 & 4 \\\\ 2 & 1 & -2 \\end{pmatrix}$ ?", en: "Sum of eigenvalues of matrix with diagonal $(3, 5, -2)$?" }, answers: ["6"], hint: { fr: "$\\text{Tr}(A) = 3 + 5 - 2$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
                { question: { fr: "Produit des valeurs propres de $\\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix}$ ?", en: "Product of eigenvalues of $\\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix}$?" }, answers: ["14"], hint: { fr: "$\\det(A) = 20 - 6$.", en: "$14$." }, solution: { fr: "$14$.", en: "$14$." } },
                { question: { fr: "Si $A$ a pour valeurs propres $2$ et $3$, plus grande valeur propre de $A^3$ ?", en: "If eigenvalues of $A$ are $2$ and $3$, largest eigenvalue of $A^3$?" }, answers: ["27"], hint: { fr: "$3^3$.", en: "$27$." }, solution: { fr: "$27$.", en: "$27$." } },
                { question: { fr: "Si $A$ est une matrice $3\\times 3$ non inversible, quelle est nécessairement une de ses valeurs propres ?", en: "If $A$ is singular, what must be one of its eigenvalues?" }, answers: ["0"], hint: { fr: "$\\det(A) = 0 \\iff 0 \\in \\text{Sp}(A)$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
                { question: { fr: "Plus grande valeur propre de $\\begin{pmatrix} 2 & 4 & 7 \\\\ 0 & 6 & 1 \\\\ 0 & 0 & -3 \\end{pmatrix}$ ?", en: "Largest eigenvalue of upper-triangular with diagonal $(2, 6, -3)$?" }, answers: ["6"], hint: { fr: "Coefficients diagonaux !", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
                { question: { fr: "Si $A$ est nilpotente ($A^k = 0$), quelle est son unique valeur propre ?", en: "If $A$ is nilpotent ($A^k = 0$), what is its only eigenvalue?" }, answers: ["0"], hint: { fr: "$\\lambda^k = 0 \\implies \\lambda = 0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
                { question: { fr: "Si $\\text{Sp}(A) = \\{1, 4\\}$, que vaut $\\text{Tr}(A^2)$ ?", en: "If $\\text{Sp}(A) = \\{1, 4\\}$, what is $\\text{Tr}(A^2)$?" }, answers: ["17"], hint: { fr: "$1^2 + 4^2$.", en: "$17$." }, solution: { fr: "$17$.", en: "$17$." } },
                { question: { fr: "Si $A$ est une matrice $3\\times 3$ dont toutes les entrées valent $1$, quelle est son unique valeur propre non nulle ?", en: "For the $3\\times 3$ all-ones matrix, what is its unique nonzero eigenvalue?" }, answers: ["3"], hint: { fr: "Rang $1$, donc $0$ est double et $\\text{Tr}(A) = 3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
                { question: { fr: "Plus petite valeur propre de $\\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix}$ ?", en: "Smallest eigenvalue of $\\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix}$?" }, answers: ["-1"], hint: { fr: "$\\lambda^2 - 2\\lambda - 3 = 0$, racines $-1$ et $3$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } }
              ]
            }
          ],
          conclusionTest: [
            { question: { fr: "Plus grande valeur propre de $\\begin{pmatrix} 3 & 2 \\\\ 2 & 3 \\end{pmatrix}$ ?", en: "Largest eigenvalue of $\\begin{pmatrix} 3 & 2 \\\\ 2 & 3 \\end{pmatrix}$?" }, answers: ["5"], hint: { fr: "$3+2$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Si $\\text{Sp}(A) = \\{2, -1, 4\\}$, calculer $\\det(A)$.", en: "If $\\text{Sp}(A)=\\{2,-1,4\\}$, compute $\\det(A)$." }, answers: ["-8"], hint: { fr: "$2(-1)(4)$.", en: "$-8$." }, solution: { fr: "$-8$.", en: "$-8$." } },
            { question: { fr: "Si $\\text{Sp}(A) = \\{2, -1, 4\\}$, calculer $\\text{Tr}(A)$.", en: "If $\\text{Sp}(A)=\\{2,-1,4\\}$, compute $\\text{Tr}(A)$." }, answers: ["5"], hint: { fr: "$2 - 1 + 4$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Degré du polynôme caractéristique d'une matrice $5\\times 5$ ?", en: "Degree of $\\chi_A$ for a $5\\times 5$ matrix?" }, answers: ["5"], hint: { fr: "$n = 5$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Pour la matrice de rang $1$ toute remplie de $1$ en taille $4\\times 4$, quelle est $\\dim(\\ker A)$ ?", en: "Nullity of the $4\\times 4$ all-ones matrix?" }, answers: ["3"], hint: { fr: "$4 - 1$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } }
          ]
        }
      ]
    },
    {
      id: "mp-analyse",
      name: { fr: "Séries & Topologie (MP)", en: "Series & Topology (MP)" },
      icon: "∑",
      chapters: [
        {
          id: "mp-series-entieres",
          title: { fr: "Séries entières et rayon de convergence", en: "Power Series & Radius of Convergence" },
          subtitle: { fr: "Rayon $R$, règle de d'Alembert et développements en série entière", en: "Radius $R$, ratio test & classic power series expansions" },
          sections: [
            {
              title: { fr: "1. Séries de référence et rayon de convergence", en: "1. Reference Series & Radius of Convergence" },
              content: {
                fr: "**Séries de référence incontournables :**\n- **Séries de Riemann** $\\sum \\frac{1}{n^{\\alpha}}$ : converge ssi **$\\alpha > 1$**.\n- **Séries géométriques** $\\sum q^n$ : converge ssi $|q| < 1$, de somme $\\frac{1}{1-q}$.\n- **Série exponentielle** : $\\sum_{n=0}^{+\\infty} \\frac{x^n}{n!} = e^x$.\n\n**Séries entières $\\sum a_n z^n$ :**\nLe **rayon de convergence** $R$ (souvent obtenu par la règle de **d'Alembert** : $\\left|\\frac{a_{n+1}}{a_n}\\right| \\to \\ell \\implies R = \\frac{1}{\\ell}$) délimite le disque ouvert $|z| < R$ où la série converge absolument.",
                en: "**Reference series:** Riemann $\\sum n^{-\\alpha}$ converges iff $\\alpha > 1$; geometric $\\sum q^n = (1-q)^{-1}$ for $|q|<1$; $\\sum x^n/n! = e^x$.\n**Power series $\\sum a_n z^n$:** Ratio test gives radius of convergence $R = 1/\\lim |a_{n+1}/a_n|$."
              },
              tip: {
                fr: "Pour le rayon de convergence de $\\sum a_n z^{2n}$, applique d'Alembert sur le terme complet $|u_{n+1}/u_n| = |a_{n+1}/a_n| |z|^2 < 1$ pour ne jamais te tromper de racine carrée !",
                en: "For $\\sum a_n z^{2n}$, apply the ratio test to the FULL term $|u_{n+1}/u_n| < 1$ so you never miss the square root!"
              },
              formula: "$$\\sum_{n=1}^{+\\infty} \\frac{1}{n^{\\alpha}} \\text{ CV} \\iff \\alpha > 1 \\quad ; \\quad R = \\lim_{n\\to+\\infty} \\left|\\frac{a_n}{a_{n+1}}\\right|$$",
              example: {
                problem: { fr: "Déterminer le rayon de convergence $R$ de $\\sum_{n\\ge 0} 2^n z^n$ et calculer sa somme pour $z = \\frac{1}{4}$.", en: "Find the radius of convergence $R$ of $\\sum 2^n z^n$ and its sum at $z = 1/4$." },
                steps: [
                  { title: { fr: "Appliquer la règle de d'Alembert", en: "Apply ratio test" }, detail: { fr: "$\\left|\\frac{a_{n+1}}{a_n}\\right| = \\frac{2^{n+1}}{2^n} = 2$, donc $R = \\frac{1}{2}$.", en: "$|a_{n+1}/a_n| = 2 \\implies R = 1/2$." } },
                  { title: { fr: "Vérifier $|z| < R$ et sommer", en: "Check $|z| < R$ and sum" }, detail: { fr: "Pour $z = \\frac{1}{4} < \\frac{1}{2}$, $\\sum (2z)^n = \\sum (1/2)^n = \\frac{1}{1 - 1/2} = 2$.", en: "$\\sum (1/2)^n = 2$." } }
                ],
                conclusion: { fr: "$R = \\frac{1}{2}$ et la somme en $z = \\frac{1}{4}$ vaut $2$.", en: "$R = 1/2$ and the sum at $1/4$ is $2$." }
              },
              exercises: [
                { question: { fr: "Rayon de convergence $R$ de $\\sum_{n\\ge 0} z^n$ ?", en: "Radius of convergence $R$ of $\\sum z^n$?" }, answers: ["1"], hint: { fr: "$|z| < 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
                { question: { fr: "Rayon de convergence $R$ de $\\sum_{n\\ge 0} 4^n z^n$ ?", en: "Radius $R$ of $\\sum 4^n z^n$?" }, answers: ["0.25", "1/4"], hint: { fr: "$1/4$.", en: "$1/4$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
                { question: { fr: "Rayon de convergence $R$ de $\\sum_{n\\ge 1} \\frac{z^n}{n}$ ?", en: "Radius $R$ of $\\sum z^n / n$?" }, answers: ["1"], hint: { fr: "$\\frac{n}{n+1} \\to 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
                { question: { fr: "Rayon de convergence $R$ de $\\sum_{n\\ge 0} \\frac{z^n}{3^n}$ ?", en: "Radius $R$ of $\\sum z^n / 3^n$?" }, answers: ["3"], hint: { fr: "$|z/3| < 1$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
                { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\frac{1}{2^n}$.", en: "Compute $\\sum_{n=0}^{+\\infty} 2^{-n}$." }, answers: ["2"], hint: { fr: "$\\frac{1}{1 - 1/2}$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
                { question: { fr: "Calculer $\\sum_{n=1}^{+\\infty} \\frac{1}{2^n}$ (attention, $n$ commence à $1$ !).", en: "Compute $\\sum_{n=1}^{+\\infty} 2^{-n}$ ($n$ starts at $1$!)." }, answers: ["1"], hint: { fr: "$2 - 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
                { question: { fr: "Rayon de convergence $R$ de $\\sum_{n\\ge 0} 9^n z^{2n}$ ? (fraction)", en: "Radius $R$ of $\\sum 9^n z^{2n}$? (fraction)" }, answers: ["1/3"], hint: { fr: "$9|z|^2 < 1 \\iff |z| < 1/3$.", en: "$1/3$." }, solution: { fr: "$1/3$.", en: "$1/3$." } },
                { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\frac{(\\ln 2)^n}{n!}$.", en: "Compute $\\sum_{n=0}^{+\\infty} \\frac{(\\ln 2)^n}{n!}$." }, answers: ["2"], hint: { fr: "$e^{\\ln 2}$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
                { question: { fr: "Rayon de convergence $R$ de $\\sum_{n\\ge 1} n^2 z^n$ ?", en: "Radius $R$ of $\\sum n^2 z^n$?" }, answers: ["1"], hint: { fr: "Un polynôme en $n$ ne change pas $R = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
                { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\left(\\frac{2}{3}\\right)^n$.", en: "Compute $\\sum_{n=0}^{+\\infty} (2/3)^n$." }, answers: ["3"], hint: { fr: "$\\frac{1}{1 - 2/3}$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } }
              ]
            }
          ],
          conclusionTest: [
            { question: { fr: "Rayon de convergence $R$ de $\\sum \\frac{z^n}{5^n}$ ?", en: "Radius $R$ of $\\sum z^n/5^n$?" }, answers: ["5"], hint: { fr: "$5$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Somme $\\sum_{n=0}^{+\\infty} \\frac{(\\ln 5)^n}{n!}$ ?", en: "Sum $\\sum_{n=0}^{+\\infty} (\\ln 5)^n / n!$?" }, answers: ["5"], hint: { fr: "$e^{\\ln 5}$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Somme $\\sum_{n=0}^{+\\infty} \\left(\\frac{3}{4}\\right)^n$ ?", en: "Sum $\\sum_{n=0}^{+\\infty} (3/4)^n$?" }, answers: ["4"], hint: { fr: "$1 / (1/4)$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Rayon $R$ de $\\sum 4^n z^{2n}$ ?", en: "Radius $R$ of $\\sum 4^n z^{2n}$?" }, answers: ["0.5", "1/2"], hint: { fr: "$1/\\sqrt{4}$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "La série harmonique $\\sum \\frac{1}{n}$ converge-t-elle ? (0 = non, 1 = oui)", en: "Does the harmonic series $\\sum 1/n$ converge? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "Série de Riemann avec $\\alpha = 1 \\le 1$ (elle diverge).", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } }
          ]
        },
        {
          id: "mp-euclidiens",
          title: { fr: "Espaces euclidiens et théorème spectral", en: "Euclidean Spaces & Spectral Theorem" },
          subtitle: { fr: "Gram-Schmidt, projection orthogonale et matrices symétriques", en: "Gram-Schmidt, orthogonal projection & symmetric matrices" },
          sections: [
            {
              title: { fr: "1. Projection orthogonale et théorème spectral", en: "1. Orthogonal Projection & Spectral Theorem" },
              content: {
                fr: "**Projection orthogonale :**\nSi $(e_1, \\dots, e_p)$ est une **base orthonormée** d'un sous-espace $F$, le projeté orthogonal de $x$ sur $F$ vaut $p_F(x) = \\sum_{i=1}^p \\langle x, e_i \\rangle e_i$. C'est le point de $F$ le plus proche de $x$ : $d(x, F) = \\|x - p_F(x)\\|$.\n\n**Théorème spectral (majeur aux concours !) :**\nToute matrice **symétrique réelle** $S \\in \\mathcal{S}_n(\\mathbb{R})$ est **diagonalisable dans une base orthonormée** : $\\exists P \\in O_n(\\mathbb{R}),\\; S = P D P^T$. Ses sous-espaces propres sont deux à deux orthogonaux.",
                en: "**Orthogonal projection:** In an orthonormal basis $(e_1,\\dots,e_p)$ of $F$, $p_F(x) = \\sum \\langle x, e_i \\rangle e_i$ minimizes $\\|x - y\\|$ over $F$.\n**Spectral Theorem:** Every real symmetric matrix $S$ is orthogonally diagonalizable: $S = P D P^T$ with $P \\in O_n(\\mathbb{R})$."
              },
              tip: {
                fr: "Avant d'appliquer $p_F(x) = \\sum \\langle x, e_i \\rangle e_i$, vérifie TOUJOURS que les vecteurs $e_i$ sont **unitaires** ($\\|e_i\\| = 1$) et orthogonaux !",
                en: "Always normalize your basis vectors ($\\|e_i\\|=1$) before using $p_F(x) = \\sum \\langle x, e_i \\rangle e_i$!"
              },
              formula: "$$p_F(x) = \\sum_{i=1}^p \\langle x, e_i \\rangle e_i \\quad ; \\quad S^T = S \\implies \\exists P \\in O_n(\\mathbb{R}),\\; S = P D P^T$$",
              example: {
                problem: { fr: "Calculer la distance du vecteur $x(3 ; 4 ; 5)$ au plan $z = 0$ dans $\\mathbb{R}^3$.", en: "Compute the distance from $x(3;4;5)$ to the plane $z=0$ in $\\mathbb{R}^3$." },
                steps: [
                  { title: { fr: "Identifier la base orthonormée du plan $F$", en: "Identify orthonormal basis of $F$" }, detail: { fr: "$e_1(1;0;0)$ et $e_2(0;1;0)$ forment une BON de $F$.", en: "$e_1(1;0;0), e_2(0;1;0)$." } },
                  { title: { fr: "Calculer le projeté orthogonal $p_F(x)$", en: "Compute $p_F(x)$" }, detail: { fr: "$p_F(x) = \\langle x, e_1\\rangle e_1 + \\langle x, e_2\\rangle e_2 = (3 ; 4 ; 0)$.", en: "$p_F(x) = (3;4;0)$." } },
                  { title: { fr: "Calculer $\\|x - p_F(x)\\|$", en: "Compute $\\|x - p_F(x)\\|$" }, detail: { fr: "$x - p_F(x) = (0 ; 0 ; 5)$, de norme $5$.", en: "$\\|(0;0;5)\\| = 5$." } }
                ],
                conclusion: { fr: "La distance vaut $d(x, F) = 5$.", en: "$d(x, F) = 5$." }
              },
              exercises: [
                { question: { fr: "Si $P \\in O_n(\\mathbb{R})$ (orthogonale), que vaut $(\\det P)^2$ ?", en: "If $P \\in O_n(\\mathbb{R})$, what is $(\\det P)^2$?" }, answers: ["1"], hint: { fr: "$P^T P = I_n \\implies (\\det P)^2 = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
                { question: { fr: "Pour une rotation $R \\in SO_2(\\mathbb{R})$, que vaut $\\det(R)$ ?", en: "For a rotation $R \\in SO_2(\\mathbb{R})$, what is $\\det(R)$?" }, answers: ["1"], hint: { fr: "Isométrie directe.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
                { question: { fr: "Pour une réflexion (symétrie orthogonale par rapport à un hyperplan), que vaut $\\det(s)$ ?", en: "Determinant of an orthogonal reflection across a hyperplane?" }, answers: ["-1"], hint: { fr: "Une valeur propre $-1$, les autres $+1$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } },
                { question: { fr: "Si $\\|x\\| = 5$ et $\\|p_F(x)\\| = 3$, calculer $d(x, F) = \\|x - p_F(x)\\|$.", en: "If $\\|x\\|=5$ and $\\|p_F(x)\\|=3$, compute $d(x, F)$." }, answers: ["4"], hint: { fr: "Pythagore : $\\sqrt{25 - 9}$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
                { question: { fr: "Pour $S = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$, plus grande valeur propre ?", en: "Largest eigenvalue of $\\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$?" }, answers: ["3"], hint: { fr: "$\\lambda = 1$ et $3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
                { question: { fr: "Dans $\\mathbb{R}^4$, si $\\dim F = 1$, que vaut $\\dim(F^\\perp)$ ?", en: "In $\\mathbb{R}^4$, if $\\dim F = 1$, what is $\\dim(F^\\perp)$?" }, answers: ["3"], hint: { fr: "$4 - 1$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
                { question: { fr: "Si $\\langle u, v \\rangle = 0$, $\\|u\\| = 6$, $\\|v\\| = 8$, calculer $\\|u + v\\|$.", en: "If $u \\perp v, \\|u\\|=6, \\|v\\|=8$, find $\\|u+v\\|$." }, answers: ["10"], hint: { fr: "$\\sqrt{36 + 64}$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } },
                { question: { fr: "Maximum de $|\\langle u, v \\rangle|$ (Cauchy-Schwarz) si $\\|u\\| = 3$ et $\\|v\\| = 7$ ?", en: "Cauchy-Schwarz bound on $|\\langle u, v\\rangle|$ if $\\|u\\|=3, \\|v\\|=7$?" }, answers: ["21"], hint: { fr: "$\\|u\\|\\|v\\|$.", en: "$21$." }, solution: { fr: "$21$.", en: "$21$." } },
                { question: { fr: "Norme de $P x$ si $P \\in O_n(\\mathbb{R})$ et $\\|x\\| = 9$ ?", en: "Norm of $Px$ if $P \\in O_n(\\mathbb{R})$ and $\\|x\\| = 9$?" }, answers: ["9"], hint: { fr: "Une matrice orthogonale conserve la norme !", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
                { question: { fr: "Trace d'un projecteur orthogonal $p_F$ sur un plan $F$ dans $\\mathbb{R}^5$ ?", en: "Trace of an orthogonal projection onto a 2D plane in $\\mathbb{R}^5$?" }, answers: ["2"], hint: { fr: "$\\text{Tr}(p_F) = \\text{rg}(p_F) = \\dim F$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } }
              ]
            }
          ],
          conclusionTest: [
            { question: { fr: "Si $\\|x\\| = 13$ et $\\|p_F(x)\\| = 5$, calculer $d(x, F)$.", en: "If $\\|x\\|=13$ and $\\|p_F(x)\\|=5$, find $d(x, F)$." }, answers: ["12"], hint: { fr: "$\\sqrt{169 - 25}$.", en: "$12$." }, solution: { fr: "$12$.", en: "$12$." } },
            { question: { fr: "Dans $\\mathbb{R}^6$, $\\dim F = 2$. Que vaut $\\dim(F^\\perp)$ ?", en: "In $\\mathbb{R}^6$, $\\dim F = 2$. Find $\\dim(F^\\perp)$." }, answers: ["4"], hint: { fr: "$6 - 2$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Plus petite valeur propre de $\\begin{pmatrix} 5 & 2 \\\\ 2 & 5 \\end{pmatrix}$ ?", en: "Smallest eigenvalue of $\\begin{pmatrix} 5 & 2 \\\\ 2 & 5 \\end{pmatrix}$?" }, answers: ["3"], hint: { fr: "$5 - 2$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Trace d'une symétrie orthogonale par rapport à un plan dans $\\mathbb{R}^3$ ?", en: "Trace of reflection across a plane in $\\mathbb{R}^3$?" }, answers: ["1"], hint: { fr: "Valeurs propres $1, 1, -1 \\implies 1+1-1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Déterminant de toute matrice de $SO_3(\\mathbb{R})$ ?", en: "Determinant of any matrix in $SO_3(\\mathbb{R})$?" }, answers: ["1"], hint: { fr: "Spécial orthogonal $= +1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
          ]
        }
      ]
    }
  ]
};

window.CURRICULUM_PC = {
  id: "pc",
  cycle: "prepa",
  prepaYear: 2,
  shortName: { fr: "PC", en: "PC" },
  name: { fr: "Prépa Spé · PC", en: "CPGE Year 2 · PC" },
  themes: [
    {
      id: "pc-analyse",
      name: { fr: "Intégrales & Séries (PC)", en: "Improper Integrals & Series (PC)" },
      icon: "∫",
      chapters: [
        {
          id: "pc-integrales-impropres",
          title: { fr: "Intégrales généralisées (impropres)", en: "Improper Integrals" },
          subtitle: { fr: "Intégrales de Riemann, exponentielles et critères de convergence", en: "Riemann integrals, exponentials & convergence tests" },
          sections: [
            {
              title: { fr: "1. Convergence des intégrales généralisées", en: "1. Convergence of Improper Integrals" },
              content: {
                fr: "**Définition :** $\\int_a^{+\\infty} f(t)\\,dt$ converge si $F(X) = \\int_a^X f(t)\\,dt$ admet une limite finie quand $X \\to +\\infty$.\n\n**Intégrales de référence (à connaître par cœur) :**\n- **Riemann en $+\\infty$** : $\\int_1^{+\\infty} \\frac{dt}{t^\\alpha}$ converge ssi **$\\alpha > 1$**.\n- **Riemann en $0^+$** : $\\int_0^1 \\frac{dt}{t^\\alpha}$ converge ssi **$\\alpha < 1$**.\n- **Exponentielle** : pour $\\lambda > 0$, $\\int_0^{+\\infty} e^{-\\lambda t}\\,dt = \\frac{1}{\\lambda}$.",
                en: "**Reference improper integrals:** $\\int_1^\\infty t^{-\\alpha}dt$ converges iff $\\alpha > 1$; $\\int_0^1 t^{-\\alpha}dt$ converges iff $\\alpha < 1$; $\\int_0^\\infty e^{-\\lambda t}dt = 1/\\lambda$ ($\\lambda > 0$)."
              },
              tip: {
                fr: "Retiens le contraste : en $+\\infty$, il faut $\\alpha > 1$ ; en $0^+$, il faut $\\alpha < 1$. En $\\alpha = 1$, $\\frac{1}{t}$ diverge des DEUX côtés !",
                en: "Remember the flip: $\\alpha > 1$ at $+\\infty$, $\\alpha < 1$ at $0^+$, and $\\alpha = 1$ diverges at BOTH!"
              },
              formula: "$$\\int_0^{+\\infty} e^{-\\lambda t}\\,dt = \\frac{1}{\\lambda} \\; (\\lambda > 0) \\quad ; \\quad \\int_1^{+\\infty} \\frac{dt}{t^\\alpha} \\text{ CV} \\iff \\alpha > 1$$",
              example: {
                problem: { fr: "Calculer $\\int_0^{+\\infty} 4 e^{-2t}\\,dt$.", en: "Compute $\\int_0^{+\\infty} 4 e^{-2t}\\,dt$." },
                steps: [
                  { title: { fr: "Calculer l'intégrale partielle sur $[0 ; X]$", en: "Compute partial integral on $[0 ; X]$" }, detail: { fr: "$\\int_0^X 4e^{-2t}\\,dt = \\big[-2e^{-2t}\\big]_0^X = -2e^{-2X} + 2$.", en: "$[-2e^{-2t}]_0^X = 2 - 2e^{-2X}$." } },
                  { title: { fr: "Faire tendre $X \\to +\\infty$", en: "Let $X \\to +\\infty$" }, detail: { fr: "Comme $-2 < 0$, $e^{-2X} \\to 0$, d'où la limite finie $2$.", en: "Since $e^{-2X} \\to 0$, the limit is $2$." } }
                ],
                conclusion: { fr: "L'intégrale converge et vaut $2$.", en: "The integral converges to $2$." }
              },
              exercises: [
                { question: { fr: "Calculer $\\int_0^{+\\infty} e^{-t}\\,dt$.", en: "Compute $\\int_0^{+\\infty} e^{-t}\\,dt$." }, answers: ["1"], hint: { fr: "$1/1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
                { question: { fr: "Calculer $\\int_0^{+\\infty} e^{-4t}\\,dt$.", en: "Compute $\\int_0^{+\\infty} e^{-4t}\\,dt$." }, answers: ["0.25", "1/4"], hint: { fr: "$1/4$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
                { question: { fr: "Calculer $\\int_1^{+\\infty} \\frac{dt}{t^2}$.", en: "Compute $\\int_1^{+\\infty} t^{-2}\\,dt$." }, answers: ["1"], hint: { fr: "$[-1/t]_1^{+\\infty}$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
                { question: { fr: "Calculer $\\int_1^{+\\infty} \\frac{dt}{t^3}$.", en: "Compute $\\int_1^{+\\infty} t^{-3}\\,dt$." }, answers: ["0.5", "1/2"], hint: { fr: "$[-1/(2t^2)]_1^{+\\infty}$.", en: "$1/2$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
                { question: { fr: "Calculer $\\int_0^1 \\frac{dt}{\\sqrt{t}}$.", en: "Compute $\\int_0^1 t^{-1/2}\\,dt$." }, answers: ["2"], hint: { fr: "$[2\\sqrt{t}]_0^1$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
                { question: { fr: "Calculer $\\int_0^{+\\infty} 6e^{-3t}\\,dt$.", en: "Compute $\\int_0^{+\\infty} 6e^{-3t}\\,dt$." }, answers: ["2"], hint: { fr: "$6/3$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
                { question: { fr: "Calculer $\\int_2^{+\\infty} \\frac{dt}{t^2}$.", en: "Compute $\\int_2^{+\\infty} t^{-2}\\,dt$." }, answers: ["0.5", "1/2"], hint: { fr: "$1/2$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
                { question: { fr: "Calculer $\\Gamma(4) = \\int_0^{+\\infty} t^3 e^{-t}\\,dt$ (rappel : $\\Gamma(n+1) = n!$).", en: "Compute $\\Gamma(4) = \\int_0^{+\\infty} t^3 e^{-t}\\,dt$." }, answers: ["6"], hint: { fr: "$3! = 6$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
                { question: { fr: "$\\int_1^{+\\infty} \\frac{dt}{\\sqrt{t}}$ converge-t-elle ? (0 = non, 1 = oui)", en: "Does $\\int_1^{+\\infty} t^{-1/2}\\,dt$ converge? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "$\\alpha = 0{,}5 \\le 1$.", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } },
                { question: { fr: "Calculer $\\int_0^{+\\infty} t e^{-t}\\,dt = \\Gamma(2)$.", en: "Compute $\\int_0^{+\\infty} t e^{-t}\\,dt$." }, answers: ["1"], hint: { fr: "$1! = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
              ]
            }
          ],
          conclusionTest: [
            { question: { fr: "Calculer $\\int_0^{+\\infty} 10 e^{-5t}\\,dt$.", en: "Compute $\\int_0^{+\\infty} 10e^{-5t}\\,dt$." }, answers: ["2"], hint: { fr: "$10/5$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Calculer $\\int_1^{+\\infty} \\frac{3}{t^4}\\,dt$.", en: "Compute $\\int_1^{+\\infty} 3t^{-4}\\,dt$." }, answers: ["1"], hint: { fr: "$[-1/t^3]_1^\\infty$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Calculer $\\Gamma(5) = \\int_0^{+\\infty} t^4 e^{-t}\\,dt$.", en: "Compute $\\Gamma(5) = 4!$." }, answers: ["24"], hint: { fr: "$4!$.", en: "$24$." }, solution: { fr: "$24$.", en: "$24$." } },
            { question: { fr: "Calculer $\\int_0^4 \\frac{dt}{\\sqrt{t}}$.", en: "Compute $\\int_0^4 t^{-1/2}\\,dt$." }, answers: ["4"], hint: { fr: "$[2\\sqrt{t}]_0^4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "$\\int_0^1 \\frac{dt}{t^2}$ converge-t-elle ? (0 = non, 1 = oui)", en: "Does $\\int_0^1 t^{-2}\\,dt$ converge? (0 = no, 1 = yes)" }, answers: ["0"], hint: { fr: "En $0^+$, il faut $\\alpha < 1$.", en: "$0$." }, solution: { fr: "Non ($0$).", en: "$0$." } }
          ]
        }
      ]
    },
    {
      id: "pc-proba",
      name: { fr: "Probabilités discrètes (PC)", en: "Discrete Probability (PC)" },
      icon: "ℙ",
      chapters: [
        {
          id: "pc-lois-infinies",
          title: { fr: "Lois discrètes infinies : géométrique et Poisson", en: "Infinite Discrete Laws: Geometric & Poisson" },
          subtitle: { fr: "Loi géométrique $\\mathcal{G}(p)$, loi de Poisson $\\mathcal{P}(\\lambda)$ et espérances", en: "Geometric $\\mathcal{G}(p)$, Poisson $\\mathcal{P}(\\lambda)$ & moments" },
          sections: [
            {
              title: { fr: "1. Loi géométrique $\\mathcal{G}(p)$ et loi de Poisson $\\mathcal{P}(\\lambda)$", en: "1. Geometric $\\mathcal{G}(p)$ & Poisson $\\mathcal{P}(\\lambda)$" },
              content: {
                fr: "**Loi géométrique $\\mathcal{G}(p)$ :** rang du 1er succès ($k \\ge 1$).\n- $P(X=k) = (1-p)^{k-1} p$ ; **$E(X) = \\frac{1}{p}$** ; $V(X) = \\frac{1-p}{p^2}$.\n- Propriété **sans mémoire** : $P(X > n) = (1-p)^n$.\n\n**Loi de Poisson $\\mathcal{P}(\\lambda)$ ($\\lambda > 0$) :** modèle des événements rares ($k \\in \\mathbb{N}$).\n- $P(X = k) = e^{-\\lambda} \\frac{\\lambda^k}{k!}$ ; **$E(X) = \\lambda$** et **$V(X) = \\lambda$** !",
                en: "**Geometric $\\mathcal{G}(p)$:** $E(X) = 1/p$, $V(X) = (1-p)/p^2$, $P(X > n) = (1-p)^n$.\n**Poisson $\\mathcal{P}(\\lambda)$:** $P(X=k) = e^{-\\lambda}\\lambda^k/k!$, $E(X) = V(X) = \\lambda$."
              },
              tip: {
                fr: "Si $X \\sim \\mathcal{P}(\\lambda)$ et $Y \\sim \\mathcal{P}(\\mu)$ sont indépendantes, alors **$X + Y \\sim \\mathcal{P}(\\lambda + \\mu)$** !",
                en: "Independent Poisson variables add cleanly: $X + Y \\sim \\mathcal{P}(\\lambda + \\mu)$!"
              },
              formula: "$$\\mathcal{G}(p): E=\\frac{1}{p}, V=\\frac{1-p}{p^2} \\quad ; \\quad \\mathcal{P}(\\lambda): E=V=\\lambda$$",
              example: {
                problem: { fr: "Si $X \\sim \\mathcal{G}(0{,}25)$, calculer $E(X)$ et $V(X)$.", en: "If $X \\sim \\mathcal{G}(0.25)$, compute $E(X)$ and $V(X)$." },
                steps: [
                  { title: { fr: "Calculer $E(X) = \\frac{1}{p}$", en: "Compute $E(X) = 1/p$" }, detail: { fr: "$E(X) = \\frac{1}{0{,}25} = 4$.", en: "$E(X) = 4$." } },
                  { title: { fr: "Calculer $V(X) = \\frac{1-p}{p^2}$", en: "Compute $V(X)$" }, detail: { fr: "$V(X) = \\frac{0{,}75}{(0{,}25)^2} = \\frac{0{,}75}{0{,}0625} = 12$.", en: "$V(X) = 12$." } }
                ],
                conclusion: { fr: "$E(X) = 4$ et $V(X) = 12$.", en: "$E(X) = 4$ and $V(X) = 12$." }
              },
              exercises: [
                { question: { fr: "$X \\sim \\mathcal{G}(0{,}2)$. Calculer $E(X)$.", en: "$X \\sim \\mathcal{G}(0.2)$. Compute $E(X)$." }, answers: ["5"], hint: { fr: "$1/0{,}2$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
                { question: { fr: "$X \\sim \\mathcal{P}(7)$. Calculer $V(X)$.", en: "$X \\sim \\mathcal{P}(7)$. Compute $V(X)$." }, answers: ["7"], hint: { fr: "$V(X) = \\lambda$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
                { question: { fr: "$X \\sim \\mathcal{G}(0{,}5)$. Calculer $V(X)$.", en: "$X \\sim \\mathcal{G}(0.5)$. Compute $V(X)$." }, answers: ["2"], hint: { fr: "$0{,}5 / 0{,}25$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
                { question: { fr: "$X \\sim \\mathcal{P}(4)$. Calculer $E(X^2)$.", en: "$X \\sim \\mathcal{P}(4)$. Compute $E(X^2)$." }, answers: ["20"], hint: { fr: "$V(X) + E(X)^2 = 4 + 16$.", en: "$20$." }, solution: { fr: "$20$.", en: "$20$." } },
                { question: { fr: "$X \\sim \\mathcal{G}(0{,}5)$. Calculer $P(X > 2)$.", en: "$X \\sim \\mathcal{G}(0.5)$. Compute $P(X > 2)$." }, answers: ["0.25", "1/4"], hint: { fr: "$(1-p)^2$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
                { question: { fr: "$X \\sim \\mathcal{P}(3), Y \\sim \\mathcal{P}(5)$ indépendantes. Espérance de $X + Y$ ?", en: "Independent $\\mathcal{P}(3)$ and $\\mathcal{P}(5)$: $E(X+Y)$?" }, answers: ["8"], hint: { fr: "$3 + 5$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
                { question: { fr: "$X \\sim \\mathcal{G}(0{,}5)$. Calculer $P(X = 3)$.", en: "$X \\sim \\mathcal{G}(0.5)$. Compute $P(X = 3)$." }, answers: ["0.125", "1/8"], hint: { fr: "$(0{,}5)^3$.", en: "$1/8$." }, solution: { fr: "$0{,}125$.", en: "$0.125$." } },
                { question: { fr: "$X \\sim \\mathcal{P}(9)$. Calculer l'écart-type $\\sigma(X)$.", en: "$X \\sim \\mathcal{P}(9)$. Compute $\\sigma(X)$." }, answers: ["3"], hint: { fr: "$\\sqrt{9}$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
                { question: { fr: "Si $X \\sim \\mathcal{G}(p)$ vérifie $E(X) = 10$, que vaut $p$ ?", en: "If $X \\sim \\mathcal{G}(p)$ has $E(X)=10$, find $p$." }, answers: ["0.1", "1/10"], hint: { fr: "$1/10$.", en: "$0.1$." }, solution: { fr: "$0{,}1$.", en: "$0.1$." } },
                { question: { fr: "Pour $X \\sim \\mathcal{P}(\\lambda)$, quel est le rapport $\\frac{P(X=1)}{P(X=0)}$ lorsque $\\lambda = 5$ ?", en: "For $\\mathcal{P}(5)$, what is $P(X=1)/P(X=0)$?" }, answers: ["5"], hint: { fr: "$\\frac{e^{-\\lambda}\\lambda}{e^{-\\lambda}} = \\lambda$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } }
              ]
            }
          ],
          conclusionTest: [
            { question: { fr: "$X \\sim \\mathcal{G}(0{,}25)$. Calculer $E(X)$.", en: "$X \\sim \\mathcal{G}(0.25)$: $E(X)$?" }, answers: ["4"], hint: { fr: "$1/0{,}25$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "$X \\sim \\mathcal{P}(6)$. Calculer $E(X^2)$.", en: "$X \\sim \\mathcal{P}(6)$: $E(X^2)$?" }, answers: ["42"], hint: { fr: "$6 + 36$.", en: "$42$." }, solution: { fr: "$42$.", en: "$42$." } },
            { question: { fr: "$X \\sim \\mathcal{G}(0{,}5)$. Calculer $P(X > 3)$.", en: "$X \\sim \\mathcal{G}(0.5)$: $P(X > 3)$?" }, answers: ["0.125", "1/8"], hint: { fr: "$(0{,}5)^3$.", en: "$0.125$." }, solution: { fr: "$0{,}125$.", en: "$0.125$." } },
            { question: { fr: "$X \\sim \\mathcal{P}(16)$. Calculer $\\sigma(X)$.", en: "$X \\sim \\mathcal{P}(16)$: $\\sigma(X)$?" }, answers: ["4"], hint: { fr: "$\\sqrt{16}$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "$X \\sim \\mathcal{G}(0{,}2)$. Calculer $V(X)$.", en: "$X \\sim \\mathcal{G}(0.2)$: $V(X)$?" }, answers: ["20"], hint: { fr: "$0{,}8 / 0{,}04$.", en: "$20$." }, solution: { fr: "$20$.", en: "$20$." } }
          ]
        }
      ]
    },
    {
      id: "pc-algebre",
      name: { fr: "Diagonalisation (PC)", en: "Diagonalization (PC)" },
      icon: "λ",
      chapters: [
        {
          id: "pc-diag-sym",
          title: { fr: "Espaces euclidiens et endomorphismes symétriques (théorème spectral)", en: "Euclidean Spaces & Symmetric Matrices (Spectral Theorem)" },
          subtitle: { fr: "Matrices symétriques réelles, diagonalisation orthogonale et puissances $A^n$", en: "Real symmetric matrices, orthogonal diagonalization & powers $A^n$" },
          sections: [
            {
              title: { fr: "1. Diagonalisation et calcul de $A^n$", en: "1. Diagonalization & Matrix Powers $A^n$" },
              content: {
                fr: "**Principe :** Toute matrice symétrique réelle $A^T = A$ est diagonalisable dans une base orthonormée. Plus généralement, si $A = P D P^{-1}$, alors $A^n = P D^n P^{-1}$.\nLes valeurs propres $\\lambda_i$ vérifient $\\sum \\lambda_i = \\text{Tr}(A)$ et $\\prod \\lambda_i = \\det(A)$.",
                en: "Every real symmetric matrix is orthogonally diagonalizable. If $A = P D P^{-1}$, then $A^n = P D^n P^{-1}$, with $\\sum \\lambda_i = \\text{Tr}(A)$ and $\\prod \\lambda_i = \\det(A)$."
              },
              tip: {
                fr: "Une matrice symétrique réelle a TOUTES ses valeurs propres réelles — jamais de racines complexes non réelles !",
                en: "A real symmetric matrix ALWAYS has real eigenvalues!"
              },
              formula: "$$A = P D P^{-1} \\implies A^n = P D^n P^{-1}$$",
              example: {
                problem: { fr: "Calculer $\\text{Tr}(A^2)$ pour $A = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$.", en: "Compute $\\text{Tr}(A^2)$ for $\\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$." },
                steps: [
                  { title: { fr: "Trouver les valeurs propres", en: "Find the eigenvalues" }, detail: { fr: "$\\text{Tr}(A)=6$ et $\\det(A)=8 \\implies \\lambda^2 - 6\\lambda + 8 = 0 \\implies \\lambda_1 = 2, \\lambda_2 = 4$.", en: "$\\lambda_1 = 2, \\lambda_2 = 4$." } },
                  { title: { fr: "Sommer les carrés des valeurs propres", en: "Sum the squared eigenvalues" }, detail: { fr: "$\\text{Tr}(A^2) = \\lambda_1^2 + \\lambda_2^2 = 4 + 16 = 20$.", en: "$4 + 16 = 20$." } }
                ],
                conclusion: { fr: "$\\text{Tr}(A^2) = 20$.", en: "$\\text{Tr}(A^2) = 20$." }
              },
              exercises: [
                { question: { fr: "Plus grande valeur propre de $\\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$ ?", en: "Largest eigenvalue of $\\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$?" }, answers: ["4"], hint: { fr: "$3 + 1$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
                { question: { fr: "Plus petite valeur propre de $\\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$ ?", en: "Smallest eigenvalue of $\\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$?" }, answers: ["2"], hint: { fr: "$3 - 1$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
                { question: { fr: "Si $\\text{Sp}(A) = \\{2, 5\\}$, calculer $\\det(A^2)$.", en: "If $\\text{Sp}(A)=\\{2,5\\}$, compute $\\det(A^2)$." }, answers: ["100"], hint: { fr: "$(2\\times 5)^2$.", en: "$100$." }, solution: { fr: "$100$.", en: "$100$." } },
                { question: { fr: "Si $\\text{Sp}(A) = \\{1, 3\\}$, calculer $\\text{Tr}(A^3)$.", en: "If $\\text{Sp}(A)=\\{1,3\\}$, compute $\\text{Tr}(A^3)$." }, answers: ["28"], hint: { fr: "$1 + 27$.", en: "$28$." }, solution: { fr: "$28$.", en: "$28$." } },
                { question: { fr: "Pour $A = \\begin{pmatrix} 2 & 0 \\\\ 0 & 5 \\end{pmatrix}$, plus grande valeur propre de $A + 3I_2$ ?", en: "Largest eigenvalue of $\\text{diag}(2,5) + 3I_2$?" }, answers: ["8"], hint: { fr: "$5 + 3$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
                { question: { fr: "Si $A$ est symétrique réelle de valeurs propres $2$ et $2$, quelle est sa trace ?", en: "Trace of a $2\\times 2$ matrix with double eigenvalue $2$?" }, answers: ["4"], hint: { fr: "$2 + 2$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
                { question: { fr: "Produit des valeurs propres de $\\begin{pmatrix} 4 & 2 \\\\ 2 & 4 \\end{pmatrix}$ ?", en: "Product of eigenvalues of $\\begin{pmatrix} 4 & 2 \\\\ 2 & 4 \\end{pmatrix}$?" }, answers: ["12"], hint: { fr: "$16 - 4$.", en: "$12$." }, solution: { fr: "$12$.", en: "$12$." } },
                { question: { fr: "Si $A$ est un projecteur ($A^2 = A$) de rang $3$ en taille $5\\times 5$, que vaut $\\text{Tr}(A)$ ?", en: "Trace of a rank-$3$ projection matrix?" }, answers: ["3"], hint: { fr: "Valeurs propres $1$ (3 fois) et $0$ (2 fois).", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
                { question: { fr: "Si $\\lambda = 4$ est valeur propre de $A$, quelle est la valeur propre correspondante de $A^{-1}$ ?", en: "If $4$ is an eigenvalue of invertible $A$, corresponding eigenvalue of $A^{-1}$?" }, answers: ["0.25", "1/4"], hint: { fr: "$1/4$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
                { question: { fr: "Somme des valeurs propres de $\\begin{pmatrix} 7 & 3 \\\\ 3 & -1 \\end{pmatrix}$ ?", en: "Sum of eigenvalues of $\\begin{pmatrix} 7 & 3 \\\\ 3 & -1 \\end{pmatrix}$?" }, answers: ["6"], hint: { fr: "$7 - 1$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } }
              ]
            }
          ],
          conclusionTest: [
            { question: { fr: "Plus grande valeur propre de $\\begin{pmatrix} 4 & 2 \\\\ 2 & 4 \\end{pmatrix}$ ?", en: "Largest eigenvalue of $\\begin{pmatrix} 4 & 2 \\\\ 2 & 4 \\end{pmatrix}$?" }, answers: ["6"], hint: { fr: "$4+2$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Si $\\text{Sp}(A)=\\{1,2,3\\}$, calculer $\\text{Tr}(A^2)$.", en: "If $\\text{Sp}(A)=\\{1,2,3\\}$, find $\\text{Tr}(A^2)$." }, answers: ["14"], hint: { fr: "$1+4+9$.", en: "$14$." }, solution: { fr: "$14$.", en: "$14$." } },
            { question: { fr: "Si $\\text{Sp}(A)=\\{1,2,3\\}$, calculer $\\det(A)$.", en: "If $\\text{Sp}(A)=\\{1,2,3\\}$, find $\\det(A)$." }, answers: ["6"], hint: { fr: "$1\\times 2\\times 3$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Valeur propre de $A + 5I$ associée à $\\lambda = 2$ ?", en: "Eigenvalue of $A+5I$ for $\\lambda=2$?" }, answers: ["7"], hint: { fr: "$2+5$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
            { question: { fr: "Trace d'une matrice $4\\times 4$ égale à $3I_4$ ?", en: "Trace of $3I_4$?" }, answers: ["12"], hint: { fr: "$4\\times 3$.", en: "$12$." }, solution: { fr: "$12$.", en: "$12$." } }
          ]
        }
      ]
    }
  ]
};

window.CURRICULUM_PSI = {
  id: "psi",
  cycle: "prepa",
  prepaYear: 2,
  shortName: { fr: "PSI", en: "PSI" },
  name: { fr: "Prépa Spé · PSI", en: "CPGE Year 2 · PSI" },
  themes: [
    {
      id: "psi-algebre",
      name: { fr: "Réduction & Systèmes Différentiels (PSI)", en: "Reduction & Linear Systems (PSI)" },
      icon: "λ",
      chapters: [
        {
          id: "psi-sys-diff",
          title: { fr: "Équations et systèmes différentiels linéaires $X' = AX$", en: "Linear Differential Equations & Systems $X' = AX$" },
          subtitle: { fr: "Découplage par diagonalisation, solutions exponentielles et stabilité", en: "Decoupling via diagonalization, exponential solutions & stability" },
          sections: [
            {
              title: { fr: "1. Résoudre $X' = AX$ par diagonalisation", en: "1. Solving $X' = AX$ via Diagonalization" },
              content: {
                fr: "**Découpler un système différentiel linéaire :**\nSi $A = P D P^{-1}$ avec $D = \\text{diag}(\\lambda_1, \\dots, \\lambda_n)$, on pose le changement de base $Y = P^{-1} X$. Le système devient **$Y' = D Y$**, soit $n$ équations scalaires indépendantes $y_i' = \\lambda_i y_i \\iff y_i(t) = c_i e^{\\lambda_i t}$ !\nOn retrouve $X(t) = P Y(t) = \\sum c_i e^{\\lambda_i t} V_i$ où $V_i$ sont les vecteurs propres.",
                en: "**Decoupling $X' = AX$:** Write $A = P D P^{-1}$ and set $Y = P^{-1}X$, giving independent equations $y_i' = \\lambda_i y_i \\implies X(t) = \\sum c_i e^{\\lambda_i t} V_i$."
              },
              tip: {
                fr: "Stabilité en SI / Physique : toutes les solutions tendent vers $0$ en $+\\infty$ ssi toutes les valeurs propres ont une partie réelle **strictement négative** ($\\text{Re}(\\lambda_i) < 0$) !",
                en: "Stability criterion: all solutions decay to $0$ as $t \\to +\\infty$ iff $\\text{Re}(\\lambda_i) < 0$ for all eigenvalues!"
              },
              formula: "$$X' = AX \\text{ et } A = PDP^{-1} \\implies X(t) = \\sum_{i=1}^n c_i e^{\\lambda_i t} V_i$$",
              example: {
                problem: { fr: "Déterminer les modes propres (valeurs propres) du système $X' = \\begin{pmatrix} -3 & 1 \\\\ 1 & -3 \\end{pmatrix} X$ et conclure sur sa stabilité.", en: "Find the eigenvalues of $X' = \\begin{pmatrix} -3 & 1 \\\\ 1 & -3 \\end{pmatrix} X$ and check stability." },
                steps: [
                  { title: { fr: "Calculer $\\chi_A(\\lambda)$", en: "Compute $\\chi_A(\\lambda)$" }, detail: { fr: "$\\text{Tr}(A) = -6$ et $\\det(A) = 9 - 1 = 8 \\implies \\lambda^2 + 6\\lambda + 8 = 0$.", en: "$\\lambda^2 + 6\\lambda + 8 = 0$." } },
                  { title: { fr: "Trouver les valeurs propres", en: "Find the eigenvalues" }, detail: { fr: "$(\\lambda + 2)(\\lambda + 4) = 0 \\implies \\lambda_1 = -2$ et $\\lambda_2 = -4$.", en: "$\\lambda_1 = -2, \\lambda_2 = -4$." } },
                  { title: { fr: "Étudier la stabilité", en: "Check stability" }, detail: { fr: "Les deux valeurs propres sont $< 0$, donc $e^{-2t} \\to 0$ et $e^{-4t} \\to 0$ : le système est asymptotiquement stable.", en: "Both eigenvalues are negative $\\implies$ asymptotically stable." } }
                ],
                conclusion: { fr: "$\\text{Sp}(A) = \\{-4 ; -2\\}$ : le système est stable.", en: "$\\text{Sp}(A) = \\{-4, -2\\}$: stable system." }
              },
              exercises: [
                { question: { fr: "Plus grande valeur propre de $A = \\begin{pmatrix} -3 & 1 \\\\ 1 & -3 \\end{pmatrix}$ ?", en: "Largest eigenvalue of $\\begin{pmatrix} -3 & 1 \\\\ 1 & -3 \\end{pmatrix}$?" }, answers: ["-2"], hint: { fr: "$-3 + 1$.", en: "$-2$." }, solution: { fr: "$-2$.", en: "$-2$." } },
                { question: { fr: "Dimension de l'espace des solutions de $X' = AX$ pour $A \\in \\mathcal{M}_3(\\mathbb{R})$ ?", en: "Dimension of solution space of $X' = AX$ for $3\\times 3$ $A$?" }, answers: ["3"], hint: { fr: "$n = 3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
                { question: { fr: "Pour $A = \\begin{pmatrix} -1 & 0 \\\\ 0 & -5 \\end{pmatrix}$, limite de $\\|X(t)\\|$ quand $t \\to +\\infty$ ?", en: "Limit of $\\|X(t)\\|$ as $t \\to +\\infty$ for $A = \\text{diag}(-1, -5)$?" }, answers: ["0"], hint: { fr: "Valeurs propres $< 0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
                { question: { fr: "Si $X' = AX$ avec $A = \\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}$ et $X(0) = \\begin{pmatrix} 1 \\\\ 4 \\end{pmatrix}$, 1ère coordonnée de $X(\\ln 2)$ ?", en: "For $A=\\text{diag}(2,3)$ and $X(0)=(1,4)^T$, first entry of $X(\\ln 2)$?" }, answers: ["4"], hint: { fr: "$e^{2\\ln 2} = 4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
                { question: { fr: "Trace de la matrice compagnon de $y'' + 5y' + 6y = 0$, soit $\\begin{pmatrix} 0 & 1 \\\\ -6 & -5 \\end{pmatrix}$ ?", en: "Trace of companion matrix $\\begin{pmatrix} 0 & 1 \\\\ -6 & -5 \\end{pmatrix}$?" }, answers: ["-5"], hint: { fr: "$0 + (-5)$.", en: "$-5$." }, solution: { fr: "$-5$.", en: "$-5$." } },
                { question: { fr: "Déterminant de cette même matrice compagnon $\\begin{pmatrix} 0 & 1 \\\\ -6 & -5 \\end{pmatrix}$ ?", en: "Determinant of $\\begin{pmatrix} 0 & 1 \\\\ -6 & -5 \\end{pmatrix}$?" }, answers: ["6"], hint: { fr: "$0 - (-6)$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
                { question: { fr: "Si $\\text{Sp}(A) = \\{-1, -4\\}$, somme des valeurs propres de $A$ ?", en: "Sum of eigenvalues $\\{-1, -4\\}$?" }, answers: ["-5"], hint: { fr: "$-1 - 4$.", en: "$-5$." }, solution: { fr: "$-5$.", en: "$-5$." } },
                { question: { fr: "Si $V$ est vecteur propre de $A$ associé à $\\lambda = 0$, que vaut $A V$ ? (norme)", en: "Norm of $AV$ when $AV = 0\\cdot V$?" }, answers: ["0"], hint: { fr: "$0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
                { question: { fr: "Plus grande valeur propre de $\\begin{pmatrix} 0 & 1 \\\\ -6 & -5 \\end{pmatrix}$ ?", en: "Largest eigenvalue of $\\begin{pmatrix} 0 & 1 \\\\ -6 & -5 \\end{pmatrix}$?" }, answers: ["-2"], hint: { fr: "$\\lambda^2 + 5\\lambda + 6 = 0$, racines $-2$ et $-3$.", en: "$-2$." }, solution: { fr: "$-2$.", en: "$-2$." } },
                { question: { fr: "Pour $A = 2 I_3$, valeur de $e^{t A}$ en $t = 0$ : que vaut $\\text{Tr}(e^{0\\cdot A})$ ?", en: "What is $\\text{Tr}(e^{0\\cdot A})$ for $3\\times 3$ $A$?" }, answers: ["3"], hint: { fr: "$e^0 = I_3$, de trace $3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } }
              ]
            }
          ],
          conclusionTest: [
            { question: { fr: "Plus petite valeur propre de $\\begin{pmatrix} -4 & 1 \\\\ 1 & -4 \\end{pmatrix}$ ?", en: "Smallest eigenvalue of $\\begin{pmatrix} -4 & 1 \\\\ 1 & -4 \\end{pmatrix}$?" }, answers: ["-5"], hint: { fr: "$-4 - 1$.", en: "$-5$." }, solution: { fr: "$-5$.", en: "$-5$." } },
            { question: { fr: "Dimension de l'espace des solutions de $X' = AX$ pour $A \\in \\mathcal{M}_4(\\mathbb{R})$ ?", en: "Dimension of solution space for $4\\times 4$ $A$?" }, answers: ["4"], hint: { fr: "$4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Si $\\text{Sp}(A) = \\{-2, -3\\}$, le système $X' = AX$ est-il stable ? (1 = oui, 0 = non)", en: "Is $X'=AX$ stable for $\\text{Sp}(A)=\\{-2,-3\\}$? (1=yes, 0=no)" }, answers: ["1"], hint: { fr: "Toutes $< 0$.", en: "$1$." }, solution: { fr: "Oui ($1$).", en: "$1$." } },
            { question: { fr: "Déterminant de $\\begin{pmatrix} 0 & 1 \\\\ -12 & -7 \\end{pmatrix}$ ?", en: "Determinant of $\\begin{pmatrix} 0 & 1 \\\\ -12 & -7 \\end{pmatrix}$?" }, answers: ["12"], hint: { fr: "$12$.", en: "$12$." }, solution: { fr: "$12$.", en: "$12$." } },
            { question: { fr: "Trace de $e^{0 \\cdot A}$ pour $A \\in \\mathcal{M}_5(\\mathbb{R})$ ?", en: "Trace of $e^{0\\cdot A}$ for $5\\times 5$ $A$?" }, answers: ["5"], hint: { fr: "$\\text{Tr}(I_5) = 5$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } }
          ]
        }
      ]
    },
    {
      id: "psi-analyse",
      name: { fr: "Séries & Intégrales (PSI)", en: "Series & Integrals (PSI)" },
      icon: "∫",
      chapters: [
        {
          id: "psi-series-entieres",
          title: { fr: "Séries entières et rayon de convergence", en: "Power Series & Radius of Convergence" },
          subtitle: { fr: "Rayon $R$, sommes classiques, dérivation et intégration terme à terme", en: "Radius $R$, classic sums & term-by-term differentiation/integration" },
          sections: [
            {
              title: { fr: "1. Séries entières et critères de convergence", en: "1. Power Series & Convergence Criteria" },
              content: {
                fr: "Sur son disque ouvert de convergence $|z| < R$, une série entière $S(x) = \\sum_{n=0}^{+\\infty} a_n x^n$ est **$\\mathcal{C}^\\infty$** et se **dérive / s'intègre terme à terme** en conservant exactement le **même rayon $R$** !",
                en: "Inside $|x| < R$, a power series $\\sum a_n x^n$ is $\\mathcal{C}^\\infty$ and can be differentiated or integrated term-by-term with the **same radius $R$**!"
              },
              tip: {
                fr: "Pour calculer $\\sum_{n=1}^{+\\infty} n x^{n-1}$, reconnais la dérivée de $\\frac{1}{1-x}$, soit $\\frac{1}{(1-x)^2}$ !",
                en: "Spot $\\sum_{n\\ge 1} n x^{n-1}$ as the derivative of $\\frac{1}{1-x}$, which is $\\frac{1}{(1-x)^2}$!"
              },
              formula: "$$\\sum_{n=1}^{+\\infty} n x^{n-1} = \\frac{1}{(1-x)^2} \\; (|x| < 1) \\quad ; \\quad \\sum_{n=0}^{+\\infty} \\frac{x^n}{n!} = e^x$$",
              example: {
                problem: { fr: "Calculer la somme $S = \\sum_{n=1}^{+\\infty} \\frac{n}{2^n}$.", en: "Compute $S = \\sum_{n=1}^{+\\infty} \\frac{n}{2^n}$." },
                steps: [
                  { title: { fr: "Factoriser par $x = \\frac{1}{2}$", en: "Factor out $x = 1/2$" }, detail: { fr: "$S = x \\sum_{n=1}^{+\\infty} n x^{n-1} = \\frac{x}{(1-x)^2}$ pour $|x| < 1$.", en: "$S = \\frac{x}{(1-x)^2}$." } },
                  { title: { fr: "Évaluer en $x = \\frac{1}{2}$", en: "Evaluate at $x = 1/2$" }, detail: { fr: "$S = \\frac{1/2}{(1/2)^2} = \\frac{1/2}{1/4} = 2$.", en: "$S = 2$." } }
                ],
                conclusion: { fr: "$\\sum_{n=1}^{+\\infty} \\frac{n}{2^n} = 2$.", en: "The sum equals $2$." }
              },
              exercises: [
                { question: { fr: "Calculer $\\sum_{n=1}^{+\\infty} n \\left(\\frac{1}{2}\\right)^{n-1}$.", en: "Compute $\\sum_{n=1}^{+\\infty} n(1/2)^{n-1}$." }, answers: ["4"], hint: { fr: "$\\frac{1}{(1-1/2)^2}$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
                { question: { fr: "Rayon de convergence de $\\sum (n+1) z^n$ ?", en: "Radius of convergence of $\\sum (n+1)z^n$?" }, answers: ["1"], hint: { fr: "Dérivée de $\\sum z^n$, même rayon $1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
                { question: { fr: "Calculer $\\int_0^{+\\infty} 3 e^{-3t}\\,dt$.", en: "Compute $\\int_0^{+\\infty} 3e^{-3t}\\,dt$." }, answers: ["1"], hint: { fr: "$3/3$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
                { question: { fr: "Rayon de convergence de $\\sum 2^n z^n$ ?", en: "Radius of $\\sum 2^n z^n$?" }, answers: ["0.5", "1/2"], hint: { fr: "$1/2$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
                { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\frac{(\\ln 3)^n}{n!}$.", en: "Compute $\\sum_{n=0}^{+\\infty} (\\ln 3)^n / n!$." }, answers: ["3"], hint: { fr: "$e^{\\ln 3}$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
                { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\left(\\frac{1}{5}\\right)^n$ (décimal ou fraction).", en: "Compute $\\sum_{n=0}^{+\\infty} (1/5)^n$." }, answers: ["1.25", "5/4"], hint: { fr: "$1/(4/5)$.", en: "$5/4$." }, solution: { fr: "$1{,}25$.", en: "$1.25$." } },
                { question: { fr: "Calculer $\\int_1^{+\\infty} \\frac{2}{t^3}\\,dt$.", en: "Compute $\\int_1^{+\\infty} 2t^{-3}\\,dt$." }, answers: ["1"], hint: { fr: "$[-1/t^2]_1^\\infty$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
                { question: { fr: "Rayon de convergence de $\\sum \\frac{z^n}{7^n}$ ?", en: "Radius of $\\sum z^n/7^n$?" }, answers: ["7"], hint: { fr: "$7$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
                { question: { fr: "Calculer $\\sum_{n=1}^{+\\infty} \\frac{n}{3^n}$ (décimal ou fraction).", en: "Compute $\\sum_{n=1}^{+\\infty} n/3^n$." }, answers: ["0.75", "3/4"], hint: { fr: "$\\frac{1/3}{(2/3)^2} = 3/4$.", en: "$3/4$." }, solution: { fr: "$0{,}75$.", en: "$0.75$." } },
                { question: { fr: "Calculer $\\int_0^1 \\frac{3}{2\\sqrt{t}}\\,dt$.", en: "Compute $\\int_0^1 \\frac{3}{2\\sqrt{t}}\\,dt$." }, answers: ["3"], hint: { fr: "$[3\\sqrt{t}]_0^1$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } }
              ]
            }
          ],
          conclusionTest: [
            { question: { fr: "Calculer $\\sum_{n=1}^{+\\infty} \\frac{n}{2^n}$.", en: "Compute $\\sum_{n=1}^{+\\infty} n/2^n$." }, answers: ["2"], hint: { fr: "$2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Calculer $\\int_0^{+\\infty} 8e^{-4t}\\,dt$.", en: "Compute $\\int_0^{+\\infty} 8e^{-4t}\\,dt$." }, answers: ["2"], hint: { fr: "$8/4$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Rayon de convergence de $\\sum \\frac{n^3 z^n}{4^n}$ ?", en: "Radius of $\\sum n^3 z^n / 4^n$?" }, answers: ["4"], hint: { fr: "$4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Calculer $\\sum_{n=0}^{+\\infty} \\frac{(\\ln 7)^n}{n!}$.", en: "Compute $\\sum (\\ln 7)^n/n!$." }, answers: ["7"], hint: { fr: "$7$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
            { question: { fr: "Calculer $\\int_1^{+\\infty} \\frac{4}{t^5}\\,dt$.", en: "Compute $\\int_1^{+\\infty} 4t^{-5}\\,dt$." }, answers: ["1"], hint: { fr: "$[-1/t^4]_1^\\infty$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
          ]
        }
      ]
    },
    {
      id: "psi-euclidiens",
      name: { fr: "Espaces Euclidiens (PSI)", en: "Euclidean Spaces (PSI)" },
      icon: "⊥",
      chapters: [
        {
          id: "psi-isometries",
          title: { fr: "Matrices orthogonales et isométries", en: "Orthogonal Matrices & Isometries" },
          subtitle: { fr: "$O_n(\\mathbb{R})$, $SO_n(\\mathbb{R})$, rotations et symétries", en: "$O_n(\\mathbb{R})$, $SO_n(\\mathbb{R})$, rotations & reflections" },
          sections: [
            {
              title: { fr: "1. Groupe orthogonal $O_n(\\mathbb{R})$ et isométries", en: "1. Orthogonal Group $O_n(\\mathbb{R})$ & Isometries" },
              content: {
                fr: "Une matrice $P$ est **orthogonale** ($P \\in O_n(\\mathbb{R})$) ssi **$P^T P = I_n$** (soit $P^{-1} = P^T$), ce qui équivaut à dire que ses colonnes forment une **base orthonormée**.\n- $\\det(P) = +1$ : isométrie **directe** ($SO_n(\\mathbb{R})$, ex. rotation).\n- $\\det(P) = -1$ : isométrie **indirecte** (ex. réflexion).",
                en: "$P \\in O_n(\\mathbb{R}) \\iff P^T P = I_n \\iff$ columns form an orthonormal basis. $\\det P = +1$ is a rotation/direct isometry ($SO_n$); $\\det P = -1$ is indirect."
              },
              tip: {
                fr: "Pour une rotation 3D d'angle $\\theta$, la trace vaut toujours **$\\text{Tr}(R) = 1 + 2\\cos(\\theta)$** !",
                en: "For any 3D rotation of angle $\\theta$, always remember **$\\text{Tr}(R) = 1 + 2\\cos\\theta$**!"
              },
              formula: "$$P \\in O_n(\\mathbb{R}) \\iff P^{-1} = P^T \\quad ; \\quad \\text{Tr}(R_{\\theta}^{3D}) = 1 + 2\\cos\\theta$$",
              example: {
                problem: { fr: "Une rotation 3D a pour trace $2$. Quel est son angle $\\theta \\in [0 ; \\pi]$ (en degrés) ?", en: "A 3D rotation has trace $2$. Find its angle $\\theta \\in [0, \\pi]$ in degrees." },
                steps: [
                  { title: { fr: "Utiliser $\\text{Tr}(R) = 1 + 2\\cos\\theta$", en: "Use $\\text{Tr}(R) = 1 + 2\\cos\\theta$" }, detail: { fr: "$1 + 2\\cos\\theta = 2 \\implies \\cos\\theta = \\frac{1}{2}$.", en: "$\\cos\\theta = 1/2$." } },
                  { title: { fr: "Conclure sur l'angle", en: "Find $\\theta$" }, detail: { fr: "$\\theta = \\frac{\\pi}{3} = 60^\\circ$.", en: "$\\theta = 60^\\circ$." } }
                ],
                conclusion: { fr: "L'angle de la rotation vaut $60^\\circ$ ($\\frac{\\pi}{3}$ rad).", en: "The rotation angle is $60^\\circ$." }
              },
              exercises: [
                { question: { fr: "Trace d'une rotation 3D d'angle $90^\\circ$ ($\\frac{\\pi}{2}$) ?", en: "Trace of a $90^\\circ$ 3D rotation?" }, answers: ["1"], hint: { fr: "$1 + 2\\cos(90^\\circ) = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
                { question: { fr: "Trace d'une rotation 3D d'angle $180^\\circ$ (demi-tour) ?", en: "Trace of a $180^\\circ$ 3D rotation?" }, answers: ["-1"], hint: { fr: "$1 + 2(-1)$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } },
                { question: { fr: "Trace d'une rotation 2D d'angle $60^\\circ$ ?", en: "Trace of a $60^\\circ$ 2D rotation?" }, answers: ["1"], hint: { fr: "$2\\cos(60^\\circ) = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
                { question: { fr: "Pour $P \\in O_n(\\mathbb{R})$, norme de chaque colonne de $P$ ?", en: "Norm of each column of $P \\in O_n(\\mathbb{R})$?" }, answers: ["1"], hint: { fr: "Base orthonormée.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
                { question: { fr: "Déterminant de $-I_3$ ?", en: "Determinant of $-I_3$?" }, answers: ["-1"], hint: { fr: "$(-1)^3$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } },
                { question: { fr: "Déterminant de $-I_2$ ?", en: "Determinant of $-I_2$?" }, answers: ["1"], hint: { fr: "$(-1)^2 = 1$ (rotation de $\\pi$).", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
                { question: { fr: "Si $P \\in O_3(\\mathbb{R})$ et $\\|x\\| = 7$, calculer $\\|P^T x\\|$.", en: "If $P \\in O_3(\\mathbb{R})$ and $\\|x\\|=7$, find $\\|P^T x\\|$." }, answers: ["7"], hint: { fr: "$P^T \\in O_3(\\mathbb{R})$ conserve la norme.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
                { question: { fr: "Module de toute valeur propre complexe d'une matrice orthogonale ?", en: "Modulus of any complex eigenvalue of an orthogonal matrix?" }, answers: ["1"], hint: { fr: "$|\\lambda| = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
                { question: { fr: "Trace d'une rotation 3D d'angle $0$ ($I_3$) ?", en: "Trace of $I_3$?" }, answers: ["3"], hint: { fr: "$1 + 2(1)$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
                { question: { fr: "Si $P, Q \\in SO_3(\\mathbb{R})$, que vaut $\\det(PQ)$ ?", en: "If $P, Q \\in SO_3(\\mathbb{R})$, what is $\\det(PQ)$?" }, answers: ["1"], hint: { fr: "$1 \\times 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
              ]
            }
          ],
          conclusionTest: [
            { question: { fr: "Trace d'une rotation 3D d'angle $\\frac{\\pi}{3}$ ?", en: "Trace of a $\\pi/3$ 3D rotation?" }, answers: ["2"], hint: { fr: "$1 + 2(1/2)$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Trace d'une rotation 2D d'angle $\\frac{\\pi}{2}$ ?", en: "Trace of a $\\pi/2$ 2D rotation?" }, answers: ["0"], hint: { fr: "$2\\cos(\\pi/2)$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Module de toute valeur propre d'une matrice de $O_n(\\mathbb{R})$ ?", en: "Modulus of any eigenvalue of $P \\in O_n(\\mathbb{R})$?" }, answers: ["1"], hint: { fr: "$1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Déterminant d'une réflexion dans $\\mathbb{R}^3$ ?", en: "Determinant of a reflection in $\\mathbb{R}^3$?" }, answers: ["-1"], hint: { fr: "$-1$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } },
            { question: { fr: "Pour $P \\in O_n(\\mathbb{R})$, que vaut $\\det(P^T P)$ ?", en: "For $P \\in O_n(\\mathbb{R})$, what is $\\det(P^T P)$?" }, answers: ["1"], hint: { fr: "$\\det(I_n) = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
          ]
        }
      ]
    }
  ]
};
