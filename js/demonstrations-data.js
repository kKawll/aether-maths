// Rigorous, step-by-step Theorem Proofs ("Démonstrations exigibles") for Maths Expertes & Prépa (MPSI, PCSI, MP, PC, PSI)
window.DemonstrationsAPI = (function() {
  const PROOFS = {
    // =========================================================================
    // TERMINALE MATHS EXPERTES (3 chapitres)
    // =========================================================================
    "exp-complexes-algebre": [
      {
        title: {
          fr: "Somme des racines $n$-ièmes de l'unité",
          en: "Sum of the $n$-th Roots of Unity"
        },
        tag: { fr: "ROC / Exigible Bac", en: "Required Proof" },
        statement: {
          fr: "Soit $n \\in \\mathbb{N}$ avec $n \\ge 2$ et $\\omega = e^{i\\frac{2\\pi}{n}}$. Les racines $n$-ièmes de l'unité sont $1, \\omega, \\omega^2, \\dots, \\omega^{n-1}$ et leur somme est nulle : $$\\sum_{k=0}^{n-1} \\omega^k = 0.$$",
          en: "Let $n \\ge 2$ and $\\omega = e^{i\\frac{2\\pi}{n}}$. The $n$-th roots of unity $1, \\omega, \\dots, \\omega^{n-1}$ satisfy $\\sum_{k=0}^{n-1} \\omega^k = 0$."
        },
        keyIdea: {
          fr: "Reconnaître une somme géométrique de raison $\\omega \\neq 1$ et utiliser $\\omega^n = 1$.",
          en: "Recognize a geometric sum with ratio $\\omega \\neq 1$ and apply $\\omega^n = 1$."
        },
        steps: [
          {
            title: { fr: "Vérifier que $\\omega \\neq 1$", en: "Verify that $\\omega \\neq 1$" },
            detail: {
              fr: "Comme $n \\ge 2$, on a $0 < \\frac{2\\pi}{n} \\le \\pi < 2\\pi$. L'argument de $\\omega = e^{i\\frac{2\\pi}{n}}$ n'est pas un multiple de $2\\pi$, donc $\\omega \\neq 1$.",
              en: "Since $n \\ge 2$, $0 < \\frac{2\\pi}{n} \\le \\pi < 2\\pi$, so $\\omega \\neq 1$."
            }
          },
          {
            title: { fr: "Appliquer la somme géométrique", en: "Apply the geometric series formula" },
            detail: {
              fr: "La somme $\\sum_{k=0}^{n-1} \\omega^k$ est la somme des $n$ premiers termes de la suite géométrique de raison $\\omega \\neq 1$ : $$\\sum_{k=0}^{n-1} \\omega^k = \\frac{1 - \\omega^n}{1 - \\omega}.$$",
              en: "Since $\\omega \\neq 1$, $\\sum_{k=0}^{n-1} \\omega^k = \\frac{1 - \\omega^n}{1 - \\omega}$."
            }
          },
          {
            title: { fr: "Utiliser $\\omega^n = 1$", en: "Use $\\omega^n = 1$" },
            detail: {
              fr: "Par la formule de Moivre, $\\omega^n = \\left(e^{i\\frac{2\\pi}{n}}\\right)^n = e^{i2\\pi} = 1$, donc le numérateur $1 - \\omega^n = 0$.",
              en: "By De Moivre's formula, $\\omega^n = e^{i2\\pi} = 1$, so the numerator vanishes."
            }
          }
        ],
        qed: {
          fr: "On obtient bien $\\sum_{k=0}^{n-1} e^{i\\frac{2k\\pi}{n}} = 0$ (géométriquement, l'isobarycentre du polygone régulier est l'origine $O$). $\\square$",
          en: "Hence $\\sum_{k=0}^{n-1} \\omega^k = 0$. $\\square$"
        }
      },
      {
        title: {
          fr: "Formule de Moivre par récurrence",
          en: "De Moivre's Formula by Induction"
        },
        tag: { fr: "Classique DS", en: "Classic Exam Proof" },
        statement: {
          fr: "Pour tout $\\theta \\in \\mathbb{R}$ et tout $n \\in \\mathbb{N}$ : $$(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta).$$",
          en: "For all $\\theta \\in \\mathbb{R}$ and $n \\in \\mathbb{N}$, $(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$."
        },
        keyIdea: {
          fr: "Raisonner par récurrence sur $n \\in \\mathbb{N}$ à l'aide des formules d'addition de $\\cos(a+b)$ et $\\sin(a+b)$.",
          en: "Use induction on $n$ together with the cosine and sine addition identities."
        },
        steps: [
          {
            title: { fr: "Initialisation ($n = 0$)", en: "Base case ($n = 0$)" },
            detail: {
              fr: "D'une part $(\\cos\\theta + i\\sin\\theta)^0 = 1$, et d'autre part $\\cos(0) + i\\sin(0) = 1 + 0 = 1$. La propriété $\\mathcal{P}(0)$ est vraie.",
              en: "LHS is $1$ and RHS is $\\cos 0 + i\\sin 0 = 1$."
            }
          },
          {
            title: { fr: "Hérédité", en: "Inductive step" },
            detail: {
              fr: "Supposons $\\mathcal{P}(n)$ vraie pour un $n \\in \\mathbb{N}$. Alors : $$(\\cos\\theta + i\\sin\\theta)^{n+1} = \\big(\\cos(n\\theta) + i\\sin(n\\theta)\\big)(\\cos\\theta + i\\sin\\theta)$$ $$= \\big(\\cos(n\\theta)\\cos\\theta - \\sin(n\\theta)\\sin\\theta\\big) + i\\big(\\sin(n\\theta)\\cos\\theta + \\cos(n\\theta)\\sin\\theta\\big).$$",
              en: "Assume $\\mathcal{P}(n)$ holds. Multiplying by $\\cos\\theta + i\\sin\\theta$ separates real and imaginary parts."
            }
          },
          {
            title: { fr: "Reconnaître les formules d'addition", en: "Apply addition formulas" },
            detail: {
              fr: "On reconnaît $\\cos(n\\theta + \\theta) = \\cos((n+1)\\theta)$ et $\\sin(n\\theta + \\theta) = \\sin((n+1)\\theta)$, d'où $\\mathcal{P}(n+1)$.",
              en: "The real part is $\\cos((n+1)\\theta)$ and the imaginary part is $\\sin((n+1)\\theta)$."
            }
          }
        ],
        qed: {
          fr: "Par principe de récurrence, la formule de Moivre est démontrée pour tout $n \\in \\mathbb{N}$ (et s'étend à $n \\in \\mathbb{Z}$ par passage à l'inverse). $\\square$",
          en: "By induction, De Moivre's formula holds for all $n \\in \\mathbb{N}$ (and extends to $\\mathbb{Z}$ via inverses). $\\square$"
        }
      }
    ],

    "exp-congruences-bezout": [
      {
        title: {
          fr: "Théorème de Gauss (à partir de Bézout)",
          en: "Gauss's Lemma (from Bézout's Identity)"
        },
        tag: { fr: "ROC / Exigible Bac", en: "Required Proof" },
        statement: {
          fr: "Soient $a, b, c \\in \\mathbb{Z}$. Si $a \\mid bc$ et $\\gcd(a, b) = 1$, alors $a \\mid c$.",
          en: "Let $a, b, c \\in \\mathbb{Z}$. If $a \\mid bc$ and $\\gcd(a, b) = 1$, then $a \\mid c$."
        },
        keyIdea: {
          fr: "Écrire une relation de Bézout $au + bv = 1$ puis multiplier toute l'égalité par $c$.",
          en: "Write Bézout's identity $au + bv = 1$ and multiply both sides by $c$."
        },
        steps: [
          {
            title: { fr: "Traduire les hypothèses", en: "Translate the hypotheses" },
            detail: {
              fr: "Comme $\\gcd(a, b) = 1$, le théorème de Bézout garantit l'existence de $u, v \\in \\mathbb{Z}$ tels que $au + bv = 1$. De plus, $a \\mid bc$ signifie qu'il existe $k \\in \\mathbb{Z}$ tel que $bc = ak$.",
              en: "By Bézout, $\\exists u, v \\in \\mathbb{Z}$ with $au + bv = 1$. Also $a \\mid bc \\implies bc = ak$ for some $k \\in \\mathbb{Z}$."
            }
          },
          {
            title: { fr: "Multiplier la relation de Bézout par $c$", en: "Multiply Bézout's identity by $c$" },
            detail: {
              fr: "En multipliant par $c$, on obtient : $$acu + bcv = c.$$",
              en: "Multiplying by $c$ yields $acu + bcv = c$."
            }
          },
          {
            title: { fr: "Factoriser par $a$", en: "Factor out $a$" },
            detail: {
              fr: "En remplaçant $bc$ par $ak$, il vient : $$c = acu + akv = a(cu + kv).$$ Or $cu + kv \\in \\mathbb{Z}$, donc $a$ divise $c$.",
              en: "Substituting $bc = ak$ gives $c = a(cu + kv)$ with $cu + kv \\in \\mathbb{Z}$, hence $a \\mid c$."
            }
          }
        ],
        qed: {
          fr: "Ainsi $a \\mid c$. $\\square$",
          en: "Therefore $a \\mid c$. $\\square$"
        }
      },
      {
        title: {
          fr: "Infinité des nombres premiers (Euclide)",
          en: "Infinitude of Prime Numbers (Euclid)"
        },
        tag: { fr: "ROC / Classique", en: "Classic Proof" },
        statement: {
          fr: "L'ensemble des nombres premiers $\\mathcal{P}$ est infini.",
          en: "There are infinitely many prime numbers."
        },
        keyIdea: {
          fr: "Raisonner par l'absurde en construisant $N = p_1 p_2 \\cdots p_k + 1$ et en étudiant un diviseur premier de $N$.",
          en: "Assume finitely many primes $p_1, \\dots, p_k$ and consider $N = p_1 \\cdots p_k + 1$."
        },
        steps: [
          {
            title: { fr: "Hypothèse par l'absurde", en: "Proof by contradiction setup" },
            detail: {
              fr: "Supposons par l'absurde qu'il n'existe qu'un nombre fini de nombres premiers, notés $p_1, p_2, \\dots, p_k$.",
              en: "Suppose for contradiction there are only finitely many primes $p_1, \\dots, p_k$."
            }
          },
          {
            title: { fr: "Construire l'entier $N$", en: "Construct $N$" },
            detail: {
              fr: "Posons $N = p_1 p_2 \\cdots p_k + 1$. Comme $N \\ge 2$, $N$ admet au moins un diviseur premier $p$.",
              en: "Set $N = p_1 \\cdots p_k + 1 \\ge 2$; it must have some prime divisor $p$."
            }
          },
          {
            title: { fr: "Exhiber la contradiction", en: "Derive the contradiction" },
            detail: {
              fr: "Comme $p$ est premier, il figure dans la liste : il existe $i$ tel que $p = p_i$. Donc $p \\mid p_1 \\cdots p_k$. Comme $p \\mid N$, $p$ divise la différence $N - p_1 \\cdots p_k = 1$, ce qui est impossible car $p \\ge 2$.",
              en: "Then $p = p_i$ divides both $N$ and $p_1 \\cdots p_k$, hence $p \\mid 1$, impossible since $p \\ge 2$."
            }
          }
        ],
        qed: {
          fr: "L'hypothèse est absurde : il existe une infinité de nombres premiers. $\\square$",
          en: "Contradiction! Thus there are infinitely many primes. $\\square$"
        }
      }
    ],

    "exp-matrices-markov": [
      {
        title: {
          fr: "Critère d'inversibilité et formule de $A^{-1}$ en taille $2 \\times 2$",
          en: "Invertibility Criterion & Inverse Formula for $2\\times 2$ Matrices"
        },
        tag: { fr: "ROC / Exigible Bac", en: "Required Proof" },
        statement: {
          fr: "Soit $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\in \\mathcal{M}_2(\\mathbb{R})$. $A$ est inversible si et seulement si $\\det(A) = ad - bc \\neq 0$, et alors : $$A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}.$$",
          en: "A $2\\times 2$ matrix $A$ is invertible iff $ad - bc \\neq 0$, with $A^{-1} = \\frac{1}{ad-bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$."
        },
        keyIdea: {
          fr: "Calculer le produit $A B$ où $B = \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$ et constater qu'il vaut $(ad - bc) I_2$.",
          en: "Multiply $A$ by its adjugate $B = \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$ to obtain $(ad-bc)I_2$."
        },
        steps: [
          {
            title: { fr: "Calcul du produit $A B$", en: "Compute $AB$" },
            detail: {
              fr: "Posons $B = \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$. Un calcul direct donne : $$AB = \\begin{pmatrix} ad - bc & -ab + ba \\\\ cd - dc & -cb + da \\end{pmatrix} = (ad - bc) I_2 = BA.$$",
              en: "Direct multiplication gives $AB = BA = (ad - bc)I_2$."
            }
          },
          {
            title: { fr: "Sens suffisant ($ad - bc \\neq 0$)", en: "Sufficiency ($ad - bc \\neq 0$)" },
            detail: {
              fr: "Si $ad - bc \\neq 0$, en divisant par $ad - bc$, on obtient $A \\left(\\frac{1}{ad-bc} B\\right) = I_2$. Donc $A$ est inversible d'inverse $\\frac{1}{ad-bc} B$.",
              en: "Dividing by $ad - bc \\neq 0$ immediately shows $A^{-1} = \\frac{1}{ad-bc}B$."
            }
          },
          {
            title: { fr: "Sens nécessaire ($A$ inversible)", en: "Necessity ($A$ invertible)" },
            detail: {
              fr: "Si $A$ est inversible et $ad - bc = 0$, alors $AB = 0$, donc en multipliant à gauche par $A^{-1}$ on aurait $B = 0$, soit $a = b = c = d = 0$, donc $A = 0$, impossible car la matrice nulle n'est pas inversible.",
              en: "If $A$ were invertible with $ad-bc=0$, then $AB=0 \\implies B=0 \\implies A=0$, contradiction."
            }
          }
        ],
        qed: {
          fr: "L'équivalence et la formule explicite de $A^{-1}$ sont établies. $\\square$",
          en: "Both directions and the inverse formula are proved. $\\square$"
        }
      },
      {
        title: {
          fr: "Convergence vers l'état stable d'une chaîne de Markov à $2$ états",
          en: "Convergence to the Stationary Distribution (2-State Markov Chain)"
        },
        tag: { fr: "Classique DS", en: "Classic Exam Proof" },
        statement: {
          fr: "Soit $M = \\begin{pmatrix} 1-a & a \\\\ b & 1-b \\end{pmatrix}$ avec $a, b \\in ]0 ; 1[$ et $\\pi_n = (x_n \\; y_n)$ telle que $\\pi_{n+1} = \\pi_n M$ et $x_0 + y_0 = 1$. Alors $\\pi_n$ converge vers l'unique état stable $\\pi = \\left(\\frac{b}{a+b} \\; ; \\; \\frac{a}{a+b}\\right)$.",
          en: "For $M = \\begin{pmatrix} 1-a & a \\\\ b & 1-b \\end{pmatrix}$ with $a,b\\in]0;1[$, $\\pi_n$ converges to $\\left(\\frac{b}{a+b}, \\frac{a}{a+b}\\right)$."
        },
        keyIdea: {
          fr: "Utiliser $y_n = 1 - x_n$ pour ramener $(x_n)$ à une suite arithmético-géométrique de raison $q = 1 - a - b \\in ]-1 ; 1[$.",
          en: "Substitute $y_n = 1 - x_n$ to obtain an arithmetic-geometric sequence with ratio $|1-a-b| < 1$."
        },
        steps: [
          {
            title: { fr: "Relation de récurrence sur $x_n$", en: "Recurrence for $x_n$" },
            detail: {
              fr: "Comme $x_n + y_n = 1$, on a $x_{n+1} = (1-a)x_n + b(1-x_n) = (1 - a - b) x_n + b$.",
              en: "Using $y_n = 1 - x_n$, $x_{n+1} = (1-a-b)x_n + b$."
            }
          },
          {
            title: { fr: "Point fixe et suite auxiliaire géométrique", en: "Fixed point & geometric shift" },
            detail: {
              fr: "Le point fixe vérifie $\\ell = (1-a-b)\\ell + b \\iff (a+b)\\ell = b \\iff \\ell = \\frac{b}{a+b}$. En posant $u_n = x_n - \\ell$, on obtient $u_{n+1} = (1 - a - b) u_n$, donc $u_n = (1-a-b)^n (x_0 - \\ell)$.",
              en: "With $\\ell = \\frac{b}{a+b}$, $x_n - \\ell = (1-a-b)^n(x_0 - \\ell)$."
            }
          },
          {
            title: { fr: "Passage à la limite", en: "Take the limit" },
            detail: {
              fr: "Comme $a, b \\in ]0 ; 1[$, on a $0 < a + b < 2$, donc $-1 < 1 - a - b < 1$. Ainsi $(1-a-b)^n \\to 0$, d'où $x_n \\to \\frac{b}{a+b}$ et $y_n = 1 - x_n \\to \\frac{a}{a+b}$.",
              en: "Since $a,b \\in ]0;1[$, $|1-a-b| < 1$, so $(1-a-b)^n \\to 0$ and $\\pi_n \\to \\pi$."
            }
          }
        ],
        qed: {
          fr: "Quelle que soit la distribution initiale $\\pi_0$, $(\\pi_n)$ converge vers l'unique état stable $\\pi$. $\\square$",
          en: "Regardless of $\\pi_0$, $\\pi_n$ converges to the unique stationary distribution $\\pi$. $\\square$"
        }
      }
    ],

    // =========================================================================
    // PRÉPA SUP — MPSI (3 chapitres)
    // =========================================================================
    "mpsi-dl": [
      {
        title: {
          fr: "Unicité du développement limité à l'ordre $n$ en $0$",
          en: "Uniqueness of the Order-$n$ Taylor Expansion (DL) at $0$"
        },
        tag: { fr: "Classique Khôlle MPSI", en: "MPSI Oral Exam Proof" },
        statement: {
          fr: "Si $f$ admet deux développements limités à l'ordre $n$ en $0$ : $f(x) = P(x) + o(x^n) = Q(x) + o(x^n)$ avec $P, Q \\in \\mathbb{R}_n[X]$, alors $P = Q$.",
          en: "If $f(x) = P(x) + o(x^n) = Q(x) + o(x^n)$ near $0$ with $\\deg P, \\deg Q \\le n$, then $P = Q$."
        },
        keyIdea: {
          fr: "Soustraire les deux DL pour obtenir $R(x) = P(x) - Q(x) = o(x^n)$ et montrer par l'absurde que tous les coefficients de $R$ sont nuls.",
          en: "Subtract to get $R(x) = P(x) - Q(x) = o(x^n)$ and examine the lowest non-zero term of $R$."
        },
        steps: [
          {
            title: { fr: "Différence des deux développements", en: "Take the difference" },
            detail: {
              fr: "Posons $R(X) = P(X) - Q(X) = \\sum_{k=0}^{n} c_k X^k$. Par soustraction : $R(x) = o(x^n)$ quand $x \\to 0$.",
              en: "Set $R(X) = P(X) - Q(X) = \\sum_{k=0}^n c_k X^k$; then $R(x) = o(x^n)$ as $x \\to 0$."
            }
          },
          {
            title: { fr: "Supposer $R \\neq 0$ et isoler la valuation $p$", en: "Assume $R \\neq 0$ and pick lowest index $p$" },
            detail: {
              fr: "Supposons par l'absurde $R \\neq 0$, et notons $p \\in \\{0, \\dots, n\\}$ le plus petit indice tel que $c_p \\neq 0$. Alors $R(x) = x^p (c_p + c_{p+1} x + \\dots + c_n x^{n-p})$.",
              en: "Let $p \\le n$ be the smallest index with $c_p \\neq 0$, so $R(x) = x^p(c_p + c_{p+1}x + \\dots)$."
            }
          },
          {
            title: { fr: "Diviser par $x^p$ et passer à la limite en $0$", en: "Divide by $x^p$ and let $x \\to 0$" },
            detail: {
              fr: "Pour $x \\neq 0$ : $\\frac{R(x)}{x^p} = c_p + c_{p+1} x + \\dots + c_n x^{n-p} \\xrightarrow{x \\to 0} c_p$. Or, comme $p \\le n$, $R(x) = o(x^n) = o(x^p)$, donc $\\frac{R(x)}{x^p} \\xrightarrow{x \\to 0} 0$. Par unicité de la limite, $c_p = 0$ : contradiction !",
              en: "$R(x)/x^p \\to c_p$, yet $R(x) = o(x^n) = o(x^p) \\implies R(x)/x^p \\to 0$, so $c_p = 0$, contradiction."
            }
          }
        ],
        qed: {
          fr: "Donc $R = 0$, c'est-à-dire $P = Q$ : la partie régulière d'un DL est unique. $\\square$",
          en: "Hence $R = 0$, i.e. $P = Q$. $\\square$"
        }
      },
      {
        title: {
          fr: "Formule de Taylor-Young (via Taylor avec reste intégral)",
          en: "Taylor-Young Theorem (from Integral Remainder)"
        },
        tag: { fr: "Théorème Fondamental", en: "Core Theorem" },
        statement: {
          fr: "Si $f$ est de classe $\\mathcal{C}^n$ au voisinage de $0$, alors : $$f(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(0)}{k!} x^k + o(x^n).$$",
          en: "If $f \\in \\mathcal{C}^n$ near $0$, then $f(x) = \\sum_{k=0}^n \\frac{f^{(k)}(0)}{k!} x^k + o(x^n)$."
        },
        keyIdea: {
          fr: "Raisonner par récurrence sur $n$ en intégrant le DL de $f'$ (qui est $\\mathcal{C}^{n-1}$), ou majorer directement le reste intégral.",
          en: "Use induction on $n$: apply the hypothesis to $f' \\in \\mathcal{C}^{n-1}$ and integrate via the Mean Value Theorem."
        },
        steps: [
          {
            title: { fr: "Initialisation ($n = 0$ et $n = 1$)", en: "Base cases ($n=0, 1$)" },
            detail: {
              fr: "Pour $n = 0$, $f$ est continue en $0$, donc $f(x) - f(0) \\to 0$, soit $f(x) = f(0) + o(1)$. Pour $n = 1$, par définition de la dérivabilité en $0$, $f(x) = f(0) + f'(0)x + o(x)$.",
              en: "For $n=0$, continuity gives $f(x) = f(0) + o(1)$. For $n=1$, differentiability gives $f(0) + f'(0)x + o(x)$."
            }
          },
          {
            title: { fr: "Hérédité : poser la fonction reste $g$", en: "Inductive step: define the remainder $g$" },
            detail: {
              fr: "Supposons le théorème vrai au rang $n-1$ et soit $f \\in \\mathcal{C}^n$. Posons $g(x) = f(x) - \\sum_{k=0}^{n} \\frac{f^{(k)}(0)}{k!} x^k$. Alors $g(0) = 0$ et pour tout $t$ voisin de $0$ : $$g'(t) = f'(t) - \\sum_{k=0}^{n-1} \\frac{f^{(k+1)}(0)}{k!} t^k.$$",
              en: "Let $g(x) = f(x) - \\sum_{k=0}^n \\frac{f^{(k)}(0)}{k!} x^k$. Then $g(0)=0$ and $g'(t)$ is the $(n-1)$-remainder of $f'$."
            }
          },
          {
            title: { fr: "Appliquer l'HR à $f'$ puis l'inégalité des accroissements finis", en: "Apply IH to $f'$ and MVT" },
            detail: {
              fr: "Comme $f' \\in \\mathcal{C}^{n-1}$, l'HR donne $g'(t) = o(t^{n-1})$. Soit $\\varepsilon > 0$ : il existe $\\eta > 0$ tel que $|t| \\le \\eta \\implies |g'(t)| \\le \\varepsilon |t|^{n-1}$. Par l'IAF (ou intégration entre $0$ et $x$), pour $|x| \\le \\eta$ : $$|g(x)| = \\left|\\int_0^x g'(t)\\,dt\\right| \\le \\varepsilon \\frac{|x|^n}{n} \\le \\varepsilon |x|^n.$$",
              en: "By IH, $|g'(t)| \\le \\varepsilon |t|^{n-1}$ near $0$. Integrating from $0$ to $x$ yields $|g(x)| \\le \\varepsilon |x|^n / n$."
            }
          }
        ],
        qed: {
          fr: "Ainsi $g(x) = o(x^n)$, ce qui achève la récurrence. $\\square$",
          en: "Hence $g(x) = o(x^n)$, completing the induction. $\\square$"
        }
      }
    ],

    "mpsi-ev-rang": [
      {
        title: {
          fr: "Théorème du rang ($\\dim E = \\dim \\ker u + \\text{rg } u$)",
          en: "Rank-Nullity Theorem"
        },
        tag: { fr: "Exigible Khôlle MPSI", en: "Core MPSI Proof" },
        statement: {
          fr: "Soient $E, F$ deux $\\mathbb{K}$-espaces vectoriels avec $\\dim(E) < +\\infty$, et $u \\in \\mathcal{L}(E, F)$. Alors : $$\\dim(E) = \\dim(\\ker u) + \\dim(\\text{Im } u).$$",
          en: "For $u \\in \\mathcal{L}(E, F)$ with $\\dim E < \\infty$, $\\dim E = \\dim(\\ker u) + \\dim(\\text{Im } u)$."
        },
        keyIdea: {
          fr: "Introduire un supplémentaire $H$ de $\\ker(u)$ dans $E$ et montrer que la restriction $u_{|H} : H \\to \\text{Im}(u)$ est un isomorphisme.",
          en: "Choose a complement $H$ of $\\ker(u)$ in $E$ and prove $u_{|H} : H \\to \\text{Im}(u)$ is an isomorphism."
        },
        steps: [
          {
            title: { fr: "Choisir un supplémentaire $H$ de $\\ker(u)$", en: "Pick a complement $H$ of $\\ker(u)$" },
            detail: {
              fr: "En dimension finie, tout sous-espace admet un supplémentaire : il existe $H \\subset E$ tel que $E = \\ker(u) \\oplus H$. On a donc $\\dim(E) = \\dim(\\ker u) + \\dim(H)$.",
              en: "In finite dimension, there exists $H$ such that $E = \\ker(u) \\oplus H$, so $\\dim E = \\dim(\\ker u) + \\dim H$."
            }
          },
          {
            title: { fr: "Montrer que $v = u_{|H} : H \\to \\text{Im}(u)$ est injective", en: "Prove $v = u_{|H}$ is injective" },
            detail: {
              fr: "Soit $x \\in \\ker(v)$. Alors $x \\in H$ et $u(x) = 0$, donc $x \\in H \\cap \\ker(u) = \\{0_E\\}$. Ainsi $\\ker(v) = \\{0_E\\}$ : $v$ est injective.",
              en: "If $x \\in H$ and $u(x)=0$, then $x \\in H \\cap \\ker(u) = \\{0\\}$, so $v$ is injective."
            }
          },
          {
            title: { fr: "Montrer que $v$ est surjective sur $\\text{Im}(u)$", en: "Prove $v$ is surjective onto $\\text{Im}(u)$" },
            detail: {
              fr: "Soit $y \\in \\text{Im}(u)$ : il existe $x \\in E$ tel que $y = u(x)$. Décomposons $x = x_1 + x_2$ avec $x_1 \\in \\ker(u)$ et $x_2 \\in H$. Alors $y = u(x_1) + u(x_2) = 0 + v(x_2) = v(x_2)$, donc $v$ est surjective.",
              en: "Any $y = u(x_1 + x_2)$ with $x_1 \\in \\ker u, x_2 \\in H$ satisfies $y = v(x_2)$, so $v$ is surjective."
            }
          },
          {
            title: { fr: "Conclure par isomorphisme", en: "Conclude via isomorphism" },
            detail: {
              fr: "$v : H \\to \\text{Im}(u)$ est un isomorphisme, donc $\\dim(H) = \\dim(\\text{Im } u) = \\text{rg}(u)$. En reportant dans $\\dim(E) = \\dim(\\ker u) + \\dim(H)$, on obtient le résultat.",
              en: "Isomorphic spaces share dimension: $\\dim H = \\dim(\\text{Im } u)$, yielding the Rank-Nullity identity."
            }
          }
        ],
        qed: {
          fr: "D'où $\\dim(E) = \\dim(\\ker u) + \\text{rg}(u)$. $\\square$",
          en: "Hence $\\dim(E) = \\dim(\\ker u) + \\text{rk}(u)$. $\\square$"
        }
      },
      {
        title: {
          fr: "Formule de Grassmann ($\\dim(F + G) = \\dim F + \\dim G - \\dim(F \\cap G)$)",
          en: "Grassmann's Dimension Formula"
        },
        tag: { fr: "Classique Khôlle MPSI", en: "Classic Proof" },
        statement: {
          fr: "Pour deux sous-espaces vectoriels $F$ et $G$ de dimension finie d'un espace $E$ : $$\\dim(F + G) = \\dim(F) + \\dim(G) - \\dim(F \\cap G).$$",
          en: "For finite-dimensional subspaces $F, G \\subset E$, $\\dim(F + G) = \\dim F + \\dim G - \\dim(F \\cap G)$."
        },
        keyIdea: {
          fr: "Appliquer le théorème du rang à l'application linéaire somme $\\varphi : F \\times G \\to F + G$, $(x, y) \\mapsto x + y$.",
          en: "Apply Rank-Nullity to the linear addition map $\\varphi : F \\times G \\to F + G, (x,y) \\mapsto x+y$."
        },
        steps: [
          {
            title: { fr: "Définir l'application somme $\\varphi$", en: "Define the sum map $\\varphi$" },
            detail: {
              fr: "Considérons $\\varphi : F \\times G \\to E$ définie par $\\varphi(x, y) = x + y$. Elle est linéaire, son espace de départ est de dimension $\\dim(F) + \\dim(G)$ et son image est exactement $\\text{Im}(\\varphi) = F + G$.",
              en: "$\\varphi(x,y) = x+y$ is linear on $F\\times G$ (dimension $\\dim F + \\dim G$) with image $F + G$."
            }
          },
          {
            title: { fr: "Identifier le noyau $\\ker(\\varphi)$", en: "Identify $\\ker(\\varphi)$" },
            detail: {
              fr: "$(x, y) \\in \\ker(\\varphi) \\iff x + y = 0 \\iff y = -x$. Comme $x \\in F$ et $y = -x \\in G$, cela équivaut à $x \\in F \\cap G$ et $y = -x$.",
              en: "$(x,y) \\in \\ker\\varphi \\iff y = -x$ and $x \\in F \\cap G$."
            }
          },
          {
            title: { fr: "Construire un isomorphisme $F \\cap G \\simeq \\ker(\\varphi)$", en: "Isomorphism $F \\cap G \\simeq \\ker(\\varphi)$" },
            detail: {
              fr: "L'application $\\psi : F \\cap G \\to \\ker(\\varphi)$, $x \\mapsto (x, -x)$ est linéaire et bijective (d'inverse $(x, y) \\mapsto x$). Donc $\\dim(\\ker \\varphi) = \\dim(F \\cap G)$.",
              en: "$x \\mapsto (x, -x)$ is an isomorphism from $F \\cap G$ onto $\\ker\\varphi$, so $\\dim(\\ker\\varphi) = \\dim(F\\cap G)$."
            }
          }
        ],
        qed: {
          fr: "Le théorème du rang appliqué à $\\varphi$ donne $\\dim(F) + \\dim(G) = \\dim(F \\cap G) + \\dim(F + G)$. $\\square$",
          en: "Rank-Nullity on $\\varphi$ immediately yields Grassmann's formula. $\\square$"
        }
      }
    ],

    "mpsi-polynomes": [
      {
        title: {
          fr: "Existence et unicité de la division euclidienne dans $\\mathbb{K}[X]$",
          en: "Existence & Uniqueness of Euclidean Division in $\\mathbb{K}[X]$"
        },
        tag: { fr: "Exigible Khôlle MPSI", en: "Core MPSI Proof" },
        statement: {
          fr: "Soient $A, B \\in \\mathbb{K}[X]$ avec $B \\neq 0$. Il existe un unique couple $(Q, R) \\in \\mathbb{K}[X]^2$ tel que $A = BQ + R$ et $\\deg(R) < \\deg(B)$.",
          en: "For $A, B \\in \\mathbb{K}[X]$ with $B \\neq 0$, there exists a unique pair $(Q, R)$ such that $A = BQ + R$ and $\\deg R < \\deg B$."
        },
        keyIdea: {
          fr: "Unicité par comparaison de degrés ; existence par récurrence forte sur $\\deg(A)$ en éliminant le terme dominant.",
          en: "Uniqueness by comparing degrees; existence by strong induction on $\\deg A$ cancelling the leading term."
        },
        steps: [
          {
            title: { fr: "Unicité", en: "Uniqueness" },
            detail: {
              fr: "Si $A = BQ_1 + R_1 = BQ_2 + R_2$ avec $\\deg(R_1), \\deg(R_2) < \\deg(B)$, alors $B(Q_1 - Q_2) = R_2 - R_1$. Si $Q_1 \\neq Q_2$, on aurait $\\deg(B(Q_1-Q_2)) \\ge \\deg(B)$, impossible car $\\deg(R_2 - R_1) < \\deg(B)$. Donc $Q_1 = Q_2$, puis $R_1 = R_2$.",
              en: "$B(Q_1 - Q_2) = R_2 - R_1$ forces $Q_1 = Q_2$ by comparing degrees, hence $R_1 = R_2$."
            }
          },
          {
            title: { fr: "Existence : cas $\\deg(A) < \\deg(B)$", en: "Existence when $\\deg A < \\deg B$" },
            detail: {
              fr: "Si $\\deg(A) < \\deg(B)$, le couple $(Q, R) = (0, A)$ convient immédiatement.",
              en: "Take $Q = 0$ and $R = A$."
            }
          },
          {
            title: { fr: "Existence : récurrence forte sur $n = \\deg(A) \\ge p = \\deg(B)$", en: "Strong induction on $\\deg A$" },
            detail: {
              fr: "Notons $a_n X^n$ et $b_p X^p$ ($b_p \\neq 0$) les termes dominants de $A$ et $B$. Le polynôme $A_1 = A - \\frac{a_n}{b_p} X^{n-p} B$ vérifie $\\deg(A_1) < n$. Par HR forte, $A_1 = B Q_1 + R$ avec $\\deg(R) < \\deg(B)$, d'où $A = B\\left(Q_1 + \\frac{a_n}{b_p} X^{n-p}\\right) + R$.",
              en: "$A_1 = A - \\frac{a_n}{b_p} X^{n-p} B$ has strictly smaller degree; apply strong induction to $A_1$."
            }
          }
        ],
        qed: {
          fr: "Existence et unicité du couple quotient-reste $(Q, R)$ sont établies. $\\square$",
          en: "Both existence and uniqueness are proved. $\\square$"
        }
      },
      {
        title: {
          fr: "Caractérisation d'une racine de multiplicité $m$ par les dérivées",
          en: "Derivative Characterization of a Root of Multiplicity $m$"
        },
        tag: { fr: "Classique Khôlle MPSI", en: "Classic Proof" },
        statement: {
          fr: "Soient $P \\in \\mathbb{K}[X]$ ($\\mathbb{K} = \\mathbb{R}$ ou $\\mathbb{C}$), $a \\in \\mathbb{K}$ et $m \\in \\mathbb{N}^*$. $(X - a)^m \\mid P$ si et seulement si $P(a) = P'(a) = \\dots = P^{(m-1)}(a) = 0$.",
          en: "$(X-a)^m \\mid P$ iff $P^{(k)}(a) = 0$ for all $0 \\le k < m$."
        },
        keyIdea: {
          fr: "Appliquer la formule de Taylor pour les polynômes en $a$ : $P(X) = \\sum_{k=0}^{d} \\frac{P^{(k)}(a)}{k!} (X - a)^k$.",
          en: "Expand $P$ using the exact polynomial Taylor formula at $a$."
        },
        steps: [
          {
            title: { fr: "Formule de Taylor polynomiale en $a$", en: "Taylor expansion at $a$" },
            detail: {
              fr: "Pour tout polynôme $P$ de degré $d$, on dispose de la décomposition exacte dans la base $(1, X-a, \\dots, (X-a)^d)$ : $$P(X) = \\sum_{k=0}^{d} \\frac{P^{(k)}(a)}{k!} (X - a)^k.$$",
              en: "Every polynomial of degree $d$ expands as $P(X) = \\sum_{k=0}^d \\frac{P^{(k)}(a)}{k!}(X-a)^k$."
            }
          },
          {
            title: { fr: "Séparer les termes de degré $< m$ et $\\ge m$", en: "Split degree $< m$ and $\\ge m$" },
            detail: {
              fr: "En coupant la somme à $m - 1$, on écrit : $$P(X) = (X - a)^m Q(X) + R(X) \\quad \\text{avec } R(X) = \\sum_{k=0}^{m-1} \\frac{P^{(k)}(a)}{k!} (X - a)^k.$$",
              en: "Splitting at $m-1$ gives $P(X) = (X-a)^m Q(X) + R(X)$ with $\\deg R < m$."
            }
          },
          {
            title: { fr: "Conclure par unicité de la division euclidienne", en: "Conclude by uniqueness of remainder" },
            detail: {
              fr: "Comme $\\deg(R) < m$, $R$ est le reste de la division euclidienne de $P$ par $(X-a)^m$. Donc $(X-a)^m \\mid P \\iff R = 0 \\iff \\forall k \\in \\{0, \\dots, m-1\\},\\; P^{(k)}(a) = 0$ (famille libre).",
              en: "$R$ is the unique remainder modulo $(X-a)^m$, so $R = 0 \\iff P^{(k)}(a) = 0$ for all $k < m$."
            }
          }
        ],
        qed: {
          fr: "La caractérisation différentielle de la multiplicité est démontrée. $\\square$",
          en: "Hence the derivative characterization of root multiplicity holds. $\\square$"
        }
      }
    ],

    // =========================================================================
    // PRÉPA SUP — PCSI (3 chapitres)
    // =========================================================================
    "pcsi-edo": [
      {
        title: {
          fr: "Structure affine des solutions de $ay'' + by' + cy = d(x)$",
          en: "Affine Structure of Solutions to Linear 2nd-Order ODEs"
        },
        tag: { fr: "Exigible Khôlle PCSI", en: "Core PCSI Proof" },
        statement: {
          fr: "Si $y_p$ est une solution particulière de $(E) : ay'' + by' + cy = d(x)$ et $\\mathcal{S}_0$ l'ensemble des solutions de l'équation homogène $(E_0) : ay'' + by' + cy = 0$, alors l'ensemble des solutions de $(E)$ est $\\mathcal{S} = \\{y_p + y_h \\mid y_h \\in \\mathcal{S}_0\\}$.",
          en: "If $y_p$ solves $(E)$, the general solution set is $y_p + \\mathcal{S}_0$."
        },
        keyIdea: {
          fr: "Utiliser la linéarité de l'opérateur différentiel $L(y) = ay'' + by' + cy$ pour écrire $L(y) = d \\iff L(y - y_p) = 0$.",
          en: "Use linearity of $L(y) = ay'' + by' + cy$: $L(y) = d \\iff L(y - y_p) = 0$."
        },
        steps: [
          {
            title: { fr: "Introduire l'opérateur linéaire $L$", en: "Introduce the linear operator $L$" },
            detail: {
              fr: "Sur $\\mathcal{C}^2(I, \\mathbb{K})$, posons $L(y) = ay'' + by' + cy$. Par linéarité de la dérivation, $L$ est une application linéaire.",
              en: "Define $L(y) = ay'' + by' + cy$; $L$ is linear on $\\mathcal{C}^2(I, \\mathbb{K})$."
            }
          },
          {
            title: { fr: "Raisonner par équivalences", en: "Chain equivalences" },
            detail: {
              fr: "Sachant $L(y_p) = d$, pour toute fonction $y \\in \\mathcal{C}^2(I, \\mathbb{K})$ : $$y \\in \\mathcal{S} \\iff L(y) = d = L(y_p) \\iff L(y - y_p) = 0 \\iff y - y_p \\in \\ker(L) = \\mathcal{S}_0.$$",
              en: "$L(y) = d = L(y_p) \\iff L(y - y_p) = 0 \\iff y - y_p \\in \\mathcal{S}_0$."
            }
          },
          {
            title: { fr: "Conclure", en: "Conclude" },
            detail: {
              fr: "En posant $y_h = y - y_p$, on a bien $y = y_p + y_h$ avec $y_h \\in \\mathcal{S}_0$.",
              en: "Setting $y_h = y - y_p$ gives $y = y_p + y_h$."
            }
          }
        ],
        qed: {
          fr: "L'ensemble des solutions est l'espace affine $y_p + \\mathcal{S}_0$. $\\square$",
          en: "Hence $\\mathcal{S} = y_p + \\mathcal{S}_0$. $\\square$"
        }
      },
      {
        title: {
          fr: "Résolution de $y'' + by' + cy = 0$ via l'équation caractéristique",
          en: "Solving $y'' + by' + cy = 0$ via the Characteristic Equation"
        },
        tag: { fr: "Classique Khôlle PCSI", en: "Classic PCSI Proof" },
        statement: {
          fr: "Soient $r_1, r_2 \\in \\mathbb{C}$ les racines de $r^2 + br + c = 0$. Si $r_1 \\neq r_2$, les solutions complexes sont $y(x) = \\lambda e^{r_1 x} + \\mu e^{r_2 x}$. Si $r_1 = r_2 = r_0$, elles sont $y(x) = (\\lambda x + \\mu) e^{r_0 x}$.",
          en: "With characteristic roots $r_1, r_2$, solutions are $\\lambda e^{r_1 x} + \\mu e^{r_2 x}$ (distinct) or $(\\lambda x + \\mu)e^{r_0 x}$ (double)."
        },
        keyIdea: {
          fr: "Effectuer le changement de fonction inconnue $y(x) = z(x) e^{r_1 x}$ pour faire disparaître le terme en $z$ et résoudre une équation d'ordre $1$ en $z'$.",
          en: "Substitute $y(x) = z(x) e^{r_1 x}$ to eliminate the $z$ term and reduce to a 1st-order ODE in $z'$."
        },
        steps: [
          {
            title: { fr: "Poser $y(x) = z(x) e^{r_1 x}$", en: "Substitute $y(x) = z(x) e^{r_1 x}$" },
            detail: {
              fr: "En dérivant deux fois : $y' = (z' + r_1 z)e^{r_1 x}$ et $y'' = (z'' + 2r_1 z' + r_1^2 z)e^{r_1 x}$. Comme $e^{r_1 x} \\neq 0$, $(E_0)$ équivaut à : $$z'' + (2r_1 + b)z' + (r_1^2 + br_1 + c)z = 0.$$",
              en: "Factoring out $e^{r_1 x} \\neq 0$ gives $z'' + (2r_1 + b)z' + (r_1^2 + br_1 + c)z = 0$."
            }
          },
          {
            title: { fr: "Utiliser $r_1^2 + br_1 + c = 0$ et $r_1 + r_2 = -b$", en: "Use Vieta's relations" },
            detail: {
              fr: "Le coefficient de $z$ est nul, et $2r_1 + b = r_1 - r_2$. L'équation devient simplement : $$z'' + (r_1 - r_2)z' = 0.$$",
              en: "Since $r_1^2+br_1+c=0$ and $b = -(r_1+r_2)$, we get $z'' + (r_1 - r_2)z' = 0$."
            }
          },
          {
            title: { fr: "Intégrer dans les deux cas", en: "Integrate both cases" },
            detail: {
              fr: "- Si $r_1 = r_2$ : $z'' = 0 \\iff z(x) = \\lambda x + \\mu$, donc $y(x) = (\\lambda x + \\mu) e^{r_1 x}$.\n- Si $r_1 \\neq r_2$ : $z'(x) = C e^{(r_2 - r_1)x}$, donc en intégrant $z(x) = \\mu e^{(r_2 - r_1)x} + \\lambda$, et $y(x) = \\lambda e^{r_1 x} + \\mu e^{r_2 x}$.",
              en: "If $r_1=r_2$, $z''=0 \\implies z = \\lambda x + \\mu$. If $r_1 \\neq r_2$, $z' = Ce^{(r_2-r_1)x} \\implies y = \\lambda e^{r_1 x} + \\mu e^{r_2 x}$."
            }
          }
        ],
        qed: {
          fr: "Toutes les solutions de $(E_0)$ sont ainsi caractérisées de façon exhaustive. $\\square$",
          en: "All homogeneous solutions are obtained. $\\square$"
        }
      }
    ],

    "pcsi-determinants": [
      {
        title: {
          fr: "Multilinéarité : $\\det(\\lambda A) = \\lambda^n \\det(A)$ et invariance par similitude",
          en: "Scaling $\\det(\\lambda A) = \\lambda^n \\det(A)$ & Similarity Invariance"
        },
        tag: { fr: "Exigible Khôlle PCSI", en: "Core PCSI Proof" },
        statement: {
          fr: "Pour $A \\in \\mathcal{M}_n(\\mathbb{K})$, $\\lambda \\in \\mathbb{K}$ et $P \\in GL_n(\\mathbb{K})$ : $$\\det(\\lambda A) = \\lambda^n \\det(A) \\quad \\text{et} \\quad \\det(P^{-1} A P) = \\det(A).$$",
          en: "For $A \\in \\mathcal{M}_n(\\mathbb{K})$ and $P \\in GL_n(\\mathbb{K})$, $\\det(\\lambda A) = \\lambda^n \\det(A)$ and $\\det(P^{-1}AP) = \\det(A)$."
        },
        keyIdea: {
          fr: "Utiliser la $n$-linéarité du déterminant colonne par colonne, puis la multiplicativité $\\det(XY) = \\det(X)\\det(Y)$.",
          en: "Pull $\\lambda$ out of each of the $n$ columns by multilinearity; then apply $\\det(XY) = \\det(X)\\det(Y)$."
        },
        steps: [
          {
            title: { fr: "Prouver $\\det(\\lambda A) = \\lambda^n \\det(A)$", en: "Prove $\\det(\\lambda A) = \\lambda^n \\det(A)$" },
            detail: {
              fr: "Notons $C_1, \\dots, C_n$ les colonnes de $A$. Les colonnes de $\\lambda A$ sont $\\lambda C_1, \\dots, \\lambda C_n$. Par linéarité par rapport à chacune des $n$ colonnes : $$\\det(\\lambda C_1, \\dots, \\lambda C_n) = \\lambda \\cdot \\lambda \\cdots \\lambda \\det(C_1, \\dots, C_n) = \\lambda^n \\det(A).$$",
              en: "Each of the $n$ columns is scaled by $\\lambda$, so multilinearity pulls out $\\lambda^n$."
            }
          },
          {
            title: { fr: "Montrer $\\det(P^{-1}) = \\frac{1}{\\det(P)}$", en: "Show $\\det(P^{-1}) = 1/\\det(P)$" },
            detail: {
              fr: "De $P^{-1} P = I_n$ et de la multiplicativité du déterminant, on tire $\\det(P^{-1}) \\det(P) = \\det(I_n) = 1$. Donc $\\det(P) \\neq 0$ et $\\det(P^{-1}) = \\det(P)^{-1}$.",
              en: "$\\det(P^{-1})\\det(P) = \\det(I_n) = 1 \\implies \\det(P^{-1}) = \\det(P)^{-1}$."
            }
          },
          {
            title: { fr: "En déduire l'invariance par similitude", en: "Deduce similarity invariance" },
            detail: {
              fr: "$$\\det(P^{-1} A P) = \\det(P^{-1}) \\det(A) \\det(P) = \\frac{1}{\\det(P)} \\det(A) \\det(P) = \\det(A).$$",
              en: "$\\det(P^{-1}AP) = \\det(P)^{-1} \\det(A) \\det(P) = \\det(A)$."
            }
          }
        ],
        qed: {
          fr: "Deux matrices semblables ont donc toujours le même déterminant. $\\square$",
          en: "Similar matrices always share the same determinant. $\\square$"
        }
      },
      {
        title: {
          fr: "Déterminant d'une matrice triangulaire",
          en: "Determinant of a Triangular Matrix"
        },
        tag: { fr: "Classique Khôlle PCSI", en: "Classic Proof" },
        statement: {
          fr: "Si $T = (t_{i,j}) \\in \\mathcal{M}_n(\\mathbb{K})$ est triangulaire supérieure (ou inférieure), alors : $$\\det(T) = \\prod_{i=1}^{n} t_{i,i}.$$",
          en: "The determinant of a triangular matrix $T$ equals the product of its diagonal entries $\\prod_{i=1}^n t_{i,i}$."
        },
        keyIdea: {
          fr: "Procéder par récurrence sur la taille $n$ en développant le déterminant par rapport à la première colonne.",
          en: "Use induction on $n$ by cofactor expansion along the first column."
        },
        steps: [
          {
            title: { fr: "Initialisation ($n = 1$)", en: "Base case ($n = 1$)" },
            detail: {
              fr: "Pour $n = 1$, $T = (t_{1,1})$ et $\\det(T) = t_{1,1}$.",
              en: "For $n=1$, $\\det(t_{1,1}) = t_{1,1}$."
            }
          },
          {
            title: { fr: "Hérédité : développement selon la 1ère colonne", en: "Cofactor expansion along column 1" },
            detail: {
              fr: "Soit $T$ triangulaire supérieure de taille $n \\ge 2$. Sa 1ère colonne vaut $(t_{1,1}, 0, \\dots, 0)^T$. En développant par rapport à la 1ère colonne, un seul terme est potentiellement non nul : $$\\det(T) = (-1)^{1+1} t_{1,1} \\det(T') = t_{1,1} \\det(T')$$ où $T' \\in \\mathcal{M}_{n-1}(\\mathbb{K})$ est triangulaire supérieure de diagonale $(t_{2,2}, \\dots, t_{n,n})$.",
              en: "Column 1 has only $t_{1,1}$ at entry $(1,1)$, so $\\det(T) = t_{1,1}\\det(T')$ where $T'$ is $(n-1)\\times(n-1)$ upper triangular."
            }
          },
          {
            title: { fr: "Conclusion (et cas triangulaire inférieure)", en: "Conclude (and lower triangular case)" },
            detail: {
              fr: "Par HR, $\\det(T') = \\prod_{i=2}^{n} t_{i,i}$, donc $\\det(T) = \\prod_{i=1}^{n} t_{i,i}$. Le cas triangulaire inférieure s'obtient aussitôt par transposition ($\\det(T^T) = \\det(T)$).",
              en: "By IH, $\\det(T) = \\prod_{i=1}^n t_{i,i}$; the lower-triangular case follows from $\\det(T^T) = \\det(T)$."
            }
          }
        ],
        qed: {
          fr: "Le déterminant d'une matrice triangulaire vaut le produit de ses termes diagonaux. $\\square$",
          en: "Hence $\\det(T) = \\prod_{i=1}^n t_{i,i}$. $\\square$"
        }
      }
    ],

    "pcsi-va-variance": [
      {
        title: {
          fr: "Formule de Koenig-Huygens : $V(X) = E(X^2) - E(X)^2$",
          en: "Koenig-Huygens Formula: $V(X) = E(X^2) - E(X)^2$"
        },
        tag: { fr: "Exigible Khôlle PCSI", en: "Core PCSI Proof" },
        statement: {
          fr: "Pour toute variable aléatoire réelle finie $X$ : $$V(X) = E\\big((X - E(X))^2\\big) = E(X^2) - \\big(E(X)\\big)^2.$$",
          en: "For any finite real random variable $X$, $V(X) = E(X^2) - (E(X))^2$."
        },
        keyIdea: {
          fr: "Développer le carré $(X - \\mu)^2$ (avec $\\mu = E(X)$ constante) et appliquer la linéarité de l'espérance.",
          en: "Expand $(X - \\mu)^2$ with $\\mu = E(X)$ constant and use linearity of expectation."
        },
        steps: [
          {
            title: { fr: "Poser $\\mu = E(X)$ et développer le carré", en: "Set $\\mu = E(X)$ and expand" },
            detail: {
              fr: "Posons $\\mu = E(X) \\in \\mathbb{R}$. Alors : $$(X - \\mu)^2 = X^2 - 2\\mu X + \\mu^2.$$",
              en: "Setting $\\mu = E(X)$, $(X - \\mu)^2 = X^2 - 2\\mu X + \\mu^2$."
            }
          },
          {
            title: { fr: "Appliquer la linéarité de l'espérance", en: "Apply linearity of expectation" },
            detail: {
              fr: "Comme $\\mu$ et $\\mu^2$ sont des constantes déterministes, $E(\\mu^2) = \\mu^2$ et : $$V(X) = E(X^2) - 2\\mu E(X) + \\mu^2.$$",
              en: "By linearity, $V(X) = E(X^2) - 2\\mu E(X) + \\mu^2$."
            }
          },
          {
            title: { fr: "Simplifier avec $E(X) = \\mu$", en: "Simplify using $E(X) = \\mu$" },
            detail: {
              fr: "Il vient $V(X) = E(X^2) - 2\\mu^2 + \\mu^2 = E(X^2) - \\mu^2 = E(X^2) - \\big(E(X)\\big)^2$.",
              en: "$V(X) = E(X^2) - 2\\mu^2 + \\mu^2 = E(X^2) - E(X)^2$."
            }
          }
        ],
        qed: {
          fr: "La formule de Koenig-Huygens est établie (elle implique au passage $E(X^2) \\ge E(X)^2$). $\\square$",
          en: "Koenig-Huygens is proved (also showing $E(X^2) \\ge E(X)^2$). $\\square$"
        }
      },
      {
        title: {
          fr: "Inégalités de Markov et de Bienaymé-Tchebychev",
          en: "Markov's & Chebyshev's Inequalities"
        },
        tag: { fr: "Exigible Khôlle PCSI", en: "Core PCSI Proof" },
        statement: {
          fr: "1) Si $Y \\ge 0$ et $a > 0$, alors $P(Y \\ge a) \\le \\frac{E(Y)}{a}$ (Markov).\n2) Pour toute variable $X$ et tout $\\varepsilon > 0$ : $$P\\big(|X - E(X)| \\ge \\varepsilon\\big) \\le \\frac{V(X)}{\\varepsilon^2}.$$",
          en: "1) For $Y \\ge 0, a > 0$, $P(Y \\ge a) \\le E(Y)/a$. 2) For any $\\varepsilon > 0$, $P(|X - E(X)| \\ge \\varepsilon) \\le V(X)/\\varepsilon^2$."
        },
        keyIdea: {
          fr: "Minorer $Y$ par $a \\mathbf{1}_{\\{Y \\ge a\\}}$, prendre l'espérance, puis appliquer Markov à $Y = (X - E(X))^2$ et $a = \\varepsilon^2$.",
          en: "Bound $Y \\ge a \\mathbf{1}_{\\{Y \\ge a\\}}$, take expectation, then apply Markov to $Y = (X - E(X))^2$."
        },
        steps: [
          {
            title: { fr: "Prouver l'inégalité de Markov", en: "Prove Markov's inequality" },
            detail: {
              fr: "Comme $Y \\ge 0$, on a sur $\\Omega$ l'inégalité $Y \\ge a \\cdot \\mathbf{1}_{\\{Y \\ge a\\}}$ (évident si $Y \\ge a$, et $Y \\ge 0$ sinon). Par croissance de l'espérance : $$E(Y) \\ge a \\, E(\\mathbf{1}_{\\{Y \\ge a\\}}) = a \\, P(Y \\ge a).$$ En divisant par $a > 0$, on obtient $P(Y \\ge a) \\le \\frac{E(Y)}{a}$.",
              en: "Since $Y \\ge 0$, $Y \\ge a \\mathbf{1}_{\\{Y \\ge a\\}}$. Taking expectations gives $E(Y) \\ge a P(Y \\ge a)$."
            }
          },
          {
            title: { fr: "Appliquer Markov à $Y = (X - E(X))^2$", en: "Apply Markov to $Y = (X - E(X))^2$" },
            detail: {
              fr: "Comme $|X - E(X)| \\ge 0$ et $\\varepsilon > 0$, les événements $\\{|X - E(X)| \\ge \\varepsilon\\}$ et $\\{(X - E(X))^2 \\ge \\varepsilon^2\\}$ sont identiques.",
              en: "The events $\\{|X - E(X)| \\ge \\varepsilon\\}$ and $\\{(X - E(X))^2 \\ge \\varepsilon^2\\}$ coincide."
            }
          },
          {
            title: { fr: "Conclure Bienaymé-Tchebychev", en: "Conclude Chebyshev" },
            detail: {
              fr: "Par Markov avec $Y = (X - E(X))^2 \\ge 0$ et $a = \\varepsilon^2 > 0$ : $$P(|X - E(X)| \\ge \\varepsilon) = P\\big((X - E(X))^2 \\ge \\varepsilon^2\\big) \\le \\frac{E\\big((X - E(X))^2\\big)}{\\varepsilon^2} = \\frac{V(X)}{\\varepsilon^2}.$$",
              en: "Markov yields $P((X-E(X))^2 \\ge \\varepsilon^2) \\le V(X)/\\varepsilon^2$."
            }
          }
        ],
        qed: {
          fr: "Les inégalités de Markov et de Bienaymé-Tchebychev sont démontrées. $\\square$",
          en: "Both Markov's and Chebyshev's inequalities are proved. $\\square$"
        }
      }
    ],

    // =========================================================================
    // PRÉPA SPÉ — MP (3 chapitres)
    // =========================================================================
    "mp-reduction": [
      {
        title: {
          fr: "Somme directe des sous-espaces propres associés à des valeurs propres distinctes",
          en: "Direct Sum of Eigenspaces for Distinct Eigenvalues"
        },
        tag: { fr: "Exigible Concours MP", en: "MP Core Proof" },
        statement: {
          fr: "Soient $u \\in \\mathcal{L}(E)$ et $\\lambda_1, \\dots, \\lambda_p$ des valeurs propres deux à deux distinctes de $u$. Les sous-espaces propres $E_{\\lambda_1}(u), \\dots, E_{\\lambda_p}(u)$ sont en somme directe.",
          en: "Eigenspaces $E_{\\lambda_1}(u), \\dots, E_{\\lambda_p}(u)$ associated with distinct eigenvalues are in direct sum."
        },
        keyIdea: {
          fr: "Récurrence sur $p$ : appliquer $u$ à une relation $\\sum_{i=1}^p x_i = 0$ et éliminer $x_p$ en formant $u(x) - \\lambda_p x$.",
          en: "Induction on $p$: apply $u - \\lambda_p \\text{id}$ to $\\sum_{i=1}^p x_i = 0$ to eliminate $x_p$."
        },
        steps: [
          {
            title: { fr: "Initialisation ($p = 1$)", en: "Base case ($p = 1$)" },
            detail: {
              fr: "Un seul sous-espace $E_{\\lambda_1}(u)$ est trivialement en somme directe.",
              en: "A single eigenspace is trivially a direct sum."
            }
          },
          {
            title: { fr: "Hérédité : éliminer $x_p$ via $u - \\lambda_p \\text{id}$", en: "Eliminate $x_p$ via $u - \\lambda_p \\text{id}$" },
            detail: {
              fr: "Soient $x_i \\in E_{\\lambda_i}(u)$ ($1 \\le i \\le p$) tels que $x_1 + \\dots + x_p = 0$. En appliquant $u$ puis en soustrayant $\\lambda_p$ fois la relation initiale : $$\\sum_{i=1}^{p-1} (\\lambda_i - \\lambda_p) x_i = 0.$$",
              en: "Applying $u - \\lambda_p \\text{id}$ to $\\sum_{i=1}^p x_i = 0$ gives $\\sum_{i=1}^{p-1} (\\lambda_i - \\lambda_p) x_i = 0$."
            }
          },
          {
            title: { fr: "Appliquer l'HR et conclure", en: "Apply IH and conclude" },
            detail: {
              fr: "Pour chaque $i < p$, $(\\lambda_i - \\lambda_p) x_i \\in E_{\\lambda_i}(u)$. Par HR, tous ces vecteurs sont nuls. Comme $\\lambda_i \\neq \\lambda_p$, on obtient $x_1 = \\dots = x_{p-1} = 0$, puis $x_p = 0$.",
              en: "By IH each $(\\lambda_i - \\lambda_p) x_i = 0$; since $\\lambda_i \\neq \\lambda_p$, $x_1 = \\dots = x_{p-1} = 0$, hence $x_p = 0$."
            }
          }
        ],
        qed: {
          fr: "Les sous-espaces propres sont en somme directe (et en particulier, si $u$ admet $n = \\dim E$ valeurs propres distinctes, $\\sum \\dim E_{\\lambda_i} = n$ donc $u$ est diagonalisable). $\\square$",
          en: "Hence the eigenspaces are in direct sum (and $n$ distinct eigenvalues guarantee diagonalizability). $\\square$"
        }
      },
      {
        title: {
          fr: "Condition suffisante de diagonalisabilité : polynôme annulateur scindé à racines simples",
          en: "Annihilating Split Polynomial with Simple Roots $\\implies$ Diagonalizable"
        },
        tag: { fr: "Classique Khôlle MP", en: "Classic MP Proof" },
        statement: {
          fr: "Un endomorphisme $u \\in \\mathcal{L}(E)$ (en dimension finie) est diagonalisable si et seulement s'il existe un polynôme annulateur $P \\in \\mathbb{K}[X]$ scindé à racines simples.",
          en: "$u \\in \\mathcal{L}(E)$ is diagonalizable iff it is annihilated by a split polynomial with simple roots."
        },
        keyIdea: {
          fr: "Appliquer le lemme des noyaux à $P(X) = \\prod_{i=1}^{p} (X - \\lambda_i)$ pour décomposer $E$ en somme directe de sous-espaces propres.",
          en: "Apply the Kernel Decomposition Lemma to $P(X) = \\prod_{i=1}^p (X - \\lambda_i)$."
        },
        steps: [
          {
            title: { fr: "Sens direct ($u$ diagonalisable $\\implies \\exists P$)", en: "Forward direction" },
            detail: {
              fr: "Si $u$ est diagonalisable de valeurs propres distinctes $\\lambda_1, \\dots, \\lambda_p$, posons $P(X) = \\prod_{i=1}^{p} (X - \\lambda_i)$. Sur chaque vecteur $x \\in E_{\\lambda_k}(u)$, le facteur $(u - \\lambda_k \\text{id})$ annule $x$ (et commute aux autres), donc $P(u)(x) = 0$. Comme $E = \\bigoplus E_{\\lambda_k}(u)$, on a $P(u) = 0$.",
              en: "$P(X) = \\prod (X - \\lambda_i)$ annihilates every eigenspace, hence $P(u) = 0$ on $E = \\bigoplus E_{\\lambda_k}(u)$."
            }
          },
          {
            title: { fr: "Réciproque via le lemme des noyaux", en: "Converse via Kernel Lemma" },
            detail: {
              fr: "Soit $P(X) = \\prod_{i=1}^{p} (X - \\lambda_i)$ annulateur de $u$ avec $\\lambda_i$ deux à deux distincts. Les polynômes $(X - \\lambda_i)$ sont deux à deux premiers entre eux. Par le lemme des noyaux : $$E = \\ker(P(u)) = \\bigoplus_{i=1}^{p} \\ker(u - \\lambda_i \\text{id}).$$",
              en: "Since the factors $(X - \\lambda_i)$ are pairwise coprime, the Kernel Lemma gives $E = \\bigoplus_{i=1}^p \\ker(u - \\lambda_i \\text{id})$."
            }
          },
          {
            title: { fr: "Conclure", en: "Conclude" },
            detail: {
              fr: "En ne conservant que les indices où $\\ker(u - \\lambda_i \\text{id}) \\neq \\{0\\}$, $E$ est somme directe de sous-espaces propres de $u$ : $u$ est donc diagonalisable.",
              en: "Keeping only the non-trivial kernels expresses $E$ as a direct sum of eigenspaces, so $u$ is diagonalizable."
            }
          }
        ],
        qed: {
          fr: "En particulier, tout projecteur ($p^2 - p = 0$) et toute symétrie ($s^2 - \\text{id} = 0$) sont diagonalisables ! $\\square$",
          en: "In particular, every projection and involution is diagonalizable! $\\square$"
        }
      }
    ],

    "mp-series-entieres": [
      {
        title: {
          fr: "Lemme d'Abel et existence du rayon de convergence $R$",
          en: "Abel's Lemma & Existence of the Radius of Convergence $R$"
        },
        tag: { fr: "Exigible Concours MP", en: "MP Core Proof" },
        statement: {
          fr: "Soit $\\sum a_n z^n$ une série entière. Si la suite $(a_n z_0^n)$ est bornée pour un $z_0 \\neq 0$, alors $\\sum a_n z^n$ converge absolument pour tout $z \\in \\mathbb{C}$ tel que $|z| < |z_0|$.",
          en: "If $(a_n z_0^n)$ is bounded for $z_0 \\neq 0$, then $\\sum a_n z^n$ converges absolutely for every $|z| < |z_0|$."
        },
        keyIdea: {
          fr: "Écrire $|a_n z^n| = |a_n z_0^n| \\cdot \\left|\\frac{z}{z_0}\\right|^n$ et majorer par une série géométrique convergente.",
          en: "Rewrite $|a_n z^n| = |a_n z_0^n| \\cdot |z/z_0|^n$ and dominate by a convergent geometric series."
        },
        steps: [
          {
            title: { fr: "Borner $(|a_n z_0^n|)$", en: "Bound $|a_n z_0^n|$" },
            detail: {
              fr: "Par hypothèse, il existe $M \\ge 0$ tel que pour tout $n \\in \\mathbb{N}$, $|a_n z_0^n| \\le M$.",
              en: "There exists $M \\ge 0$ such that $|a_n z_0^n| \\le M$ for all $n$."
            }
          },
          {
            title: { fr: "Factoriser par $z_0^n$ et comparer", en: "Factor out $z_0^n$ and dominate" },
            detail: {
              fr: "Soit $z \\in \\mathbb{C}$ tel que $|z| < |z_0|$. Posons $q = \\left|\\frac{z}{z_0}\\right| \\in [0 ; 1[$. Alors pour tout $n \\in \\mathbb{N}$ : $$|a_n z^n| = |a_n z_0^n| \\cdot \\left|\\frac{z}{z_0}\\right|^n \\le M q^n.$$",
              en: "With $q = |z/z_0| < 1$, we have $|a_n z^n| \\le M q^n$."
            }
          },
          {
            title: { fr: "Conclure et définir $R$", en: "Conclude & define $R$" },
            detail: {
              fr: "Comme $0 \\le q < 1$, la série géométrique $\\sum M q^n$ converge, donc par comparaison $\\sum a_n z^n$ converge absolument. En posant $R = \\sup\\{r \\ge 0 \\mid (a_n r^n) \\text{ bornée}\\} \\in [0 ; +\\infty]$, la série converge absolument pour $|z| < R$ et diverge grossièrement pour $|z| > R$.",
              en: "$\\sum M q^n$ converges, so $\\sum a_n z^n$ converges absolutely; setting $R = \\sup\\{r \\ge 0 \\mid (a_n r^n) \\text{ bounded}\\}$ defines the radius of convergence."
            }
          }
        ],
        qed: {
          fr: "Le lemme d'Abel et la structure en disque ouvert de convergence sont démontrés. $\\square$",
          en: "Abel's Lemma and the disk of convergence are established. $\\square$"
        }
      },
      {
        title: {
          fr: "Règle de d'Alembert pour le rayon de convergence",
          en: "Ratio Test (d'Alembert) for the Radius of Convergence"
        },
        tag: { fr: "Classique Khôlle MP", en: "Classic MP Proof" },
        statement: {
          fr: "Si $a_n \\neq 0$ à partir d'un certain rang et $\\left|\\frac{a_{n+1}}{a_n}\\right| \\xrightarrow{n \\to +\\infty} \\ell \\in [0 ; +\\infty]$, alors $R = \\frac{1}{\\ell}$ (avec $1/0 = +\\infty$ et $1/+\\infty = 0$).",
          en: "If $|a_{n+1}/a_n| \\to \\ell \\in [0, +\\infty]$, then $R = 1/\\ell$."
        },
        keyIdea: {
          fr: "Appliquer la règle de d'Alembert des séries numériques à $u_n(z) = |a_n z^n|$ pour $z \\neq 0$.",
          en: "Apply the numerical ratio test to $u_n(z) = |a_n z^n|$ for $z \\neq 0$."
        },
        steps: [
          {
            title: { fr: "Calculer le quotient $\\frac{|u_{n+1}(z)|}{|u_n(z)|}$", en: "Compute the ratio" },
            detail: {
              fr: "Pour $z \\neq 0$ et $n$ assez grand : $$\\frac{|a_{n+1} z^{n+1}|}{|a_n z^n|} = \\left|\\frac{a_{n+1}}{a_n}\\right| |z| \\xrightarrow{n \\to +\\infty} \\ell |z|.$$",
              en: "For $z \\neq 0$, $|u_{n+1}(z)/u_n(z)| = |a_{n+1}/a_n| |z| \\to \\ell |z|$."
            }
          },
          {
            title: { fr: "Discuter selon $\\ell |z| < 1$ ou $\\ell |z| > 1$", en: "Compare $\\ell |z|$ with $1$" },
            detail: {
              fr: "- Si $|z| < 1/\\ell$ (i.e. $\\ell |z| < 1$), la règle de d'Alembert assure la convergence absolue de $\\sum a_n z^n$, donc $R \\ge 1/\\ell$.\n- Si $|z| > 1/\\ell$ (i.e. $\\ell |z| > 1$), $|a_n z^n| \\to +\\infty$, donc la série diverge grossièrement et $R \\le 1/\\ell$.",
              en: "$\\ell|z| < 1$ yields absolute convergence ($R \\ge 1/\\ell$), while $\\ell|z| > 1$ yields divergence ($R \\le 1/\\ell$)."
            }
          }
        ],
        qed: {
          fr: "Par double inégalité, $R = \\frac{1}{\\ell}$. $\\square$",
          en: "By both inequalities, $R = 1/\\ell$. $\\square$"
        }
      }
    ],

    "mp-euclidiens": [
      {
        title: {
          fr: "Inégalité de Cauchy-Schwarz et cas d'égalité",
          en: "Cauchy-Schwarz Inequality & Equality Case"
        },
        tag: { fr: "Exigible Concours MP", en: "MP Core Proof" },
        statement: {
          fr: "Dans un espace euclidien $(E, \\langle \\cdot, \\cdot \\rangle)$, pour tous $x, y \\in E$ : $$|\\langle x, y \\rangle| \\le \\|x\\| \\, \\|y\\|,$$ avec égalité si et seulement si $(x, y)$ est liée.",
          en: "In a Euclidean space, $|\\langle x, y \\rangle| \\le \\|x\\|\\|y\\|$, with equality iff $x, y$ are linearly dependent."
        },
        keyIdea: {
          fr: "Étudier le signe du polynôme du second degré $P(t) = \\|x + ty\\|^2 \\ge 0$ et écrire que son discriminant $\\Delta$ est $\\le 0$.",
          en: "Consider the non-negative quadratic $P(t) = \\|x + ty\\|^2 \\ge 0$ and use $\\Delta \\le 0$."
        },
        steps: [
          {
            title: { fr: "Traiter le cas $y = 0$", en: "Handle $y = 0$" },
            detail: {
              fr: "Si $y = 0$, les deux membres valent $0$, l'égalité est vérifiée et $(x, 0)$ est bien liée.",
              en: "If $y = 0$, both sides vanish and $(x, 0)$ is linearly dependent."
            }
          },
          {
            title: { fr: "Introduire le trinôme $P(t) = \\|x + ty\\|^2$", en: "Introduce $P(t) = \\|x + ty\\|^2$" },
            detail: {
              fr: "Si $y \\neq 0$, pour tout $t \\in \\mathbb{R}$ : $$P(t) = \\|x + ty\\|^2 = \\|y\\|^2 t^2 + 2\\langle x, y \\rangle t + \\|x\\|^2 \\ge 0.$$",
              en: "For $y \\neq 0$, $P(t) = \\|y\\|^2 t^2 + 2\\langle x, y \\rangle t + \\|x\\|^2 \\ge 0$ for all $t \\in \\mathbb{R}$."
            }
          },
          {
            title: { fr: "Calculer le discriminant réduit $\\Delta'$", en: "Compute the discriminant" },
            detail: {
              fr: "$P$ est un trinôme du second degré ($\\|y\\|^2 > 0$) de signe constant $\\ge 0$, donc son discriminant est $\\le 0$ : $$\\Delta = 4\\langle x, y \\rangle^2 - 4\\|x\\|^2 \\|y\\|^2 \\le 0 \\iff |\\langle x, y \\rangle| \\le \\|x\\| \\, \\|y\\|.$$",
              en: "$P(t) \\ge 0$ forces $\\Delta = 4(\\langle x,y\\rangle^2 - \\|x\\|^2\\|y\\|^2) \\le 0$."
            }
          },
          {
            title: { fr: "Cas d'égalité", en: "Equality case" },
            detail: {
              fr: "Il y a égalité $\\iff \\Delta = 0 \\iff \\exists t_0 \\in \\mathbb{R},\\; P(t_0) = \\|x + t_0 y\\|^2 = 0 \\iff x = -t_0 y$ (car la norme est définie positive), soit $(x, y)$ liée.",
              en: "Equality $\\iff \\Delta = 0 \\iff \\exists t_0,\\; x + t_0 y = 0 \\iff (x, y)$ linearly dependent."
            }
          }
        ],
        qed: {
          fr: "L'inégalité de Cauchy-Schwarz et son cas d'égalité sont démontrés. $\\square$",
          en: "Cauchy-Schwarz and its equality condition are proved. $\\square$"
        }
      },
      {
        title: {
          fr: "Théorème spectral (réduction orthogonale des endomorphismes symétriques)",
          en: "Spectral Theorem for Real Symmetric Endomorphisms"
        },
        tag: { fr: "Théorème Phare MP", en: "Flagship MP Proof" },
        statement: {
          fr: "Tout endomorphisme symétrique $u \\in \\mathcal{S}(E)$ d'un espace euclidien $E$ est diagonalisable dans une base orthonormée.",
          en: "Every symmetric endomorphism $u$ of a Euclidean space $E$ is diagonalizable in an orthonormal basis."
        },
        keyIdea: {
          fr: "Récurrence sur $n = \\dim(E)$ en utilisant deux faits clés : (1) $u$ admet au moins une valeur propre réelle, (2) l'orthogonal d'une droite propre est stable par $u$.",
          en: "Induction on $n = \\dim E$: (1) $u$ has a real eigenvalue, (2) the orthogonal complement of an eigenline is $u$-invariant."
        },
        steps: [
          {
            title: { fr: "Lemme 1 : $u$ admet au moins une valeur propre réelle", en: "Lemma 1: existence of a real eigenvalue" },
            detail: {
              fr: "Dans une BON, $u$ a une matrice symétrique réelle $S$. Soit $\\lambda \\in \\mathbb{C}$ une racine de $\\chi_S$ et $X \\in \\mathbb{C}^n \\setminus \\{0\\}$ tel que $SX = \\lambda X$. En multipliant à gauche par $\\overline{X}^T$ : $$\\lambda \\overline{X}^T X = \\overline{X}^T S X = (S \\overline{X})^T X = \\overline{\\lambda} \\overline{X}^T X.$$ Comme $\\overline{X}^T X = \\sum |x_i|^2 > 0$, on obtient $\\lambda = \\overline{\\lambda} \\in \\mathbb{R}$.",
              en: "For any complex eigenpair $(\\lambda, X)$, $\\lambda \\overline{X}^T X = \\overline{X}^T S X = \\overline{\\lambda}\\overline{X}^T X$ with $\\overline{X}^T X > 0$, forcing $\\lambda \\in \\mathbb{R}$."
            }
          },
          {
            title: { fr: "Lemme 2 : Stabilité de l'orthogonal", en: "Lemma 2: invariance of $F^\\perp$" },
            detail: {
              fr: "Si $F$ est stable par $u$, alors pour tout $y \\in F^\\perp$ et tout $x \\in F$ : $\\langle u(y), x \\rangle = \\langle y, u(x) \\rangle = 0$ (car $u$ est symétrique et $u(x) \\in F$). Donc $u(y) \\in F^\\perp$ : $F^\\perp$ est stable par $u$.",
              en: "For $y \\in F^\\perp$ and $x \\in F$, $\\langle u(y), x \\rangle = \\langle y, u(x) \\rangle = 0$, so $F^\\perp$ is $u$-invariant."
            }
          },
          {
            title: { fr: "Récurrence sur $n = \\dim(E)$", en: "Induction on $n = \\dim E$" },
            detail: {
              fr: "Vrai pour $n = 1$. Au rang $n \\ge 2$, choisissons un vecteur propre unitaire $e_1$ ($u(e_1) = \\lambda_1 e_1$). L'hyperplan $H = (\\text{Vect}(e_1))^\\perp$ de dimension $n - 1$ est stable par $u$, et $u_{|H}$ reste symétrique. Par HR, $H$ possède une BON $(e_2, \\dots, e_n)$ de vecteurs propres de $u_{|H}$. Alors $(e_1, e_2, \\dots, e_n)$ est une BON de $E$ formée de vecteurs propres de $u$.",
              en: "Pick unit eigenvector $e_1$; apply IH to $u_{|e_1^\\perp}$ to complete an orthonormal eigenbasis $(e_1, \\dots, e_n)$."
            }
          }
        ],
        qed: {
          fr: "Tout endomorphisme symétrique est orthogonalement diagonalisable (et $S = P D P^T$ avec $P \\in O_n(\\mathbb{R})$). $\\square$",
          en: "Every real symmetric endomorphism admits an orthonormal eigenbasis. $\\square$"
        }
      }
    ],

    // =========================================================================
    // PRÉPA SPÉ — PC (3 chapitres)
    // =========================================================================
    "pc-integrales-impropres": [
      {
        title: {
          fr: "Intégrales de Riemann de référence en $+\\infty$ et en $0^+$",
          en: "Benchmark Improper Riemann Integrals at $+\\infty$ and $0^+$"
        },
        tag: { fr: "Exigible Khôlle PC", en: "Core PC Proof" },
        statement: {
          fr: "1) $\\int_1^{+\\infty} \\frac{dt}{t^\\alpha}$ converge $\\iff \\alpha > 1$.\n2) $\\int_0^1 \\frac{dt}{t^\\alpha}$ converge $\\iff \\alpha < 1$.",
          en: "1) $\\int_1^{+\\infty} t^{-\\alpha}\\,dt$ converges iff $\\alpha > 1$. 2) $\\int_0^1 t^{-\\alpha}\\,dt$ converges iff $\\alpha < 1$."
        },
        keyIdea: {
          fr: "Calculer explicitement l'intégrale partielle sur $[1 ; A]$ (resp. $[\\varepsilon ; 1]$) en distinguant $\\alpha = 1$ et $\\alpha \\neq 1$.",
          en: "Compute the partial integral explicitly on $[1, A]$ (or $[\\varepsilon, 1]$), separating $\\alpha = 1$ and $\\alpha \\neq 1$."
        },
        steps: [
          {
            title: { fr: "Cas en $+\\infty$ : calculer $I(A) = \\int_1^A \\frac{dt}{t^\\alpha}$", en: "Compute $I(A) = \\int_1^A t^{-\\alpha}\\,dt$" },
            detail: {
              fr: "- Si $\\alpha = 1$ : $I(A) = \\ln(A) \\xrightarrow{A \\to +\\infty} +\\infty$ (divergence).\n- Si $\\alpha \\neq 1$ : $$I(A) = \\left[\\frac{t^{1-\\alpha}}{1 - \\alpha}\\right]_1^A = \\frac{A^{1-\\alpha} - 1}{1 - \\alpha}.$$",
              en: "For $\\alpha=1$, $I(A) = \\ln A \\to +\\infty$. For $\\alpha \\neq 1$, $I(A) = \\frac{A^{1-\\alpha}-1}{1-\\alpha}$."
            }
          },
          {
            title: { fr: "Passage à la limite $A \\to +\\infty$", en: "Limit as $A \\to +\\infty$" },
            detail: {
              fr: "$A^{1-\\alpha}$ a une limite finie en $+\\infty$ si et seulement si $1 - \\alpha < 0 \\iff \\alpha > 1$ (auquel cas l'intégrale vaut $\\frac{1}{\\alpha - 1}$).",
              en: "$A^{1-\\alpha}$ converges iff $1 - \\alpha < 0 \\iff \\alpha > 1$, with value $\\frac{1}{\\alpha-1}$."
            }
          },
          {
            title: { fr: "Cas en $0^+$ : calculer $J(\\varepsilon) = \\int_\\varepsilon^1 \\frac{dt}{t^\\alpha}$", en: "Case at $0^+$" },
            detail: {
              fr: "- Si $\\alpha = 1$ : $J(\\varepsilon) = -\\ln(\\varepsilon) \\xrightarrow{\\varepsilon \\to 0^+} +\\infty$.\n- Si $\\alpha \\neq 1$ : $J(\\varepsilon) = \\frac{1 - \\varepsilon^{1-\\alpha}}{1 - \\alpha}$, qui admet une limite finie en $0^+$ ssi $1 - \\alpha > 0 \\iff \\alpha < 1$ (valeur $\\frac{1}{1 - \\alpha}$).",
              en: "As $\\varepsilon \\to 0^+$, $\\varepsilon^{1-\\alpha}$ converges iff $1 - \\alpha > 0 \\iff \\alpha < 1$."
            }
          }
        ],
        qed: {
          fr: "Les deux critères de Riemann sont établis (avec leurs valeurs exactes). $\\square$",
          en: "Both Riemann convergence thresholds are established. $\\square$"
        }
      },
      {
        title: {
          fr: "Relation fonctionnelle de la fonction Gamma : $\\Gamma(x+1) = x\\Gamma(x)$",
          en: "Functional Equation of the Gamma Function: $\\Gamma(x+1) = x\\Gamma(x)$"
        },
        tag: { fr: "Classique Concours PC", en: "Classic PC Proof" },
        statement: {
          fr: "Pour tout $x > 0$, $\\Gamma(x) = \\int_0^{+\\infty} t^{x-1} e^{-t}\\,dt$ converge et vérifie $\\Gamma(x+1) = x\\Gamma(x)$, d'où $\\Gamma(n+1) = n!$ pour tout $n \\in \\mathbb{N}$.",
          en: "For $x > 0$, $\\Gamma(x)$ converges and satisfies $\\Gamma(x+1) = x\\Gamma(x)$, hence $\\Gamma(n+1) = n!$."
        },
        keyIdea: {
          fr: "Intégrer par parties sur un segment $[\\varepsilon ; A]$ avant de faire tendre $\\varepsilon \\to 0^+$ et $A \\to +\\infty$.",
          en: "Integrate by parts on $[\\varepsilon, A]$ first, then let $\\varepsilon \\to 0^+$ and $A \\to +\\infty$."
        },
        steps: [
          {
            title: { fr: "Convergence de $\\Gamma(x)$ pour $x > 0$", en: "Convergence of $\\Gamma(x)$" },
            detail: {
              fr: "- En $0^+$ : $t^{x-1} e^{-t} \\sim \\frac{1}{t^{1-x}}$, intégrable car $1 - x < 1 \\iff x > 0$.\n- En $+\\infty$ : $t^2 \\cdot t^{x-1} e^{-t} = t^{x+1} e^{-t} \\to 0$, donc $t^{x-1} e^{-t} = o(1/t^2)$ qui est intégrable.",
              en: "Near $0^+$, integrable since $1-x < 1$; near $+\\infty$, $o(1/t^2)$ by exponential decay."
            }
          },
          {
            title: { fr: "Intégration par parties sur $[\\varepsilon ; A]$", en: "Integration by parts on $[\\varepsilon, A]$" },
            detail: {
              fr: "Avec $u(t) = t^x$ ($u'(t) = x t^{x-1}$) et $v'(t) = e^{-t}$ ($v(t) = -e^{-t}$) de classe $\\mathcal{C}^1$ : $$\\int_\\varepsilon^A t^x e^{-t}\\,dt = \\big[-t^x e^{-t}\\big]_\\varepsilon^A + x \\int_\\varepsilon^A t^{x-1} e^{-t}\\,dt.$$",
              en: "IBP on $[\\varepsilon, A]$ yields $[-t^x e^{-t}]_\\varepsilon^A + x \\int_\\varepsilon^A t^{x-1} e^{-t}\\,dt$."
            }
          },
          {
            title: { fr: "Passage à la limite et récurrence sur $n$", en: "Take limits & deduce $\\Gamma(n+1)=n!$" },
            detail: {
              fr: "Comme $x > 0$, $A^x e^{-A} \\to 0$ (croissances comparées) et $\\varepsilon^x e^{-\\varepsilon} \\to 0$. On obtient $\\Gamma(x+1) = x\\Gamma(x)$. Comme $\\Gamma(1) = \\int_0^{+\\infty} e^{-t}\\,dt = 1$, une récurrence immédiate donne $\\Gamma(n+1) = n!$.",
              en: "Both boundary terms vanish; since $\\Gamma(1) = 1$, induction gives $\\Gamma(n+1) = n!$."
            }
          }
        ],
        qed: {
          fr: "Ainsi $\\Gamma(x+1) = x\\Gamma(x)$ et $\\Gamma(n+1) = n!$. $\\square$",
          en: "Hence $\\Gamma(x+1) = x\\Gamma(x)$ and $\\Gamma(n+1) = n!$. $\\square$"
        }
      }
    ],

    "pc-lois-infinies": [
      {
        title: {
          fr: "Espérance et propriété sans mémoire de la loi géométrique $\\mathcal{G}(p)$",
          en: "Expectation & Memoryless Property of $\\mathcal{G}(p)$"
        },
        tag: { fr: "Exigible Khôlle PC", en: "Core PC Proof" },
        statement: {
          fr: "Si $X \\sim \\mathcal{G}(p)$ ($p \\in ]0 ; 1[$, $q = 1-p$), alors : 1) $P(X > n) = q^n$ et $P_{(X > n)}(X > n + k) = P(X > k)$ ; 2) $E(X) = \\frac{1}{p}$.",
          en: "For $X \\sim \\mathcal{G}(p)$ ($q=1-p$): $P(X > n) = q^n$, $P(X > n+k \\mid X > n) = P(X > k)$, and $E(X) = 1/p$."
        },
        keyIdea: {
          fr: "Sommation d'une série géométrique pour la fonction de survie, et série dérivée $\\sum_{k=1}^{+\\infty} k q^{k-1} = \\frac{1}{(1-q)^2}$ pour l'espérance.",
          en: "Sum the geometric tail for survival probability and use $\\sum_{k\\ge 1} k q^{k-1} = (1-q)^{-2}$ for $E(X)$."
        },
        steps: [
          {
            title: { fr: "Calcul de la fonction de survie $P(X > n)$", en: "Compute survival probability $P(X > n)$" },
            detail: {
              fr: "Par $\\sigma$-additivité : $$P(X > n) = \\sum_{k=n+1}^{+\\infty} p q^{k-1} = p q^n \\sum_{j=0}^{+\\infty} q^j = p q^n \\cdot \\frac{1}{1-q} = q^n.$$",
              en: "$P(X > n) = \\sum_{k=n+1}^{+\\infty} p q^{k-1} = p q^n / (1-q) = q^n$."
            }
          },
          {
            title: { fr: "Propriété sans mémoire", en: "Memoryless property" },
            detail: {
              fr: "Comme $\\{X > n + k\\} \\subset \\{X > n\\}$ et $P(X > n) = q^n > 0$ : $$P_{(X > n)}(X > n+k) = \\frac{P(X > n+k)}{P(X > n)} = \\frac{q^{n+k}}{q^n} = q^k = P(X > k).$$",
              en: "$P(X > n+k \\mid X > n) = q^{n+k}/q^n = q^k = P(X > k)$."
            }
          },
          {
            title: { fr: "Calcul de l'espérance $E(X)$", en: "Compute $E(X)$" },
            detail: {
              fr: "Pour $|q| < 1$, la série dérivée géométrique converge et vaut $\\sum_{k=1}^{+\\infty} k q^{k-1} = \\frac{1}{(1-q)^2} = \\frac{1}{p^2}$. Donc : $$E(X) = \\sum_{k=1}^{+\\infty} k \\, p q^{k-1} = p \\cdot \\frac{1}{p^2} = \\frac{1}{p}.$$",
              en: "$E(X) = p \\sum_{k=1}^{+\\infty} k q^{k-1} = p / (1-q)^2 = 1/p$."
            }
          }
        ],
        qed: {
          fr: "La loi géométrique est bien sans mémoire et d'espérance $\\frac{1}{p}$. $\\square$",
          en: "Both the memoryless property and $E(X) = 1/p$ are proved. $\\square$"
        }
      },
      {
        title: {
          fr: "Espérance et variance de la loi de Poisson $\\mathcal{P}(\\lambda)$",
          en: "Mean and Variance of the Poisson Law $\\mathcal{P}(\\lambda)$"
        },
        tag: { fr: "Classique Khôlle PC", en: "Classic PC Proof" },
        statement: {
          fr: "Si $X \\sim \\mathcal{P}(\\lambda)$ ($\\lambda > 0$), alors $E(X) = \\lambda$ et $V(X) = \\lambda$.",
          en: "For $X \\sim \\mathcal{P}(\\lambda)$, $E(X) = \\lambda$ and $V(X) = \\lambda$."
        },
        keyIdea: {
          fr: "Calculer l'espérance factorielle $E(X(X-1))$ en simplifiant $\\frac{k(k-1)}{k!} = \\frac{1}{(k-2)!}$ et en faisant un changement d'indice dans la série exponentielle.",
          en: "Compute the factorial moment $E(X(X-1))$ using $\\frac{k(k-1)}{k!} = \\frac{1}{(k-2)!}$ and shifting indices."
        },
        steps: [
          {
            title: { fr: "Calcul de l'espérance $E(X)$", en: "Compute $E(X)$" },
            detail: {
              fr: "Le terme $k = 0$ est nul. En posant $j = k - 1$ : $$E(X) = e^{-\\lambda} \\sum_{k=1}^{+\\infty} k \\frac{\\lambda^k}{k!} = \\lambda e^{-\\lambda} \\sum_{j=0}^{+\\infty} \\frac{\\lambda^j}{j!} = \\lambda e^{-\\lambda} e^{\\lambda} = \\lambda.$$",
              en: "Shifting $j = k - 1$ yields $E(X) = \\lambda e^{-\\lambda} e^{\\lambda} = \\lambda$."
            }
          },
          {
            title: { fr: "Calcul du moment factoriel $E(X(X-1))$", en: "Compute $E(X(X-1))$" },
            detail: {
              fr: "Les termes $k = 0$ et $k = 1$ sont nuls. En posant $j = k - 2$ : $$E\\big(X(X-1)\\big) = e^{-\\lambda} \\sum_{k=2}^{+\\infty} k(k-1) \\frac{\\lambda^k}{k!} = \\lambda^2 e^{-\\lambda} \\sum_{j=0}^{+\\infty} \\frac{\\lambda^j}{j!} = \\lambda^2.$$",
              en: "Shifting $j = k - 2$ gives $E(X(X-1)) = \\lambda^2$."
            }
          },
          {
            title: { fr: "En déduire la variance par Koenig-Huygens", en: "Deduce $V(X)$" },
            detail: {
              fr: "$E(X^2) = E(X(X-1)) + E(X) = \\lambda^2 + \\lambda$, d'où : $$V(X) = E(X^2) - E(X)^2 = (\\lambda^2 + \\lambda) - \\lambda^2 = \\lambda.$$",
              en: "$V(X) = E(X(X-1)) + E(X) - E(X)^2 = \\lambda^2 + \\lambda - \\lambda^2 = \\lambda$."
            }
          }
        ],
        qed: {
          fr: "Ainsi $E(X) = V(X) = \\lambda$. $\\square$",
          en: "Hence $E(X) = V(X) = \\lambda$. $\\square$"
        }
      }
    ],

    "pc-diag-sym": [
      {
        title: {
          fr: "Orthogonalité des sous-espaces propres d'une matrice symétrique réelle",
          en: "Orthogonality of Eigenspaces of a Real Symmetric Matrix"
        },
        tag: { fr: "Exigible Khôlle PC", en: "Core PC Proof" },
        statement: {
          fr: "Soit $S \\in \\mathcal{S}_n(\\mathbb{R})$. Deux vecteurs propres $X, Y$ associés à des valeurs propres distinctes $\\lambda \\neq \\mu$ sont orthogonaux : $X^T Y = 0$.",
          en: "Eigenvectors $X, Y$ of a real symmetric matrix $S$ for distinct eigenvalues $\\lambda \\neq \\mu$ satisfy $X^T Y = 0$."
        },
        keyIdea: {
          fr: "Calculer le produit scalaire $\\langle SX, Y \\rangle = X^T S Y$ de deux façons en utilisant $S^T = S$.",
          en: "Compute $X^T S Y$ in two ways using $S^T = S$."
        },
        steps: [
          {
            title: { fr: "Première expression de $\\langle SX, Y \\rangle$", en: "First evaluation of $\\langle SX, Y \\rangle$" },
            detail: {
              fr: "Comme $SX = \\lambda X$ : $$\\langle SX, Y \\rangle = (SX)^T Y = \\lambda X^T Y.$$",
              en: "Since $SX = \\lambda X$, $(SX)^T Y = \\lambda X^T Y$."
            }
          },
          {
            title: { fr: "Seconde expression via $S^T = S$", en: "Second evaluation via $S^T = S$" },
            detail: {
              fr: "En transposant le produit $(SX)^T = X^T S^T = X^T S$, on obtient : $$\\langle SX, Y \\rangle = X^T (SY) = X^T (\\mu Y) = \\mu X^T Y.$$",
              en: "$(SX)^T Y = X^T S^T Y = X^T (SY) = \\mu X^T Y$."
            }
          },
          {
            title: { fr: "Soustraire et conclure", en: "Subtract and conclude" },
            detail: {
              fr: "On en déduit $(\\lambda - \\mu) X^T Y = 0$. Or $\\lambda \\neq \\mu$, donc $X^T Y = 0$.",
              en: "$(\\lambda - \\mu) X^T Y = 0$ with $\\lambda \\neq \\mu$ forces $X^T Y = 0$."
            }
          }
        ],
        qed: {
          fr: "Les sous-espaces propres de $S$ associés à des valeurs propres distinctes sont deux à deux orthogonaux. $\\square$",
          en: "Distinct eigenspaces of $S$ are mutually orthogonal. $\\square$"
        }
      },
      {
        title: {
          fr: "Réalité des valeurs propres d'une matrice symétrique réelle",
          en: "All Eigenvalues of a Real Symmetric Matrix Are Real"
        },
        tag: { fr: "Classique Concours PC", en: "Classic PC Proof" },
        statement: {
          fr: "Soit $S \\in \\mathcal{S}_n(\\mathbb{R})$. Toute valeur propre complexe $\\lambda \\in \\text{Sp}_{\\mathbb{C}}(S)$ est réelle ($\\lambda \\in \\mathbb{R}$).",
          en: "Every complex eigenvalue $\\lambda$ of a real symmetric matrix $S$ is real."
        },
        keyIdea: {
          fr: "Calculer $\\overline{X}^T S X$ de deux manières pour un vecteur propre complexe $X \\neq 0$ et utiliser $\\overline{S} = S = S^T$.",
          en: "Evaluate $\\overline{X}^T S X$ in two ways using $\\overline{S} = S = S^T$ and $\\overline{X}^T X > 0$."
        },
        steps: [
          {
            title: { fr: "Introduire un vecteur propre complexe $X$", en: "Pick a complex eigenvector $X$" },
            detail: {
              fr: "Soit $\\lambda \\in \\mathbb{C}$ et $X \\in \\mathbb{C}^n \\setminus \\{0\\}$ tels que $S X = \\lambda X$. En conjuguant (comme $S$ est réelle, $\\overline{S} = S$), on a aussi $S \\overline{X} = \\overline{\\lambda} \\overline{X}$.",
              en: "Given $SX = \\lambda X$ with $X \\neq 0$, conjugating gives $S\\overline{X} = \\overline{\\lambda}\\overline{X}$."
            }
          },
          {
            title: { fr: "Calculer $\\overline{X}^T S X$ de deux façons", en: "Evaluate $\\overline{X}^T S X$ two ways" },
            detail: {
              fr: "- D'une part : $\\overline{X}^T (SX) = \\lambda (\\overline{X}^T X)$.\n- D'autre part, comme $S = S^T$ : $\\overline{X}^T S X = (S \\overline{X})^T X = \\overline{\\lambda} (\\overline{X}^T X)$.",
              en: "$\\overline{X}^T (SX) = \\lambda \\overline{X}^T X$ and $(S\\overline{X})^T X = \\overline{\\lambda}\\overline{X}^T X$."
            }
          },
          {
            title: { fr: "Simplifier par $\\overline{X}^T X > 0$", en: "Divide by $\\overline{X}^T X > 0$" },
            detail: {
              fr: "Or $\\overline{X}^T X = \\sum_{i=1}^{n} |x_i|^2 > 0$ car $X \\neq 0$. Donc $\\lambda = \\overline{\\lambda}$, ce qui signifie $\\lambda \\in \\mathbb{R}$.",
              en: "Since $\\overline{X}^T X = \\sum |x_i|^2 > 0$, we obtain $\\lambda = \\overline{\\lambda} \\in \\mathbb{R}$."
            }
          }
        ],
        qed: {
          fr: "Le spectre complexe d'une matrice symétrique réelle est entièrement inclus dans $\\mathbb{R}$. $\\square$",
          en: "Hence $\\text{Sp}_{\\mathbb{C}}(S) \\subset \\mathbb{R}$. $\\square$"
        }
      }
    ],

    // =========================================================================
    // PRÉPA SPÉ — PSI (3 chapitres)
    // =========================================================================
    "psi-sys-diff": [
      {
        title: {
          fr: "Résolution de $X' = A X$ lorsque $A$ est diagonalisable",
          en: "Solving $X' = AX$ When $A$ Is Diagonalizable"
        },
        tag: { fr: "Exigible Khôlle PSI", en: "Core PSI Proof" },
        statement: {
          fr: "Si $A = P D P^{-1}$ avec $D = \\text{diag}(\\lambda_1, \\dots, \\lambda_n)$ et $P = (V_1 \\mid \\dots \\mid V_n) \\in GL_n(\\mathbb{K})$, alors les solutions de $X'(t) = A X(t)$ sur $\\mathbb{R}$ sont : $$X(t) = \\sum_{i=1}^{n} c_i e^{\\lambda_i t} V_i \\quad (c_1, \\dots, c_n \\in \\mathbb{K}).$$",
          en: "If $A = PDP^{-1}$ with eigenbasis columns $V_i$, the general solution of $X' = AX$ is $\\sum_{i=1}^n c_i e^{\\lambda_i t} V_i$."
        },
        keyIdea: {
          fr: "Effectuer le changement de fonction inconnue $Y(t) = P^{-1} X(t)$ pour découpler le système en $n$ équations scalaires $y_i' = \\lambda_i y_i$.",
          en: "Substitute $Y(t) = P^{-1} X(t)$ to decouple into $n$ independent scalar equations $y_i' = \\lambda_i y_i$."
        },
        steps: [
          {
            title: { fr: "Changement de base $Y(t) = P^{-1} X(t)$", en: "Change of basis $Y = P^{-1} X$" },
            detail: {
              fr: "Comme $P$ est constante et inversible, $X$ est dérivable ssi $Y = P^{-1} X$ l'est, et $Y'(t) = P^{-1} X'(t)$.",
              en: "Since $P$ is constant and invertible, $Y' = P^{-1} X'$."
            }
          },
          {
            title: { fr: "Découpler le système", en: "Decouple the system" },
            detail: {
              fr: "$$X' = A X \\iff P Y' = A P Y \\iff Y' = (P^{-1} A P) Y = D Y.$$ Composante par composante : $\\forall i \\in \\{1, \\dots, n\\},\\; y_i'(t) = \\lambda_i y_i(t)$, dont les solutions sont $y_i(t) = c_i e^{\\lambda_i t}$.",
              en: "$Y' = DY$ yields $y_i(t) = c_i e^{\\lambda_i t}$ for each $i$."
            }
          },
          {
            title: { fr: "Revenir à $X(t) = P Y(t)$", en: "Return to $X = P Y$" },
            detail: {
              fr: "En multipliant par $P = (V_1 \\mid \\dots \\mid V_n)$ : $$X(t) = P Y(t) = \\sum_{i=1}^{n} y_i(t) V_i = \\sum_{i=1}^{n} c_i e^{\\lambda_i t} V_i.$$",
              en: "Multiplying by $P$ gives $X(t) = \\sum_{i=1}^n c_i e^{\\lambda_i t} V_i$."
            }
          }
        ],
        qed: {
          fr: "L'espace des solutions est de dimension $n$, de base $(t \\mapsto e^{\\lambda_i t} V_i)_{1 \\le i \\le n}$. $\\square$",
          en: "The solution space has dimension $n$ with basis $(e^{\\lambda_i t} V_i)$. $\\square$"
        }
      },
      {
        title: {
          fr: "Critère de stabilité asymptotique ($\\forall i,\\; \\text{Re}(\\lambda_i) < 0$)",
          en: "Asymptotic Stability Criterion ($\\text{Re}(\\lambda_i) < 0$)"
        },
        tag: { fr: "Classique Concours PSI", en: "Classic PSI Proof" },
        statement: {
          fr: "Pour $A \\in \\mathcal{M}_n(\\mathbb{R})$ diagonalisable dans $\\mathbb{C}$, toute solution de $X' = AX$ tend vers $0$ en $+\\infty$ si et seulement si toutes les valeurs propres de $A$ vérifient $\\text{Re}(\\lambda_i) < 0$.",
          en: "For $\\mathbb{C}$-diagonalizable $A$, all solutions of $X' = AX$ vanish as $t \\to +\\infty$ iff $\\text{Re}(\\lambda_i) < 0$ for all $i$."
        },
        keyIdea: {
          fr: "Utiliser le module $|e^{\\lambda_i t}| = e^{\\text{Re}(\\lambda_i) t}$ dans la décomposition $X(t) = \\sum c_i e^{\\lambda_i t} V_i$.",
          en: "Use $|e^{\\lambda_i t}| = e^{\\text{Re}(\\lambda_i) t}$ in the modal expansion."
        },
        steps: [
          {
            title: { fr: "Sens suffisant ($\\forall i,\\; \\text{Re}(\\lambda_i) < 0$)", en: "Sufficiency" },
            detail: {
              fr: "Pour chaque $i$, $|e^{\\lambda_i t}| = e^{\\text{Re}(\\lambda_i) t} \\xrightarrow{t \\to +\\infty} 0$ car $\\text{Re}(\\lambda_i) < 0$. Par combinaison linéaire finie, $X(t) = \\sum_{i=1}^n c_i e^{\\lambda_i t} V_i \\xrightarrow{t \\to +\\infty} 0$.",
              en: "Each $e^{\\lambda_i t} \\to 0$ as $t \\to +\\infty$, hence every linear combination $X(t) \\to 0$."
            }
          },
          {
            title: { fr: "Sens nécessaire (par contraposée)", en: "Necessity (contrapositive)" },
            detail: {
              fr: "S'il existe une valeur propre $\\lambda_k$ avec $\\text{Re}(\\lambda_k) \\ge 0$ et un vecteur propre associé $V_k \\neq 0$, alors la solution $X_k(t) = e^{\\lambda_k t} V_k$ vérifie $\\|X_k(t)\\| = e^{\\text{Re}(\\lambda_k) t} \\|V_k\\| \\ge \\|V_k\\| > 0$, donc ne tend pas vers $0$ en $+\\infty$ (et sa partie réelle fournit une solution réelle qui ne tend pas vers $0$).",
              en: "If $\\text{Re}(\\lambda_k) \\ge 0$, $X_k(t) = e^{\\lambda_k t} V_k$ has norm $\\ge \\|V_k\\| > 0$ and cannot vanish."
            }
          }
        ],
        qed: {
          fr: "Le système est asymptotiquement stable ssi le spectre est inclus dans le demi-plan $\\{\\text{Re}(z) < 0\\}$. $\\square$",
          en: "Asymptotic stability holds iff all eigenvalues lie in the open left half-plane. $\\square$"
        }
      }
    ],

    "psi-series-entieres": [
      {
        title: {
          fr: "Conservation du rayon de convergence par dérivation terme à terme",
          en: "Preservation of the Radius of Convergence Under Differentiation"
        },
        tag: { fr: "Exigible Khôlle PSI", en: "Core PSI Proof" },
        statement: {
          fr: "Les séries entières $\\sum_{n \\ge 0} a_n z^n$ et $\\sum_{n \\ge 1} n a_n z^{n-1}$ ont exactement le même rayon de convergence $R = R'$.",
          en: "The power series $\\sum a_n z^n$ and its term-by-term derivative $\\sum n a_n z^{n-1}$ share the same radius of convergence $R' = R$."
        },
        keyIdea: {
          fr: "Montrer $R' \\le R$ via $|a_n| \\le n|a_n|$, puis $R \\le R'$ en comparant $n r^n$ à $r_1^n$ pour tout $0 < r < r_1 < R$.",
          en: "Prove $R' \\le R$ from $|a_n| \\le n|a_n|$ and $R \\le R'$ by picking $r < r_1 < R$ so $n(r/r_1)^n \\to 0$."
        },
        steps: [
          {
            title: { fr: "Première inégalité : $R' \\le R$", en: "First inequality: $R' \\le R$" },
            detail: {
              fr: "Notons que $\\sum n a_n z^{n-1}$ et $\\sum n a_n z^n$ ont même rayon $R'$. Pour $n \\ge 1$ et $r \\ge 0$, $|a_n r^n| \\le n |a_n| r^n$. Donc si $(n a_n r^n)$ est bornée, $(a_n r^n)$ l'est aussi : d'où $R' \\le R$.",
              en: "Since $|a_n r^n| \\le n|a_n| r^n$, boundedness of $(n a_n r^n)$ implies boundedness of $(a_n r^n)$, so $R' \\le R$."
            }
          },
          {
            title: { fr: "Seconde inégalité : $R \\le R'$", en: "Second inequality: $R \\le R'$" },
            detail: {
              fr: "Soit $0 \\le r < R$. Choisissons $r_1$ tel que $r < r_1 < R$. Alors $(a_n r_1^n)$ est bornée par une constante $M$, et : $$|n a_n r^n| = |a_n r_1^n| \\cdot n \\left(\\frac{r}{r_1}\\right)^n \\le M \\cdot n \\left(\\frac{r}{r_1}\\right)^n.$$",
              en: "Pick $r < r_1 < R$. Then $|a_n r_1^n| \\le M$ and $|n a_n r^n| \\le M n (r/r_1)^n$."
            }
          },
          {
            title: { fr: "Passage à la limite et conclusion", en: "Take limit and conclude" },
            detail: {
              fr: "Comme $0 \\le r/r_1 < 1$, par croissances comparées $n(r/r_1)^n \\to 0$, donc $(n a_n r^n)$ est bornée. Ainsi $r \\le R'$ pour tout $r < R$, ce qui entraîne $R \\le R'$.",
              en: "$n(r/r_1)^n \\to 0$ implies $(n a_n r^n)$ is bounded, so $r \\le R'$ for every $r < R$, hence $R \\le R'$."
            }
          }
        ],
        qed: {
          fr: "Par double inégalité, $R' = R$ (et par récurrence, la somme d'une série entière est $\\mathcal{C}^\\infty$ sur $]-R ; R[$). $\\square$",
          en: "Hence $R' = R$, and the sum is $\\mathcal{C}^\\infty$ on $]-R; R[$. $\\square$"
        }
      },
      {
        title: {
          fr: "Somme $\\sum_{n=1}^{+\\infty} n x^{n-1} = \\frac{1}{(1-x)^2}$ sur $]-1 ; 1[$",
          en: "Evaluating $\\sum_{n=1}^{+\\infty} n x^{n-1} = \\frac{1}{(1-x)^2}$ on $]-1 ; 1[$"
        },
        tag: { fr: "Classique DS PSI", en: "Classic PSI Proof" },
        statement: {
          fr: "Pour tout $x \\in ]-1 ; 1[$ : $$\\sum_{n=1}^{+\\infty} n x^{n-1} = \\frac{1}{(1 - x)^2} \\quad \\text{et} \\quad \\sum_{n=1}^{+\\infty} \\frac{x^n}{n} = -\\ln(1 - x).$$",
          en: "For $x \\in ]-1;1[$, $\\sum_{n=1}^{+\\infty} n x^{n-1} = (1-x)^{-2}$ and $\\sum_{n=1}^{+\\infty} x^n/n = -\\ln(1-x)$."
        },
        keyIdea: {
          fr: "Partir de la série géométrique $S(x) = \\sum_{n=0}^{+\\infty} x^n = \\frac{1}{1-x}$ (rayon $R = 1$), puis dériver et primitiver terme à terme sur $]-1 ; 1[$.",
          en: "Start from $S(x) = \\sum_{n=0}^{+\\infty} x^n = (1-x)^{-1}$ on $]-1;1[$ and differentiate/integrate term-by-term."
        },
        steps: [
          {
            title: { fr: "Point de départ : la série géométrique", en: "Start from the geometric series" },
            detail: {
              fr: "La série entière $S(x) = \\sum_{n=0}^{+\\infty} x^n$ a pour rayon $R = 1$ et pour tout $x \\in ]-1 ; 1[$, $S(x) = \\frac{1}{1 - x}$.",
              en: "On $]-1;1[$, $S(x) = \\sum_{n=0}^{+\\infty} x^n = \\frac{1}{1-x}$ with radius $R = 1$."
            }
          },
          {
            title: { fr: "Dérivation terme à terme sur $]-1 ; 1[$", en: "Term-by-term differentiation" },
            detail: {
              fr: "Par théorème de dérivation des séries entières sur l'intervalle ouvert de convergence $]-1 ; 1[$ : $$S'(x) = \\sum_{n=1}^{+\\infty} n x^{n-1} = \\left(\\frac{1}{1 - x}\\right)' = \\frac{1}{(1 - x)^2}.$$",
              en: "Differentiating term-by-term gives $S'(x) = \\sum_{n=1}^{+\\infty} n x^{n-1} = \\frac{1}{(1-x)^2}$."
            }
          },
          {
            title: { fr: "Intégration terme à terme entre $0$ et $x$", en: "Term-by-term integration from $0$ to $x$" },
            detail: {
              fr: "De même, en intégrant $\\frac{1}{1-t} = \\sum_{n=0}^{+\\infty} t^n$ entre $0$ et $x \\in ]-1 ; 1[$ : $$-\\ln(1 - x) = \\int_0^x \\frac{dt}{1-t} = \\sum_{n=0}^{+\\infty} \\frac{x^{n+1}}{n+1} = \\sum_{n=1}^{+\\infty} \\frac{x^n}{n}.$$",
              en: "Integrating from $0$ to $x$ yields $-\\ln(1-x) = \\sum_{n=1}^{+\\infty} \\frac{x^n}{n}$."
            }
          }
        ],
        qed: {
          fr: "Les deux développements en série entière classiques sur $]-1 ; 1[$ sont établis. $\\square$",
          en: "Both standard power-series identities on $]-1;1[$ are proved. $\\square$"
        }
      }
    ],

    "psi-isometries": [
      {
        title: {
          fr: "Caractérisation des matrices orthogonales : $P \\in O_n(\\mathbb{R}) \\iff \\|PX\\| = \\|X\\|$",
          en: "Characterization of Orthogonal Matrices via Norm Preservation"
        },
        tag: { fr: "Exigible Khôlle PSI", en: "Core PSI Proof" },
        statement: {
          fr: "Une matrice $P \\in \\mathcal{M}_n(\\mathbb{R})$ appartient à $O_n(\\mathbb{R})$ ($P^T P = I_n$) si et seulement si elle conserve la norme euclidienne : $\\forall X \\in \\mathbb{R}^n,\\; \\|PX\\| = \\|X\\|$.",
          en: "$P \\in O_n(\\mathbb{R})$ iff $\\|PX\\| = \\|X\\|$ for all $X \\in \\mathbb{R}^n$."
        },
        keyIdea: {
          fr: "Utiliser l'identité de polarisation $\\langle X, Y \\rangle = \\frac{1}{2}(\\|X+Y\\|^2 - \\|X\\|^2 - \\|Y\\|^2)$ et tester sur les vecteurs de la base canonique.",
          en: "Use the polarization identity to recover inner products from norms, then evaluate on the standard basis."
        },
        steps: [
          {
            title: { fr: "Sens direct ($P^T P = I_n \\implies \\|PX\\| = \\|X\\|$)", en: "Forward direction" },
            detail: {
              fr: "Si $P^T P = I_n$, alors pour tout $X \\in \\mathbb{R}^n$ : $$\\|PX\\|^2 = (PX)^T (PX) = X^T (P^T P) X = X^T X = \\|X\\|^2.$$",
              en: "$\\|PX\\|^2 = X^T P^T P X = X^T X = \\|X\\|^2$."
            }
          },
          {
            title: { fr: "Réciproque : conservation du produit scalaire par polarisation", en: "Converse via polarization" },
            detail: {
              fr: "Si $\\|PX\\| = \\|X\\|$ pour tout $X$, alors pour tous $X, Y \\in \\mathbb{R}^n$ : $$\\langle PX, PY \\rangle = \\frac{1}{2}\\big(\\|P(X+Y)\\|^2 - \\|PX\\|^2 - \\|PY\\|^2\\big) = \\frac{1}{2}\\big(\\|X+Y\\|^2 - \\|X\\|^2 - \\|Y\\|^2\\big) = \\langle X, Y \\rangle.$$",
              en: "By polarization, norm preservation implies $\\langle PX, PY \\rangle = \\langle X, Y \\rangle$."
            }
          },
          {
            title: { fr: "Appliquer à la base canonique $(e_1, \\dots, e_n)$", en: "Evaluate on the standard basis" },
            detail: {
              fr: "Le coefficient $(i, j)$ de $P^T P$ vaut $e_i^T (P^T P) e_j = \\langle P e_i, P e_j \\rangle = \\langle e_i, e_j \\rangle = \\delta_{i,j}$, d'où $P^T P = I_n$.",
              en: "$(P^T P)_{i,j} = \\langle Pe_i, Pe_j \\rangle = \\langle e_i, e_j \\rangle = \\delta_{i,j}$, so $P^T P = I_n$."
            }
          }
        ],
        qed: {
          fr: "Les matrices orthogonales sont exactement les isométries vectorielles de $\\mathbb{R}^n$. $\\square$",
          en: "Hence $O_n(\\mathbb{R})$ consists precisely of norm-preserving matrices. $\\square$"
        }
      },
      {
        title: {
          fr: "Valeurs propres de module $1$ et trace d'une rotation de $\\mathbb{R}^3$",
          en: "Unit-Modulus Eigenvalues & Trace of a 3D Rotation"
        },
        tag: { fr: "Classique Concours PSI", en: "Classic PSI Proof" },
        statement: {
          fr: "1) Toute valeur propre complexe $\\lambda$ de $P \\in O_n(\\mathbb{R})$ vérifie $|\\lambda| = 1$ (et $\\det(P) = \\pm 1$).\n2) Pour toute rotation $R \\in SO_3(\\mathbb{R})$ d'angle $\\theta$, $\\text{Tr}(R) = 1 + 2\\cos\\theta$.",
          en: "1) Every complex eigenvalue of $P \\in O_n(\\mathbb{R})$ satisfies $|\\lambda| = 1$. 2) Any 3D rotation $R$ of angle $\\theta$ has $\\text{Tr}(R) = 1 + 2\\cos\\theta$."
        },
        keyIdea: {
          fr: "Calculer $\\overline{X}^T P^T P X$ pour montrer $|\\lambda|^2 = 1$, puis utiliser l'invariance de la trace par similitude dans une BON adaptée à l'axe de rotation.",
          en: "Evaluate $\\overline{X}^T P^T P X$ to get $|\\lambda|=1$, then use similarity invariance of trace in an axis-aligned orthonormal basis."
        },
        steps: [
          {
            title: { fr: "Module des valeurs propres et déterminant", en: "Eigenvalue modulus & determinant" },
            detail: {
              fr: "Soit $P X = \\lambda X$ avec $X \\in \\mathbb{C}^n \\setminus \\{0\\}$. En utilisant $P^T P = I_n$ et $\\overline{P} = P$ : $$\\overline{X}^T X = \\overline{X}^T (P^T P) X = (\\overline{PX})^T (PX) = \\overline{\\lambda} \\lambda \\, \\overline{X}^T X = |\\lambda|^2 \\overline{X}^T X.$$ Comme $\\overline{X}^T X > 0$, on a $|\\lambda| = 1$. De plus $\\det(P^T P) = (\\det P)^2 = 1 \\implies \\det(P) = \\pm 1$.",
              en: "$\\overline{X}^T X = |\\lambda|^2 \\overline{X}^T X$ with $\\overline{X}^T X > 0$ forces $|\\lambda| = 1$, and $(\\det P)^2 = 1$."
            }
          },
          {
            title: { fr: "Trace d'une rotation $R \\in SO_3(\\mathbb{R})$", en: "Trace of a 3D rotation" },
            detail: {
              fr: "Dans une BON directe $(u, v, w)$ dont le premier vecteur $u$ dirige l'axe de la rotation, la matrice de $R$ est semblable à : $$M = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & \\cos\\theta & -\\sin\\theta \\\\ 0 & \\sin\\theta & \\cos\\theta \\end{pmatrix}.$$",
              en: "In a positively oriented orthonormal basis with axis $u$, $R$ is similar to $\\text{diag}(1, R_\\theta)$."
            }
          },
          {
            title: { fr: "Invariance de la trace", en: "Trace invariance" },
            detail: {
              fr: "La trace étant invariante par changement de base, $\\text{Tr}(R) = \\text{Tr}(M) = 1 + \\cos\\theta + \\cos\\theta = 1 + 2\\cos\\theta$.",
              en: "By similarity invariance, $\\text{Tr}(R) = 1 + 2\\cos\\theta$."
            }
          }
        ],
        qed: {
          fr: "En pratique, $\\cos\\theta = \\frac{\\text{Tr}(R) - 1}{2}$ donne immédiatement l'angle (au signe près) d'une rotation 3D ! $\\square$",
          en: "Hence $\\cos\\theta = (\\text{Tr}(R) - 1)/2$ directly gives the rotation angle! $\\square$"
        }
      }
    ],

    // Flagship proofs for extended Maths Expertes & Prépa chapters
    "exp-premiers-graphes": [
      {
        title: { fr: "Petit théorème de Fermat ($a^{p-1} \\equiv 1 \\pmod{p}$)", en: "Fermat's Little Theorem" },
        tag: { fr: "ROC / Exigible Bac", en: "Required Proof" },
        statement: { fr: "Si $p$ est un nombre premier et $a \\in \\mathbb{Z}$ n'est pas multiple de $p$, alors $a^{p-1} \\equiv 1 \\pmod{p}$.", en: "For prime $p$ and $p \\nmid a$, $a^{p-1} \\equiv 1 \\pmod{p}$." },
        keyIdea: { fr: "Montrer que les multiples $a, 2a, \\dots, (p-1)a$ sont tous distincts modulo $p$, puis faire leur produit et simplifier par $(p-1)!$.", en: "Show $a, 2a, \\dots, (p-1)a$ permute residues $1..p-1 \\pmod p$, multiply them, and cancel $(p-1)!$." },
        steps: [
          { title: { fr: "Bijection des restes modulo $p$", en: "Permutation of non-zero residues" }, detail: { fr: "Pour $1 \\le k, k' \\le p-1$, $ka \\equiv k'a \\pmod p \\implies p \\mid a(k - k')$. Comme $\\gcd(a, p) = 1$, Gauss donne $p \\mid (k - k')$, donc $k = k'$.", en: "By Gauss's lemma, $ka \\equiv k'a \\pmod p \\implies k = k'$." } },
          { title: { fr: "Produit et simplification", en: "Multiply and cancel $(p-1)!$" }, detail: { fr: "Le produit donne $(p-1)!\\, a^{p-1} \\equiv (p-1)! \\pmod p$. Comme $\\gcd((p-1)!, p) = 1$, Gauss conclut $a^{p-1} \\equiv 1 \\pmod p$.", en: "$(p-1)! a^{p-1} \\equiv (p-1)! \\pmod p \\implies a^{p-1} \\equiv 1 \\pmod p$." } }
        ],
        qed: { fr: "D'où $a^{p-1} \\equiv 1 \\pmod p$ (et $a^p \\equiv a \\pmod p$ pour tout $a \\in \\mathbb{Z}$). $\\square$", en: "Hence $a^{p-1} \\equiv 1 \\pmod p$. $\\square$" }
      }
    ],
    "mp-algebre-generale": [
      {
        title: { fr: "Théorème de Lagrange ($|H|$ divise $|G|$)", en: "Lagrange's Theorem for Finite Groups" },
        tag: { fr: "Exigible Concours MP", en: "Core MP Proof" },
        statement: { fr: "Si $H$ est un sous-groupe d'un groupe fini $G$, alors $|H|$ divise $|G|$ (et en particulier l'ordre de tout $x \\in G$ divise $|G|$).", en: "The order of any subgroup $H$ of a finite group $G$ divides $|G|$." },
        keyIdea: { fr: "Partitionner $G$ en classes à gauche $gH$ et montrer que chaque classe est en bijection avec $H$.", en: "Partition $G$ into left cosets $gH$, each in bijection with $H$." },
        steps: [
          { title: { fr: "Relation d'équivalence modulo $H$", en: "Equivalence relation $x \\sim y \\iff x^{-1}y \\in H$" }, detail: { fr: "La relation $x \\sim y \\iff x^{-1}y \\in H$ est réflexive, symétrique et transitive : les classes $gH = \\{gh \\mid h \\in H\\}$ partitionnent $G$.", en: "Left cosets $gH$ form a partition of $G$." } },
          { title: { fr: "Équipotence de chaque classe avec $H$", en: "Bijection $H \\to gH$" }, detail: { fr: "La translation à gauche $h \\mapsto gh$ est bijective de $H$ sur $gH$ (d'inverse $y \\mapsto g^{-1}y$), donc $|gH| = |H|$.", en: "$h \\mapsto gh$ is a bijection $H \\to gH$, so $|gH| = |H|$." } }
        ],
        qed: { fr: "En notant $k$ le nombre de classes, $|G| = k\\,|H|$, donc $|H| \\mid |G|$. $\\square$", en: "Hence $|G| = [G:H] |H|$, so $|H| \\mid |G|$. $\\square$" }
      }
    ],
    "mp-series-numeriques": [
      {
        title: { fr: "Divergence de la série harmonique $\\sum \\frac{1}{n}$", en: "Divergence of the Harmonic Series" },
        tag: { fr: "Classique Khôlle", en: "Classic Proof" },
        statement: { fr: "La série harmonique $\\sum_{n \\ge 1} \\frac{1}{n}$ diverge vers $+\\infty$ (et $H_N \\sim \\ln N$).", en: "$\\sum_{n=1}^{+\\infty} 1/n = +\\infty$." },
        keyIdea: { fr: "Encadrer $\\frac{1}{k}$ par $\\int_k^{k+1} \\frac{dt}{t}$ en utilisant la décroissance de $t \\mapsto \\frac{1}{t}$.", en: "Compare $1/k$ with $\\int_k^{k+1} dt/t$ using monotonicity." },
        steps: [
          { title: { fr: "Minoration par intégrale", en: "Integral lower bound" }, detail: { fr: "Pour tout $k \\ge 1$ et $t \\in [k, k+1]$, $\\frac{1}{t} \\le \\frac{1}{k}$, donc $\\int_k^{k+1} \\frac{dt}{t} \\le \\frac{1}{k}$.", en: "$\\int_k^{k+1} dt/t \\le 1/k$." } },
          { title: { fr: "Sommation télescopique", en: "Sum from $k=1$ to $N$" }, detail: { fr: "En sommant de $1$ à $N$ : $H_N = \\sum_{k=1}^N \\frac{1}{k} \\ge \\int_1^{N+1} \\frac{dt}{t} = \\ln(N+1) \\xrightarrow{N \\to +\\infty} +\\infty$.", en: "$H_N \\ge \\ln(N+1) \\to +\\infty$." } }
        ],
        qed: { fr: "La série harmonique diverge vers $+\\infty$. $\\square$", en: "Hence $\\sum 1/n$ diverges. $\\square$" }
      }
    ],
    "mp-suites-series-fonctions": [
      {
        title: { fr: "Convergence normale $\\implies$ convergence uniforme", en: "Normal Convergence Implies Uniform Convergence" },
        tag: { fr: "Exigible Concours MP/PC/PSI", en: "Core CPGE Proof" },
        statement: { fr: "Si $\\sum \\|u_n\\|_{\\infty, I} < +\\infty$, alors $\\sum u_n$ converge uniformément sur $I$.", en: "If $\\sum \\|u_n\\|_{\\infty, I} < \\infty$, then $\\sum u_n$ converges uniformly on $I$." },
        keyIdea: { fr: "Majorer le reste $|R_N(x)| = \\left|\\sum_{n=N+1}^{+\\infty} u_n(x)\\right|$ par le reste de la série numérique convergente $\\sum \\|u_n\\|_\\infty$.", en: "Bound $|R_N(x)|$ by $\\sum_{n>N} \\|u_n\\|_\\infty \\to 0$." },
        steps: [
          { title: { fr: "Convergence simple absolue", en: "Absolute pointwise convergence" }, detail: { fr: "Pour tout $x \\in I$, $|u_n(x)| \\le \\|u_n\\|_\\infty$, donc $\\sum u_n(x)$ converge absolument vers une somme $S(x)$.", en: "$|u_n(x)| \\le \\|u_n\\|_\\infty$ implies absolute convergence." } },
          { title: { fr: "Majoration uniforme du reste $R_N$", en: "Uniform bound on remainder" }, detail: { fr: "Pour tout $x \\in I$, $|R_N(x)| \\le \\sum_{n=N+1}^{+\\infty} |u_n(x)| \\le \\sum_{n=N+1}^{+\\infty} \\|u_n\\|_\\infty$, donc $\\|R_N\\|_\\infty \\le \\sum_{n=N+1}^{+\\infty} \\|u_n\\|_\\infty \\xrightarrow{N \\to +\\infty} 0$.", en: "$\\|R_N\\|_\\infty \\le \\sum_{n=N+1}^{+\\infty} \\|u_n\\|_\\infty \\to 0$." } }
        ],
        qed: { fr: "La série de fonctions converge donc uniformément sur $I$. $\\square$", en: "Uniform convergence is established. $\\square$" }
      }
    ]
  };

  function isProofEligibleYear(yearId) {
    return yearId === "expertes" || ["mpsi", "pcsi", "mp", "pc", "psi"].includes(yearId);
  }

  function buildAutoProof(chapter) {
    const sec = chapter.sections && chapter.sections[0];
    const ex = sec && sec.example;
    if (!sec || !ex || !ex.steps) return [];
    return [
      {
        title: {
          fr: `Démonstration / Méthode type — ${chapter.title.fr}`,
          en: `Core Proof / Method — ${chapter.title.en}`
        },
        tag: { fr: "Exigible Khôlle / DS", en: "Required Method" },
        statement: ex.problem,
        keyIdea: sec.tip || chapter.subtitle,
        steps: ex.steps,
        qed: ex.conclusion || { fr: "Résultat établi rigoureusement. $\\square$", en: "Result rigorously established. $\\square$" }
      }
    ];
  }

  function hasDemonstrations(chapterId) {
    if (Array.isArray(PROOFS[chapterId]) && PROOFS[chapterId].length > 0) return true;
    if (!window.CurriculumAPI) return false;
    const ch = window.CurriculumAPI.getChapter(chapterId);
    return !!(ch && ch.id === chapterId && isProofEligibleYear(ch.yearId));
  }

  function getChapterDemonstrations(chapterId) {
    if (Array.isArray(PROOFS[chapterId]) && PROOFS[chapterId].length > 0) {
      return PROOFS[chapterId];
    }
    if (!window.CurriculumAPI) return [];
    const ch = window.CurriculumAPI.getChapter(chapterId);
    if (!ch || ch.id !== chapterId || !isProofEligibleYear(ch.yearId)) return [];
    return buildAutoProof(ch);
  }

  return {
    hasDemonstrations,
    isProofEligibleYear,
    getChapterDemonstrations
  };
})();
