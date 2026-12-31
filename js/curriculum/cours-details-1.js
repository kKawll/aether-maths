// Detailed explanations, pitfall tips, and step-by-step worked examples for Seconde & Première
window.COURS_DETAILS_1 = {
  "2nde-ensembles": [
    {
      content: {
        fr: "**Pourquoi classer les nombres ?**\nEn mathématiques, chaque nouvel ensemble permet de résoudre des problèmes que le précédent ne pouvait pas résoudre :\n- $\\mathbb{N} = \\{0, 1, 2, 3, \\dots\\}$ : les **entiers naturels** (compter des objets).\n- $\\mathbb{Z} = \\{\\dots, -2, -1, 0, 1, 2, \\dots\\}$ : les **entiers relatifs** (soustraire librement, ex. $3 - 7 = -4$).\n- $\\mathbb{D}$ : les **décimaux**, qui ont un nombre *fini* de chiffres après la virgule (ex. $0{,}25 = \\frac{25}{100}$).\n- $\\mathbb{Q}$ : les **rationnels**, toutes les fractions $\\frac{a}{b}$ ($b \\neq 0$), y compris $\\frac{1}{3} = 0{,}333\\dots$\n- $\\mathbb{R}$ : tous les **réels**, soit tous les points de la droite numérique, y compris les irrationnels comme $\\sqrt{2}$ et $\\pi$.\n\n**Comprendre les intervalles :**\nUn intervalle représente un « morceau continu » de la droite des réels. Un crochet tourné **vers l'intérieur** ($[a ; b]$) signifie que la borne est **incluse** ($a \\le x \\le b$). Un crochet tourné **vers l'extérieur** ($]a ; b[$) signifie que la borne est **exclue** ($a < x < b$). Les bornes $-\\infty$ et $+\\infty$ ont toujours un crochet ouvert.\n\n**Intersection ($\\cap$) et Réunion ($\\cup$) :**\n- $I \\cap J$ (« $I$ **et** $J$ ») : les réels qui appartiennent aux **deux** intervalles à la fois.\n- $I \\cup J$ (« $I$ **ou** $J$ ») : les réels qui appartiennent à **au moins un** des deux intervalles.",
        en: "**Why organize numbers into sets?**\nEach larger number set lets us solve equations the smaller one could not:\n- $\\mathbb{N} = \\{0, 1, 2, 3, \\dots\\}$: **natural numbers** (counting).\n- $\\mathbb{Z} = \\{\\dots, -2, -1, 0, 1, 2, \\dots\\}$: **integers** (allowing subtraction like $3 - 7 = -4$).\n- $\\mathbb{D}$: **terminating decimals** (finite digits after the decimal point, e.g. $0.25$).\n- $\\mathbb{Q}$: **rationals**, all fractions $\\frac{a}{b}$ ($b \\neq 0$), including repeating decimals like $\\frac{1}{3}$.\n- $\\mathbb{R}$: all **real numbers**, covering the entire number line including irrationals like $\\sqrt{2}$ and $\\pi$.\n\n**Reading intervals:**\nAn interval is a continuous segment of the real line. In French notation, an inward bracket $[a;b]$ **includes** the endpoint ($a \\le x \\le b$), while an outward bracket $]a;b[$ **excludes** it ($a < x < b$). Infinity ($\\pm\\infty$) is always open.\n\n**Intersection ($\\cap$) vs Union ($\\cup$):**\n- $I \\cap J$ ($I$ **and** $J$): numbers in **both** intervals simultaneously.\n- $I \\cup J$ ($I$ **or** $J$): numbers in **at least one** of the two intervals."
      },
      tip: {
        fr: "Piège classique : $\\frac{1}{3}$ n'est PAS un nombre décimal (son écriture décimale est infinie), mais c'est bien un rationnel ($\\frac{1}{3} \\in \\mathbb{Q}$).",
        en: "Common trap: $\\frac{1}{3}$ is NOT a terminating decimal (its digits repeat forever), though it IS rational ($\\frac{1}{3} \\in \\mathbb{Q}$)."
      },
      example: {
        problem: {
          fr: "Déterminer l'intersection $I \\cap J$, la réunion $I \\cup J$, le centre et la longueur de $I \\cap J$ pour $I = [-2 ; 5]$ et $J = [1 ; 8]$.",
          en: "Find $I \\cap J$, $I \\cup J$, and the midpoint and length of $I \\cap J$ for $I = [-2 ; 5]$ and $J = [1 ; 8]$."
        },
        steps: [
          {
            title: { fr: "Comparer les bornes sur la droite graduée", en: "Order the endpoints on a number line" },
            detail: { fr: "On range les quatre bornes dans l'ordre croissant : $-2 < 1 < 5 < 8$. L'intervalle $I$ va de $-2$ à $5$, et $J$ va de $1$ à $8$.", en: "Sort all four endpoints: $-2 < 1 < 5 < 8$. Interval $I$ spans $-2$ to $5$, and $J$ spans $1$ to $8$." }
          },
          {
            title: { fr: "Trouver la zone commune (intersection)", en: "Find the overlapping zone (intersection)" },
            detail: { fr: "Les réels appartenant à la fois à $I$ et à $J$ commencent à la plus grande borne gauche ($1$) et s'arrêtent à la plus petite borne droite ($5$) : $I \\cap J = [1 ; 5]$.", en: "Numbers in both intervals start at the larger left bound ($1$) and end at the smaller right bound ($5$): $I \\cap J = [1 ; 5]$." }
          },
          {
            title: { fr: "Trouver la réunion", en: "Find the union" },
            detail: { fr: "Comme les deux intervalles se chevauchent, leur réunion forme un seul grand intervalle allant de $-2$ à $8$ : $I \\cup J = [-2 ; 8]$.", en: "Since they overlap, their union merges into one single interval: $I \\cup J = [-2 ; 8]$." }
          },
          {
            title: { fr: "Calculer longueur et centre de $[1 ; 5]$", en: "Compute length and midpoint of $[1 ; 5]$" },
            detail: { fr: "Longueur $= b - a = 5 - 1 = 4$. Centre $= \\frac{a + b}{2} = \\frac{1 + 5}{2} = 3$.", en: "Length $= 5 - 1 = 4$. Midpoint $= \\frac{1 + 5}{2} = 3$." }
          }
        ],
        conclusion: {
          fr: "$I \\cap J = [1 ; 5]$ (longueur $4$, centre $3$) et $I \\cup J = [-2 ; 8]$.",
          en: "$I \\cap J = [1 ; 5]$ (length $4$, midpoint $3$) and $I \\cup J = [-2 ; 8]$."
        }
      }
    },
    {
      content: {
        fr: "**L'idée géométrique de la valeur absolue :**\nLa valeur absolue $|x|$ mesure simplement la **distance entre $x$ et $0$** sur la droite graduée. Une distance étant toujours positive ou nulle, $|x| \\ge 0$ pour tout réel $x$.\n- Si $x \\ge 0$, on garde $x$ tel quel : $|x| = x$ (ex. $|5| = 5$).\n- Si $x < 0$, on prend son opposé pour le rendre positif : $|x| = -x$ (ex. $|-5| = -(-5) = 5$).\n\n**Distance entre deux nombres et lien avec les intervalles :**\nLa distance entre deux réels $x$ et $a$ est $|x - a|$. Ainsi, dire que $|x - a| \\le r$ signifie : « $x$ est à une distance inférieure ou égale à $r$ du centre $a$ ». On se déplace donc au maximum de $r$ à gauche ($a - r$) et de $r$ à droite ($a + r$), d'où $x \\in [a - r ; a + r]$.",
        en: "**Geometric meaning of absolute value:**\n$|x|$ is simply the **distance between $x$ and $0$** on the number line. Because a distance is never negative, $|x| \\ge 0$ always.\n- If $x \\ge 0$, keep it: $|x| = x$.\n- If $x < 0$, flip its sign: $|x| = -x$ (e.g. $|-5| = 5$).\n\n**Distance & intervals:**\n$|x - a|$ measures the distance between $x$ and $a$. So $|x - a| \\le r$ literally says: \"$x$ lies within distance $r$ of the center $a$\", which is the closed interval $[a - r ; a + r]$."
      },
      tip: {
        fr: "Astuce : pour $|x + 3| \\le 5$, réécris d'abord $x + 3 = x - (-3)$ ! Le centre est donc $a = -3$ (et non $+3$).",
        en: "Tip: rewrite $|x + 3| \\le 5$ as $|x - (-3)| \\le 5$ first so you immediately see the center is $a = -3$, not $+3$."
      },
      example: {
        problem: {
          fr: "Traduire l'inégalité $|x - 5| \\le 2$ sous forme d'intervalle, puis résoudre $|x - 5| = 2$.",
          en: "Rewrite $|x - 5| \\le 2$ as an interval, then solve $|x - 5| = 2$."
        },
        steps: [
          {
            title: { fr: "Identifier le centre et le rayon", en: "Identify center and radius" },
            detail: { fr: "Dans $|x - 5| \\le 2$, on lit directement le centre $a = 5$ et le rayon $r = 2$.", en: "Comparing with $|x - a| \\le r$, we read center $a = 5$ and radius $r = 2$." }
          },
          {
            title: { fr: "Calculer les deux bornes", en: "Compute both endpoints" },
            detail: { fr: "Borne inférieure : $a - r = 5 - 2 = 3$. Borne supérieure : $a + r = 5 + 2 = 7$.", en: "Lower bound: $5 - 2 = 3$. Upper bound: $5 + 2 = 7$." }
          },
          {
            title: { fr: "Résoudre l'équation $|x - 5| = 2$", en: "Solve $|x - 5| = 2$" },
            detail: { fr: "Les réels situés à une distance *exactement* égale à $2$ de $5$ sont les deux extrémités : $x - 5 = -2 \\implies x = 3$ ou $x - 5 = 2 \\implies x = 7$.", en: "Points at distance *exactly* $2$ from $5$ are the two endpoints: $x = 3$ or $x = 7$." }
          }
        ],
        conclusion: {
          fr: "$|x - 5| \\le 2 \\iff x \\in [3 ; 7]$, et l'équation $|x - 5| = 2$ a pour solutions $S = \\{3 ; 7\\}$.",
          en: "$|x - 5| \\le 2 \\iff x \\in [3 ; 7]$, and $|x - 5| = 2$ has solutions $S = \\{3 ; 7\\}$."
        }
      }
    }
  ],
  "2nde-arithmetique": [
    {
      content: {
        fr: "**Multiples, diviseurs et division euclidienne :**\nDire que $b$ divise $a$ (ou que $a$ est un multiple de $b$) signifie qu'on peut partager $a$ en paquets égaux de taille $b$ sans reste : $a = k \\times b$ avec $k \\in \\mathbb{Z}$.\nLorsque la division ne tombe pas juste, la **division euclidienne** de $a$ par $b > 0$ s'écrit de manière unique $a = bq + r$ avec $0 \\le r < b$ ($q$ est le quotient, $r$ le reste).\n\n**Démontrer avec la parité :**\nPour prouver une propriété sur tous les nombres pairs ou impairs, on ne teste pas 2 ou 3 exemples : on utilise l'écriture algébrique générale !\n- Tout entier **pair** s'écrit $2k$ ($k \\in \\mathbb{Z}$).\n- Tout entier **impair** s'écrit $2k + 1$ ($k \\in \\mathbb{Z}$).",
        en: "**Multiples, divisors & Euclidean division:**\n$b$ divides $a$ (or $a$ is a multiple of $b$) when $a = k \\times b$ for some integer $k$. Otherwise, **Euclidean division** uniquely writes $a = bq + r$ with $0 \\le r < b$.\n\n**Proving parity properties:**\nNever rely on isolated examples—use general algebraic forms:\n- Any **even** integer is $2k$.\n- Any **odd** integer is $2k + 1$."
      },
      tip: {
        fr: "Règle d'or : dans une division euclidienne $a = bq + r$, vérifie toujours que le reste est positif ET strictement inférieur au diviseur ($0 \\le r < b$).",
        en: "Golden rule: in $a = bq + r$, always check that the remainder satisfies $0 \\le r < b$."
      },
      example: {
        problem: {
          fr: "Démontrer que le carré de tout entier impair est impair.",
          en: "Prove that the square of any odd integer is odd."
        },
        steps: [
          {
            title: { fr: "Écrire un entier impair quelconque", en: "Write an arbitrary odd integer" },
            detail: { fr: "Soit $n$ un entier impair. Il existe un entier $k \\in \\mathbb{Z}$ tel que $n = 2k + 1$.", en: "Let $n$ be odd. Then $n = 2k + 1$ for some integer $k$." }
          },
          {
            title: { fr: "Développer le carré $n^2$", en: "Expand $n^2$" },
            detail: { fr: "On utilise l'identité $(a+b)^2$ : $n^2 = (2k + 1)^2 = 4k^2 + 4k + 1$.", en: "Using $(a+b)^2$: $n^2 = (2k + 1)^2 = 4k^2 + 4k + 1$." }
          },
          {
            title: { fr: "Factoriser par $2$ les premiers termes", en: "Factor $2$ from the first terms" },
            detail: { fr: "$n^2 = 2(2k^2 + 2k) + 1$. En posant $K = 2k^2 + 2k \\in \\mathbb{Z}$, on obtient $n^2 = 2K + 1$.", en: "$n^2 = 2(2k^2 + 2k) + 1$. Setting $K = 2k^2 + 2k \\in \\mathbb{Z}$ gives $n^2 = 2K + 1$." }
          }
        ],
        conclusion: {
          fr: "$n^2$ est bien de la forme $2K + 1$, donc le carré de tout entier impair est impair.",
          en: "Since $n^2 = 2K + 1$, the square of any odd integer is odd."
        }
      }
    },
    {
      content: {
        fr: "**Les nombres premiers, briques élémentaires des entiers :**\nUn entier $p \\ge 2$ est **premier** s'il n'est divisible que par $1$ et par lui-même. Attention : **$1$ n'est pas premier** (il n'a qu'un seul diviseur), et **$2$ est le seul nombre premier pair**.\n\n**Décomposition en facteurs premiers :**\nTout entier $n \\ge 2$ peut être cassé en un produit unique de nombres premiers (ex. $60 = 2^2 \\times 3 \\times 5$). Pour la trouver facilement, on teste les divisions successives par $2$, puis $3$, puis $5$, puis $7$, etc.\nCette décomposition permet instantanément de :\n1. **Simplifier une fraction** jusqu'à la rendre irréductible.\n2. Trouver le **PGCD** (en gardant les facteurs communs avec les plus petits exposants) et le **PPCM**.",
        en: "**Prime numbers as building blocks:**\nAn integer $p \\ge 2$ is **prime** if its only positive divisors are $1$ and $p$. Note: **$1$ is NOT prime**, and **$2$ is the only even prime**.\n\n**Prime factorization:**\nEvery integer $n \\ge 2$ factors uniquely into primes (e.g. $60 = 2^2 \\times 3 \\times 5$). Divide repeatedly by $2, 3, 5, 7, \\dots$ until you reach $1$.\nThis instantly lets you reduce fractions to lowest terms and find GCD/LCM."
      },
      tip: {
        fr: "Pour vérifier si un nombre $n$ est premier, il suffit de tester les nombres premiers $p$ tels que $p^2 \\le n$ (inutile d'aller au-delà de $\\sqrt{n}$ !).",
        en: "To test if $n$ is prime, only test prime divisors $p$ with $p^2 \\le n$ (you never need to check past $\\sqrt{n}$!)."
      },
      example: {
        problem: {
          fr: "Décomposer $84$ et $126$ en facteurs premiers, puis rendre irréductible la fraction $\\frac{84}{126}$.",
          en: "Prime-factorize $84$ and $126$, then reduce $\\frac{84}{126}$ to lowest terms."
        },
        steps: [
          {
            title: { fr: "Décomposer $84$", en: "Factorize $84$" },
            detail: { fr: "$84 = 2 \\times 42 = 2 \\times 2 \\times 21 = 2^2 \\times 3 \\times 7$.", en: "$84 = 2 \\times 42 = 2^2 \\times 21 = 2^2 \\times 3 \\times 7$." }
          },
          {
            title: { fr: "Décomposer $126$", en: "Factorize $126$" },
            detail: { fr: "$126 = 2 \\times 63 = 2 \\times 9 \\times 7 = 2 \\times 3^2 \\times 7$.", en: "$126 = 2 \\times 63 = 2 \\times 3^2 \\times 7$." }
          },
          {
            title: { fr: "Barrer les facteurs communs", en: "Cancel common prime factors" },
            detail: { fr: "$\\frac{84}{126} = \\frac{2 \\times 2 \\times 3 \\times 7}{2 \\times 3 \\times 3 \\times 7}$. On simplifie par $2 \\times 3 \\times 7 = 42$.", en: "$\\frac{84}{126} = \\frac{2^2 \\cdot 3 \\cdot 7}{2 \\cdot 3^2 \\cdot 7}$. Cancel $2 \\cdot 3 \\cdot 7 = 42$." }
          }
        ],
        conclusion: {
          fr: "La forme irréductible est $\\frac{84}{126} = \\frac{2}{3}$.",
          en: "The reduced fraction is $\\frac{84}{126} = \\frac{2}{3}$."
        }
      }
    }
  ],
  "2nde-calcul-litteral": [
    {
      content: {
        fr: "**Développer vs Factoriser :**\n- **Développer**, c'est transformer un produit en une somme (pour simplifier ou regrouper les termes).\n- **Factoriser**, c'est l'opération inverse : transformer une somme en un produit (indispensable pour résoudre des équations !).\n\n**Les 3 identités remarquables à connaître par cœur :**\nElles fonctionnent dans les **deux sens** : de gauche à droite pour développer, et de droite à gauche pour factoriser !\n1. $(a + b)^2 = a^2 + 2ab + b^2$ (attention au double produit $+2ab$ !)\n2. $(a - b)^2 = a^2 - 2ab + b^2$\n3. $a^2 - b^2 = (a - b)(a + b)$ (la plus utile pour factoriser une différence de carrés).",
        en: "**Expanding vs Factoring:**\n- **Expanding** turns a product into a sum.\n- **Factoring** turns a sum into a product (key to solving equations!).\n\n**The 3 notable identities (work in both directions!):**\n1. $(a + b)^2 = a^2 + 2ab + b^2$ (don't forget the middle term $2ab$!)\n2. $(a - b)^2 = a^2 - 2ab + b^2$\n3. $a^2 - b^2 = (a - b)(a + b)$ (difference of squares)."
      },
      tip: {
        fr: "Erreur n°1 au lycée : écrire $(a + b)^2 = a^2 + b^2$. C'est FAUX ! Exemple : $(2 + 3)^2 = 25$, alors que $2^2 + 3^2 = 13$. N'oublie jamais le $2ab$ !",
        en: "Most common mistake: writing $(a+b)^2 = a^2 + b^2$. Always include the cross-term $2ab$!"
      },
      example: {
        problem: {
          fr: "Factoriser $A(x) = 4x^2 - 25$, puis calculer mentalement $51^2 - 49^2$.",
          en: "Factor $A(x) = 4x^2 - 25$, then compute $51^2 - 49^2$ mentally."
        },
        steps: [
          {
            title: { fr: "Reconnaître une différence de deux carrés", en: "Recognize a difference of squares" },
            detail: { fr: "On remarque que $4x^2 = (2x)^2$ et $25 = 5^2$. Donc $A(x) = (2x)^2 - 5^2$.", en: "Notice $4x^2 = (2x)^2$ and $25 = 5^2$, so $A(x) = (2x)^2 - 5^2$." }
          },
          {
            title: { fr: "Appliquer $a^2 - b^2 = (a - b)(a + b)$", en: "Apply $a^2 - b^2 = (a-b)(a+b)$" },
            detail: { fr: "Avec $a = 2x$ et $b = 5$, on obtient $A(x) = (2x - 5)(2x + 5)$.", en: "With $a = 2x$ and $b = 5$: $A(x) = (2x - 5)(2x + 5)$." }
          },
          {
            title: { fr: "Calculer $51^2 - 49^2$ de la même manière", en: "Apply the same trick to $51^2 - 49^2$" },
            detail: { fr: "$51^2 - 49^2 = (51 - 49)(51 + 49) = 2 \\times 100 = 200$.", en: "$51^2 - 49^2 = (51 - 49)(51 + 49) = 2 \\times 100 = 200$." }
          }
        ],
        conclusion: {
          fr: "$4x^2 - 25 = (2x - 5)(2x + 5)$ et $51^2 - 49^2 = 200$.",
          en: "$4x^2 - 25 = (2x - 5)(2x + 5)$ and $51^2 - 49^2 = 200$."
        }
      }
    },
    {
      content: {
        fr: "**Pourquoi factoriser pour résoudre une équation ?**\nSi on te demande $x^2 - 9 = 0$ ou $(2x-6)(x+5) = 0$, la règle du **produit nul** affirme qu'un produit vaut $0$ si et seulement si **au moins un de ses facteurs vaut $0$**. Cela découpe une équation compliquée en petites équations du 1er degré très faciles !\n\n**Équations quotient :**\n$\\frac{A(x)}{B(x)} = 0 \\iff A(x) = 0 \\text{ et } B(x) \\neq 0$. Il faut toujours exclure les **valeurs interdites** qui annulent le dénominateur.\n\n**Inéquations du 1er degré :**\nLes règles sont identiques aux équations, avec **une seule précaution capitale** : si tu multiplies ou divises les deux membres par un nombre **négatif**, tu dois **inverser le sens de l'inégalité** ($\\le$ devient $\\ge$).",
        en: "**Why factor to solve equations?**\nBy the **Zero-Product Property**, $A \\cdot B = 0 \\iff A = 0$ or $B = 0$. Factoring splits a higher-degree equation into simple linear equations!\n\n**Quotient equations:**\n$\\frac{A(x)}{B(x)} = 0 \\iff A(x) = 0$ and $B(x) \\neq 0$ (never divide by zero!).\n\n**Inequalities:**\nSame rules as equations, except multiplying or dividing by a **negative number flips the inequality sign**."
      },
      tip: {
        fr: "Méthode systématique : pour résoudre une équation avec $x^2$, passe TOUT du même côté pour obtenir $= 0$, puis factorise !",
        en: "Systematic method: move everything to one side to get $= 0$, then factor!"
      },
      example: {
        problem: {
          fr: "Résoudre l'équation $(2x - 6)(x + 5) = 0$ puis l'inéquation $-3x + 12 \\ge 0$.",
          en: "Solve $(2x - 6)(x + 5) = 0$ and the inequality $-3x + 12 \\ge 0$."
        },
        steps: [
          {
            title: { fr: "Appliquer la règle du produit nul", en: "Apply the Zero-Product Property" },
            detail: { fr: "$(2x - 6)(x + 5) = 0 \\iff 2x - 6 = 0 \\text{ ou } x + 5 = 0$.", en: "$2x - 6 = 0$ or $x + 5 = 0$." }
          },
          {
            title: { fr: "Résoudre chaque petite équation", en: "Solve each linear equation" },
            detail: { fr: "$2x = 6 \\iff x = 3$, et $x + 5 = 0 \\iff x = -5$. Donc $S = \\{-5 ; 3\\}$.", en: "$x = 3$ or $x = -5$, giving $S = \\{-5 ; 3\\}$." }
          },
          {
            title: { fr: "Résoudre l'inéquation $-3x + 12 \\ge 0$", en: "Solve $-3x + 12 \\ge 0$" },
            detail: { fr: "On soustrait $12$ : $-3x \\ge -12$. Puis on divise par $-3 < 0$, ce qui **inverse le sens** : $x \\le \\frac{-12}{-3}$, soit $x \\le 4$.", en: "Subtract $12$: $-3x \\ge -12$. Divide by $-3 < 0$ and **flip the sign**: $x \\le 4$." }
          }
        ],
        conclusion: {
          fr: "Équation : $S = \\{-5 ; 3\\}$. Inéquation : $x \\in ]-\\infty ; 4]$.",
          en: "Equation: $S = \\{-5 ; 3\\}$. Inequality: $x \\in ]-\\infty ; 4]$."
        }
      }
    }
  ],
  "2nde-fonctions-generalites": [
    {
      content: {
        fr: "**Qu'est-ce qu'une fonction ?**\nImagine une machine mathématique $f$ : tu lui donnes un nombre d'entrée $x$ (choisi dans son **ensemble de définition** $D_f$), et elle te renvoie un **unique** nombre de sortie $f(x)$ appelé l'**image** de $x$.\n- Pour calculer une **image** $f(a)$ : on remplace $x$ par $a$ dans la formule (c'est un simple calcul).\n- Pour trouver un **antécédent** de $y$ : on cherche tous les $x$ tels que $f(x) = y$ (c'est une **équation** à résoudre !).\n\n**Lien graphique :**\nLa courbe $\\mathcal{C}_f$ est l'ensemble des points $M(x ; f(x))$. On lit toujours les **$x$ (antécédents)** sur l'axe horizontal (abscisses) et les **$f(x)$ (images)** sur l'axe vertical (ordonnées).",
        en: "**What is a function?**\nThink of $f$ as a machine: you feed an input $x$ from its **domain** $D_f$, and it outputs a **unique** value $f(x)$, the **image** of $x$.\n- Finding an **image** $f(a)$: plug $a$ in for $x$.\n- Finding **preimages** of $y$: solve the equation $f(x) = y$ (there may be 0, 1, or multiple solutions).\n\n**Graphically:**\n$x$ (inputs) are on the horizontal axis; $f(x)$ (outputs) are on the vertical axis."
      },
      tip: {
        fr: "Moyen mnémotechnique : un nombre a au plus UNE image, mais peut avoir PLUSIEURS antécédents (par exemple, pour $x^2$, $9$ a deux antécédents : $3$ et $-3$).",
        en: "Memory tip: each input has at most ONE image, while an output can have MULTIPLE preimages (e.g., for $x^2$, both $3$ and $-3$ map to $9$)."
      },
      example: {
        problem: {
          fr: "Soit $f(x) = 2x - 5$. Calculer l'image de $3$, puis déterminer l'antécédent de $7$.",
          en: "Let $f(x) = 2x - 5$. Find the image of $3$ and the preimage of $7$."
        },
        steps: [
          {
            title: { fr: "Calculer l'image de $3$", en: "Compute the image of $3$" },
            detail: { fr: "On remplace $x$ par $3$ dans l'expression : $f(3) = 2 \\times 3 - 5 = 6 - 5 = 1$.", en: "Substitute $x = 3$: $f(3) = 2(3) - 5 = 1$." }
          },
          {
            title: { fr: "Poser l'équation pour l'antécédent de $7$", en: "Set up the preimage equation" },
            detail: { fr: "Chercher l'antécédent de $7$ revient à résoudre $f(x) = 7$, soit $2x - 5 = 7$.", en: "Solve $f(x) = 7$, i.e. $2x - 5 = 7$." }
          },
          {
            title: { fr: "Isoler $x$", en: "Solve for $x$" },
            detail: { fr: "$2x = 7 + 5 = 12$, puis $x = \\frac{12}{2} = 6$.", en: "$2x = 12 \\implies x = 6$." }
          }
        ],
        conclusion: {
          fr: "L'image de $3$ est $1$, et l'unique antécédent de $7$ par $f$ est $6$.",
          en: "The image of $3$ is $1$, and the preimage of $7$ is $6$."
        }
      }
    },
    {
      content: {
        fr: "**Sens de variation et extremums :**\n- Une fonction est **croissante** sur un intervalle $I$ si sa courbe « monte » de gauche à droite : quand $x$ augmente, $f(x)$ augmente aussi ($a \\le b \\implies f(a) \\le f(b)$).\n- Elle est **décroissante** si sa courbe « descend » : elle inverse l'ordre ($a \\le b \\implies f(a) \\ge f(b)$).\n- Le **maximum** est la plus grande valeur prise par $f(x)$ sur $I$ ; le **minimum** est la plus petite.\n\n**Symétries : parité d'une fonction :**\nSur un domaine symétrique par rapport à $0$ :\n- $f$ est **paire** si $f(-x) = f(x)$ : sa courbe est symétrique par rapport à l'axe des ordonnées (comme $x^2$).\n- $f$ est **impaire** si $f(-x) = -f(x)$ : sa courbe est symétrique par rapport à l'origine $O$ (comme $x^3$).",
        en: "**Monotonicity & extrema:**\n- **Increasing** on $I$: the graph rises left to right ($a \\le b \\implies f(a) \\le f(b)$).\n- **Decreasing** on $I$: the graph falls ($a \\le b \\implies f(a) \\ge f(b)$).\n- **Maximum / Minimum**: the highest / lowest $y$-value attained on $I$.\n\n**Even & Odd symmetries:**\n- **Even**: $f(-x) = f(x)$ (mirror symmetry across the $y$-axis).\n- **Odd**: $f(-x) = -f(x)$ ($180^\\circ$ rotation symmetry around the origin)."
      },
      tip: {
        fr: "Pour trouver le minimum de $f(x) = (x - a)^2 + b$ sans dérivée, rappelle-toi qu'un carré est toujours $\\ge 0$ ! Donc $(x - a)^2 + b \\ge b$, et le minimum $b$ est atteint en $x = a$.",
        en: "To find the minimum of $(x - a)^2 + b$, use $(x - a)^2 \\ge 0$: the minimum is $b$, attained at $x = a$."
      },
      example: {
        problem: {
          fr: "Montrer que $f(x) = (x - 2)^2 + 5$ admet un minimum sur $\\mathbb{R}$ et préciser en quelle valeur il est atteint.",
          en: "Show that $f(x) = (x - 2)^2 + 5$ has a minimum on $\\mathbb{R}$ and find where it is attained."
        },
        steps: [
          {
            title: { fr: "Utiliser la positivité d'un carré", en: "Use nonnegativity of a square" },
            detail: { fr: "Pour tout réel $x$, un carré est toujours positif ou nul : $(x - 2)^2 \\ge 0$.", en: "For every real $x$, $(x - 2)^2 \\ge 0$." }
          },
          {
            title: { fr: "Ajouter $5$ aux deux membres", en: "Add $5$ to both sides" },
            detail: { fr: "$(x - 2)^2 + 5 \\ge 5$, c'est-à-dire $f(x) \\ge 5$ pour tout $x \\in \\mathbb{R}$.", en: "$(x - 2)^2 + 5 \\ge 5$, so $f(x) \\ge 5$ everywhere." }
          },
          {
            title: { fr: "Vérifier que la borne $5$ est bien atteinte", en: "Verify that $5$ is actually attained" },
            detail: { fr: "Pour $x = 2$, on a $f(2) = (2 - 2)^2 + 5 = 0 + 5 = 5$.", en: "At $x = 2$, $f(2) = 0 + 5 = 5$." }
          }
        ],
        conclusion: {
          fr: "Le minimum de $f$ sur $\\mathbb{R}$ vaut $5$, atteint en $x = 2$.",
          en: "The minimum of $f$ on $\\mathbb{R}$ is $5$, attained at $x = 2$."
        }
      }
    }
  ],
  "2nde-fonctions-ref": [
    {
      content: {
        fr: "**La fonction carré $x \\mapsto x^2$ :**\nDéfinie sur $\\mathbb{R}$, elle est **paire** ($((-x)^2 = x^2)$) et sa courbe est une **parabole** de sommet $O(0;0)$.\n- Décroissante sur $]-\\infty ; 0]$ : deux nombres négatifs sont rangés dans l'ordre *inverse* de leurs carrés.\n- Croissante sur $[0 ; +\\infty[$ : deux nombres positifs sont rangés dans le *même* ordre que leurs carrés.\n\n**La fonction racine carrée $x \\mapsto \\sqrt{x}$ :**\nDéfinie uniquement pour **$x \\ge 0$** (la racine d'un nombre négatif n'existe pas dans $\\mathbb{R}$), elle est **strictement croissante** sur $[0 ; +\\infty[$ et toujours positive ($\\sqrt{x} \\ge 0$).",
        en: "**The square function $x \\mapsto x^2$:**\nDefined on $\\mathbb{R}$, **even**, parabola with vertex $(0,0)$. Decreases on $(-\\infty, 0]$ (reverses order) and increases on $[0, +\\infty)$ (preserves order).\n\n**The square root function $x \\mapsto \\sqrt{x}$:**\nDefined only for **$x \\ge 0$**, strictly increasing, and always nonnegative ($\\sqrt{x} \\ge 0$)."
      },
      tip: {
        fr: "Piège classique : $\\sqrt{x^2}$ n'est PAS égal à $x$ si $x < 0$ ! On a toujours $\\sqrt{x^2} = |x|$. Exemple : $\\sqrt{(-5)^2} = \\sqrt{25} = 5$.",
        en: "Classic trap: $\\sqrt{x^2} = |x|$, NOT $x$! For instance $\\sqrt{(-5)^2} = 5$."
      },
      example: {
        problem: {
          fr: "Encadrer $x^2$ lorsque $x \\in [-4 ; 2]$.",
          en: "Find the range of $x^2$ when $x \\in [-4 ; 2]$."
        },
        steps: [
          {
            title: { fr: "Vérifier si $0$ appartient à l'intervalle", en: "Check whether $0$ lies in the interval" },
            detail: { fr: "Oui ! $-4 \\le 0 \\le 2$. Comme $x^2$ change de sens de variation en $0$, il ne faut surtout pas simplement élever les deux bornes au carré.", en: "Yes! $-4 \\le 0 \\le 2$. Because $x^2$ changes monotonicity at $0$, do not just square both endpoints." }
          },
          {
            title: { fr: "Séparer en deux intervalles autour de $0$", en: "Split at $0$" },
            detail: { fr: "Sur $[-4 ; 0]$, $x^2$ va de $0^2 = 0$ à $(-4)^2 = 16$. Sur $[0 ; 2]$, $x^2$ va de $0^2 = 0$ à $2^2 = 4$.", en: "On $[-4 ; 0]$, $x^2 \\in [0 ; 16]$. On $[0 ; 2]$, $x^2 \\in [0 ; 4]$." }
          },
          {
            title: { fr: "Réunir les deux résultats", en: "Combine both ranges" },
            detail: { fr: "La plus petite valeur est $0$ (atteinte en $x = 0$) et la plus grande est $\\max(16, 4) = 16$ (atteinte en $x = -4$).", en: "Smallest value is $0$; largest is $\\max(16, 4) = 16$." }
          }
        ],
        conclusion: {
          fr: "Pour $x \\in [-4 ; 2]$, on a $0 \\le x^2 \\le 16$, soit $x^2 \\in [0 ; 16]$.",
          en: "For $x \\in [-4 ; 2]$, $x^2 \\in [0 ; 16]$."
        }
      }
    },
    {
      content: {
        fr: "**La fonction inverse $x \\mapsto \\frac{1}{x}$ :**\nDéfinie sur $\\mathbb{R}^* = ]-\\infty ; 0[ \\cup ]0 ; +\\infty[$ ($0$ est valeur interdite !). Elle est **impaire** et sa courbe est une **hyperbole** en deux branches.\nElle est strictement **décroissante** sur $]-\\infty ; 0[$ et strictement **décroissante** sur $]0 ; +\\infty[$ : prendre l'inverse de deux nombres de même signe **renverse l'ordre**.\n\n**La fonction cube $x \\mapsto x^3$ :**\nDéfinie sur $\\mathbb{R}$, **impaire** ($(-x)^3 = -x^3$), elle est **strictement croissante** sur tout $\\mathbb{R}$. Contrairement au carré, un cube garde le signe de $x$ : $(-2)^3 = -8$.",
        en: "**The reciprocal function $x \\mapsto \\frac{1}{x}$:**\nDefined on $\\mathbb{R}^* = \\mathbb{R} \\setminus \\{0\\}$, odd, hyperbola. Strictly **decreasing** on $(-\\infty, 0)$ and on $(0, +\\infty)$: taking reciprocals of same-sign numbers reverses inequalities.\n\n**The cube function $x \\mapsto x^3$:**\nDefined on $\\mathbb{R}$, odd, strictly **increasing** everywhere. Unlike $x^2$, $x^3$ preserves signs."
      },
      tip: {
        fr: "Attention : ne dis jamais que la fonction inverse est décroissante « sur $\\mathbb{R}^*$ » ! Par exemple $-1 < 1$, mais $\\frac{1}{-1} = -1 < \\frac{1}{1} = 1$. On dit décroissante sur $]-\\infty;0[$ ET sur $]0;+\\infty[$ séparément.",
        en: "Careful: never say $1/x$ is decreasing on all of $\\mathbb{R}^*$—only on $(-\\infty, 0)$ and $(0, +\\infty)$ separately!"
      },
      example: {
        problem: {
          fr: "Encadrer $\\frac{1}{x}$ pour $x \\in [2 ; 5]$, puis résoudre $x^3 = -27$.",
          en: "Bound $\\frac{1}{x}$ for $x \\in [2 ; 5]$, then solve $x^3 = -27$."
        },
        steps: [
          {
            title: { fr: "Vérifier le signe de l'intervalle $[2 ; 5]$", en: "Check the sign of $[2 ; 5]$" },
            detail: { fr: "On a $0 < 2 \\le x \\le 5$ : tous les nombres sont strictement positifs.", en: "$0 < 2 \\le x \\le 5$: all values are strictly positive." }
          },
          {
            title: { fr: "Appliquer la fonction inverse en inversant l'ordre", en: "Take reciprocals and reverse inequalities" },
            detail: { fr: "Comme $x \\mapsto \\frac{1}{x}$ est décroissante sur $]0 ; +\\infty[$, on obtient $\\frac{1}{5} \\le \\frac{1}{x} \\le \\frac{1}{2}$.", en: "Since $1/x$ decreases on $(0, +\\infty)$: $\\frac{1}{5} \\le \\frac{1}{x} \\le \\frac{1}{2}$." }
          },
          {
            title: { fr: "Résoudre $x^3 = -27$", en: "Solve $x^3 = -27$" },
            detail: { fr: "Comme $x \\mapsto x^3$ est strictement croissante sur $\\mathbb{R}$, il existe une unique solution. Or $(-3)^3 = -27$, donc $x = -3$.", en: "Since $x^3$ is strictly increasing, the unique solution is $x = -3$ because $(-3)^3 = -27$." }
          }
        ],
        conclusion: {
          fr: "$\\frac{1}{x} \\in [0{,}2 ; 0{,}5]$ et l'unique solution de $x^3 = -27$ est $x = -3$.",
          en: "$\\frac{1}{x} \\in [0.2 ; 0.5]$ and the unique solution of $x^3 = -27$ is $x = -3$."
        }
      }
    }
  ],
  "2nde-vecteurs": [
    {
      content: {
        fr: "**Qu'est-ce qu'un vecteur ?**\nUn vecteur $\\overrightarrow{AB}$ représente un **déplacement** du point $A$ vers le point $B$, caractérisé par sa direction, son sens et sa longueur (norme).\nDans un repère, ses **coordonnées** indiquent le déplacement horizontal puis vertical : toujours **Arrivée moins Départ** ! $\\overrightarrow{AB}(x_B - x_A ; y_B - y_A)$.\n\n**Milieu et distance :**\n- Le milieu $I$ de $[AB]$ a pour coordonnées la **moyenne** de celles de $A$ et $B$.\n- En repère **orthonormé**, la distance $AB$ vient directement du théorème de Pythagore appliqué au triangle rectangle formé par $\\Delta x = x_B - x_A$ et $\\Delta y = y_B - y_A$.",
        en: "**What is a vector?**\nA vector $\\overrightarrow{AB}$ represents a **displacement** from $A$ to $B$ (direction, orientation, and length).\nIts coordinates are always **Head minus Tail**: $(x_B - x_A ; y_B - y_A)$.\n\n**Midpoint & distance:**\n- Midpoint $I$ is the **average** of $A$ and $B$.\n- In an orthonormal frame, distance $AB$ comes directly from the Pythagorean theorem."
      },
      tip: {
        fr: "Moyen mnémotechnique : pour $\\overrightarrow{AB}$, pense « **B** moins **A** » (Extrémité − Origine), jamais $A - B$ !",
        en: "Memory tip: for $\\overrightarrow{AB}$, always compute **B minus A** (Tip minus Tail)!"
      },
      example: {
        problem: {
          fr: "Soient $A(1 ; 2)$ et $B(4 ; 6)$ en repère orthonormé. Calculer les coordonnées de $\\overrightarrow{AB}$, le milieu $I$ de $[AB]$, et la distance $AB$.",
          en: "Given $A(1;2)$ and $B(4;6)$, find $\\overrightarrow{AB}$, midpoint $I$, and distance $AB$."
        },
        steps: [
          {
            title: { fr: "Calculer $\\overrightarrow{AB}$ (Arrivée − Départ)", en: "Compute $\\overrightarrow{AB}$ (Head − Tail)" },
            detail: { fr: "$x_B - x_A = 4 - 1 = 3$ et $y_B - y_A = 6 - 2 = 4$, donc $\\overrightarrow{AB}(3 ; 4)$.", en: "$4 - 1 = 3$ and $6 - 2 = 4$, so $\\overrightarrow{AB}(3 ; 4)$." }
          },
          {
            title: { fr: "Calculer la distance $AB$", en: "Compute distance $AB$" },
            detail: { fr: "$AB = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$.", en: "$AB = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$." }
          },
          {
            title: { fr: "Calculer les coordonnées du milieu $I$", en: "Compute midpoint $I$" },
            detail: { fr: "$x_I = \\frac{1 + 4}{2} = 2{,}5$ et $y_I = \\frac{2 + 6}{2} = 4$, soit $I(2{,}5 ; 4)$.", en: "$I\\left(\\frac{1+4}{2} ; \\frac{2+6}{2}\\right) = (2.5 ; 4)$." }
          }
        ],
        conclusion: {
          fr: "$\\overrightarrow{AB}(3 ; 4)$, $AB = 5$ et $I(2{,}5 ; 4)$.",
          en: "$\\overrightarrow{AB}(3 ; 4)$, $AB = 5$, and $I(2.5 ; 4)$."
        }
      }
    },
    {
      content: {
        fr: "**Vecteurs colinéaires :**\nDeux vecteurs non nuls sont **colinéaires** s'ils ont la **même direction** (autrement dit, l'un est un multiple de l'autre : $\\vec{v} = k\\vec{u}$). En coordonnées, leurs coordonnées sont **proportionnelles**.\n\n**Le critère magique : le déterminant**\nPour tester la proportionnalité sans jamais diviser par $0$, on calcule le produit en croix, appelé **déterminant** : $\\det(\\vec{u}, \\vec{v}) = xy' - yx'$.\n- Si $\\det(\\vec{u}, \\vec{v}) = 0$ $\\implies$ vecteurs **colinéaires**.\n- Applications directes :\n  1. **Parallélisme** : $(AB) // (CD) \\iff \\overrightarrow{AB}$ et $\\overrightarrow{CD}$ sont colinéaires.\n  2. **Alignement** : $A, B, C$ alignés $\\iff \\overrightarrow{AB}$ et $\\overrightarrow{AC}$ sont colinéaires.",
        en: "**Collinear vectors:**\nTwo nonzero vectors are **collinear** if they share the **same direction** ($\\vec{v} = k\\vec{u}$), meaning their coordinates are proportional.\n\n**The determinant test:**\nCompute the cross-product $\\det(\\vec{u}, \\vec{v}) = xy' - yx'$. It equals $0$ iff the vectors are collinear.\n- **Parallel lines**: $(AB) // (CD) \\iff \\det(\\overrightarrow{AB}, \\overrightarrow{CD}) = 0$.\n- **Collinear points**: $A, B, C$ aligned $\\iff \\det(\\overrightarrow{AB}, \\overrightarrow{AC}) = 0$."
      },
      tip: {
        fr: "Pour ne pas te tromper de signe dans le déterminant, écris les deux vecteurs en colonnes côte à côte et fais la croix : (haut-gauche × bas-droite) − (bas-gauche × haut-droite).",
        en: "Write the two vectors side-by-side as columns and cross-multiply: (top-left × bottom-right) − (bottom-left × top-right)."
      },
      example: {
        problem: {
          fr: "Les points $A(1 ; 2)$, $B(3 ; 5)$ et $C(7 ; 11)$ sont-ils alignés ?",
          en: "Are the points $A(1;2)$, $B(3;5)$, and $C(7;11)$ collinear?"
        },
        steps: [
          {
            title: { fr: "Calculer deux vecteurs partageant le point $A$", en: "Compute two vectors sharing point $A$" },
            detail: { fr: "$\\overrightarrow{AB}(3-1 ; 5-2) = (2 ; 3)$ et $\\overrightarrow{AC}(7-1 ; 11-2) = (6 ; 9)$.", en: "$\\overrightarrow{AB}(2 ; 3)$ and $\\overrightarrow{AC}(6 ; 9)$." }
          },
          {
            title: { fr: "Calculer le déterminant", en: "Compute the determinant" },
            detail: { fr: "$\\det(\\overrightarrow{AB}, \\overrightarrow{AC}) = 2 \\times 9 - 3 \\times 6 = 18 - 18 = 0$.", en: "$2(9) - 3(6) = 18 - 18 = 0$." }
          },
          {
            title: { fr: "Conclure sur l'alignement", en: "Conclude on alignment" },
            detail: { fr: "Le déterminant est nul, donc $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ sont colinéaires (en fait $\\overrightarrow{AC} = 3\\overrightarrow{AB}$).", en: "Since the determinant is $0$, $\\overrightarrow{AB}$ and $\\overrightarrow{AC}$ are collinear." }
          }
        ],
        conclusion: {
          fr: "Les points $A$, $B$ et $C$ sont bien alignés.",
          en: "Points $A$, $B$, and $C$ are collinear."
        }
      }
    }
  ],
  "2nde-droites": [
    {
      content: {
        fr: "**Deux façons d'écrire une droite :**\n1. **L'équation réduite** $y = mx + p$ (pour toute droite non verticale) :\n   - $m$ est le **coefficient directeur (pente)** : quand tu avances de $1$ vers la droite, tu montes de $m$.\n   - $p$ est l'**ordonnée à l'origine** : la hauteur où la droite coupe l'axe vertical ($x = 0$).\n   - Une droite verticale s'écrit simplement $x = c$.\n2. **L'équation cartésienne** $ax + by + c = 0$ (valable pour **toutes** les droites, même verticales !) :\n   - Un vecteur directeur immédiat est $\\vec{u}(-b ; a)$.\n\n**Parallélisme :**\nDeux droites $y = mx + p$ et $y = m'x + p'$ sont parallèles si et seulement si elles ont la **même pente** ($m = m'$).",
        en: "**Two ways to describe a line:**\n1. **Slope-intercept form** $y = mx + p$ (non-vertical lines): $m$ is the **slope** (rise over run) and $p$ is the **$y$-intercept**.\n2. **Cartesian form** $ax + by + c = 0$ (works for ALL lines, even vertical ones): direction vector is $\\vec{u}(-b ; a)$.\n\n**Parallelism:** Two non-vertical lines are parallel iff they have equal slopes ($m = m'$)."
      },
      tip: {
        fr: "Pour passer d'une équation cartésienne $ax + by + c = 0$ à l'équation réduite, il suffit d'isoler $y$ !",
        en: "To convert $ax + by + c = 0$ to slope-intercept form, just solve for $y$!"
      },
      example: {
        problem: {
          fr: "Trouver l'équation réduite de la droite passant par $A(1 ; 3)$ et $B(4 ; 12)$.",
          en: "Find the slope-intercept equation of the line through $A(1;3)$ and $B(4;12)$."
        },
        steps: [
          {
            title: { fr: "Calculer le coefficient directeur $m$", en: "Compute the slope $m$" },
            detail: { fr: "$m = \\frac{y_B - y_A}{x_B - x_A} = \\frac{12 - 3}{4 - 1} = \\frac{9}{3} = 3$.", en: "$m = \\frac{12 - 3}{4 - 1} = 3$." }
          },
          {
            title: { fr: "Écrire l'équation avec $p$ inconnu", en: "Write the equation with unknown $p$" },
            detail: { fr: "L'équation est de la forme $y = 3x + p$.", en: "The line has equation $y = 3x + p$." }
          },
          {
            title: { fr: "Trouver $p$ en utilisant le point $A(1 ; 3)$", en: "Find $p$ using point $A(1 ; 3)$" },
            detail: { fr: "Comme $A$ est sur la droite : $3 = 3(1) + p \\implies p = 0$.", en: "Plugging in $A(1;3)$: $3 = 3(1) + p \\implies p = 0$." }
          }
        ],
        conclusion: {
          fr: "L'équation réduite de la droite $(AB)$ est $y = 3x$.",
          en: "The equation of line $(AB)$ is $y = 3x$."
        }
      }
    },
    {
      content: {
        fr: "**Interpréter un système $2\\times 2$ géométriquement :**\nRésoudre $\\begin{cases} ax + by = c \\\\ a'x + b'y = c' \\end{cases}$, c'est chercher les coordonnées $(x ; y)$ du **point d'intersection** des deux droites !\n- Si $ab' - ba' \\neq 0$ : droites sécantes $\\implies$ **1 unique solution**.\n- Si $ab' - ba' = 0$ : droites parallèles $\\implies$ soit **0 solution** (strictement parallèles), soit une **infinité** (confondues).\n\n**Deux méthodes rapides :**\n1. **Combinaison linéaire** : additionner ou soustraire les deux lignes pour éliminer $x$ ou $y$.\n2. **Substitution** : isoler $y$ dans une équation et le remplacer dans l'autre.",
        en: "**Geometric meaning of a 2×2 linear system:**\nSolving a 2×2 system means finding the **intersection point** $(x ; y)$ of two lines.\n- If $ab' - ba' \\neq 0$: unique solution.\n- Otherwise: lines are parallel (0 solutions) or identical (infinitely many).\n\nSolve via **elimination** (add/subtract equations) or **substitution**."
      },
      tip: {
        fr: "Vérifie toujours ton couple $(x ; y)$ trouvé en le remplaçant dans les DEUX équations de départ : ça prend 3 secondes et garantit zéro erreur !",
        en: "Always plug your $(x ; y)$ back into BOTH original equations to double-check!"
      },
      example: {
        problem: {
          fr: "Trouver le point d'intersection des droites $d_1 : y = 2x + 1$ et $d_2 : y = -x + 10$.",
          en: "Find the intersection of $d_1 : y = 2x + 1$ and $d_2 : y = -x + 10$."
        },
        steps: [
          {
            title: { fr: "Égaliser les deux expressions de $y$", en: "Set the two $y$-expressions equal" },
            detail: { fr: "Au point d'intersection, les deux ordonnées sont égales : $2x + 1 = -x + 10$.", en: "At the intersection, $2x + 1 = -x + 10$." }
          },
          {
            title: { fr: "Résoudre pour trouver $x$", en: "Solve for $x$" },
            detail: { fr: "$2x + x = 10 - 1 \\iff 3x = 9 \\iff x = 3$.", en: "$3x = 9 \\iff x = 3$." }
          },
          {
            title: { fr: "Calculer l'ordonnée $y$", en: "Compute $y$" },
            detail: { fr: "On remplace $x = 3$ dans $d_1$ : $y = 2(3) + 1 = 7$. (Vérification dans $d_2$ : $-3 + 10 = 7$ ✓).", en: "Plug $x = 3$ into $d_1$: $y = 7$. Check in $d_2$: $-3 + 10 = 7$ ✓." }
          }
        ],
        conclusion: {
          fr: "Les deux droites se coupent au point $I(3 ; 7)$.",
          en: "The two lines intersect at $I(3 ; 7)$."
        }
      }
    }
  ],
  "2nde-probabilites": [
    {
      content: {
        fr: "**Modéliser le hasard :**\nUne expérience aléatoire possède un ensemble d'issues appelé l'**univers** $\\Omega$. Un **événement** $A$ est un sous-ensemble d'issues.\nUne probabilité est toujours un nombre compris entre **$0$** (événement impossible) et **$1$** (événement certain).\n\n**Situation d'équiprobabilité :**\nLorsque toutes les issues ont la même chance de se produire (dé équilibré, tirage au hasard), on applique la formule de Laplace : $P(A) = \\frac{\\text{Nombre de cas favorables}}{\\text{Nombre de cas possibles}}$.\n\n**Passer par le contraire :**\nL'événement contraire $\\overline{A}$ regroupe toutes les issues où $A$ ne se réalise pas. On a $P(\\overline{A}) = 1 - P(A)$ — très pratique dès qu'on lit l'expression « **au moins un** » !",
        en: "**Modeling randomness:**\nThe set of all outcomes is the **sample space** $\\Omega$, and any event $A$ has probability between $0$ and $1$.\nWhen all outcomes are equally likely: $P(A) = \\frac{\\text{Favorable outcomes}}{\\text{Total outcomes}}$.\n\n**Complement trick:**\n$P(\\overline{A}) = 1 - P(A)$ is super useful whenever a problem asks for **\"at least one\"** (its opposite is \"none\")!"
      },
      tip: {
        fr: "Dès que tu vois « au moins un succès », pense immédiatement à calculer $1 - P(\\text{aucun succès})$ !",
        en: "Whenever you see \"at least one\", immediately think $1 - P(\\text{none})$!"
      },
      example: {
        problem: {
          fr: "On lance deux pièces équilibrées. Calculer la probabilité d'obtenir au moins une fois Pile.",
          en: "Toss two fair coins. Find the probability of getting at least one Heads."
        },
        steps: [
          {
            title: { fr: "Lister l'univers équiprobable $\\Omega$", en: "List the equiprobable sample space" },
            detail: { fr: "$\\Omega = \\{(P,P), (P,F), (F,P), (F,F)\\}$, soit $4$ issues équiprobables.", en: "$\\Omega = \\{(H,H), (H,T), (T,H), (T,T)\\}$ ($4$ equally likely outcomes)." }
          },
          {
            title: { fr: "Identifier l'événement contraire", en: "Identify the complement" },
            detail: { fr: "Le contraire de « au moins un Pile » est « aucun Pile », soit l'unique issue $(F,F)$. Donc $P(\\overline{A}) = \\frac{1}{4}$.", en: "The opposite of \"at least one Heads\" is \"no Heads\" $(T,T)$, so $P(\\overline{A}) = \\frac{1}{4}$." }
          },
          {
            title: { fr: "Appliquer $P(A) = 1 - P(\\overline{A})$", en: "Apply $P(A) = 1 - P(\\overline{A})$" },
            detail: { fr: "$P(A) = 1 - \\frac{1}{4} = \\frac{3}{4} = 0{,}75$.", en: "$P(A) = 1 - \\frac{1}{4} = \\frac{3}{4} = 0.75$." }
          }
        ],
        conclusion: {
          fr: "La probabilité d'obtenir au moins un Pile est $\\frac{3}{4} = 0{,}75$.",
          en: "The probability of at least one Heads is $0.75$."
        }
      }
    },
    {
      content: {
        fr: "**Réunion (« OU ») et Intersection (« ET ») :**\n- $A \\cap B$ se lit « $A$ **et** $B$ » : les deux événements se réalisent ensemble.\n- $A \\cup B$ se lit « $A$ **ou** $B$ » (ou inclusif : $A$, ou $B$, ou les deux).\n\n**Pourquoi soustraire $P(A \\cap B)$ dans la formule ?**\nQuand on additionne $P(A) + P(B)$, les issues appartenant à la fois à $A$ et à $B$ (l'intersection $A \\cap B$) ont été **comptées deux fois** ! On retire donc $P(A \\cap B)$ une fois pour corriger ce double comptage : $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.\nSi $A$ et $B$ ne peuvent pas arriver en même temps ($A \\cap B = \\emptyset$), ils sont **incompatibles** et $P(A \\cup B) = P(A) + P(B)$.",
        en: "**Union (OR) vs Intersection (AND):**\n- $A \\cap B$ means both $A$ **and** $B$ occur.\n- $A \\cup B$ means $A$ **or** $B$ (or both) occurs.\n\n**Why subtract $P(A \\cap B)$?**\nAdding $P(A) + P(B)$ double-counts the overlap $A \\cap B$, so we subtract it once: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$."
      },
      tip: {
        fr: "Un diagramme de Venn (deux cercles qui se croisent) ou un tableau croisé rend ces exercices visuellement évidents !",
        en: "Drawing a quick 2-circle Venn diagram makes inclusion-exclusion problems effortless!"
      },
      example: {
        problem: {
          fr: "Dans un jeu de $32$ cartes, calculer la probabilité de tirer un cœur ($C$) ou un as ($A$).",
          en: "In a $32$-card deck, find the probability of drawing a heart ($C$) or an ace ($A$)."
        },
        steps: [
          {
            title: { fr: "Calculer $P(C)$ et $P(A)$", en: "Compute $P(C)$ and $P(A)$" },
            detail: { fr: "Il y a $8$ cœurs et $4$ as dans un jeu de $32$ cartes : $P(C) = \\frac{8}{32}$ et $P(A) = \\frac{4}{32}$.", en: "There are $8$ hearts and $4$ aces: $P(C) = \\frac{8}{32}$ and $P(A) = \\frac{4}{32}$." }
          },
          {
            title: { fr: "Identifier l'intersection $C \\cap A$", en: "Identify the overlap $C \\cap A$" },
            detail: { fr: "L'as de cœur appartient aux deux catégories : $P(C \\cap A) = \\frac{1}{32}$.", en: "The ace of hearts is counted in both: $P(C \\cap A) = \\frac{1}{32}$." }
          },
          {
            title: { fr: "Appliquer la formule de la réunion", en: "Apply the union formula" },
            detail: { fr: "$P(C \\cup A) = \\frac{8}{32} + \\frac{4}{32} - \\frac{1}{32} = \\frac{11}{32}$.", en: "$P(C \\cup A) = \\frac{8 + 4 - 1}{32} = \\frac{11}{32}$." }
          }
        ],
        conclusion: {
          fr: "La probabilité de tirer un cœur ou un as est $\\frac{11}{32}$.",
          en: "The probability of drawing a heart or an ace is $\\frac{11}{32}$."
        }
      }
    }
  ],
  "1ere-second-degre": [
    {
      content: {
        fr: "**Résoudre n'importe quelle équation du 2nd degré :**\nUne équation du second degré s'écrit $ax^2 + bx + c = 0$ avec $a \\neq 0$. Le nombre clé qui décide tout est le **discriminant** $\\Delta = b^2 - 4ac$ :\n- **Si $\\Delta > 0$** : la parabole coupe l'axe des abscisses en **2 points** $x_1 = \\frac{-b - \\sqrt{\\Delta}}{2a}$ et $x_2 = \\frac{-b + \\sqrt{\\Delta}}{2a}$. On peut factoriser $a(x - x_1)(x - x_2)$.\n- **Si $\\Delta = 0$** : la parabole effleure l'axe en **1 racine double** $x_0 = -\\frac{b}{2a}$, et $ax^2 + bx + c = a(x - x_0)^2$.\n- **Si $\\Delta < 0$** : la parabole ne touche jamais l'axe, donc **aucune racine réelle**.\n\n**Signe du trinôme :**\nLe trinôme est toujours du **signe de $a$ à l'extérieur des racines** (et partout si $\\Delta \\le 0$), et du signe contraire entre $x_1$ et $x_2$.",
        en: "**Solving any quadratic $ax^2 + bx + c = 0$ ($a \\neq 0$):**\nEverything depends on the **discriminant** $\\Delta = b^2 - 4ac$:\n- **$\\Delta > 0$**: 2 real roots $x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$ and factorization $a(x - x_1)(x - x_2)$.\n- **$\\Delta = 0$**: 1 double root $x_0 = -\\frac{b}{2a}$ and $a(x - x_0)^2$.\n- **$\\Delta < 0$**: no real roots.\n\n**Sign rule:** Same sign as $a$ outside the roots; opposite sign between $x_1$ and $x_2$."
      },
      tip: {
        fr: "Attention aux signes dans $\\Delta = b^2 - 4ac$ ! Si $b < 0$, mets bien des parenthèses : $(-3)^2 = +9$. Si $a$ et $c$ sont de signes contraires, $-4ac$ devient positif !",
        en: "Watch signs in $b^2 - 4ac$: always wrap negative $b$ in parentheses, e.g. $(-3)^2 = +9$!"
      },
      example: {
        problem: {
          fr: "Résoudre l'équation $2x^2 - 3x - 5 = 0$.",
          en: "Solve $2x^2 - 3x - 5 = 0$."
        },
        steps: [
          {
            title: { fr: "Identifier $a$, $b$ et $c$", en: "Identify $a, b, c$" },
            detail: { fr: "On lit $a = 2$, $b = -3$ et $c = -5$.", en: "$a = 2$, $b = -3$, $c = -5$." }
          },
          {
            title: { fr: "Calculer le discriminant $\\Delta$", en: "Compute $\\Delta$" },
            detail: { fr: "$\\Delta = (-3)^2 - 4(2)(-5) = 9 + 40 = 49 > 0$. Comme $\\Delta > 0$, il y a deux racines réelles distinctes, et $\\sqrt{\\Delta} = 7$.", en: "$\\Delta = 9 + 40 = 49 > 0$, with $\\sqrt{49} = 7$." }
          },
          {
            title: { fr: "Calculer les deux racines $x_1$ et $x_2$", en: "Compute $x_1$ and $x_2$" },
            detail: { fr: "$x_1 = \\frac{3 - 7}{4} = -1$ et $x_2 = \\frac{3 + 7}{4} = \\frac{10}{4} = 2{,}5$.", en: "$x_1 = \\frac{3 - 7}{4} = -1$ and $x_2 = \\frac{3 + 7}{4} = 2.5$." }
          }
        ],
        conclusion: {
          fr: "Les solutions sont $S = \\{-1 ; 2{,}5\\}$.",
          en: "The solutions are $S = \\{-1 ; 2.5\\}$."
        }
      }
    },
    {
      content: {
        fr: "**Comprendre la forme canonique :**\nLa **forme canonique** $f(x) = a(x - \\alpha)^2 + \\beta$ révèle directement la géométrie de la parabole : son **sommet** est $S(\\alpha ; \\beta)$ avec $\\alpha = -\\frac{b}{2a}$ et $\\beta = f(\\alpha)$.\n- Si $a > 0$, la parabole est tournée vers le haut ($\\cup$) $\\implies \\beta$ est le **minimum**.\n- Si $a < 0$, elle est tournée vers le bas ($\\cap$) $\\implies \\beta$ est le **maximum**.\n\n**Astuce des racines évidentes (Viète) :**\nSi $x_1$ et $x_2$ sont les racines, alors $x_1 + x_2 = -\\frac{b}{a}$ et $x_1 x_2 = \\frac{c}{a}$. Dès que tu repères une racine évidente (comme $1$, $-1$ ou $2$), le produit $\\frac{c}{a}$ te donne la seconde racine en 2 secondes sans calculer $\\Delta$ !",
        en: "**Vertex form $a(x - \\alpha)^2 + \\beta$:**\nDirectly gives the parabola's vertex $S(\\alpha ; \\beta)$ where $\\alpha = -\\frac{b}{2a}$ and $\\beta = f(\\alpha)$. If $a > 0$, $\\beta$ is the minimum; if $a < 0$, $\\beta$ is the maximum.\n\n**Vieta's shortcut:**\n$x_1 + x_2 = -\\frac{b}{a}$ and $x_1 x_2 = \\frac{c}{a}$. Spot one obvious root (like $1$ or $-1$), and immediately get the second root from $c/a$!"
      },
      tip: {
        fr: "L'abscisse du sommet $\\alpha = -\\frac{b}{2a}$ est toujours exactement la moyenne des deux racines $\\frac{x_1 + x_2}{2}$ (axe de symétrie de la parabole) !",
        en: "The vertex $x$-coordinate $\\alpha = -\\frac{b}{2a}$ is always the midpoint of the two roots!"
      },
      example: {
        problem: {
          fr: "Mettre $f(x) = x^2 - 6x + 11$ sous forme canonique et en déduire son minimum.",
          en: "Put $f(x) = x^2 - 6x + 11$ into vertex form and deduce its minimum."
        },
        steps: [
          {
            title: { fr: "Calculer $\\alpha = -\\frac{b}{2a}$", en: "Compute $\\alpha = -\\frac{b}{2a}$" },
            detail: { fr: "Ici $a = 1$ et $b = -6$, donc $\\alpha = -\\frac{-6}{2(1)} = 3$.", en: "$\\alpha = -\\frac{-6}{2} = 3$." }
          },
          {
            title: { fr: "Calculer $\\beta = f(\\alpha)$", en: "Compute $\\beta = f(\\alpha)$" },
            detail: { fr: "$\\beta = f(3) = 3^2 - 6(3) + 11 = 9 - 18 + 11 = 2$.", en: "$\\beta = f(3) = 9 - 18 + 11 = 2$." }
          },
          {
            title: { fr: "Écrire la forme canonique et conclure", en: "Write vertex form & conclude" },
            detail: { fr: "$f(x) = 1(x - 3)^2 + 2 = (x - 3)^2 + 2$. Comme $a = 1 > 0$, la parabole est tournée vers le haut.", en: "$f(x) = (x - 3)^2 + 2$. Since $a = 1 > 0$, the parabola opens upward." }
          }
        ],
        conclusion: {
          fr: "$f(x) = (x - 3)^2 + 2$ admet pour minimum $2$, atteint en $x = 3$.",
          en: "$f(x) = (x - 3)^2 + 2$ has minimum $2$ at $x = 3$."
        }
      }
    }
  ],
  "1ere-suites": [
    {
      content: {
        fr: "**Qu'est-ce qu'une suite arithmétique ?**\nUne suite est **arithmétique** lorsqu'on passe d'un terme au suivant en **ajoutant toujours le même nombre** $r$ (appelé la **raison**) : $u_{n+1} = u_n + r$.\n- Si $r > 0$, la suite est strictement croissante.\n- Si $r < 0$, elle est strictement décroissante.\n\n**Passer directement au terme $u_n$ :**\nAu lieu de calculer les termes un par un, on fait $n$ sauts de taille $r$ depuis $u_0$ : $u_n = u_0 + n r$. Plus généralement, entre deux indices $p$ et $n$ : $u_n = u_p + (n - p)r$.\n\n**Somme de termes consécutifs :**\nLa somme de termes d'une suite arithmétique vaut toujours : $(\\text{nombre de termes}) \\times \\frac{\\text{premier terme} + \\text{dernier terme}}{2}$.",
        en: "**What is an arithmetic sequence?**\nYou get from one term to the next by **adding the same constant** $r$ (the common difference): $u_{n+1} = u_n + r$.\n\n**Direct formula:** $u_n = u_0 + nr$, or $u_n = u_p + (n - p)r$.\n**Sum formula:** $(\\text{number of terms}) \\times \\frac{\\text{first} + \\text{last}}{2}$, with the classic $\\sum_{k=1}^n k = \\frac{n(n+1)}{2}$."
      },
      tip: {
        fr: "Attention au nombre de termes entre $u_0$ et $u_n$ : il y a **$n + 1$ termes** (et non $n$) !",
        en: "Watch the count of terms from $u_0$ to $u_n$: there are **$n + 1$ terms**, not $n$!"
      },
      example: {
        problem: {
          fr: "Soit $(u_n)$ une suite arithmétique telle que $u_3 = 10$ et $u_7 = 26$. Trouver la raison $r$, $u_0$, puis $u_{15}$.",
          en: "Let $(u_n)$ be arithmetic with $u_3 = 10$ and $u_7 = 26$. Find $r$, $u_0$, and $u_{15}$."
        },
        steps: [
          {
            title: { fr: "Trouver la raison $r$ à partir de l'écart", en: "Find $r$ from the step gap" },
            detail: { fr: "Entre l'indice $3$ et l'indice $7$, il y a $7 - 3 = 4$ sauts : $u_7 = u_3 + 4r \\implies 26 = 10 + 4r \\implies 4r = 16 \\implies r = 4$.", en: "$u_7 - u_3 = 4r \\implies 16 = 4r \\implies r = 4$." }
          },
          {
            title: { fr: "Remonter jusqu'à $u_0$", en: "Step back to $u_0$" },
            detail: { fr: "$u_3 = u_0 + 3r \\implies 10 = u_0 + 12 \\implies u_0 = -2$.", en: "$u_0 = u_3 - 3r = 10 - 12 = -2$." }
          },
          {
            title: { fr: "Calculer $u_{15}$", en: "Compute $u_{15}$" },
            detail: { fr: "$u_{15} = u_0 + 15r = -2 + 15 \\times 4 = -2 + 60 = 58$.", en: "$u_{15} = -2 + 15(4) = 58$." }
          }
        ],
        conclusion: {
          fr: "On a $r = 4$, $u_0 = -2$ et $u_{15} = 58$.",
          en: "We get $r = 4$, $u_0 = -2$, and $u_{15} = 58$."
        }
      }
    },
    {
      content: {
        fr: "**Qu'est-ce qu'une suite géométrique ?**\nOn passe d'un terme au suivant en **multipliant toujours par le même nombre** $q$ (la **raison**) : $v_{n+1} = q \\cdot v_n$. C'est le modèle parfait des évolutions en pourcentage !\n- Une hausse de $t\\%$ correspond à $q = 1 + \\frac{t}{100}$ (ex. $+10\\% \\implies q = 1{,}1$).\n- Une baisse de $t\\%$ correspond à $q = 1 - \\frac{t}{100}$ (ex. $-20\\% \\implies q = 0{,}8$).\n\n**Terme général et somme :**\nPour atteindre le rang $n$ depuis $v_0$, on multiplie $n$ fois par $q$ : $v_n = v_0 \\cdot q^n$.\nLa somme $1 + q + q^2 + \\dots + q^n = \\frac{1 - q^{n+1}}{1 - q}$ ($q \\neq 1$).",
        en: "**What is a geometric sequence?**\nEach term is multiplied by a fixed ratio $q$: $v_{n+1} = q \\cdot v_n$. Perfect for percentage growth ($q = 1 + t/100$) and decay ($q = 1 - t/100$).\n\n**Explicit form & sum:** $v_n = v_0 \\cdot q^n$ and $\\sum_{k=0}^n q^k = \\frac{1 - q^{n+1}}{1 - q}$ ($q \\neq 1$)."
      },
      tip: {
        fr: "Dans la somme géométrique, l'exposant au numérateur est toujours égal au **nombre de termes** additionnés !",
        en: "In the geometric sum formula, the exponent in the numerator always equals the **total number of terms**!"
      },
      example: {
        problem: {
          fr: "Calculer la somme $S = 1 + 2 + 4 + 8 + 16 + 32 + 64$.",
          en: "Compute $S = 1 + 2 + 4 + 8 + 16 + 32 + 64$."
        },
        steps: [
          {
            title: { fr: "Reconnaître les puissances de $2$", en: "Recognize powers of $2$" },
            detail: { fr: "$S = 2^0 + 2^1 + 2^2 + \\dots + 2^6$. La raison est $q = 2$ et il y a $6 + 1 = 7$ termes.", en: "$S = 2^0 + 2^1 + \\dots + 2^6$: ratio $q = 2$ and $7$ terms." }
          },
          {
            title: { fr: "Appliquer la formule de la somme", en: "Apply the geometric sum formula" },
            detail: { fr: "$S = \\frac{1 - 2^7}{1 - 2} = \\frac{1 - 128}{-1} = 128 - 1$.", en: "$S = \\frac{1 - 2^7}{1 - 2} = 128 - 1$." }
          }
        ],
        conclusion: {
          fr: "La somme vaut $S = 127$.",
          en: "The sum is $S = 127$."
        }
      }
    }
  ],
  "1ere-derivation": [
    {
      content: {
        fr: "**L'intuition de la dérivée :**\nQuand tu roules en voiture, ta vitesse moyenne entre deux instants est le **taux d'accroissement** $\\frac{f(a+h) - f(a)}{h}$. En réduisant l'intervalle $h$ vers $0$, tu obtiens ta **vitesse instantanée** : c'est le **nombre dérivé** $f'(a)$ !\n\n**Interprétation graphique :**\n$f'(a)$ est le **coefficient directeur (pente) de la tangente** à la courbe $\\mathcal{C}_f$ au point d'abscisse $a$.\n- Si $f'(a) > 0$, la tangente monte.\n- Si $f'(a) = 0$, la tangente est **horizontale** (souvent un sommet ou un creux !).\n- Si $f'(a) < 0$, la tangente descend.",
        en: "**Intuition behind the derivative:**\nThe average rate of change is $\\frac{f(a+h) - f(a)}{h}$. Letting $h \\to 0$ gives the instantaneous rate of change: the **derivative** $f'(a)$.\n\n**Graphically:** $f'(a)$ is the **slope of the tangent line** at $x = a$. When $f'(a) = 0$, the tangent is horizontal."
      },
      tip: {
        fr: "Pour trouver l'équation de la tangente $y = f'(a)(x - a) + f(a)$, calcule TOUJOURS ces deux nombres séparément d'abord : $f(a)$ et $f'(a)$ !",
        en: "To find the tangent $y = f'(a)(x-a) + f(a)$, always compute $f(a)$ and $f'(a)$ separately first!"
      },
      example: {
        problem: {
          fr: "Soit $f(x) = x^2 + 3x$. Déterminer l'équation de la tangente à $\\mathcal{C}_f$ au point d'abscisse $a = 1$.",
          en: "Let $f(x) = x^2 + 3x$. Find the tangent line to $\\mathcal{C}_f$ at $a = 1$."
        },
        steps: [
          {
            title: { fr: "Calculer l'image $f(1)$", en: "Compute $f(1)$" },
            detail: { fr: "$f(1) = 1^2 + 3(1) = 4$. La tangente passe par le point $(1 ; 4)$.", en: "$f(1) = 1 + 3 = 4$." }
          },
          {
            title: { fr: "Calculer la dérivée $f'(x)$ puis $f'(1)$", en: "Find $f'(x)$ then $f'(1)$" },
            detail: { fr: "$f'(x) = 2x + 3$, donc $f'(1) = 2(1) + 3 = 5$.", en: "$f'(x) = 2x + 3 \\implies f'(1) = 5$." }
          },
          {
            title: { fr: "Appliquer la formule de la tangente", en: "Plug into the tangent formula" },
            detail: { fr: "$y = f'(1)(x - 1) + f(1) = 5(x - 1) + 4 = 5x - 5 + 4 = 5x - 1$.", en: "$y = 5(x - 1) + 4 = 5x - 1$." }
          }
        ],
        conclusion: {
          fr: "La tangente en $x = 1$ a pour équation $y = 5x - 1$.",
          en: "The tangent line at $x = 1$ is $y = 5x - 1$."
        }
      }
    },
    {
      content: {
        fr: "**Les règles de dérivation essentielles :**\n- Constante : $(k)' = 0$ ; Puissance : $(x^n)' = n x^{n-1}$ ; Inverse : $(\\frac{1}{x})' = -\\frac{1}{x^2}$ ; Racine : $(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}$.\n- **Produit** : $(uv)' = u'v + uv'$ (surtout pas $u'v'$ !).\n- **Quotient** : $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$ (avec un signe **moins** au numérateur !).\n\n**Le lien fondamental entre signe de $f'$ et variations de $f$ :**\nPour étudier les variations de n'importe quelle fonction dérivable :\n1. On calcule $f'(x)$.\n2. On étudie le **signe** de $f'(x)$ (en factorisant !).\n3. Là où $f' > 0$, $f$ est croissante ; là où $f' < 0$, $f$ est décroissante.",
        en: "**Core derivative rules:**\n- $(k)' = 0$, $(x^n)' = nx^{n-1}$, $(1/x)' = -1/x^2$, $(\\sqrt{x})' = 1/(2\\sqrt{x})$.\n- **Product**: $(uv)' = u'v + uv'$ (never $u'v'$!).\n- **Quotient**: $(u/v)' = \\frac{u'v - uv'}{v^2}$.\n\n**Sign of $f'$ $\\implies$ Variations of $f$:** Where $f' > 0$, $f$ increases; where $f' < 0$, $f$ decreases."
      },
      tip: {
        fr: "Pour le quotient $\\left(\\frac{u}{v}\\right)'$, commence toujours par dériver le **haut** ($u'v - uv'$), et garde $v^2$ non développé en bas car un carré est toujours positif !",
        en: "In the quotient rule, always differentiate the **top** first ($u'v - uv'$) and leave $v^2$ factored since it is always positive!"
      },
      example: {
        problem: {
          fr: "Étudier les variations de $f(x) = x^3 - 3x$ sur $\\mathbb{R}$.",
          en: "Find the monotonicity intervals of $f(x) = x^3 - 3x$ on $\\mathbb{R}$."
        },
        steps: [
          {
            title: { fr: "Dériver terme à terme", en: "Differentiate term by term" },
            detail: { fr: "$f'(x) = 3x^2 - 3$.", en: "$f'(x) = 3x^2 - 3$." }
          },
          {
            title: { fr: "Factoriser $f'(x)$ pour étudier son signe", en: "Factor $f'(x)$ to find its sign" },
            detail: { fr: "$f'(x) = 3(x^2 - 1) = 3(x - 1)(x + 1)$, qui s'annule en $-1$ et $1$.", en: "$f'(x) = 3(x - 1)(x + 1)$, roots at $-1$ and $1$." }
          },
          {
            title: { fr: "Déduire les variations de $f$", en: "Deduce variations of $f$" },
            detail: { fr: "Comme $a = 3 > 0$, $f'(x) \\ge 0$ à l'extérieur de $[-1 ; 1]$ et $f'(x) \\le 0$ entre $-1$ et $1$.", en: "$f' \\ge 0$ outside $[-1 ; 1]$ and $f' \\le 0$ on $[-1 ; 1]$." }
          }
        ],
        conclusion: {
          fr: "$f$ est croissante sur $]-\\infty ; -1]$ et $[1 ; +\\infty[$, et décroissante sur $[-1 ; 1]$.",
          en: "$f$ increases on $(-\\infty, -1]$ and $[1, +\\infty)$, and decreases on $[-1, 1]$."
        }
      }
    }
  ],
  "1ere-exponentielle": [
    {
      content: {
        fr: "**Pourquoi la fonction exponentielle est-elle unique ?**\n$x \\mapsto e^x$ est l'unique fonction égale à sa propre dérivée ($f' = f$) telle que $f(0) = 1$, où $e \\approx 2{,}718$.\nElle est **strictement positive** ($e^x > 0$) et **strictement croissante** sur tout $\\mathbb{R}$.\n\n**Comment manipuler les puissances de $e$ :**\nL'exponentielle suit exactement les mêmes règles que les puissances vues au collège :\n- Produit $\\to$ somme des exposants : $e^a \\cdot e^b = e^{a+b}$.\n- Quotient $\\to$ différence : $\\frac{e^a}{e^b} = e^{a-b}$.\n- Résolution d'équations : comme $e^x$ est strictement croissante, **$e^A = e^B \\iff A = B$** et **$e^A < e^B \\iff A < B$**.",
        en: "**Why is $e^x$ special?**\nIt is the unique function equal to its own derivative ($f' = f$) with $f(0) = 1$ ($e \\approx 2.718$). It is **strictly positive** and **strictly increasing** everywhere.\n\n**Algebraic laws:** $e^a e^b = e^{a+b}$, $e^a / e^b = e^{a-b}$, $(e^a)^n = e^{na}$. And since it is strictly increasing, **$e^A = e^B \\iff A = B$**."
      },
      tip: {
        fr: "Dès que tu vois un $1$ dans une équation avec $e^x$, pense à l'écrire $1 = e^0$ ! Exemple : $e^{2x-4} = 1 \\iff e^{2x-4} = e^0 \\iff 2x - 4 = 0$.",
        en: "Whenever you see $1$ in an exponential equation, rewrite $1 = e^0$!"
      },
      example: {
        problem: {
          fr: "Résoudre l'équation $e^{2x - 1} \\times e^3 = e^{10}$.",
          en: "Solve $e^{2x - 1} \\times e^3 = e^{10}$."
        },
        steps: [
          {
            title: { fr: "Regrouper le membre de gauche en une seule exponentielle", en: "Combine the left side into one exponential" },
            detail: { fr: "On utilise $e^a \\cdot e^b = e^{a+b}$ : $e^{(2x - 1) + 3} = e^{2x + 2}$.", en: "$e^{(2x-1)+3} = e^{2x+2}$." }
          },
          {
            title: { fr: "Égaliser les exposants", en: "Equate the exponents" },
            detail: { fr: "$e^{2x + 2} = e^{10} \\iff 2x + 2 = 10$.", en: "$2x + 2 = 10$." }
          },
          {
            title: { fr: "Résoudre l'équation du 1er degré", en: "Solve for $x$" },
            detail: { fr: "$2x = 8 \\iff x = 4$.", en: "$2x = 8 \\iff x = 4$." }
          }
        ],
        conclusion: {
          fr: "L'unique solution est $x = 4$.",
          en: "The unique solution is $x = 4$."
        }
      }
    },
    {
      content: {
        fr: "**Dériver une exponentielle composée :**\nPour $g(x) = e^{ax + b}$, on fait « descendre » le coefficient $a$ devant : **$g'(x) = a e^{ax + b}$**.\n\n**Astuce en or pour les études de variations :**\nQuand tu dérives un produit comme $(x - 1)e^x$ avec $(uv)' = u'v + uv'$, **factorise toujours par $e^x$** ! Ensuite, comme $e^x$ est **strictement positif pour tout $x \\in \\mathbb{R}$**, le signe de la dérivée dépend uniquement du facteur devant $e^x$.",
        en: "**Differentiating $e^{ax+b}$:**\nBring down the slope $a$: **$(e^{ax+b})' = a e^{ax+b}$**.\n\n**Sign-study golden tip:**\nWhen differentiating $P(x)e^x$, **always factor out $e^x$**! Because $e^x > 0$ everywhere, the sign of the derivative is simply the sign of the polynomial factor."
      },
      tip: {
        fr: "N'écris JAMAIS $e^x = 0$ : c'est impossible ! Une exponentielle ne s'annule jamais.",
        en: "Never solve $e^x = 0$—an exponential is strictly positive and never zero!"
      },
      example: {
        problem: {
          fr: "Calculer la dérivée de $f(x) = (x - 4)e^x$ et déterminer en quelle valeur elle s'annule.",
          en: "Differentiate $f(x) = (x - 4)e^x$ and find where $f'(x) = 0$."
        },
        steps: [
          {
            title: { fr: "Identifier $u$ et $v$ pour la règle du produit", en: "Identify $u$ and $v$ for the product rule" },
            detail: { fr: "$u(x) = x - 4$ ($u'(x) = 1$) et $v(x) = e^x$ ($v'(x) = e^x$).", en: "$u = x - 4$ ($u' = 1$) and $v = e^x$ ($v' = e^x$)." }
          },
          {
            title: { fr: "Appliquer $u'v + uv'$ puis factoriser par $e^x$", en: "Apply $u'v + uv'$ and factor out $e^x$" },
            detail: { fr: "$f'(x) = 1 \\cdot e^x + (x - 4)e^x = (1 + x - 4)e^x = (x - 3)e^x$.", en: "$f'(x) = (1 + x - 4)e^x = (x - 3)e^x$." }
          },
          {
            title: { fr: "Résoudre $f'(x) = 0$", en: "Solve $f'(x) = 0$" },
            detail: { fr: "Comme $e^x > 0$ pour tout $x$, $(x - 3)e^x = 0 \\iff x - 3 = 0 \\iff x = 3$.", en: "Since $e^x > 0$, $x - 3 = 0 \\iff x = 3$." }
          }
        ],
        conclusion: {
          fr: "$f'(x) = (x - 3)e^x$ et $f'(x) = 0 \\iff x = 3$.",
          en: "$f'(x) = (x - 3)e^x$, vanishing at $x = 3$."
        }
      }
    }
  ],
  "1ere-trigonometrie": [
    {
      content: {
        fr: "**Le cercle trigonométrique et le radian :**\nLe cercle trigonométrique est le cercle de centre $O$ et de rayon $1$. Un angle en **radians** mesure simplement la longueur de l'arc parcouru sur ce cercle : un demi-tour vaut $\\pi\\text{ rad} = 180^\\circ$, un tour complet vaut $2\\pi\\text{ rad} = 360^\\circ$.\n\n**Lire $\\cos(x)$ et $\\sin(x)$ :**\nPour un point $M$ repéré par l'angle $x$ :\n- **$\\cos(x)$** est son **abscisse** (axe horizontal).\n- **$\\sin(x)$** est son **ordonnée** (axe vertical).\nPar le théorème de Pythagore dans le cercle de rayon $1$, on a toujours **$\\cos^2(x) + \\sin^2(x) = 1$**.\nDe plus, $\\cos$ est **paire** ($\\cos(-x) = \\cos x$) et $\\sin$ est **impaire** ($\\sin(-x) = -\\sin x$).",
        en: "**The unit circle & radians:**\nOn the circle of radius $1$, an angle in **radians** equals its arc length: $\\pi\\text{ rad} = 180^\\circ$ and $2\\pi\\text{ rad} = 360^\\circ$.\n- **$\\cos(x)$** is the $x$-coordinate (horizontal).\n- **$\\sin(x)$** is the $y$-coordinate (vertical).\nBy Pythagoras: **$\\cos^2(x) + \\sin^2(x) = 1$**, with $\\cos$ even and $\\sin$ odd."
      },
      tip: {
        fr: "Moyen mnémotechnique : « **C**osinus = **C**ouché (horizontal) », « **S**inus = **S**ur pied (vertical) » !",
        en: "Memory tip: $\\cos$ is horizontal ($x$), $\\sin$ is vertical ($y$), and both stay between $-1$ and $1$!"
      },
      example: {
        problem: {
          fr: "Sachant que $\\cos(x) = 0{,}6$ et $x \\in \\left[0 ; \\frac{\\pi}{2}\\right]$, calculer la valeur exacte de $\\sin(x)$.",
          en: "Given $\\cos(x) = 0.6$ and $x \\in [0 ; \\pi/2]$, find the exact value of $\\sin(x)$."
        },
        steps: [
          {
            title: { fr: "Écrire l'identité fondamentale", en: "Write the Pythagorean identity" },
            detail: { fr: "$\\cos^2(x) + \\sin^2(x) = 1 \\implies \\sin^2(x) = 1 - \\cos^2(x)$.", en: "$\\sin^2(x) = 1 - \\cos^2(x)$." }
          },
          {
            title: { fr: "Substituer $\\cos(x) = 0{,}6$", en: "Plug in $\\cos(x) = 0.6$" },
            detail: { fr: "$\\sin^2(x) = 1 - (0{,}6)^2 = 1 - 0{,}36 = 0{,}64$.", en: "$\\sin^2(x) = 1 - 0.36 = 0.64$." }
          },
          {
            title: { fr: "Choisir le bon signe grâce à l'intervalle", en: "Choose the right sign from the quadrant" },
            detail: { fr: "Sur $\\left[0 ; \\frac{\\pi}{2}\\right]$ (premier quadrant), l'ordonnée $\\sin(x)$ est positive, donc $\\sin(x) = +\\sqrt{0{,}64} = 0{,}8$.", en: "In quadrant I ($[0 ; \\pi/2]$), $\\sin(x) \\ge 0$, so $\\sin(x) = \\sqrt{0.64} = 0.8$." }
          }
        ],
        conclusion: {
          fr: "On obtient $\\sin(x) = 0{,}8 = \\frac{4}{5}$.",
          en: "Therefore $\\sin(x) = 0.8 = 4/5$."
        }
      }
    }
  ],
  "1ere-produit-scalaire": [
    {
      content: {
        fr: "**À quoi sert le produit scalaire ?**\nLe produit scalaire $\\vec{u}\\cdot\\vec{v}$ prend deux vecteurs et renvoie un **nombre réel** (un scalaire). Il mesure à quel point deux vecteurs pointent dans la même direction.\nOn dispose de deux formules principales selon les données de l'énoncé :\n1. **Avec un angle** : $\\vec{u}\\cdot\\vec{v} = \\|\\vec{u}\\| \\times \\|\\vec{v}\\| \\times \\cos(\\vec{u}, \\vec{v})$.\n2. **Avec des coordonnées** (repère orthonormé) : $\\vec{u}\\cdot\\vec{v} = xx' + yy'$.\n\n**Test d'orthogonalité :**\nDeux vecteurs sont **orthogonaux** (perpendiculaires) si et seulement si leur produit scalaire est nul : **$\\vec{u}\\cdot\\vec{v} = 0$**.",
        en: "**What does the dot product measure?**\nIt takes two vectors and outputs a **real number** measuring how aligned they are.\n1. **Angle form**: $\\vec{u}\\cdot\\vec{v} = \\|\\vec{u}\\|\\|\\vec{v}\\|\\cos\\theta$.\n2. **Coordinate form**: $\\vec{u}\\cdot\\vec{v} = xx' + yy'$.\n\n**Orthogonality test:** $\\vec{u} \\perp \\vec{v} \\iff \\vec{u}\\cdot\\vec{v} = 0$."
      },
      tip: {
        fr: "Ne confonds pas **déterminant** ($xy' - yx' = 0 \\implies$ colinéaires) et **produit scalaire** ($xx' + yy' = 0 \\implies$ orthogonaux) !",
        en: "Don't mix up **determinant** ($xy' - yx' = 0 \\implies$ collinear) with **dot product** ($xx' + yy' = 0 \\implies$ orthogonal)!"
      },
      example: {
        problem: {
          fr: "Déterminer $k$ pour que $\\vec{u}(3 ; 4)$ et $\\vec{v}(k ; -6)$ soient orthogonaux.",
          en: "Find $k$ so that $\\vec{u}(3;4)$ and $\\vec{v}(k;-6)$ are orthogonal."
        },
        steps: [
          {
            title: { fr: "Écrire la condition d'orthogonalité", en: "Write the orthogonality condition" },
            detail: { fr: "$\\vec{u} \\perp \\vec{v} \\iff \\vec{u}\\cdot\\vec{v} = 0$.", en: "$\\vec{u} \\perp \\vec{v} \\iff \\vec{u}\\cdot\\vec{v} = 0$." }
          },
          {
            title: { fr: "Exprimer le produit scalaire avec les coordonnées", en: "Compute the dot product in coordinates" },
            detail: { fr: "$3 \\times k + 4 \\times (-6) = 0 \\iff 3k - 24 = 0$.", en: "$3k + 4(-6) = 0 \\iff 3k - 24 = 0$." }
          },
          {
            title: { fr: "Résoudre pour $k$", en: "Solve for $k$" },
            detail: { fr: "$3k = 24 \\iff k = 8$.", en: "$3k = 24 \\iff k = 8$." }
          }
        ],
        conclusion: {
          fr: "Les deux vecteurs sont orthogonaux pour $k = 8$.",
          en: "The vectors are orthogonal when $k = 8$."
        }
      }
    },
    {
      content: {
        fr: "**Vecteur normal et équation de cercle :**\n- Pour une droite $ax + by + c = 0$, le vecteur $\\vec{n}(a ; b)$ est **normal** (perpendiculaire) à la droite.\n- Un point $M(x ; y)$ appartient au cercle de centre $\\Omega(x_0 ; y_0)$ et de rayon $R$ ssi $\\Omega M^2 = R^2$, soit **$(x - x_0)^2 + (y - y_0)^2 = R^2$**.\n\n**Théorème d'Al-Kashi (Pythagore généralisé) :**\nDans un triangle $ABC$ *quelconque* (pas forcément rectangle !), $BC^2 = AB^2 + AC^2 - 2 AB \\cdot AC \\cos(\\widehat{A})$. Quand $\\widehat{A} = 90^\\circ$, $\\cos(90^\\circ) = 0$ et on retrouve Pythagore !",
        en: "**Normal vectors & circles:**\n- For line $ax + by + c = 0$, $\\vec{n}(a;b)$ is perpendicular to the line.\n- Circle of center $(x_0;y_0)$ and radius $R$: **$(x - x_0)^2 + (y - y_0)^2 = R^2$**.\n\n**Law of Cosines (Al-Kashi):**\nIn ANY triangle $ABC$, $BC^2 = AB^2 + AC^2 - 2AB\\cdot AC\\cos\\widehat{A}$."
      },
      tip: {
        fr: "Pour lire le centre d'un cercle comme $(x + 4)^2 + (y - 2)^2 = 9$, pense à inverser les signes dans les parenthèses : centre $(-4 ; 2)$ et rayon $\\sqrt{9} = 3$ !",
        en: "To read the center from $(x + 4)^2 + (y - 2)^2 = 9$, flip the signs inside: center $(-4 ; 2)$ and radius $\\sqrt{9} = 3$!"
      },
      example: {
        problem: {
          fr: "Dans un triangle $ABC$, on donne $AB = 5$, $AC = 8$ et $\\widehat{A} = 60^\\circ$. Calculer la longueur $BC$.",
          en: "In triangle $ABC$, $AB = 5$, $AC = 8$, and $\\widehat{A} = 60^\\circ$. Compute $BC$."
        },
        steps: [
          {
            title: { fr: "Écrire le théorème d'Al-Kashi", en: "Write the Law of Cosines" },
            detail: { fr: "$BC^2 = AB^2 + AC^2 - 2 \\cdot AB \\cdot AC \\cdot \\cos(\\widehat{A})$.", en: "$BC^2 = AB^2 + AC^2 - 2\\,AB\\,AC\\cos\\widehat{A}$." }
          },
          {
            title: { fr: "Remplacer par les valeurs connues", en: "Substitute the given values" },
            detail: { fr: "Comme $\\cos(60^\\circ) = \\frac{1}{2}$, on a $BC^2 = 5^2 + 8^2 - 2(5)(8)\\left(\\frac{1}{2}\\right) = 25 + 64 - 40 = 49$.", en: "$BC^2 = 25 + 64 - 2(5)(8)(0.5) = 49$." }
          },
          {
            title: { fr: "Prendre la racine carrée", en: "Take the positive square root" },
            detail: { fr: "Une longueur étant positive, $BC = \\sqrt{49} = 7$.", en: "$BC = \\sqrt{49} = 7$." }
          }
        ],
        conclusion: {
          fr: "La longueur du côté $[BC]$ vaut $7$.",
          en: "Side $BC$ has length $7$."
        }
      }
    }
  ],
  "1ere-proba-cond": [
    {
      content: {
        fr: "**Probabilité conditionnelle — l'arbre pondéré :**\nLorsque tu sais déjà qu'un événement $A$ s'est produit, l'univers se restreint à $A$ ! La probabilité de $B$ **sachant $A$** vaut $P_A(B) = \\frac{P(A \\cap B)}{P(A)}$, d'où la règle des chemins sur un arbre : **$P(A \\cap B) = P(A) \\times P_A(B)$**.\n\n**Formule des probabilités totales :**\nPour calculer $P(B)$ au bout d'un arbre, on additionne les probabilités de **tous les chemins qui mènent à $B$** : $P(B) = P(A)P_A(B) + P(\\overline{A})P_{\\overline{A}}(B)$.\n\n**Indépendance :**\n$A$ et $B$ sont **indépendants** lorsque la réalisation de $A$ ne change rien à $B$ : $P_A(B) = P(B)$, soit $P(A \\cap B) = P(A) \\times P(B)$.",
        en: "**Conditional probability & probability trees:**\nKnowing $A$ occurred restricts the sample space to $A$: $P_A(B) = \\frac{P(A\\cap B)}{P(A)}$, so along a tree branch **$P(A\\cap B) = P(A)\\cdot P_A(B)$**.\n\n**Law of Total Probability:** Sum every path leading to $B$: $P(B) = P(A)P_A(B) + P(\\overline{A})P_{\\overline{A}}(B)$.\n**Independence:** $P(A\\cap B) = P(A)\\cdot P(B)$."
      },
      tip: {
        fr: "Sur un arbre pondéré, la somme des branches issues d'un même nœud vaut toujours $1$ : $P_A(B) + P_A(\\overline{B}) = 1$ !",
        en: "Branches leaving any single node in a probability tree always sum to $1$!"
      },
      example: {
        problem: {
          fr: "On donne $P(A) = 0{,}4$, $P_A(B) = 0{,}5$ et $P_{\\overline{A}}(B) = 0{,}2$. Calculer $P(B)$, puis $P_B(A)$.",
          en: "Given $P(A) = 0.4$, $P_A(B) = 0.5$, $P_{\\overline{A}}(B) = 0.2$, compute $P(B)$ and $P_B(A)$."
        },
        steps: [
          {
            title: { fr: "Calculer les deux chemins menant à $B$", en: "Compute both paths reaching $B$" },
            detail: { fr: "$P(A \\cap B) = 0{,}4 \\times 0{,}5 = 0{,}20$, et $P(\\overline{A} \\cap B) = (1 - 0{,}4) \\times 0{,}2 = 0{,}6 \\times 0{,}2 = 0{,}12$.", en: "$P(A\\cap B) = 0.20$ and $P(\\overline{A}\\cap B) = 0.6 \\times 0.2 = 0.12$." }
          },
          {
            title: { fr: "Additionner (probabilités totales)", en: "Add both paths (total probability)" },
            detail: { fr: "$P(B) = 0{,}20 + 0{,}12 = 0{,}32$.", en: "$P(B) = 0.20 + 0.12 = 0.32$." }
          },
          {
            title: { fr: "Inverser la condition pour $P_B(A)$", en: "Apply Bayes' formula for $P_B(A)$" },
            detail: { fr: "$P_B(A) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0{,}20}{0{,}32} = 0{,}625$.", en: "$P_B(A) = \\frac{0.20}{0.32} = 0.625$." }
          }
        ],
        conclusion: {
          fr: "$P(B) = 0{,}32$ et $P_B(A) = 0{,}625$.",
          en: "$P(B) = 0.32$ and $P_B(A) = 0.625$."
        }
      }
    },
    {
      content: {
        fr: "**Variable aléatoire et loi de probabilité :**\nUne variable aléatoire $X$ associe un nombre (par exemple un gain en euros) à chaque issue. Sa **loi de probabilité** est le tableau listant toutes les valeurs $x_i$ et leurs probabilités $p_i$ (dont la somme vaut **toujours $1$**).\n\n**Comprendre l'espérance $E(X)$ :**\n$E(X) = \\sum x_i p_i$ est la **moyenne pondérée** des gains possibles. Si un jeu vérifie $E(X) = 0$, on dit qu'il est **équitable** (ni favorable au joueur, ni au casino).\nGrâce à la **linéarité**, $E(aX + b) = a E(X) + b$ et $E(X + Y) = E(X) + E(Y)$.",
        en: "**Random variables & expectation:**\nA random variable $X$ maps outcomes to numbers (like a payout). The probabilities in its distribution always sum to $1$.\n$E(X) = \\sum x_i p_i$ is the **weighted average**. A game is **fair** when $E(X) = 0$. Linearity: $E(aX + b) = aE(X) + b$."
      },
      tip: {
        fr: "N'oublie jamais de compter les pertes en **négatif** (ex. une mise de $4$ € perdue s'écrit $x_i = -4$) !",
        en: "Always enter losses as **negative** values when computing expected gain!"
      },
      example: {
        problem: {
          fr: "Une variable aléatoire $X$ prend les valeurs $0$ ($p=0{,}5$), $4$ ($p=0{,}25$) et $8$ ($p=0{,}25$). Calculer $E(X)$ et $E(2X + 3)$.",
          en: "$X$ takes values $0$ ($0.5$), $4$ ($0.25$), and $8$ ($0.25$). Compute $E(X)$ and $E(2X + 3)$."
        },
        steps: [
          {
            title: { fr: "Vérifier que la somme des probabilités vaut $1$", en: "Verify probabilities sum to $1$" },
            detail: { fr: "$0{,}5 + 0{,}25 + 0{,}25 = 1$ ✓.", en: "$0.5 + 0.25 + 0.25 = 1$ ✓." }
          },
          {
            title: { fr: "Calculer la somme pondérée $E(X)$", en: "Compute weighted sum $E(X)$" },
            detail: { fr: "$E(X) = 0(0{,}5) + 4(0{,}25) + 8(0{,}25) = 0 + 1 + 2 = 3$.", en: "$E(X) = 0 + 1 + 2 = 3$." }
          },
          {
            title: { fr: "Utiliser la linéarité pour $E(2X + 3)$", en: "Use linearity for $E(2X + 3)$" },
            detail: { fr: "$E(2X + 3) = 2 E(X) + 3 = 2(3) + 3 = 9$.", en: "$E(2X + 3) = 2(3) + 3 = 9$." }
          }
        ],
        conclusion: {
          fr: "$E(X) = 3$ et $E(2X + 3) = 9$.",
          en: "$E(X) = 3$ and $E(2X + 3) = 9$."
        }
      }
    }
  ]
};
