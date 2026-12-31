// Programme officiel de Terminale Maths Expertes — 10 exercices par partie de cours
window.CURRICULUM_EXPERTES = {
  id: "expertes",
  shortName: { fr: "Expertes", en: "Expertes" },
  name: { fr: "Terminale Maths Expertes", en: "Terminale Maths Expertes" },
  themes: [
    {
      id: "exp-complex",
      name: { fr: "Nombres Complexes", en: "Complex Numbers" },
      icon: "ℂ",
      chapters: [
        {
          id: "exp-complexes-algebre",
          title: { fr: "Nombres complexes : forme algébrique et équations", en: "Complex Numbers: Algebraic Form & Equations" },
          subtitle: { fr: "Corps $\\mathbb{C}$, conjugué, module et racines complexes", en: "Field $\\mathbb{C}$, conjugate, modulus & complex roots" },
          sections: [
            {
              title: { fr: "1. Forme algébrique $a + ib$ et conjugué", en: "1. Algebraic Form $a + ib$ & Conjugate" },
              content: {
                fr: "Dans $\\mathbb{C}$, $i^2 = -1$, $z = a + ib$, $\\overline{z} = a - ib$, $|z| = \\sqrt{a^2 + b^2}$ et $z\\overline{z} = |z|^2$.",
                en: "In $\\mathbb{C}$, $i^2 = -1$, $z = a + ib$, $\\overline{z} = a - ib$, $|z| = \\sqrt{a^2 + b^2}$, and $z\\overline{z} = |z|^2$."
              },
              formula: "$$i^2 = -1 \\quad ; \\quad |z| = \\sqrt{a^2 + b^2} \\quad ; \\quad z\\overline{z} = |z|^2$$",
              example: {
                fr: "Pour $z = 3 + 4i$, $|z| = 5$.",
                en: "For $z = 3 + 4i$, $|z| = 5$."
              },
              exercises: [
                {
                  question: { fr: "Calculer $|3 - 4i|$.", en: "Compute $|3 - 4i|$." },
                  answers: ["5"],
                  hint: { fr: "$\\sqrt{9 + 16}$.", en: "$5$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "Partie réelle de $(2 + i)(3 - 2i)$ ?", en: "Real part of $(2 + i)(3 - 2i)$?" },
                  answers: ["8"],
                  hint: { fr: "$6 - 2i^2 = 8$.", en: "$8$." },
                  solution: { fr: "$8$.", en: "$8$." }
                },
                {
                  question: { fr: "Calculer $i^4 + i^2$.", en: "Compute $i^4 + i^2$." },
                  answers: ["0"],
                  hint: { fr: "$1 + (-1)$.", en: "$0$." },
                  solution: { fr: "$0$.", en: "$0$." }
                },
                {
                  question: { fr: "Calculer $|6 + 8i|$.", en: "Compute $|6 + 8i|$." },
                  answers: ["10"],
                  hint: { fr: "$\\sqrt{36 + 64}$.", en: "$10$." },
                  solution: { fr: "$10$.", en: "$10$." }
                },
                {
                  question: { fr: "Calculer $(1 + 2i)(1 - 2i)$.", en: "Compute $(1 + 2i)(1 - 2i)$." },
                  answers: ["5"],
                  hint: { fr: "$1^2 + 2^2$.", en: "$5$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "Partie imaginaire de $(3 + 2i) + (1 - 7i)$ ?", en: "Imaginary part of $(3 + 2i) + (1 - 7i)$?" },
                  answers: ["-5"],
                  hint: { fr: "$2 - 7$.", en: "$-5$." },
                  solution: { fr: "$-5$.", en: "$-5$." }
                },
                {
                  question: { fr: "Si $z = 4 - 3i$, calculer $z + \\overline{z}$.", en: "If $z = 4 - 3i$, compute $z + \\overline{z}$." },
                  answers: ["8"],
                  hint: { fr: "$z + \\overline{z} = 2\\,\\text{Re}(z)$.", en: "$8$." },
                  solution: { fr: "$8$.", en: "$8$." }
                },
                {
                  question: { fr: "Calculer $|8 - 15i|$.", en: "Compute $|8 - 15i|$." },
                  answers: ["17"],
                  hint: { fr: "$\\sqrt{64 + 225} = \\sqrt{289}$.", en: "$17$." },
                  solution: { fr: "$17$.", en: "$17$." }
                },
                {
                  question: { fr: "Calculer $i^{100}$.", en: "Compute $i^{100}$." },
                  answers: ["1"],
                  hint: { fr: "$100$ est multiple de $4$.", en: "$(i^4)^{25} = 1$." },
                  solution: { fr: "$1$.", en: "$1$." }
                },
                {
                  question: { fr: "Produit $z_1 z_2$ des deux racines complexes de $z^2 - 4z + 13 = 0$ ?", en: "Product of complex roots of $z^2 - 4z + 13 = 0$?" },
                  answers: ["13"],
                  hint: { fr: "$c/a = 13$.", en: "$13$." },
                  solution: { fr: "$13$.", en: "$13$." }
                }
              ]
            },
            {
              title: { fr: "2. Forme exponentielle et formule de Moivre", en: "2. Exponential Form & De Moivre's Formula" },
              content: {
                fr: "Tout complexe non nul s'écrit $z = r e^{i\\theta}$ avec $r = |z|$. Identité d'Euler : $e^{i\\pi} + 1 = 0$.",
                en: "Any nonzero complex number is $z = r e^{i\\theta}$ with $r = |z|$. Euler's identity: $e^{i\\pi} + 1 = 0$."
              },
              formula: "$$z = r e^{i\\theta} \\quad ; \\quad (e^{i\\theta})^n = e^{in\\theta} \\quad ; \\quad e^{i\\pi} + 1 = 0$$",
              example: {
                fr: "$|e^{i\\theta}| = 1$ pour tout réel $\\theta$.",
                en: "$|e^{i\\theta}| = 1$ for all real $\\theta$."
              },
              exercises: [
                {
                  question: { fr: "Calculer $e^{i\\pi} + 5$.", en: "Compute $e^{i\\pi} + 5$." },
                  answers: ["4"],
                  hint: { fr: "$-1 + 5$.", en: "$4$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Module de $(1 + i)^4$ ?", en: "Modulus of $(1 + i)^4$?" },
                  answers: ["4"],
                  hint: { fr: "$(\\sqrt{2})^4$.", en: "$4$." },
                  solution: { fr: "$4$.", en: "$4$." }
                },
                {
                  question: { fr: "Nombre de solutions de $z^6 = 1$ dans $\\mathbb{C}$ ?", en: "Number of solutions of $z^6 = 1$ in $\\mathbb{C}$?" },
                  answers: ["6"],
                  hint: { fr: "$n$ racines $n$-ièmes de l'unité.", en: "$6$." },
                  solution: { fr: "$6$.", en: "$6$." }
                },
                {
                  question: { fr: "Module de $7 e^{i\\frac{\\pi}{5}}$ ?", en: "Modulus of $7 e^{i\\pi/5}$?" },
                  answers: ["7"],
                  hint: { fr: "$|r e^{i\\theta}| = r$ ($r > 0$).", en: "$7$." },
                  solution: { fr: "$7$.", en: "$7$." }
                },
                {
                  question: { fr: "Calculer $e^{i2\\pi} + e^{i4\\pi}$.", en: "Compute $e^{i2\\pi} + e^{i4\\pi}$." },
                  answers: ["2"],
                  hint: { fr: "$1 + 1$.", en: "$2$." },
                  solution: { fr: "$2$.", en: "$2$." }
                },
                {
                  question: { fr: "Module de $(2 e^{i\\pi/3})^3$ ?", en: "Modulus of $(2 e^{i\\pi/3})^3$?" },
                  answers: ["8"],
                  hint: { fr: "$2^3$.", en: "$8$." },
                  solution: { fr: "$8$.", en: "$8$." }
                },
                {
                  question: { fr: "Calculer $(2 e^{i\\pi/3})^3$ (valeur réelle).", en: "Compute $(2 e^{i\\pi/3})^3$ (real value)." },
                  answers: ["-8"],
                  hint: { fr: "$8 e^{i\\pi} = -8$.", en: "$-8$." },
                  solution: { fr: "$-8$.", en: "$-8$." }
                },
                {
                  question: { fr: "Module de $\\frac{10 e^{i\\pi/4}}{2 e^{i\\pi/6}}$ ?", en: "Modulus of $\\frac{10 e^{i\\pi/4}}{2 e^{i\\pi/6}}$?" },
                  answers: ["5"],
                  hint: { fr: "$10/2$.", en: "$5$." },
                  solution: { fr: "$5$.", en: "$5$." }
                },
                {
                  question: { fr: "Partie réelle de $4 e^{i\\frac{\\pi}{3}}$ ?", en: "Real part of $4 e^{i\\pi/3}$?" },
                  answers: ["2"],
                  hint: { fr: "$4\\cos(\\pi/3) = 4 \\times 0{,}5$.", en: "$2$." },
                  solution: { fr: "$2$.", en: "$2$." }
                },
                {
                  question: { fr: "Somme des $5$ racines cinquièmes de l'unité $\\sum_{k=0}^{4} e^{i 2k\\pi/5}$ ?", en: "Sum of the $5$th roots of unity?" },
                  answers: ["0"],
                  hint: { fr: "La somme des racines $n$-ièmes ($n \\ge 2$) vaut toujours $0$.", en: "$0$." },
                  solution: { fr: "$0$.", en: "$0$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "Calculer $|5 + 12i|$.", en: "Compute $|5 + 12i|$." },
              answers: ["13"],
              hint: { fr: "$\\sqrt{169}$.", en: "$13$." },
              solution: { fr: "$13$.", en: "$13$." }
            },
            {
              question: { fr: "Calculer $(2 + 3i)(2 - 3i)$.", en: "Compute $(2 + 3i)(2 - 3i)$." },
              answers: ["13"],
              hint: { fr: "$4 + 9$.", en: "$13$." },
              solution: { fr: "$13$.", en: "$13$." }
            },
            {
              question: { fr: "Module de $z = \\frac{6 + 8i}{2}$ ?", en: "Modulus of $\\frac{6 + 8i}{2}$?" },
              answers: ["5"],
              hint: { fr: "$10/2$.", en: "$5$." },
              solution: { fr: "$5$.", en: "$5$." }
            },
            {
              question: { fr: "Calculer $e^{2i\\pi} + e^{i\\pi}$.", en: "Compute $e^{2i\\pi} + e^{i\\pi}$." },
              answers: ["0"],
              hint: { fr: "$1 - 1$.", en: "$0$." },
              solution: { fr: "$0$.", en: "$0$." }
            },
            {
              question: { fr: "Somme des deux racines complexes de $z^2 - 6z + 13 = 0$ ?", en: "Sum of roots of $z^2 - 6z + 13 = 0$?" },
              answers: ["6"],
              hint: { fr: "$-b/a$.", en: "$6$." },
              solution: { fr: "$6$.", en: "$6$." }
            }
          ]
        }
      ]
    },
    {
      id: "exp-arithmetique",
      name: { fr: "Arithmétique avancée", en: "Number Theory" },
      icon: "≡",
      chapters: [
        {
          id: "exp-congruences-bezout",
          title: { fr: "Congruences, Bézout et théorème de Gauss", en: "Congruences, Bézout & Gauss's Theorem" },
          subtitle: { fr: "Arithmétique modulaire, PGCD et équations diophantiennes", en: "Modular arithmetic, GCD & Diophantine equations" },
          sections: [
            {
              title: { fr: "1. Congruences modulo $n$", en: "1. Modular Congruences" },
              content: {
                fr: "$a \\equiv b \\pmod{n} \\iff n \\mid (a - b)$. Les congruences sont compatibles avec $+$, $\\times$ et les puissances.",
                en: "$a \\equiv b \\pmod{n} \\iff n \\mid (a - b)$. Congruences preserve addition, multiplication, and powers."
              },
              formula: "$$a \\equiv b \\pmod{n} \\iff n \\mid (a - b) \\implies a^k \\equiv b^k \\pmod{n}$$",
              example: {
                fr: "$17 \\equiv 2 \\pmod{5} \\implies 17^3 \\equiv 8 \\equiv 3 \\pmod{5}$.",
                en: "$17 \\equiv 2 \\pmod{5} \\implies 17^3 \\equiv 3 \\pmod{5}$."
              },
              exercises: [
                {
                  question: { fr: "Reste de $29$ modulo $7$ ?", en: "Remainder of $29 \\bmod 7$?" },
                  answers: ["1"],
                  hint: { fr: "$29 = 4\\times 7 + 1$.", en: "$1$." },
                  solution: { fr: "$1$.", en: "$1$." }
                },
                {
                  question: { fr: "Reste de $2^{10}$ modulo $3$ ?", en: "Remainder of $2^{10} \\bmod 3$?" },
                  answers: ["1"],
                  hint: { fr: "$(-1)^{10}$.", en: "$1$." },
                  solution: { fr: "$1$.", en: "$1$." }
                },
                {
                  question: { fr: "Trouver $x \\in \\{0,\\dots,4\\}$ tel que $3x \\equiv 1 \\pmod{5}$.", en: "Find $x \\in \\{0,\\dots,4\\}$ with $3x \\equiv 1 \\pmod{5}$." },
                  answers: ["2"],
                  hint: { fr: "$3 \\times 2 = 6 \\equiv 1$.", en: "$2$." },
                  solution: { fr: "$2$.", en: "$2$." }
                },
                {
                  question: { fr: "Reste de $50$ modulo $8$ ?", en: "Remainder of $50 \\bmod 8$?" },
                  answers: ["2"],
                  hint: { fr: "$50 = 6\\times 8 + 2$.", en: "$2$." },
                  solution: { fr: "$2$.", en: "$2$." }
                },
                {
                  question: { fr: "Reste de $6^{15}$ modulo $7$ ?", en: "Remainder of $6^{15} \\bmod 7$?" },
                  answers: ["6"],
                  hint: { fr: "$6 \\equiv -1 \\pmod{7}$, $(-1)^{15} = -1 \\equiv 6$.", en: "$6$." },
                  solution: { fr: "$6$.", en: "$6$." }
                },
                {
                  question: { fr: "Chiffre des unités de $11^{2026}$ ?", en: "Last digit of $11^{2026}$?" },
                  answers: ["1"],
                  hint: { fr: "$11 \\equiv 1 \\pmod{10}$.", en: "$1$." },
                  solution: { fr: "$1$.", en: "$1$." }
                },
                {
                  question: { fr: "Reste de $100$ modulo $11$ ?", en: "Remainder of $100 \\bmod 11$?" },
                  answers: ["1"],
                  hint: { fr: "$100 = 9\\times 11 + 1$.", en: "$1$." },
                  solution: { fr: "$1$.", en: "$1$." }
                },
                {
                  question: { fr: "Reste de $3^4$ modulo $5$ ?", en: "Remainder of $3^4 \\bmod 5$?" },
                  answers: ["1"],
                  hint: { fr: "$81 = 16\\times 5 + 1$.", en: "$1$." },
                  solution: { fr: "$1$.", en: "$1$." }
                },
                {
                  question: { fr: "Trouver $x \\in \\{0,\\dots,4\\}$ tel que $2x \\equiv 1 \\pmod{5}$.", en: "Find $x \\in \\{0,\\dots,4\\}$ with $2x \\equiv 1 \\pmod{5}$." },
                  answers: ["3"],
                  hint: { fr: "$2\\times 3 = 6 \\equiv 1$.", en: "$3$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "Reste de $7^{20}$ modulo $6$ ?", en: "Remainder of $7^{20} \\bmod 6$?" },
                  answers: ["1"],
                  hint: { fr: "$7 \\equiv 1 \\pmod{6}$.", en: "$1$." },
                  solution: { fr: "$1$.", en: "$1$." }
                }
              ]
            },
            {
              title: { fr: "2. Théorèmes de Bézout et de Gauss", en: "2. Bézout's Identity & Gauss's Lemma" },
              content: {
                fr: "**Bézout** : $\\gcd(a,b)=1 \\iff \\exists u,v \\in \\mathbb{Z},\\; au+bv=1$. **Fermat** : pour $p$ premier et $p \\nmid a$, $a^{p-1} \\equiv 1 \\pmod{p}$.",
                en: "**Bézout**: $\\gcd(a,b)=1 \\iff \\exists u,v \\in \\mathbb{Z},\\; au+bv=1$. **Fermat**: for prime $p \\nmid a$, $a^{p-1} \\equiv 1 \\pmod{p}$."
              },
              formula: "$$\\gcd(a,b) = 1 \\iff \\exists (u,v) \\in \\mathbb{Z}^2,\\; au + bv = 1 \\quad ; \\quad a^{p-1} \\equiv 1 \\pmod{p}$$",
              example: {
                fr: "$7(3) - 5(4) = 1 \\implies \\gcd(7,5) = 1$.",
                en: "$7(3) - 5(4) = 1 \\implies \\gcd(7,5) = 1$."
              },
              exercises: [
                {
                  question: { fr: "Calculer $\\text{PGCD}(54, 42)$.", en: "Compute $\\gcd(54, 42)$." },
                  answers: ["6"],
                  hint: { fr: "$54 - 42 = 12$, puis $\\gcd(42,12) = 6$.", en: "$6$." },
                  solution: { fr: "$6$.", en: "$6$." }
                },
                {
                  question: { fr: "Par Fermat, reste de $3^6$ modulo $7$ ?", en: "By Fermat, $3^6 \\bmod 7$?" },
                  answers: ["1"],
                  hint: { fr: "$3^{7-1} \\equiv 1$.", en: "$1$." },
                  solution: { fr: "$1$.", en: "$1$." }
                },
                {
                  question: { fr: "Dans $5u + 3(-3) = 1$, trouver $u$.", en: "In $5u + 3(-3) = 1$, find $u$." },
                  answers: ["2"],
                  hint: { fr: "$5u = 10$.", en: "$2$." },
                  solution: { fr: "$2$.", en: "$2$." }
                },
                {
                  question: { fr: "Calculer $\\text{PGCD}(35, 21)$.", en: "Compute $\\gcd(35, 21)$." },
                  answers: ["7"],
                  hint: { fr: "$35 = 5\\times 7, 21 = 3\\times 7$.", en: "$7$." },
                  solution: { fr: "$7$.", en: "$7$." }
                },
                {
                  question: { fr: "Calculer $\\text{PGCD}(17, 29)$.", en: "Compute $\\gcd(17, 29)$." },
                  answers: ["1"],
                  hint: { fr: "Deux nombres premiers distincts.", en: "$1$." },
                  solution: { fr: "$1$.", en: "$1$." }
                },
                {
                  question: { fr: "Par Fermat, reste de $5^{12}$ modulo $13$ ?", en: "By Fermat, $5^{12} \\bmod 13$?" },
                  answers: ["1"],
                  hint: { fr: "$13$ est premier.", en: "$1$." },
                  solution: { fr: "$1$.", en: "$1$." }
                },
                {
                  question: { fr: "Dans $7u + 4(-5) = 1$, trouver $u$.", en: "In $7u + 4(-5) = 1$, find $u$." },
                  answers: ["3"],
                  hint: { fr: "$7u = 21$.", en: "$3$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "Calculer $\\text{PGCD}(84, 60)$.", en: "Compute $\\gcd(84, 60)$." },
                  answers: ["12"],
                  hint: { fr: "$84 = 7\\times 12, 60 = 5\\times 12$.", en: "$12$." },
                  solution: { fr: "$12$.", en: "$12$." }
                },
                {
                  question: { fr: "Par Fermat, reste de $2^4$ modulo $5$ ?", en: "By Fermat, $2^4 \\bmod 5$?" },
                  answers: ["1"],
                  hint: { fr: "$16 \\equiv 1 \\pmod{5}$.", en: "$1$." },
                  solution: { fr: "$1$.", en: "$1$." }
                },
                {
                  question: { fr: "Si $a$ et $b$ sont deux entiers consécutifs ($b = a + 1$), que vaut $\\text{PGCD}(a, b)$ ?", en: "For any consecutive integers $a, a+1$, what is $\\gcd(a, a+1)$?" },
                  answers: ["1"],
                  hint: { fr: "$1\\cdot(a+1) - 1\\cdot a = 1$ (Bézout).", en: "$1$." },
                  solution: { fr: "$1$.", en: "$1$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "Reste de $4^{100}$ modulo $5$ ?", en: "$4^{100} \\bmod 5$?" },
              answers: ["1"],
              hint: { fr: "$(-1)^{100}$.", en: "$1$." },
              solution: { fr: "$1$.", en: "$1$." }
            },
            {
              question: { fr: "Calculer $\\text{PGCD}(91, 65)$.", en: "Compute $\\gcd(91, 65)$." },
              answers: ["13"],
              hint: { fr: "$7\\times 13$ et $5\\times 13$.", en: "$13$." },
              solution: { fr: "$13$.", en: "$13$." }
            },
            {
              question: { fr: "Chiffre des unités de $9^{2025}$ ?", en: "Last digit of $9^{2025}$?" },
              answers: ["9"],
              hint: { fr: "$(-1)^{2025} \\equiv 9 \\pmod{10}$.", en: "$9$." },
              solution: { fr: "$9$.", en: "$9$." }
            },
            {
              question: { fr: "Trouver $x \\in \\{0,\\dots,6\\}$ tel que $2x \\equiv 1 \\pmod{7}$.", en: "Find $x \\in \\{0,\\dots,6\\}$ with $2x \\equiv 1 \\pmod{7}$." },
              answers: ["4"],
              hint: { fr: "$2\\times 4 = 8 \\equiv 1$.", en: "$4$." },
              solution: { fr: "$4$.", en: "$4$." }
            },
            {
              question: { fr: "Par Fermat, reste de $2^{10}$ modulo $11$ ?", en: "$2^{10} \\bmod 11$?" },
              answers: ["1"],
              hint: { fr: "$11$ est premier.", en: "$1$." },
              solution: { fr: "$1$.", en: "$1$." }
            }
          ]
        }
      ]
    },
    {
      id: "exp-matrices",
      name: { fr: "Matrices & Graphes", en: "Matrices & Graphs" },
      icon: "⊞",
      chapters: [
        {
          id: "exp-matrices-markov",
          title: { fr: "Calcul matriciel et systèmes linéaires", en: "Matrix Algebra & Linear Systems" },
          subtitle: { fr: "Produit matriciel, déterminant $2\\times 2$, inverse et résolution $AX = B$", en: "Matrix multiplication, $2\\times 2$ determinant, inverse & $AX = B$" },
          sections: [
            {
              title: { fr: "1. Matrices $2 \\times 2$, déterminant et inverse", en: "1. $2 \\times 2$ Matrices, Determinant & Inverse" },
              content: {
                fr: "Une matrice $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ est inversible ssi $\\det(A) = ad - bc \\neq 0$.",
                en: "Matrix $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ is invertible iff $\\det(A) = ad - bc \\neq 0$."
              },
              formula: "$$\\det(A) = ad - bc \\quad ; \\quad A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$",
              example: {
                fr: "$\\det\\begin{pmatrix} 3 & 1 \\\\ 2 & 4 \\end{pmatrix} = 10$.",
                en: "$\\det\\begin{pmatrix} 3 & 1 \\\\ 2 & 4 \\end{pmatrix} = 10$."
              },
              exercises: [
                {
                  question: { fr: "Calculer $\\det\\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix}$.", en: "Compute $\\det\\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix}$." },
                  answers: ["14"],
                  hint: { fr: "$20 - 6$.", en: "$14$." },
                  solution: { fr: "$14$.", en: "$14$." }
                },
                {
                  question: { fr: "Pour quel $k$ la matrice $\\begin{pmatrix} 4 & 6 \\\\ 2 & k \\end{pmatrix}$ n'est-elle PAS inversible ?", en: "For what $k$ is $\\begin{pmatrix} 4 & 6 \\\\ 2 & k \\end{pmatrix}$ NOT invertible?" },
                  answers: ["3"],
                  hint: { fr: "$4k - 12 = 0$.", en: "$3$." },
                  solution: { fr: "$3$.", en: "$3$." }
                },
                {
                  question: { fr: "Dans $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 2 \\\\ 5 \\end{pmatrix} = \\begin{pmatrix} x \\\\ y \\end{pmatrix}$, calculer $x$.", en: "In $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 2 \\\\ 5 \\end{pmatrix} = \\begin{pmatrix} x \\\\ y \\end{pmatrix}$, find $x$." },
                  answers: ["12"],
                  hint: { fr: "$1(2) + 2(5)$.", en: "$12$." },
                  solution: { fr: "$12$.", en: "$12$." }
                },
                {
                  question: { fr: "Dans le même produit, calculer $y$.", en: "In the same product, find $y$." },
                  answers: ["26"],
                  hint: { fr: "$3(2) + 4(5)$.", en: "$26$." },
                  solution: { fr: "$26$.", en: "$26$." }
                },
                {
                  question: { fr: "Calculer $\\det\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$ (matrice identité $I_2$).", en: "Compute $\\det(I_2)$." },
                  answers: ["1"],
                  hint: { fr: "$1(1) - 0$.", en: "$1$." },
                  solution: { fr: "$1$.", en: "$1$." }
                },
                {
                  question: { fr: "Calculer $\\det\\begin{pmatrix} 2 & -3 \\\\ 4 & 5 \\end{pmatrix}$.", en: "Compute $\\det\\begin{pmatrix} 2 & -3 \\\\ 4 & 5 \\end{pmatrix}$." },
                  answers: ["22"],
                  hint: { fr: "$10 - (-12)$.", en: "$22$." },
                  solution: { fr: "$22$.", en: "$22$." }
                },
                {
                  question: { fr: "Si $\\det(A) = 3$ et $\\det(B) = 5$, que vaut $\\det(AB)$ ?", en: "If $\\det(A) = 3$ and $\\det(B) = 5$, what is $\\det(AB)$?" },
                  answers: ["15"],
                  hint: { fr: "$\\det(AB) = \\det(A)\\det(B)$.", en: "$15$." },
                  solution: { fr: "$15$.", en: "$15$." }
                },
                {
                  question: { fr: "Pour $A = \\begin{pmatrix} 3 & 0 \\\\ 0 & 2 \\end{pmatrix}$, coefficient en haut à gauche de $A^4$ ?", en: "For $A = \\begin{pmatrix} 3 & 0 \\\\ 0 & 2 \\end{pmatrix}$, top-left entry of $A^4$?" },
                  answers: ["81"],
                  hint: { fr: "$3^4$.", en: "$81$." },
                  solution: { fr: "$81$.", en: "$81$." }
                },
                {
                  question: { fr: "Si $\\det(A) = 4$, que vaut $\\det(A^{-1})$ ?", en: "If $\\det(A) = 4$, what is $\\det(A^{-1})$?" },
                  answers: ["0.25", "1/4"],
                  hint: { fr: "$1/\\det(A)$.", en: "$1/4$." },
                  solution: { fr: "$0{,}25$.", en: "$0.25$." }
                },
                {
                  question: { fr: "Trace (somme diagonale) de $\\begin{pmatrix} 4 & 9 \\\\ -2 & 6 \\end{pmatrix}$ ?", en: "Trace of $\\begin{pmatrix} 4 & 9 \\\\ -2 & 6 \\end{pmatrix}$?" },
                  answers: ["10"],
                  hint: { fr: "$4 + 6$.", en: "$10$." },
                  solution: { fr: "$10$.", en: "$10$." }
                }
              ]
            },
            {
              title: { fr: "2. Chaînes de Markov et distribution invariante", en: "2. Markov Chains & Stationary Distribution" },
              content: {
                fr: "Une matrice de transition $M$ a des lignes de somme $1$. L'état stable $\\pi$ vérifie $\\pi M = \\pi$ et $\\sum \\pi_i = 1$.",
                en: "A transition matrix $M$ has row sums equal to $1$. Stationary distribution satisfies $\\pi M = \\pi$ and $\\sum \\pi_i = 1$."
              },
              formula: "$$\\pi M = \\pi \\quad \\text{et} \\quad \\sum \\pi_i = 1$$",
              example: {
                fr: "Pour $M = \\begin{pmatrix} 0{,}7 & 0{,}3 \\\\ 0{,}6 & 0{,}4 \\end{pmatrix}$, $\\pi = (2/3 ; 1/3)$.",
                en: "For $M = \\begin{pmatrix} 0.7 & 0.3 \\\\ 0.6 & 0.4 \\end{pmatrix}$, $\\pi = (2/3 ; 1/3)$."
              },
              exercises: [
                {
                  question: { fr: "Dans $M = \\begin{pmatrix} 0{,}65 & p \\\\ 0{,}4 & 0{,}6 \\end{pmatrix}$, que vaut $p$ ?", en: "In $M = \\begin{pmatrix} 0.65 & p \\\\ 0.4 & 0.6 \\end{pmatrix}$, find $p$." },
                  answers: ["0.35", "7/20"],
                  hint: { fr: "$1 - 0{,}65$.", en: "$0.35$." },
                  solution: { fr: "$0{,}35$.", en: "$0.35$." }
                },
                {
                  question: { fr: "Pour $M = \\begin{pmatrix} 0{,}8 & 0{,}2 \\\\ 0{,}2 & 0{,}8 \\end{pmatrix}$, proba stationnaire $x$ du premier état ?", en: "For $M = \\begin{pmatrix} 0.8 & 0.2 \\\\ 0.2 & 0.8 \\end{pmatrix}$, stationary prob $x$?" },
                  answers: ["0.5", "1/2"],
                  hint: { fr: "Symétrie : $0{,}5$.", en: "$0.5$." },
                  solution: { fr: "$0{,}5$.", en: "$0.5$." }
                },
                {
                  question: { fr: "Si $\\pi_0 = (1;0)$ et $M = \\begin{pmatrix} 0{,}7 & 0{,}3 \\\\ 0{,}5 & 0{,}5 \\end{pmatrix}$, première coordonnée de $\\pi_1 = \\pi_0 M$ ?", en: "If $\\pi_0 = (1;0)$ and $M = \\begin{pmatrix} 0.7 & 0.3 \\\\ 0.5 & 0.5 \\end{pmatrix}$, first entry of $\\pi_1$?" },
                  answers: ["0.7", "7/10"],
                  hint: { fr: "$1(0{,}7) + 0(0{,}5)$.", en: "$0.7$." },
                  solution: { fr: "$0{,}7$.", en: "$0.7$." }
                },
                {
                  question: { fr: "Dans $M = \\begin{pmatrix} 0{,}2 & 0{,}8 \\\\ q & 0{,}15 \\end{pmatrix}$, trouver $q$.", en: "In $M = \\begin{pmatrix} 0.2 & 0.8 \\\\ q & 0.15 \\end{pmatrix}$, find $q$." },
                  answers: ["0.85", "17/20"],
                  hint: { fr: "$1 - 0{,}15$.", en: "$0.85$." },
                  solution: { fr: "$0{,}85$.", en: "$0.85$." }
                },
                {
                  question: { fr: "Si $\\pi_0 = (0;1)$ et $M = \\begin{pmatrix} 0{,}7 & 0{,}3 \\\\ 0{,}4 & 0{,}6 \\end{pmatrix}$, deuxième coordonnée de $\\pi_1$ ?", en: "If $\\pi_0 = (0;1)$ and $M = \\begin{pmatrix} 0.7 & 0.3 \\\\ 0.4 & 0.6 \\end{pmatrix}$, second entry of $\\pi_1$?" },
                  answers: ["0.6", "3/5"],
                  hint: { fr: "$0(0{,}3) + 1(0{,}6)$.", en: "$0.6$." },
                  solution: { fr: "$0{,}6$.", en: "$0.6$." }
                },
                {
                  question: { fr: "Pour $M = \\begin{pmatrix} 0{,}5 & 0{,}5 \\\\ 0{,}25 & 0{,}75 \\end{pmatrix}$, proba stationnaire $x$ du premier état ? (fraction)", en: "For $M = \\begin{pmatrix} 0.5 & 0.5 \\\\ 0.25 & 0.75 \\end{pmatrix}$, stationary $x$? (fraction)" },
                  answers: ["1/3"],
                  hint: { fr: "$0{,}5x + 0{,}25(1-x) = x \\implies 0{,}75x = 0{,}25$.", en: "$x = 1/3$." },
                  solution: { fr: "$1/3$.", en: "$1/3$." }
                },
                {
                  question: { fr: "Si $\\pi = (0{,}35 ; y)$ est une distribution de probabilité, que vaut $y$ ?", en: "If $\\pi = (0.35 ; y)$ is a probability distribution, find $y$." },
                  answers: ["0.65", "13/20"],
                  hint: { fr: "$1 - 0{,}35$.", en: "$0.65$." },
                  solution: { fr: "$0{,}65$.", en: "$0.65$." }
                },
                {
                  question: { fr: "Si $\\pi_0 = (0{,}5 ; 0{,}5)$ et $M = \\begin{pmatrix} 0{,}8 & 0{,}2 \\\\ 0{,}4 & 0{,}6 \\end{pmatrix}$, première coordonnée de $\\pi_1$ ?", en: "If $\\pi_0 = (0.5;0.5)$ and $M = \\begin{pmatrix} 0.8 & 0.2 \\\\ 0.4 & 0.6 \\end{pmatrix}$, first entry of $\\pi_1$?" },
                  answers: ["0.6", "3/5"],
                  hint: { fr: "$0{,}5(0{,}8) + 0{,}5(0{,}4) = 0{,}4 + 0{,}2$.", en: "$0.6$." },
                  solution: { fr: "$0{,}6$.", en: "$0.6$." }
                },
                {
                  question: { fr: "Pour $M = \\begin{pmatrix} 0{,}7 & 0{,}3 \\\\ 0{,}7 & 0{,}3 \\end{pmatrix}$, proba stationnaire $x$ du premier état ?", en: "For $M = \\begin{pmatrix} 0.7 & 0.3 \\\\ 0.7 & 0.3 \\end{pmatrix}$, stationary $x$?" },
                  answers: ["0.7", "7/10"],
                  hint: { fr: "Les deux lignes sont identiques.", en: "$0.7$." },
                  solution: { fr: "$0{,}7$.", en: "$0.7$." }
                },
                {
                  question: { fr: "Si $\\pi_0$ est un état stable de première coordonnée $0{,}4$, quelle est la première coordonnée de $\\pi_0 M^{50}$ ?", en: "If $\\pi_0$ is stationary with first entry $0.4$, what is the first entry of $\\pi_0 M^{50}$?" },
                  answers: ["0.4", "2/5"],
                  hint: { fr: "Un état stable reste invariant à chaque étape !", en: "A stationary state never changes!" },
                  solution: { fr: "$0{,}4$.", en: "$0.4$." }
                }
              ]
            }
          ],
          conclusionTest: [
            {
              question: { fr: "Calculer $\\det\\begin{pmatrix} 6 & 5 \\\\ 2 & 3 \\end{pmatrix}$.", en: "Compute $\\det\\begin{pmatrix} 6 & 5 \\\\ 2 & 3 \\end{pmatrix}$." },
              answers: ["8"],
              hint: { fr: "$18 - 10$.", en: "$8$." },
              solution: { fr: "$8$.", en: "$8$." }
            },
            {
              question: { fr: "Pour $A = \\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}$, coefficient en bas à droite de $A^3$ ?", en: "For $A = \\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}$, bottom-right entry of $A^3$?" },
              answers: ["27"],
              hint: { fr: "$3^3$.", en: "$27$." },
              solution: { fr: "$27$.", en: "$27$." }
            },
            {
              question: { fr: "Dans un graphe de matrice $A$, $A^3$ compte les chemins de quelle longueur ?", en: "In a graph with matrix $A$, $A^3$ counts paths of what length?" },
              answers: ["3"],
              hint: { fr: "$k = 3$.", en: "$3$." },
              solution: { fr: "$3$.", en: "$3$." }
            },
            {
              question: { fr: "Pour $M = \\begin{pmatrix} 0{,}6 & 0{,}4 \\\\ 0{,}6 & 0{,}4 \\end{pmatrix}$, état stable $x$ ?", en: "For $M = \\begin{pmatrix} 0.6 & 0.4 \\\\ 0.6 & 0.4 \\end{pmatrix}$, stationary $x$?" },
              answers: ["0.6", "3/5"],
              hint: { fr: "$0{,}6$.", en: "$0.6$." },
              solution: { fr: "$0{,}6$.", en: "$0.6$." }
            },
            {
              question: { fr: "Trace de $\\begin{pmatrix} 7 & -2 \\\\ 4 & 5 \\end{pmatrix}$ ?", en: "Trace of $\\begin{pmatrix} 7 & -2 \\\\ 4 & 5 \\end{pmatrix}$?" },
              answers: ["12"],
              hint: { fr: "$7 + 5$.", en: "$12$." },
              solution: { fr: "$12$.", en: "$12$." }
            }
          ]
        }
      ]
    }
  ]
};
