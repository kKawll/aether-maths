// Extension Lycée (2nde, 1ère Spé, Term Spé, Maths Expertes) — 8 chapitres complémentaires
window.CurriculumExt_Lycee = [
  {
    yearId: "seconde",
    themeId: "2nde-probability",
    chapter: {
      id: "2nde-proportions",
      title: { fr: "Proportions, pourcentages et évolutions", en: "Proportions, Percentages & Growth Rates" },
      subtitle: { fr: "Proportions emboîtées, coefficients multiplicateurs, évolutions successives et réciproques", en: "Nested proportions, multipliers, successive & inverse percentage changes" },
      sections: [
        {
          title: { fr: "1. Proportions, taux d'évolution et coefficients multiplicateurs", en: "1. Proportions, Growth Rates & Multipliers" },
          content: {
            fr: "**Proportion et pourcentage de pourcentage :**\nLa proportion d'une sous-population $A$ dans une population totale $E$ vaut $p = \\frac{n_A}{n_E} \\in [0, 1]$. Si $B \\subset A \\subset E$ avec $p_1$ la proportion de $A$ dans $E$ et $p_2$ la proportion de $B$ dans $A$, alors la proportion de $B$ dans $E$ est le produit **$p = p_1 \\times p_2$**.\n\n**Évolution et coefficient multiplicateur :**\nPasser d'une valeur initiale $V_i > 0$ à une valeur finale $V_f$ correspond à un **taux d'évolution** $t = \\frac{V_f - V_i}{V_i}$ et à un **coefficient multiplicateur** :\n$$CM = 1 + t = \\frac{V_f}{V_i} \\quad \\Longleftrightarrow \\quad V_f = (1 + t) V_i$$\n- Une hausse de $t\\%$ multiplie par $1 + \\frac{t}{100}$ ; une baisse de $t\\%$ multiplie par $1 - \\frac{t}{100}$.\n- **Évolutions successives** : les coefficients multiplicateurs se **multiplient** ($CM_{\\text{global}} = CM_1 \\times CM_2$), les taux ne s'additionnent JAMAIS !\n- **Évolution réciproque** : pour revenir de $V_f$ à $V_i$, on multiplie par $CM_{\\text{réc}} = \\frac{1}{CM}$.",
            en: "**Proportions & Nested Percentages:**\nThe proportion of $A$ in $E$ is $p = \\frac{n_A}{n_E}$. For nested subsets $B \\subset A \\subset E$, the combined proportion is $p = p_1 \\times p_2$.\n\n**Growth Rate & Multiplier:**\nChanging from $V_i$ to $V_f$ gives rate $t = \\frac{V_f - V_i}{V_i}$ and multiplier $CM = 1 + t = \\frac{V_f}{V_i}$.\n- **Successive changes:** multipliers multiply ($CM_{\\text{global}} = CM_1 \\times CM_2$); never add percentages!\n- **Inverse change:** to return to $V_i$, multiply by $CM_{\\text{inv}} = \\frac{1}{CM}$."
          },
          tip: {
            fr: "Une hausse de $20\\%$ suivie d'une baisse de $20\\%$ NE ramène PAS au prix initial : $1{,}2 \\times 0{,}8 = 0{,}96$, soit une baisse globale de $4\\%$ !",
            en: "A $+20\\%$ rise followed by a $-20\\%$ drop does NOT return to the original price: $1.2 \\times 0.8 = 0.96$ ($-4\\%$ net)!"
          },
          formula: "$$t = \\frac{V_f - V_i}{V_i} \\; ; \\; CM = 1 + t \\; ; \\; CM_{\\text{global}} = CM_1 \\times CM_2 \\; ; \\; CM_{\\text{réc}} = \\frac{1}{CM}$$",
          example: {
            problem: { fr: "Un article coûte $80$ euros. Son prix augmente de $25\\%$ puis baisse de $20\\%$. Quel est le prix final et le taux d'évolution global ?", en: "An item costs $80$ euros. Its price rises by $25\\%$ then drops by $20\\%$. Find the final price and net percentage change." },
            steps: [
              { title: { fr: "Convertir chaque évolution en coefficient multiplicateur", en: "Convert each change into a multiplier" }, detail: { fr: "Hausse de $25\\%$ : $CM_1 = 1 + 0{,}25 = 1{,}25$. Baisse de $20\\%$ : $CM_2 = 1 - 0{,}20 = 0{,}80$.", en: "$+25\\% \\implies CM_1 = 1.25$; $-20\\% \\implies CM_2 = 0.80$." } },
              { title: { fr: "Multiplier les coefficients", en: "Multiply the multipliers" }, detail: { fr: "$CM_{\\text{global}} = 1{,}25 \\times 0{,}80 = 1$.", en: "$CM_{\\text{global}} = 1.25 \\times 0.80 = 1$." } },
              { title: { fr: "Conclure sur le prix final et le taux global", en: "Find final price and net rate" }, detail: { fr: "$V_f = 80 \\times 1 = 80$ euros et $t_{\\text{global}} = 1 - 1 = 0\\%$.", en: "$V_f = 80$ euros and $t_{\\text{global}} = 0\\%$." } }
            ],
            conclusion: { fr: "Le prix final revient exactement à $80$ euros (taux global de $0\\%$).", en: "The final price returns to $80$ euros ($0\\%$ net change)." }
          },
          exercises: [
            { question: { fr: "Dans un lycée de $500$ élèves, $120$ pratiquent le tennis. Quelle est cette proportion en pourcentage (nombre seul) ?", en: "In a school of $500$ students, $120$ play tennis. What is this proportion in percent (number only)?" }, answers: ["24", "24%"], hint: { fr: "$\\frac{120}{500} = 0{,}24$.", en: "$120 / 500 = 0.24$." }, solution: { fr: "$24\\%$.", en: "$24\\%$." } },
            { question: { fr: "$40\\%$ des élèves sont en Seconde, et parmi eux $30\\%$ suivent l'option latin. Quel pourcentage du lycée suit le latin en Seconde ?", en: "$40\\%$ of students are in Grade 10, and $30\\%$ of them take Latin. What percent of the whole school takes Grade 10 Latin?" }, answers: ["12", "12%"], hint: { fr: "$0{,}4 \\times 0{,}3 = 0{,}12$.", en: "$0.4 \\times 0.3 = 0.12$." }, solution: { fr: "$12\\%$.", en: "$12\\%$." } },
            { question: { fr: "Quel est le coefficient multiplicateur associé à une hausse de $15\\%$ ?", en: "What multiplier corresponds to a $15\\%$ increase?" }, answers: ["1.15", "1,15"], hint: { fr: "$1 + 0{,}15$.", en: "$1 + 0.15$." }, solution: { fr: "$1{,}15$.", en: "$1.15$." } },
            { question: { fr: "Quel est le coefficient multiplicateur associé à une baisse de $30\\%$ ?", en: "What multiplier corresponds to a $30\\%$ decrease?" }, answers: ["0.7", "0,7", "0.70"], hint: { fr: "$1 - 0{,}30$.", en: "$1 - 0.30$." }, solution: { fr: "$0{,}7$.", en: "$0.7$." } },
            { question: { fr: "Un prix de $60$ euros augmente de $20\\%$. Quel est le nouveau prix ?", en: "A $60$-euro price increases by $20\\%$. What is the new price?" }, answers: ["72"], hint: { fr: "$60 \\times 1{,}2$.", en: "$60 \\times 1.2$." }, solution: { fr: "$72$ euros.", en: "$72$ euros." } },
            { question: { fr: "Un prix passe de $50$ euros à $65$ euros. Quel est le taux d'évolution en pourcentage ?", en: "A price increases from $50$ to $65$ euros. What is the percentage increase?" }, answers: ["30", "30%"], hint: { fr: "$\\frac{65 - 50}{50} = 0{,}30$.", en: "$(65-50)/50 = 0.30$." }, solution: { fr: "$30\\%$.", en: "$30\\%$." } },
            { question: { fr: "Après une réduction de $20\\%$, un article coûte $40$ euros. Quel était son prix initial ?", en: "After a $20\\%$ discount, an item costs $40$ euros. What was its original price?" }, answers: ["50"], hint: { fr: "$\\frac{40}{0{,}8} = 50$.", en: "$40 / 0.8 = 50$." }, solution: { fr: "$50$ euros.", en: "$50$ euros." } },
            { question: { fr: "Une grandeur subit deux hausses successives de $10\\%$. Quel est le taux d'évolution global en pourcentage ?", en: "A quantity undergoes two successive $10\\%$ increases. What is the net percentage increase?" }, answers: ["21", "21%"], hint: { fr: "$1{,}1 \\times 1{,}1 = 1{,}21$.", en: "$1.1^2 = 1.21$." }, solution: { fr: "$21\\%$.", en: "$21\\%$." } },
            { question: { fr: "Un prix augmente de $25\\%$. De quel pourcentage (positif) doit-il baisser pour revenir au prix initial ?", en: "A price increases by $25\\%$. By what percentage must it drop to return to its original value?" }, answers: ["20", "20%"], hint: { fr: "$\\frac{1}{1{,}25} = 0{,}80 = 1 - 0{,}20$.", en: "$1 / 1.25 = 0.80$." }, solution: { fr: "$20\\%$.", en: "$20\\%$." } },
            { question: { fr: "Quel taux d'évolution en pourcentage (avec signe) correspond à un coefficient multiplicateur de $0{,}65$ ?", en: "What signed percentage change corresponds to a multiplier of $0.65$?" }, answers: ["-35", "-35%"], hint: { fr: "$0{,}65 - 1 = -0{,}35$.", en: "$0.65 - 1 = -0.35$." }, solution: { fr: "$-35\\%$.", en: "$-35\\%$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Coefficient multiplicateur d'une hausse de $8\\%$ ?", en: "Multiplier for an $8\\%$ increase?" }, answers: ["1.08", "1,08"], hint: { fr: "$1 + 0{,}08$.", en: "$1.08$." }, solution: { fr: "$1{,}08$.", en: "$1.08$." } },
        { question: { fr: "Un article à $200$ euros baisse de $15\\%$. Prix final ?", en: "A $200$-euro item drops by $15\\%$. Final price?" }, answers: ["170"], hint: { fr: "$200 \\times 0{,}85$.", en: "$170$." }, solution: { fr: "$170$ euros.", en: "$170$ euros." } },
        { question: { fr: "Un prix passe de $80$ à $60$ euros. Taux d'évolution en pourcentage (avec signe) ?", en: "A price drops from $80$ to $60$ euros. Signed percentage change?" }, answers: ["-25", "-25%"], hint: { fr: "$\\frac{60-80}{80} = -0{,}25$.", en: "$-25\\%$." }, solution: { fr: "$-25\\%$.", en: "$-25\\%$." } },
        { question: { fr: "Coefficient multiplicateur global d'une hausse de $50\\%$ suivie d'une baisse de $20\\%$ ?", en: "Net multiplier of a $+50\\%$ rise followed by a $-20\\%$ drop?" }, answers: ["1.2", "1,2"], hint: { fr: "$1{,}5 \\times 0{,}8$.", en: "$1.2$." }, solution: { fr: "$1{,}2$.", en: "$1.2$." } },
        { question: { fr: "Après une baisse de $50\\%$, de quel pourcentage faut-il augmenter pour revenir à la valeur initiale ?", en: "After a $50\\%$ drop, what percentage increase restores the original value?" }, answers: ["100", "100%"], hint: { fr: "$\\frac{1}{0{,}5} = 2 = 1 + 1$.", en: "$100\\%$." }, solution: { fr: "$100\\%$.", en: "$100\\%$." } }
      ]
    }
  },
  {
    yearId: "seconde",
    themeId: "2nde-probability",
    chapter: {
      id: "2nde-statistiques",
      title: { fr: "Statistiques descriptives et échantillonnage", en: "Descriptive Statistics & Sampling" },
      subtitle: { fr: "Moyenne, médiane, quartiles, variance, écart-type et fluctuation d'échantillonnage", en: "Mean, median, quartiles, variance, standard deviation & sampling fluctuation" },
      sections: [
        {
          title: { fr: "1. Indicateurs de position, de dispersion et échantillonnage", en: "1. Location, Spread & Sampling Fluctuation" },
          content: {
            fr: "**Indicateurs de position :**\nPour une série $(x_i, n_i)$ d'effectif total $N = \\sum n_i$ :\n- **Moyenne** : $\\bar{x} = \\frac{1}{N} \\sum_{i=1}^p n_i x_i$. Elle est **linéaire** : remplacer $x_i$ par $ax_i + b$ donne $a\\bar{x} + b$.\n- **Médiane $M_e$** et **quartiles $Q_1, Q_3$** : partagent la série ordonnée en parts de $25\\%, 50\\%, 75\\%$. L'**écart interquartile** vaut $Q_3 - Q_1$ (insensible aux valeurs extrêmes).\n\n**Dispersion autour de la moyenne :**\n$$V = \\frac{1}{N} \\sum_{i=1}^p n_i (x_i - \\bar{x})^2 \\quad \\text{et} \\quad s = \\sqrt{V}$$\nEn remplaçant $x_i$ par $ax_i + b$, l'écart-type devient $|a| s$ (ajouter une constante $b$ ne change pas la dispersion !).\n\n**Échantillonnage (fluctuation) :**\nPour un échantillon de taille $n$ issu d'une population de proportion $p$, la fréquence observée $f$ vérifie dans environ $95\\%$ des cas $|f - p| \\le \\frac{1}{\\sqrt{n}}$.",
            en: "**Location & Spread:**\nWeighted mean $\\bar{x} = \\frac{1}{N}\\sum n_i x_i$ (linear under $ax+b$), median $M_e$, quartiles $Q_1, Q_3$, interquartile range $Q_3 - Q_1$.\nVariance $V = \\frac{1}{N}\\sum n_i(x_i - \\bar{x})^2$ and standard deviation $s = \\sqrt{V}$ (scales by $|a|$ under $ax+b$).\n\n**Sampling Fluctuation:** For sample size $n$, observed frequency $f$ satisfies $|f - p| \\le \\frac{1}{\\sqrt{n}}$ in about $95\\%$ of samples."
          },
          tip: {
            fr: "Pour calculer vite la médiane et les quartiles, range TOUJOURS les valeurs dans l'**ordre croissant** avant toute chose !",
            en: "Always sort the data in **ascending order** before computing median or quartiles!"
          },
          formula: "$$\\bar{x} = \\frac{1}{N}\\sum_{i=1}^p n_i x_i \\; ; \\; V = \\frac{1}{N}\\sum_{i=1}^p n_i (x_i - \\bar{x})^2 \\; ; \\; s = \\sqrt{V} \\; ; \\; |f - p| \\le \\frac{1}{\\sqrt{n}}$$",
          example: {
            problem: { fr: "Calculer la moyenne, la médiane et la variance de la série : $4, 6, 8, 10, 12$.", en: "Compute the mean, median, and variance of $4, 6, 8, 10, 12$." },
            steps: [
              { title: { fr: "Moyenne et médiane", en: "Mean and median" }, detail: { fr: "$\\bar{x} = \\frac{4+6+8+10+12}{5} = \\frac{40}{5} = 8$. La série est ordonnée avec $N=5$ (impair) : la 3e valeur est $M_e = 8$.", en: "$\\bar{x} = 40/5 = 8$, and the middle value is $M_e = 8$." } },
              { title: { fr: "Écarts au carré par rapport à $\\bar{x}=8$", en: "Squared deviations from $\\bar{x}=8$" }, detail: { fr: "$(4-8)^2 + (6-8)^2 + (8-8)^2 + (10-8)^2 + (12-8)^2 = 16 + 4 + 0 + 4 + 16 = 40$.", en: "Sum of squared deviations $= 16+4+0+4+16 = 40$." } },
              { title: { fr: "Diviser par $N=5$", en: "Divide by $N=5$" }, detail: { fr: "$V = \\frac{40}{5} = 8$ (et $s = \\sqrt{8} = 2\\sqrt{2}$).", en: "$V = 40/5 = 8$." } }
            ],
            conclusion: { fr: "$\\bar{x} = 8$, $M_e = 8$ et $V = 8$.", en: "$\\bar{x} = 8$, $M_e = 8$, and $V = 8$." }
          },
          exercises: [
            { question: { fr: "Calculer la moyenne de la série : $6, 10, 14, 18$.", en: "Compute the mean of $6, 10, 14, 18$." }, answers: ["12"], hint: { fr: "$\\frac{6+10+14+18}{4} = \\frac{48}{4}$.", en: "$48/4$." }, solution: { fr: "$12$.", en: "$12$." } },
            { question: { fr: "Quelle est la médiane de la série ordonnée $3, 5, 7, 12, 20$ ?", en: "Find the median of $3, 5, 7, 12, 20$." }, answers: ["7"], hint: { fr: "Valeur centrale (3e sur 5).", en: "Middle value." }, solution: { fr: "$7$.", en: "$7$." } },
            { question: { fr: "Quelle est la médiane de la série ordonnée $2, 6, 10, 14$ ?", en: "Find the median of $2, 6, 10, 14$." }, answers: ["8"], hint: { fr: "Demi-somme des 2 valeurs centrales : $\\frac{6+10}{2}$.", en: "$(6+10)/2$." }, solution: { fr: "$8$.", en: "$8$." } },
            { question: { fr: "Calculer l'étendue de la série $4, 19, 7, 11, 2$.", en: "Compute the range of $4, 19, 7, 11, 2$." }, answers: ["17"], hint: { fr: "$\\max - \\min = 19 - 2$.", en: "$19 - 2$." }, solution: { fr: "$17$.", en: "$17$." } },
            { question: { fr: "Pour la série ordonnée $1, 3, 5, 7, 9, 11, 13, 15$ ($N=8$), que vaut le premier quartile $Q_1$ ?", en: "For $1, 3, 5, 7, 9, 11, 13, 15$ ($N=8$), what is the first quartile $Q_1$?" }, answers: ["3"], hint: { fr: "$\\frac{8}{4} = 2$ : c'est la 2e valeur.", en: "2nd value." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Pour la série $1, 3, 5, 7, 9, 11, 13, 15$, calculer l'écart interquartile $Q_3 - Q_1$.", en: "For $1, 3, 5, 7, 9, 11, 13, 15$, compute the interquartile range $Q_3 - Q_1$." }, answers: ["8"], hint: { fr: "$Q_3$ est la 6e valeur ($11$) et $Q_1 = 3$.", en: "$11 - 3 = 8$." }, solution: { fr: "$8$.", en: "$8$." } },
            { question: { fr: "On ajoute $5$ à toutes les valeurs d'une série de moyenne $11$. Nouvelle moyenne ?", en: "Adding $5$ to every value of a dataset with mean $11$: what is the new mean?" }, answers: ["16"], hint: { fr: "$11 + 5$.", en: "$11 + 5$." }, solution: { fr: "$16$.", en: "$16$." } },
            { question: { fr: "On ajoute $5$ à toutes les valeurs d'une série d'écart-type $3$. Nouvel écart-type ?", en: "Adding $5$ to every value of a dataset with standard deviation $3$: new standard deviation?" }, answers: ["3"], hint: { fr: "Une translation ne modifie pas la dispersion.", en: "Shifting does not change spread." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Calculer la variance de la série $2, 4, 6$ (fraction).", en: "Compute the variance of $2, 4, 6$ (fraction)." }, answers: ["8/3"], hint: { fr: "$\\bar{x}=4$, $V = \\frac{4 + 0 + 4}{3}$.", en: "$(4+0+4)/3$." }, solution: { fr: "$8/3$.", en: "$8/3$." } },
            { question: { fr: "Pour un échantillon de taille $n = 100$, que vaut la marge $\\frac{1}{\\sqrt{n}}$ ?", en: "For sample size $n=100$, compute $\\frac{1}{\\sqrt{n}}$." }, answers: ["0.1", "0,1", "1/10"], hint: { fr: "$\\frac{1}{10}$.", en: "$1/10$." }, solution: { fr: "$0{,}1$.", en: "$0.1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Moyenne pondérée : valeur $10$ (effectif $3$) et valeur $20$ (effectif $2$) ?", en: "Weighted mean of $10$ (weight $3$) and $20$ (weight $2$)?" }, answers: ["14"], hint: { fr: "$\\frac{30+40}{5}$.", en: "$70/5$." }, solution: { fr: "$14$.", en: "$14$." } },
        { question: { fr: "On multiplie par $3$ toutes les valeurs d'une série d'écart-type $4$. Nouvel écart-type ?", en: "Multiplying every value by $3$ when $s=4$: new standard deviation?" }, answers: ["12"], hint: { fr: "$3 \\times 4$.", en: "$12$." }, solution: { fr: "$12$.", en: "$12$." } },
        { question: { fr: "Variance de la série $1, 3, 5, 7$ ?", en: "Variance of $1, 3, 5, 7$?" }, answers: ["5"], hint: { fr: "$\\bar{x}=4$, $V = \\frac{9+1+1+9}{4}$.", en: "$20/4 = 5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Médiane de la série non triée $12, 4, 9, 15, 7$ ?", en: "Median of the unsorted data $12, 4, 9, 15, 7$?" }, answers: ["9"], hint: { fr: "Trier : $4, 7, 9, 12, 15$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
        { question: { fr: "Pour $n = 400$, calculer $\\frac{1}{\\sqrt{n}}$.", en: "For $n=400$, compute $\\frac{1}{\\sqrt{n}}$." }, answers: ["0.05", "0,05", "1/20"], hint: { fr: "$\\frac{1}{20}$.", en: "$0.05$." }, solution: { fr: "$0{,}05$.", en: "$0.05$." } }
      ]
    }
  },
  {
    yearId: "premiere",
    themeId: "1ere-probability",
    chapter: {
      id: "1ere-variables-aleatoires",
      title: { fr: "Variables aléatoires réelles, espérance et variance", en: "Discrete Random Variables, Mean & Variance" },
      subtitle: { fr: "Loi de probabilité, espérance $E(X)$, variance $V(X)$, König-Huygens et transformations affines", en: "Probability distribution, expectation $E(X)$, variance $V(X)$ & affine scaling" },
      sections: [
        {
          title: { fr: "1. Loi d'une variable aléatoire, espérance et variance", en: "1. Distribution, Expectation & Variance" },
          content: {
            fr: "**Loi de probabilité d'une variable aléatoire $X$ :**\nUne variable aléatoire discrète $X$ associe un réel $x_i$ à chaque issue d'une expérience aléatoire. Sa **loi** est la liste des probabilités $p_i = P(X = x_i)$, vérifiant $\\sum_{i=1}^k p_i = 1$.\n\n**Espérance, variance et écart-type :**\n- **Espérance** (valeur moyenne théorique) : $E(X) = \\sum_{i=1}^k x_i p_i$. Un jeu est **équitable** lorsque $E(X) = 0$.\n- **Variance** : $V(X) = \\sum_{i=1}^k p_i (x_i - E(X))^2 = E(X^2) - (E(X))^2$ (formule de **König-Huygens**).\n- **Écart-type** : $\\sigma(X) = \\sqrt{V(X)}$.\n\n**Transformations affines ($a, b \\in \\mathbb{R}$) :**\n$$E(aX + b) = a E(X) + b \\quad ; \\quad V(aX + b) = a^2 V(X) \\quad ; \\quad \\sigma(aX + b) = |a|\\sigma(X)$$",
            en: "**Distribution of a discrete random variable $X$:**\nValues $x_i$ with probabilities $p_i = P(X=x_i)$ summing to $1$.\n- **Expectation:** $E(X) = \\sum x_i p_i$ (fair game $\\iff E(X)=0$).\n- **Variance:** $V(X) = \\sum p_i(x_i - E(X))^2 = E(X^2) - E(X)^2$, and $\\sigma(X) = \\sqrt{V(X)}$.\n- **Affine laws:** $E(aX+b)=aE(X)+b$, $V(aX+b)=a^2V(X)$, $\\sigma(aX+b)=|a|\\sigma(X)$."
          },
          tip: {
            fr: "Attention au carré sur $a$ dans la variance : $V(-3X + 10) = (-3)^2 V(X) = 9 V(X)$, jamais $-3 V(X)$ ! Une variance est toujours $\\ge 0$.",
            en: "Never forget the square in variance: $V(-3X+10) = (-3)^2 V(X) = 9V(X) \\ge 0$!"
          },
          formula: "$$E(X) = \\sum x_i p_i \\; ; \\; V(X) = E(X^2) - (E(X))^2 \\; ; \\; V(aX+b) = a^2 V(X)$$",
          example: {
            problem: { fr: "Soit $X$ prenant les valeurs $-2$ ($p=0{,}5$), $1$ ($p=0{,}3$) et $5$ ($p=0{,}2$). Calculer $E(X)$ et $V(X)$.", en: "Let $X$ take values $-2$ ($p=0.5$), $1$ ($p=0.3$), and $5$ ($p=0.2$). Compute $E(X)$ and $V(X)$." },
            steps: [
              { title: { fr: "Calculer l'espérance $E(X)$", en: "Compute $E(X)$" }, detail: { fr: "$E(X) = (-2)(0{,}5) + 1(0{,}3) + 5(0{,}2) = -1 + 0{,}3 + 1 = 0{,}3$.", en: "$E(X) = -1 + 0.3 + 1 = 0.3$." } },
              { title: { fr: "Calculer $E(X^2)$", en: "Compute $E(X^2)$" }, detail: { fr: "$E(X^2) = (-2)^2(0{,}5) + 1^2(0{,}3) + 5^2(0{,}2) = 2 + 0{,}3 + 5 = 7{,}3$.", en: "$E(X^2) = 2 + 0.3 + 5 = 7.3$." } },
              { title: { fr: "Appliquer König-Huygens", en: "Apply König-Huygens" }, detail: { fr: "$V(X) = E(X^2) - (E(X))^2 = 7{,}3 - 0{,}09 = 7{,}21$.", en: "$V(X) = 7.3 - 0.09 = 7.21$." } }
            ],
            conclusion: { fr: "$E(X) = 0{,}3$ et $V(X) = 7{,}21$.", en: "$E(X) = 0.3$ and $V(X) = 7.21$." }
          },
          exercises: [
            { question: { fr: "$X$ prend les valeurs $0, 1, 2$ avec probabilités $0{,}2$, $0{,}5$ et $p$. Que vaut $p$ ?", en: "$X$ takes $0, 1, 2$ with probabilities $0.2, 0.5, p$. Find $p$." }, answers: ["0.3", "0,3"], hint: { fr: "$0{,}2 + 0{,}5 + p = 1$.", en: "Sum equals $1$." }, solution: { fr: "$0{,}3$.", en: "$0.3$." } },
            { question: { fr: "$X$ vaut $0$ (proba $0{,}4$) ou $5$ (proba $0{,}6$). Calculer $E(X)$.", en: "$X$ equals $0$ ($p=0.4$) or $5$ ($p=0.6$). Compute $E(X)$." }, answers: ["3"], hint: { fr: "$0 \\times 0{,}4 + 5 \\times 0{,}6$.", en: "$5 \\times 0.6$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Un jeu rapporte $6$ euros (proba $1/3$) ou fait perdre $3$ euros (proba $2/3$). Espérance de gain ?", en: "A game wins $6$ euros ($p=1/3$) or loses $3$ euros ($p=2/3$). Expected gain?" }, answers: ["0"], hint: { fr: "$6/3 - 6/3$.", en: "$2 - 2 = 0$." }, solution: { fr: "$0$ (jeu équitable).", en: "$0$ (fair game)." } },
            { question: { fr: "$X$ suit la loi uniforme sur $\\{1, 2, 3, 4, 5\\}$. Calculer $E(X)$.", en: "$X$ is uniform on $\\{1, 2, 3, 4, 5\\}$. Compute $E(X)$." }, answers: ["3"], hint: { fr: "$\\frac{1+2+3+4+5}{5}$.", en: "$15/5 = 3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Si $E(X) = 4$, calculer $E(3X - 2)$.", en: "If $E(X) = 4$, compute $E(3X - 2)$." }, answers: ["10"], hint: { fr: "$3 \\times 4 - 2$.", en: "$12 - 2$." }, solution: { fr: "$10$.", en: "$10$." } },
            { question: { fr: "Si $V(X) = 5$, calculer $V(2X + 7)$.", en: "If $V(X) = 5$, compute $V(2X + 7)$." }, answers: ["20"], hint: { fr: "$2^2 \\times 5$.", en: "$4 \\times 5$." }, solution: { fr: "$20$.", en: "$20$." } },
            { question: { fr: "Si $\\sigma(X) = 3$, calculer $\\sigma(-4X + 1)$.", en: "If $\\sigma(X) = 3$, compute $\\sigma(-4X + 1)$." }, answers: ["12"], hint: { fr: "$|-4| \\times 3$.", en: "$4 \\times 3$." }, solution: { fr: "$12$.", en: "$12$." } },
            { question: { fr: "Si $E(X) = 2$ et $E(X^2) = 13$, calculer $V(X)$.", en: "If $E(X) = 2$ and $E(X^2) = 13$, compute $V(X)$." }, answers: ["9"], hint: { fr: "$13 - 2^2$.", en: "$13 - 4$." }, solution: { fr: "$9$.", en: "$9$." } },
            { question: { fr: "Si $V(X) = 9$, que vaut l'écart-type $\\sigma(X)$ ?", en: "If $V(X) = 9$, find $\\sigma(X)$." }, answers: ["3"], hint: { fr: "$\\sqrt{9}$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "$X$ vaut $0$ (proba $0{,}5$) ou $2$ (proba $0{,}5$). Calculer $V(X)$.", en: "$X$ equals $0$ ($p=0.5$) or $2$ ($p=0.5$). Compute $V(X)$." }, answers: ["1"], hint: { fr: "$E(X)=1$, $E(X^2)=2$, $V(X)=2-1$.", en: "$2 - 1 = 1$." }, solution: { fr: "$1$.", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "$X$ vaut $-1$ ($p=0{,}4$) ou $4$ ($p=0{,}6$). Calculer $E(X)$.", en: "$X$ takes $-1$ ($p=0.4$) or $4$ ($p=0.6$). Compute $E(X)$." }, answers: ["2"], hint: { fr: "$-0{,}4 + 2{,}4$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "Si $E(X) = 5$ et $E(X^2) = 29$, calculer $\\sigma(X)$.", en: "If $E(X) = 5$ and $E(X^2) = 29$, compute $\\sigma(X)$." }, answers: ["2"], hint: { fr: "$V(X) = 29 - 25 = 4$.", en: "$\\sqrt{4} = 2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "Si $V(X) = 3$, calculer $V(-3X + 5)$.", en: "If $V(X) = 3$, compute $V(-3X + 5)$." }, answers: ["27"], hint: { fr: "$(-3)^2 \\times 3$.", en: "$27$." }, solution: { fr: "$27$.", en: "$27$." } },
        { question: { fr: "$X$ suit une loi de Bernoulli de paramètre $p = 0{,}2$ ($V(X)=p(1-p)$). Calculer $V(X)$.", en: "$X \\sim \\text{Bernoulli}(0.2)$. Compute $V(X) = p(1-p)$." }, answers: ["0.16", "0,16", "4/25"], hint: { fr: "$0{,}2 \\times 0{,}8$.", en: "$0.16$." }, solution: { fr: "$0{,}16$.", en: "$0.16$." } },
        { question: { fr: "Si $E(X) = -2$, calculer $E(5 - 2X)$.", en: "If $E(X) = -2$, compute $E(5 - 2X)$." }, answers: ["9"], hint: { fr: "$5 - 2(-2)$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } }
      ]
    }
  },
  {
    yearId: "terminale",
    themeId: "term-analysis",
    chapter: {
      id: "term-continuite-trigo",
      title: { fr: "Continuité, TVI et fonctions trigonométriques", en: "Continuity, IVT & Trigonometric Functions" },
      subtitle: { fr: "Théorème des valeurs intermédiaires, suites $u_{n+1}=f(u_n)$, dérivées de $\\cos$ et $\\sin$", en: "Intermediate Value Theorem, fixed-point limits & trig derivatives" },
      sections: [
        {
          title: { fr: "1. Continuité, corollaire du TVI et trigonométrie", en: "1. Continuity, IVT Corollary & Trigonometry" },
          content: {
            fr: "**Continuité et Théorème des Valeurs Intermédiaires (TVI) :**\n$f$ est **continue** en $a$ si $\\lim_{x\\to a} f(x) = f(a)$. Toute fonction dérivable sur $I$ y est continue.\n- **Corollaire du TVI (théorème de la bijection)** : si $f$ est **continue** et **strictement monotone** sur $[a, b]$, alors pour tout réel $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x) = k$ admet une **unique solution** dans $[a, b]$.\n- **Théorème du point fixe** : si $u_{n+1} = f(u_n)$ converge vers $\\ell$ et $f$ est continue en $\\ell$, alors **$f(\\ell) = \\ell$**.\n\n**Fonctions trigonométriques $\\cos$ et $\\sin$ :**\n- Périodiques de période $2\\pi$ ; $\\cos$ est paire, $\\sin$ est impaire ; $|\\cos x| \\le 1$, $|\\sin x| \\le 1$.\n- Dérivées : $(\\cos x)' = -\\sin x$, $(\\sin x)' = \\cos x$, et par composition :\n$$(\\cos(ax+b))' = -a\\sin(ax+b) \\quad ; \\quad (\\sin(ax+b))' = a\\cos(ax+b)$$",
            en: "**Continuity & IVT:**\n$f$ is continuous at $a$ iff $\\lim_{x\\to a} f(x) = f(a)$. If $f$ is continuous and strictly monotone on $[a,b]$, $f(x)=k$ has a unique solution for every $k$ between $f(a)$ and $f(b)$. If $u_{n+1}=f(u_n) \\to \\ell$ with $f$ continuous at $\\ell$, then $f(\\ell)=\\ell$.\n\n**Trig derivatives:** $(\\cos(ax+b))' = -a\\sin(ax+b)$ and $(\\sin(ax+b))' = a\\cos(ax+b)$."
          },
          tip: {
            fr: "Pour rédiger le corollaire du TVI au Bac, cite systématiquement les 3 hypothèses : (1) **$f$ continue**, (2) **$f$ strictement monotone**, (3) **$k$ compris entre les bornes** !",
            en: "When applying the IVT uniqueness theorem, always state all 3 hypotheses: continuity, strict monotonicity, and $k$ between the endpoint values!"
          },
          formula: "$$(\\cos u)' = -u'\\sin u \\; ; \\; (\\sin u)' = u'\\cos u \\; ; \\; \\lim_{x\\to 0}\\frac{\\sin x}{x} = 1$$",
          example: {
            problem: { fr: "Montrer que l'équation $x^3 + x - 3 = 0$ admet une unique solution $\\alpha$ sur $[1, 2]$.", en: "Show that $x^3 + x - 3 = 0$ has a unique solution $\\alpha \\in [1, 2]$." },
            steps: [
              { title: { fr: "Continuité et stricte monotonie", en: "Continuity & monotonicity" }, detail: { fr: "Soit $f(x) = x^3 + x - 3$. Fonction polynomiale donc continue et dérivable sur $[1, 2]$, avec $f'(x) = 3x^2 + 1 > 0$ : $f$ est strictement croissante.", en: "$f(x) = x^3+x-3$ is continuous and $f'(x) = 3x^2+1 > 0$, so strictly increasing." } },
              { title: { fr: "Calculer les valeurs aux bornes", en: "Evaluate at endpoints" }, detail: { fr: "$f(1) = 1 + 1 - 3 = -1 < 0$ et $f(2) = 8 + 2 - 3 = 7 > 0$.", en: "$f(1) = -1 < 0 < 7 = f(2)$." } },
              { title: { fr: "Appliquer le corollaire du TVI", en: "Apply IVT" }, detail: { fr: "$0 \\in [-1, 7]$ : par le corollaire du TVI, $f(x) = 0$ admet une unique solution $\\alpha \\in ]1, 2[$.", en: "Since $0 \\in [-1, 7]$, there is a unique root $\\alpha \\in (1, 2)$." } }
            ],
            conclusion: { fr: "L'équation $x^3 + x - 3 = 0$ possède une unique solution $\\alpha \\in ]1, 2[$.", en: "There is a unique root $\\alpha \\in (1, 2)$." }
          },
          exercises: [
            { question: { fr: "Pour $f(x) = x^3 + 2x - 1$, calculer $f(0)$.", en: "For $f(x) = x^3 + 2x - 1$, compute $f(0)$." }, answers: ["-1"], hint: { fr: "$0 + 0 - 1$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } },
            { question: { fr: "Pour $f(x) = x^3 + 2x - 1$, calculer $f(1)$.", en: "For $f(x) = x^3 + 2x - 1$, compute $f(1)$." }, answers: ["2"], hint: { fr: "$1 + 2 - 1$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "La suite $u_{n+1} = \\frac{1}{2}u_n + 3$ converge vers $\\ell$. Calculer $\\ell$.", en: "The sequence $u_{n+1} = \\frac{1}{2}u_n + 3$ converges to $\\ell$. Find $\\ell$." }, answers: ["6"], hint: { fr: "Résoudre $\\ell = \\frac{1}{2}\\ell + 3$.", en: "$\\ell/2 = 3$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Calculer $f'(0)$ pour $f(x) = \\sin(3x)$.", en: "Compute $f'(0)$ for $f(x) = \\sin(3x)$." }, answers: ["3"], hint: { fr: "$f'(x) = 3\\cos(3x)$.", en: "$3\\cos(0)$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Calculer $g'(\\frac{\\pi}{2})$ pour $g(x) = \\cos(x)$.", en: "Compute $g'(\\frac{\\pi}{2})$ for $g(x) = \\cos(x)$." }, answers: ["-1"], hint: { fr: "$-\\sin(\\pi/2)$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } },
            { question: { fr: "Calculer $h'(0)$ pour $h(x) = \\cos(4x) + 2\\sin(5x)$.", en: "Compute $h'(0)$ for $h(x) = \\cos(4x) + 2\\sin(5x)$." }, answers: ["10"], hint: { fr: "$-4\\sin(0) + 10\\cos(0)$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } },
            { question: { fr: "Quelle est la période positive minimale de $x \\mapsto \\sin(2x)$ ? (écrire `pi`)", en: "Smallest positive period of $\\sin(2x)$? (type `pi`)" }, answers: ["pi", "π"], hint: { fr: "$\\frac{2\\pi}{2} = \\pi$.", en: "$2\\pi / 2$." }, solution: { fr: "$\\pi$.", en: "$\\pi$." } },
            { question: { fr: "Combien de solutions possède $\\cos(x) = \\frac{1}{2}$ sur $[0, 2\\pi[$ ?", en: "How many solutions does $\\cos(x) = \\frac{1}{2}$ have on $[0, 2\\pi)$?" }, answers: ["2"], hint: { fr: "$\\frac{\\pi}{3}$ et $\\frac{5\\pi}{3}$.", en: "$\\pi/3$ and $5\\pi/3$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Calculer $\\lim_{x \\to 0} \\frac{\\sin(x)}{x}$.", en: "Compute $\\lim_{x \\to 0} \\frac{\\sin(x)}{x}$." }, answers: ["1"], hint: { fr: "Taux d'accroissement de $\\sin$ en $0$, égal à $\\sin'(0) = \\cos(0)$.", en: "$\\cos(0) = 1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Calculer $\\lim_{x \\to 0} \\frac{\\cos(x) - 1}{x}$.", en: "Compute $\\lim_{x \\to 0} \\frac{\\cos(x) - 1}{x}$." }, answers: ["0"], hint: { fr: "Nombre dérivé de $\\cos$ en $0$ : $-\\sin(0)$.", en: "$-\\sin(0) = 0$." }, solution: { fr: "$0$.", en: "$0$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "La suite $u_{n+1} = \\sqrt{u_n + 6}$ ($u_0=1$) converge vers $\\ell \\ge 0$. Trouver $\\ell$.", en: "$u_{n+1} = \\sqrt{u_n + 6}$ ($u_0=1$) converges to $\\ell \\ge 0$. Find $\\ell$." }, answers: ["3"], hint: { fr: "$\\ell^2 = \\ell + 6$.", en: "$\\ell = 3$." }, solution: { fr: "$3$.", en: "$3$." } },
        { question: { fr: "Calculer $f'(\\pi)$ pour $f(x) = \\sin(2x)$.", en: "Compute $f'(\\pi)$ for $f(x) = \\sin(2x)$." }, answers: ["2"], hint: { fr: "$2\\cos(2\\pi)$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "Calculer $g'(\\frac{\\pi}{6})$ pour $g(x) = 2\\cos(x)$.", en: "Compute $g'(\\frac{\\pi}{6})$ for $g(x) = 2\\cos(x)$." }, answers: ["-1"], hint: { fr: "$-2\\sin(\\pi/6) = -2(1/2)$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } },
        { question: { fr: "Combien de solutions réelles possède l'équation $x^3 + x = 5$ ?", en: "How many real solutions does $x^3 + x = 5$ have?" }, answers: ["1"], hint: { fr: "Continue et strictement croissante de $-\\infty$ à $+\\infty$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Calculer $\\lim_{x \\to 0} \\frac{\\sin(5x)}{x}$.", en: "Compute $\\lim_{x \\to 0} \\frac{\\sin(5x)}{x}$." }, answers: ["5"], hint: { fr: "$5 \\times \\frac{\\sin(5x)}{5x}$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } }
      ]
    }
  },
  {
    yearId: "terminale",
    themeId: "term-analysis",
    chapter: {
      id: "term-convexite",
      title: { fr: "Dérivation composée et convexité", en: "Chain Rule & Convexity" },
      subtitle: { fr: "Dérivée de $v \\circ u$, dérivée seconde $f''$, tangentes, cordes et points d'inflexion", en: "Chain rule $(v\\circ u)'$, second derivative $f''$, tangents & inflection points" },
      sections: [
        {
          title: { fr: "1. Dérivation composée et caractérisations de la convexité", en: "1. Chain Rule & Convexity Criteria" },
          content: {
            fr: "**Dérivée d'une fonction composée :**\n$$(v \\circ u)'(x) = u'(x) \\times v'(u(x))$$\nFormules incontournables : $(u^n)' = n u' u^{n-1}$, $(e^u)' = u' e^u$, $(\\ln u)' = \\frac{u'}{u}$, $(\\sqrt{u})' = \\frac{u'}{2\\sqrt{u}}$.\n\n**Convexité et concavité :**\nUne fonction $f$ deux fois dérivable sur un intervalle $I$ est :\n- **Convexe** sur $I$ $\\iff f'$ est croissante sur $I \\iff f''(x) \\ge 0$ sur $I$ (sa courbe est **au-dessus** de toutes ses tangentes et **en dessous** de ses cordes).\n- **Concave** sur $I$ $\\iff f'$ est décroissante sur $I \\iff f''(x) \\le 0$ sur $I$ (courbe en dessous de ses tangentes).\n\n**Point d'inflexion :**\nLe point $A(a, f(a))$ est un **point d'inflexion** lorsque $f''$ **s'annule en changeant de signe** en $a$ (la courbe traverse alors sa tangente).",
            en: "**Chain Rule:** $(v\\circ u)' = u' \\cdot (v'\\circ u)$, giving $(u^n)' = n u' u^{n-1}$, $(e^u)' = u' e^u$, $(\\ln u)' = u'/u$.\n\n**Convexity:** For twice-differentiable $f$ on $I$, $f$ is **convex** iff $f'' \\ge 0$ (graph lies above its tangents) and **concave** iff $f'' \\le 0$. An **inflection point** occurs at $a$ where $f''$ changes sign."
          },
          tip: {
            fr: "Attention : $f''(a) = 0$ ne suffit PAS pour avoir un point d'inflexion (ex : $f(x) = x^4$ en $0$, $f''(x)=12x^2 \\ge 0$). Il faut impérativement un **changement de signe** de $f''$ !",
            en: "$f''(a) = 0$ alone is NOT enough for an inflection point (e.g. $x^4$ at $0$): $f''$ must **change sign**!"
          },
          formula: "$$(v \\circ u)' = u' \\cdot (v' \\circ u) \\quad ; \\quad f \\text{ convexe} \\iff f'' \\ge 0$$",
          example: {
            problem: { fr: "Étudier la convexité de $f(x) = x^3 - 3x^2 + 2$ sur $\\mathbb{R}$ et déterminer son point d'inflexion.", en: "Determine the convexity and inflection point of $f(x) = x^3 - 3x^2 + 2$." },
            steps: [
              { title: { fr: "Calculer $f'$ et $f''$", en: "Compute $f'$ and $f''$" }, detail: { fr: "$f'(x) = 3x^2 - 6x$, puis $f''(x) = 6x - 6 = 6(x - 1)$.", en: "$f'(x) = 3x^2 - 6x$ and $f''(x) = 6(x - 1)$." } },
              { title: { fr: "Étudier le signe de $f''$", en: "Study the sign of $f''$" }, detail: { fr: "$f''(x) \\le 0$ sur $]-\\infty, 1]$ et $f''(x) \\ge 0$ sur $[1, +\\infty[$ : changement de signe en $x = 1$.", en: "$f'' \\le 0$ on $(-\\infty, 1]$ and $f'' \\ge 0$ on $[1, +\\infty)$." } },
              { title: { fr: "Calculer l'ordonnée du point d'inflexion", en: "Find the inflection point coordinates" }, detail: { fr: "$f(1) = 1 - 3 + 2 = 0$.", en: "$f(1) = 0$." } }
            ],
            conclusion: { fr: "$f$ est concave sur $]-\\infty, 1]$, convexe sur $[1, +\\infty[$, avec point d'inflexion en $I(1, 0)$.", en: "Concave on $(-\\infty, 1]$, convex on $[1, +\\infty)$, inflection point at $(1, 0)$." }
          },
          exercises: [
            { question: { fr: "Pour $f(x) = (2x + 1)^3$, calculer $f'(0)$.", en: "For $f(x) = (2x + 1)^3$, compute $f'(0)$." }, answers: ["6"], hint: { fr: "$f'(x) = 3 \\times 2 (2x+1)^2$.", en: "$6(1)^2 = 6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Pour $f(x) = e^{3x - 3}$, calculer $f'(1)$.", en: "For $f(x) = e^{3x - 3}$, compute $f'(1)$." }, answers: ["3"], hint: { fr: "$f'(x) = 3e^{3x-3}$.", en: "$3e^0 = 3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Pour $f(x) = \\ln(x^2 + 1)$, calculer $f'(1)$.", en: "For $f(x) = \\ln(x^2 + 1)$, compute $f'(1)$." }, answers: ["1"], hint: { fr: "$f'(x) = \\frac{2x}{x^2+1}$.", en: "$2/2 = 1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Pour $f(x) = \\sqrt{4x + 5}$, calculer $f'(1)$ (fraction).", en: "For $f(x) = \\sqrt{4x + 5}$, compute $f'(1)$ (fraction)." }, answers: ["2/3"], hint: { fr: "$\\frac{4}{2\\sqrt{9}} = \\frac{4}{6}$.", en: "$2/3$." }, solution: { fr: "$2/3$.", en: "$2/3$." } },
            { question: { fr: "Quelle est l'abscisse du point d'inflexion de $f(x) = x^3 - 6x^2 + 5$ ?", en: "Find the $x$-coordinate of the inflection point of $f(x) = x^3 - 6x^2 + 5$." }, answers: ["2"], hint: { fr: "$f''(x) = 6x - 12 = 0$.", en: "$x = 2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Calculer $f''(2)$ pour $f(x) = x^4 - 3x^2$.", en: "Compute $f''(2)$ for $f(x) = x^4 - 3x^2$." }, answers: ["42"], hint: { fr: "$f''(x) = 12x^2 - 6$.", en: "$12(4) - 6 = 42$." }, solution: { fr: "$42$.", en: "$42$." } },
            { question: { fr: "Abscisse du point d'inflexion de $f(x) = (x - 2)e^x$ ?", en: "Inflection point $x$-coordinate of $f(x) = (x - 2)e^x$?" }, answers: ["0"], hint: { fr: "$f'(x) = (x-1)e^x$, $f''(x) = x e^x$.", en: "$x = 0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Sur $\\mathbb{R}$, la fonction exponentielle $e^x$ est-elle `convexe` ou `concave` ?", en: "On $\\mathbb{R}$, is $e^x$ `convex` or `concave`?" }, answers: ["convexe", "convex"], hint: { fr: "$(e^x)'' = e^x > 0$.", en: "$f'' > 0$." }, solution: { fr: "Convexe.", en: "Convex." } },
            { question: { fr: "Sur $]0, +\\infty[$, la fonction $\\ln(x)$ est-elle `convexe` ou `concave` ?", en: "On $(0, +\\infty)$, is $\\ln(x)$ `convex` or `concave`?" }, answers: ["concave"], hint: { fr: "$(\\ln x)'' = -\\frac{1}{x^2} < 0$.", en: "$f'' < 0$." }, solution: { fr: "Concave.", en: "Concave." } },
            { question: { fr: "Par convexité de $e^x$, on a $e^x \\ge ax + b$ (tangente en $0$). Que vaut $a + b$ ?", en: "By convexity of $e^x$, $e^x \\ge ax + b$ (tangent at $0$). Compute $a + b$." }, answers: ["2"], hint: { fr: "$e^x \\ge x + 1$, donc $a=1, b=1$.", en: "$1 + 1 = 2$." }, solution: { fr: "$2$.", en: "$2$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Pour $f(x) = e^{x^2 + 4x}$, calculer $f'(0)$.", en: "For $f(x) = e^{x^2 + 4x}$, compute $f'(0)$." }, answers: ["4"], hint: { fr: "$(2x+4)e^{x^2+4x}$ en $0$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
        { question: { fr: "Abscisse du point d'inflexion de $f(x) = x^3 + 9x^2 - 1$ ?", en: "Inflection point $x$-coordinate of $x^3 + 9x^2 - 1$?" }, answers: ["-3"], hint: { fr: "$6x + 18 = 0$.", en: "$-3$." }, solution: { fr: "$-3$.", en: "$-3$." } },
        { question: { fr: "Calculer $f''(1)$ pour $f(x) = \\ln(x)$.", en: "Compute $f''(1)$ for $f(x) = \\ln(x)$." }, answers: ["-1"], hint: { fr: "$-1/x^2$ en $1$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } },
        { question: { fr: "Pour $f(x) = (x^2 - 3)^4$, calculer $f'(2)$.", en: "For $f(x) = (x^2 - 3)^4$, compute $f'(2)$." }, answers: ["16"], hint: { fr: "$4(2x)(x^2-3)^3$ en $2$.", en: "$4 \\times 4 \\times 1 = 16$." }, solution: { fr: "$16$.", en: "$16$." } },
        { question: { fr: "Abscisse du point d'inflexion de $f(x) = (x + 3)e^{-x}$ ?", en: "Inflection point $x$-coordinate of $f(x) = (x + 3)e^{-x}$?" }, answers: ["-1"], hint: { fr: "$f'(x)=(-x-2)e^{-x}$, $f''(x)=(x+1)e^{-x}$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } }
      ]
    }
  },
  {
    yearId: "terminale",
    themeId: "term-analysis",
    chapter: {
      id: "term-equa-diff",
      title: { fr: "Primitives et équations différentielles $y' = ay + b$", en: "Antiderivatives & Differential Equations $y'=ay+b$" },
      subtitle: { fr: "Calcul de primitives composées, solution homogène, solution particulière et condition initiale", en: "Composite antiderivatives, homogeneous & particular solutions, initial values" },
      sections: [
        {
          title: { fr: "1. Primitives usuelles et résolution de $y' = ay + b$", en: "1. Antiderivatives & Solving $y' = ay + b$" },
          content: {
            fr: "**Primitives d'une fonction continue :**\n$F$ est une **primitive** de $f$ sur $I$ si $F' = f$. Deux primitives diffèrent d'une constante : $G(x) = F(x) + C$.\nPrimitives composées clés : $u' e^u \\mapsto e^u$, $\\frac{u'}{u} \\mapsto \\ln(u)$ ($u > 0$), $u' u^n \\mapsto \\frac{u^{n+1}}{n+1}$ ($n \\neq -1$).\n\n**Équations différentielles linéaires du 1er ordre :**\n- **Homogène $y' = ay$** ($a \\in \\mathbb{R}$) : les solutions sur $\\mathbb{R}$ sont $y(x) = C e^{ax}$ ($C \\in \\mathbb{R}$).\n- **Avec second membre constant $y' = ay + b$** ($a \\neq 0$) : la solution constante particulière vaut $y_P = -\\frac{b}{a}$, et les solutions générales sont :\n$$y(x) = C e^{ax} - \\frac{b}{a} \\qquad (C \\in \\mathbb{R})$$\n- **Condition initiale** : imposer $y(x_0) = y_0$ détermine une **unique** valeur de $C$.",
            en: "**Antiderivatives:** $F' = f$, unique up to $+C$. Key patterns: $u' e^u \\mapsto e^u$, $u'/u \\mapsto \\ln u$, $u' u^n \\mapsto \\frac{u^{n+1}}{n+1}$.\n\n**First-order linear ODEs:**\n- $y' = ay \\implies y(x) = C e^{ax}$.\n- $y' = ay + b$ ($a \\neq 0$) $\\implies y(x) = C e^{ax} - \\frac{b}{a}$.\nAn initial condition $y(x_0) = y_0$ fixes $C$ uniquely."
          },
          tip: {
            fr: "Pour ne JAMAIS te tromper de signe sur la solution particulière constante de $y' = ay + b$, pose simplement $y' = 0$ et résous $0 = a y_P + b$ !",
            en: "Never misremember the sign of $-b/a$: simply set $y' = 0$ and solve $0 = a y_P + b$!"
          },
          formula: "$$y' = ay + b \\; (a \\neq 0) \\iff y(x) = C e^{ax} - \\frac{b}{a} \\quad (C \\in \\mathbb{R})$$",
          example: {
            problem: { fr: "Résoudre l'équation différentielle $y' = 2y - 6$ avec la condition initiale $y(0) = 5$.", en: "Solve $y' = 2y - 6$ with initial condition $y(0) = 5$." },
            steps: [
              { title: { fr: "Trouver la solution particulière constante", en: "Find the constant particular solution" }, detail: { fr: "On pose $y' = 0 \\implies 2y_P - 6 = 0 \\implies y_P = 3$.", en: "$2y_P - 6 = 0 \\implies y_P = 3$." } },
              { title: { fr: "Écrire la solution générale", en: "Write the general solution" }, detail: { fr: "$y(x) = C e^{2x} + 3$ où $C \\in \\mathbb{R}$.", en: "$y(x) = C e^{2x} + 3$." } },
              { title: { fr: "Déterminer $C$ avec $y(0) = 5$", en: "Find $C$ from $y(0) = 5$" }, detail: { fr: "$y(0) = C e^0 + 3 = C + 3 = 5 \\implies C = 2$.", en: "$C + 3 = 5 \\implies C = 2$." } }
            ],
            conclusion: { fr: "L'unique solution est $y(x) = 2e^{2x} + 3$.", en: "The unique solution is $y(x) = 2e^{2x} + 3$." }
          },
          exercises: [
            { question: { fr: "Quelle est la solution constante particulière de $y' = 3y - 12$ ?", en: "Find the constant particular solution of $y' = 3y - 12$." }, answers: ["4"], hint: { fr: "$3y_P - 12 = 0$.", en: "$y_P = 4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Quelle est la solution constante particulière de $y' = -2y + 10$ ?", en: "Find the constant particular solution of $y' = -2y + 10$." }, answers: ["5"], hint: { fr: "$-2y_P + 10 = 0$.", en: "$y_P = 5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Pour $y' = 4y$ avec $y(0) = 7$, que vaut $C$ dans $y(x) = C e^{4x}$ ?", en: "For $y' = 4y$ with $y(0) = 7$, find $C$ in $y(x) = Ce^{4x}$." }, answers: ["7"], hint: { fr: "$y(0) = C$.", en: "$C = 7$." }, solution: { fr: "$7$.", en: "$7$." } },
            { question: { fr: "Pour $y' = 2y - 6$ avec $y(0) = 8$, la solution est $C e^{2x} + 3$. Que vaut $C$ ?", en: "For $y' = 2y - 6$ with $y(0) = 8$, $y(x) = Ce^{2x} + 3$. Find $C$." }, answers: ["5"], hint: { fr: "$C + 3 = 8$.", en: "$C = 5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Pour toute solution de $y' = -3y + 15$, calculer $\\lim_{x \\to +\\infty} y(x)$.", en: "For any solution of $y' = -3y + 15$, compute $\\lim_{x \\to +\\infty} y(x)$." }, answers: ["5"], hint: { fr: "$y(x) = Ce^{-3x} + 5$ et $e^{-3x} \\to 0$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Soit $F$ la primitive de $f(x) = 3x^2 + 2$ telle que $F(0) = 1$. Calculer $F(2)$.", en: "Let $F$ be the antiderivative of $3x^2 + 2$ with $F(0) = 1$. Compute $F(2)$." }, answers: ["13"], hint: { fr: "$F(x) = x^3 + 2x + 1$.", en: "$8 + 4 + 1 = 13$." }, solution: { fr: "$13$.", en: "$13$." } },
            { question: { fr: "Soit $F$ la primitive de $f(x) = 4e^{2x}$ telle que $F(0) = 5$. Que vaut la constante $C$ dans $F(x) = 2e^{2x} + C$ ?", en: "For $F' = 4e^{2x}$ and $F(0) = 5$, find $C$ in $F(x) = 2e^{2x} + C$." }, answers: ["3"], hint: { fr: "$2e^0 + C = 5$.", en: "$C = 3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Soit $F(x) = \\ln(x^2 + 1)$ la primitive de $\\frac{2x}{x^2+1}$ nulle en $0$. Calculer $F(\\sqrt{e - 1})$.", en: "For $F(x) = \\ln(x^2 + 1)$, compute $F(\\sqrt{e - 1})$." }, answers: ["1"], hint: { fr: "$\\ln((e-1) + 1) = \\ln(e)$.", en: "$\\ln(e) = 1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Pour $y' + 5y = 20$, quelle est la valeur de la solution constante ?", en: "Find the constant solution of $y' + 5y = 20$." }, answers: ["4"], hint: { fr: "$5y = 20$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "La fonction $y(x) = 3e^{-x} + 2$ vérifie $y' = -y + b$. Que vaut $b$ ?", en: "The function $y(x) = 3e^{-x} + 2$ satisfies $y' = -y + b$. Find $b$." }, answers: ["2"], hint: { fr: "$y' + y = (-3e^{-x}) + (3e^{-x} + 2) = 2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Solution constante de $y' = -4y + 28$ ?", en: "Constant solution of $y' = -4y + 28$?" }, answers: ["7"], hint: { fr: "$4y = 28$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
        { question: { fr: "Pour $y' = -y + 6$ avec $y(0) = 10$, la solution est $Ce^{-x} + 6$. Que vaut $C$ ?", en: "For $y' = -y + 6$, $y(0) = 10$, find $C$ in $Ce^{-x} + 6$." }, answers: ["4"], hint: { fr: "$C + 6 = 10$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
        { question: { fr: "Primitive $F$ de $6x^2 - 4x$ telle que $F(1) = 5$. Calculer $F(0)$.", en: "Antiderivative $F$ of $6x^2 - 4x$ with $F(1) = 5$. Compute $F(0)$." }, answers: ["5"], hint: { fr: "$F(x) = 2x^3 - 2x^2 + C$, $F(1) = C = 5$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Pour $y' = -0{,}5y + 4$, calculer $\\lim_{x \\to +\\infty} y(x)$.", en: "For $y' = -0.5y + 4$, compute $\\lim_{x \\to +\\infty} y(x)$." }, answers: ["8"], hint: { fr: "$4 / 0{,}5 = 8$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
        { question: { fr: "$y(x) = 2e^{3x} - 1$ vérifie $y' = 3y + b$. Calculer $b$.", en: "$y(x) = 2e^{3x} - 1$ satisfies $y' = 3y + b$. Find $b$." }, answers: ["3"], hint: { fr: "$y' - 3y = 6e^{3x} - (6e^{3x} - 3) = 3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } }
      ]
    }
  },
  {
    yearId: "terminale",
    themeId: "term-probability",
    chapter: {
      id: "term-concentration-lgn",
      title: { fr: "Sommes de variables aléatoires et loi des grands nombres", en: "Sums of Random Variables & Law of Large Numbers" },
      subtitle: { fr: "Linéarité de $E$, variance d'une somme indépendante, Bienaymé-Tchebychev et concentration", en: "Linearity of $E$, independent variance, Chebyshev & concentration inequality" },
      sections: [
        {
          title: { fr: "1. Somme, moyenne empirique, Bienaymé-Tchebychev et LGN", en: "1. Sums, Sample Mean, Chebyshev & LLN" },
          content: {
            fr: "**Sommes de variables aléatoires :**\n- **Espérance (toujours linéaire)** : $E(aX + bY) = aE(X) + bE(Y)$, même si $X$ et $Y$ ne sont pas indépendantes !\n- **Variance (si $X, Y$ sont indépendantes)** : $V(X + Y) = V(X) + V(Y)$ et $V(aX + bY) = a^2 V(X) + b^2 V(Y)$.\n\n**Échantillon i.i.d. $(X_1, \\dots, X_n)$ d'espérance $\\mu$ et de variance $\\sigma^2$ :**\n- Somme $S_n = \\sum_{i=1}^n X_i$ : $E(S_n) = n\\mu$, $V(S_n) = n\\sigma^2$, $\\sigma(S_n) = \\sigma\\sqrt{n}$.\n- Moyenne empirique $M_n = \\frac{S_n}{n}$ : $E(M_n) = \\mu$, $V(M_n) = \\frac{\\sigma^2}{n}$, $\\sigma(M_n) = \\frac{\\sigma}{\\sqrt{n}}$.\n\n**Inégalité de Bienaymé-Tchebychev et Loi des Grands Nombres :**\nPour tout $\\delta > 0$, $P(|X - E(X)| \\ge \\delta) \\le \\frac{V(X)}{\\delta^2}$. Appliquée à $M_n$ (**inégalité de concentration**) :\n$$P(|M_n - \\mu| \\ge \\delta) \\le \\frac{\\sigma^2}{n\\delta^2} \\xrightarrow{n \\to +\\infty} 0$$",
            en: "**Sums of Random Variables:**\nExpectation is always linear: $E(aX+bY) = aE(X)+bE(Y)$. For **independent** $X, Y$, $V(aX+bY) = a^2V(X)+b^2V(Y)$.\n\n**i.i.d. Sample $(X_1,\\dots,X_n)$ with mean $\\mu$, variance $\\sigma^2$:**\n$M_n = \\frac{1}{n}\\sum X_i$ has $E(M_n)=\\mu$ and $V(M_n)=\\frac{\\sigma^2}{n}$.\n**Chebyshev & Concentration (LLN):** $P(|M_n - \\mu| \\ge \\delta) \\le \\frac{\\sigma^2}{n\\delta^2} \\to 0$ as $n \\to \\infty$."
          },
          tip: {
            fr: "Piège classique : pour $X, Y$ indépendantes, $V(X - Y) = V(X) + V(Y)$ (avec un **PLUS** !), car $(-1)^2 = +1$.",
            en: "Classic trap: for independent $X, Y$, $V(X - Y) = V(X) + V(Y)$ (with a **PLUS** sign), because $(-1)^2 = +1$!"
          },
          formula: "$$E(M_n) = \\mu \\; ; \\; V(M_n) = \\frac{\\sigma^2}{n} \\; ; \\; P(|M_n - \\mu| \\ge \\delta) \\le \\frac{\\sigma^2}{n\\delta^2}$$",
          example: {
            problem: { fr: "Soit $(X_1, \\dots, X_{100})$ un échantillon i.i.d. d'espérance $\\mu = 10$ et d'écart-type $\\sigma = 2$. Calculer $V(M_{100})$ et majorer $P(|M_{100} - 10| \\ge 1)$.", en: "Let $(X_1,\\dots,X_{100})$ be i.i.d. with $\\mu = 10$ and $\\sigma = 2$. Compute $V(M_{100})$ and bound $P(|M_{100}-10| \\ge 1)$." },
            steps: [
              { title: { fr: "Calculer la variance de $M_{100}$", en: "Compute $V(M_{100})$" }, detail: { fr: "$V(X_1) = \\sigma^2 = 4$, donc $V(M_{100}) = \\frac{4}{100} = 0{,}04$.", en: "$V(M_{100}) = 4/100 = 0.04$." } },
              { title: { fr: "Appliquer l'inégalité de concentration", en: "Apply the concentration inequality" }, detail: { fr: "Avec $\\delta = 1$ : $P(|M_{100} - 10| \\ge 1) \\le \\frac{V(M_{100})}{1^2} = 0{,}04$.", en: "With $\\delta = 1$, $P(|M_{100}-10| \\ge 1) \\le 0.04 / 1^2 = 0.04$." } }
            ],
            conclusion: { fr: "$V(M_{100}) = 0{,}04$ et $P(|M_{100} - 10| \\ge 1) \\le 0{,}04$ (au moins $96\\%$ de chances d'être à moins de $1$ de $\\mu$).", en: "$V(M_{100}) = 0.04$ and $P(|M_{100}-10| \\ge 1) \\le 0.04$." }
          },
          exercises: [
            { question: { fr: "Si $E(X) = 3$ et $E(Y) = 5$, calculer $E(X + Y)$.", en: "If $E(X) = 3$ and $E(Y) = 5$, compute $E(X + Y)$." }, answers: ["8"], hint: { fr: "$3 + 5$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
            { question: { fr: "Si $X$ et $Y$ sont indépendantes avec $V(X) = 4$ et $V(Y) = 9$, calculer $V(X + Y)$.", en: "If $X, Y$ are independent with $V(X)=4, V(Y)=9$, compute $V(X+Y)$." }, answers: ["13"], hint: { fr: "$4 + 9$.", en: "$13$." }, solution: { fr: "$13$.", en: "$13$." } },
            { question: { fr: "Si $X$ et $Y$ sont indépendantes avec $V(X) = 4$ et $V(Y) = 5$, calculer $V(X - Y)$.", en: "If $X, Y$ are independent with $V(X)=4, V(Y)=5$, compute $V(X-Y)$." }, answers: ["9"], hint: { fr: "$V(X) + (-1)^2 V(Y) = 4 + 5$.", en: "$4 + 5 = 9$." }, solution: { fr: "$9$.", en: "$9$." } },
            { question: { fr: "$(X_1, \\dots, X_{25})$ i.i.d. avec $E(X_1) = 4$. Calculer $E(S_{25})$.", en: "For i.i.d. $(X_1,\\dots,X_{25})$ with $E(X_1)=4$, compute $E(S_{25})$." }, answers: ["100"], hint: { fr: "$25 \\times 4$.", en: "$100$." }, solution: { fr: "$100$.", en: "$100$." } },
            { question: { fr: "Pour $(X_1, \\dots, X_{25})$ i.i.d. avec $V(X_1) = 9$, calculer $\\sigma(S_{25})$.", en: "For i.i.d. $(X_1,\\dots,X_{25})$ with $V(X_1)=9$, compute $\\sigma(S_{25})$." }, answers: ["15"], hint: { fr: "$\\sigma\\sqrt{n} = 3 \\times 5$.", en: "$15$." }, solution: { fr: "$15$.", en: "$15$." } },
            { question: { fr: "Échantillon i.i.d. de taille $n = 100$ avec $\\sigma = 5$. Calculer $\\sigma(M_{100})$.", en: "i.i.d. sample of size $n=100$ with $\\sigma = 5$. Compute $\\sigma(M_{100})$." }, answers: ["0.5", "0,5", "1/2"], hint: { fr: "$\\frac{5}{\\sqrt{100}} = \\frac{5}{10}$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "Si $E(X) = 10$ et $V(X) = 16$, quel est le majorant de Bienaymé-Tchebychev pour $P(|X - 10| \\ge 8)$ ?", en: "If $E(X)=10, V(X)=16$, give Chebyshev's bound for $P(|X-10| \\ge 8)$." }, answers: ["0.25", "0,25", "1/4"], hint: { fr: "$\\frac{16}{8^2} = \\frac{16}{64}$.", en: "$1/4$." }, solution: { fr: "$0{,}25$ (ou $1/4$).", en: "$0.25$ (or $1/4$)." } },
            { question: { fr: "Pour $V(X_1) = 1$, majorant de concentration pour $P(|M_{25} - \\mu| \\ge 1)$ ?", en: "For $V(X_1)=1$, concentration bound for $P(|M_{25}-\\mu| \\ge 1)$?" }, answers: ["0.04", "0,04", "1/25"], hint: { fr: "$\\frac{1}{25 \\times 1^2}$.", en: "$1/25 = 0.04$." }, solution: { fr: "$0{,}04$.", en: "$0.04$." } },
            { question: { fr: "Pour $V(X_1) = 4$ et $\\delta = 1$, taille minimale $n$ telle que $\\frac{V(X_1)}{n\\delta^2} \\le 0{,}04$ ?", en: "For $V(X_1)=4$ and $\\delta=1$, smallest $n$ such that $\\frac{4}{n} \\le 0.04$?" }, answers: ["100"], hint: { fr: "$n \\ge \\frac{4}{0{,}04}$.", en: "$100$." }, solution: { fr: "$100$.", en: "$100$." } },
            { question: { fr: "$X$ est somme de $40$ variables de Bernoulli indépendantes de paramètre $0{,}5$. Calculer $V(X)$.", en: "$X$ is the sum of $40$ independent $\\text{Bernoulli}(0.5)$ variables. Compute $V(X)$." }, answers: ["10"], hint: { fr: "$40 \\times 0{,}5 \\times 0{,}5$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "$X, Y$ indépendantes avec $V(X)=2, V(Y)=3$. Calculer $V(2X + Y)$.", en: "Independent $X, Y$ with $V(X)=2, V(Y)=3$. Compute $V(2X+Y)$." }, answers: ["11"], hint: { fr: "$4(2) + 3$.", en: "$11$." }, solution: { fr: "$11$.", en: "$11$." } },
        { question: { fr: "Échantillon i.i.d. de taille $n = 64$ avec $\\sigma = 4$. Calculer $\\sigma(M_{64})$.", en: "i.i.d. sample $n=64$ with $\\sigma=4$. Compute $\\sigma(M_{64})$." }, answers: ["0.5", "0,5", "1/2"], hint: { fr: "$\\frac{4}{\\sqrt{64}}$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
        { question: { fr: "Majorant de Bienaymé-Tchebychev pour $P(|X - \\mu| \\ge 3\\sigma)$ (fraction) ?", en: "Chebyshev bound for $P(|X - \\mu| \\ge 3\\sigma)$ (fraction)?" }, answers: ["1/9"], hint: { fr: "$\\frac{\\sigma^2}{(3\\sigma)^2}$.", en: "$1/9$." }, solution: { fr: "$1/9$.", en: "$1/9$." } },
        { question: { fr: "Pour $V(X_1) = 9$ et $\\delta = 0{,}5$, entier minimal $n$ tel que $\\frac{V(X_1)}{n\\delta^2} \\le 0{,}1$ ?", en: "For $V(X_1)=9, \\delta=0.5$, smallest $n$ with $\\frac{9}{0.25n} \\le 0.1$?" }, answers: ["360"], hint: { fr: "$\\frac{36}{n} \\le 0{,}1$.", en: "$360$." }, solution: { fr: "$360$.", en: "$360$." } },
        { question: { fr: "Si $E(X) = 2$ et $E(Y) = -3$, calculer $E(3X - 2Y)$.", en: "If $E(X) = 2$ and $E(Y) = -3$, compute $E(3X - 2Y)$." }, answers: ["12"], hint: { fr: "$3(2) - 2(-3)$.", en: "$12$." }, solution: { fr: "$12$.", en: "$12$." } }
      ]
    }
  },
  {
    yearId: "expertes",
    themeId: "exp-arithmetique",
    chapter: {
      id: "exp-premiers-graphes",
      title: { fr: "Nombres premiers, petit théorème de Fermat et graphes", en: "Prime Numbers, Fermat's Little Theorem & Graphs" },
      subtitle: { fr: "Décomposition primaire, $a^{p-1} \\equiv 1 \\pmod p$, degrés et puissances de matrices d'adjacence", en: "Prime factorization, Fermat's Little Theorem, degrees & adjacency matrix powers" },
      sections: [
        {
          title: { fr: "1. Nombres premiers, Fermat et théorie des graphes", en: "1. Primes, Fermat's Little Theorem & Graph Theory" },
          content: {
            fr: "**Nombres premiers et petit théorème de Fermat :**\nTout entier $n \\ge 2$ se décompose de manière unique en produit de facteurs premiers $n = \\prod p_i^{\\alpha_i}$ ; son nombre de diviseurs positifs vaut $\\prod (\\alpha_i + 1)$. Pour tester si $n$ est premier, il suffit de tester les diviseurs premiers $p \\le \\sqrt{n}$.\n- **Petit théorème de Fermat** : si $p$ est premier, alors pour tout $a \\in \\mathbb{Z}$, $a^p \\equiv a \\pmod p$ ; si de plus $p \\nmid a$, alors :\n$$a^{p-1} \\equiv 1 \\pmod p$$\n\n**Graphes et matrices d'adjacence :**\nUn graphe $G = (V, E)$ est décrit par ses sommets et ses arêtes.\n- **Lemme des poignées de main** (graphe non orienté) : $\\sum_{v \\in V} \\deg(v) = 2|E|$. Le graphe complet $K_n$ possède $\\frac{n(n-1)}{2}$ arêtes.\n- **Matrice d'adjacence $A$** : le coefficient $(i, j)$ de **$A^k$** donne exactement le **nombre de chemins de longueur $k$** allant du sommet $i$ au sommet $j$.",
            en: "**Primes & Fermat's Little Theorem:**\nUnique factorization $n = \\prod p_i^{\\alpha_i}$ gives $\\prod(\\alpha_i+1)$ positive divisors. If $p$ is prime and $p \\nmid a$, then $a^{p-1} \\equiv 1 \\pmod p$.\n\n**Graphs & Adjacency Matrices:**\nHandshaking lemma: $\\sum \\deg(v) = 2|E|$, and $K_n$ has $\\binom{n}{2}$ edges. Entry $(i,j)$ of $A^k$ counts the number of walks of length $k$ from vertex $i$ to vertex $j$."
          },
          tip: {
            fr: "Pour calculer $a^N \\pmod p$ quand $p$ est premier et $p \\nmid a$, réduis d'abord l'exposant $N$ modulo **$p - 1$** (et non modulo $p$ !).",
            en: "When computing $a^N \\pmod p$ for prime $p \\nmid a$, reduce the exponent $N$ modulo **$p - 1$** (not modulo $p$)!"
          },
          formula: "$$p \\text{ premier},\\; p \\nmid a \\implies a^{p-1} \\equiv 1 \\pmod p \\quad ; \\quad \\sum_{v} \\deg(v) = 2|E|$$",
          example: {
            problem: { fr: "Déterminer le reste de la division euclidienne de $2^{100}$ par $7$.", en: "Find the remainder of $2^{100}$ upon division by $7$." },
            steps: [
              { title: { fr: "Appliquer le petit théorème de Fermat", en: "Apply Fermat's Little Theorem" }, detail: { fr: "$7$ est premier et $7 \\nmid 2$, donc $2^{7-1} = 2^6 \\equiv 1 \\pmod 7$.", en: "$7$ is prime and $7 \\nmid 2$, so $2^6 \\equiv 1 \\pmod 7$." } },
              { title: { fr: "Diviser l'exposant $100$ par $6$", en: "Divide the exponent $100$ by $6$" }, detail: { fr: "$100 = 6 \\times 16 + 4$, donc $2^{100} = (2^6)^{16} \\times 2^4 \\equiv 1^{16} \\times 16 \\pmod 7$.", en: "$100 = 6\\times 16 + 4 \\implies 2^{100} \\equiv 2^4 = 16 \\pmod 7$." } },
              { title: { fr: "Conclure modulo $7$", en: "Reduce modulo $7$" }, detail: { fr: "$16 = 2 \\times 7 + 2 \\equiv 2 \\pmod 7$, et $0 \\le 2 < 7$.", en: "$16 \\equiv 2 \\pmod 7$." } }
            ],
            conclusion: { fr: "Le reste de $2^{100}$ modulo $7$ est $2$.", en: "The remainder of $2^{100} \\bmod 7$ is $2$." }
          },
          exercises: [
            { question: { fr: "Combien de diviseurs positifs possède $72 = 2^3 \\times 3^2$ ?", en: "How many positive divisors does $72 = 2^3 \\times 3^2$ have?" }, answers: ["12"], hint: { fr: "$(3+1)(2+1)$.", en: "$4 \\times 3 = 12$." }, solution: { fr: "$12$.", en: "$12$." } },
            { question: { fr: "Quel est le plus grand facteur premier de $84$ ?", en: "What is the largest prime factor of $84$?" }, answers: ["7"], hint: { fr: "$84 = 2^2 \\times 3 \\times 7$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
            { question: { fr: "Reste de $3^6$ dans la division par $7$ ?", en: "Remainder of $3^6$ modulo $7$?" }, answers: ["1"], hint: { fr: "Petit théorème de Fermat avec $p=7$.", en: "Fermat: $3^6 \\equiv 1 \\pmod 7$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Reste de $2^{10}$ dans la division par $11$ ?", en: "Remainder of $2^{10}$ modulo $11$?" }, answers: ["1"], hint: { fr: "$11$ est premier et $11 \\nmid 2$.", en: "$2^{10} \\equiv 1 \\pmod{11}$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Reste de $5^{14}$ dans la division par $7$ ?", en: "Remainder of $5^{14}$ modulo $7$?" }, answers: ["4"], hint: { fr: "$5^6 \\equiv 1$, $14 = 2\\times 6 + 2$, $5^2 = 25 \\equiv 4 \\pmod 7$.", en: "$25 \\equiv 4 \\pmod 7$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Reste de $3^{100}$ dans la division par $5$ ?", en: "Remainder of $3^{100}$ modulo $5$?" }, answers: ["1"], hint: { fr: "$3^4 \\equiv 1 \\pmod 5$ et $4 \\mid 100$.", en: "$(3^4)^{25} \\equiv 1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Un graphe simple a $5$ sommets de degrés $2, 2, 3, 3, 4$. Nombre d'arêtes ?", en: "A simple graph has $5$ vertices of degrees $2, 2, 3, 3, 4$. Number of edges?" }, answers: ["7"], hint: { fr: "$\\frac{2+2+3+3+4}{2}$.", en: "$14/2 = 7$." }, solution: { fr: "$7$.", en: "$7$." } },
            { question: { fr: "Combien d'arêtes possède le graphe complet $K_6$ ?", en: "How many edges does the complete graph $K_6$ have?" }, answers: ["15"], hint: { fr: "$\\frac{6 \\times 5}{2}$.", en: "$15$." }, solution: { fr: "$15$.", en: "$15$." } },
            { question: { fr: "Soit $A = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$ la matrice d'adjacence d'un graphe. Nombre de chemins de longueur $2$ du sommet $1$ vers le sommet $1$ ?", en: "For adjacency matrix $A = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$, number of walks of length $2$ from vertex $1$ to vertex $1$?" }, answers: ["1"], hint: { fr: "Calculer le coefficient $(1,1)$ de $A^2 = I_2$.", en: "$(A^2)_{1,1} = 1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Combien y a-t-il de nombres premiers strictement inférieurs à $20$ ?", en: "How many prime numbers are strictly less than $20$?" }, answers: ["8"], hint: { fr: "$2, 3, 5, 7, 11, 13, 17, 19$.", en: "$8$ primes." }, solution: { fr: "$8$.", en: "$8$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Nombre de diviseurs positifs de $60 = 2^2 \\times 3 \\times 5$ ?", en: "Number of positive divisors of $60 = 2^2 \\times 3 \\times 5$?" }, answers: ["12"], hint: { fr: "$3 \\times 2 \\times 2$.", en: "$12$." }, solution: { fr: "$12$.", en: "$12$." } },
        { question: { fr: "Reste de $2^{13}$ modulo $13$ ?", en: "Remainder of $2^{13}$ modulo $13$?" }, answers: ["2"], hint: { fr: "$a^p \\equiv a \\pmod p$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "Reste de $4^{10}$ modulo $5$ ?", en: "Remainder of $4^{10}$ modulo $5$?" }, answers: ["1"], hint: { fr: "$4 \\equiv -1 \\pmod 5$, $(-1)^{10} = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Un graphe possède $9$ arêtes. Somme des degrés de tous ses sommets ?", en: "A graph has $9$ edges. Sum of all vertex degrees?" }, answers: ["18"], hint: { fr: "$2 \\times 9$.", en: "$18$." }, solution: { fr: "$18$.", en: "$18$." } },
        { question: { fr: "Nombre d'arêtes du graphe complet $K_5$ ?", en: "Number of edges in $K_5$?" }, answers: ["10"], hint: { fr: "$\\frac{5 \\times 4}{2}$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } }
      ]
    }
  }
];
