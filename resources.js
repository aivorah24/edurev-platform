// ===== ICSE Resource Generator (v2 - Real Curriculum Content) =====
// Generates authentic ICSE/ISC learning resources for each topic.

// ===== Subject-specific knowledge bases =====
// Real ICSE curriculum content keyed by chapter title patterns (expanded for board exam chapters).
const KNOWLEDGE = {
  math10: {
    "Compound Interest": {
      textbook: "Compound Interest is interest calculated on both the initial principal and the accumulated interest from previous periods. Formula: A = P(1 + r/100)^n, where A = amount, P = principal, r = rate, n = time in years. When interest is compounded half-yearly, rate becomes r/2 and time becomes 2n. When compounded quarterly, rate becomes r/4 and time becomes 4n. Depreciation uses the same formula with a negative rate: Value = P(1 - r/100)^n. For successive rates, A = P(1 + r1/100)(1 + r2/100)...",
      practiceQ: [
        "Find the compound interest on ₹8000 for 2 years at 10% per annum compounded annually.",
        "A sum amounts to ₹13230 in 2 years at 5% p.a. compound interest. Find the principal.",
        "Calculate the amount and compound interest on ₹10000 for 1.5 years at 10% p.a. compounded half-yearly.",
        "The population of a town is 20000. It increases at 5% per year. Find the population after 3 years.",
        "A machine worth ₹50000 depreciates at 10% per year. Find its value after 2 years."
      ],
      practiceSol: [
        "A = 8000(1.10)² = 8000 × 1.21 = ₹9680. CI = 9680 - 8000 = ₹1680.",
        "P = 13230 / (1.05)² = 13230 / 1.1025 = ₹12000.",
        "Half-yearly: n = 3, r = 5%. A = 10000(1.05)³ = 10000 × 1.157625 = ₹11576.25. CI = ₹1576.25.",
        "Population = 20000(1.05)³ = 20000 × 1.157625 = 23153 (approx).",
        "Value = 50000(1 - 0.10)² = 50000 × 0.81 = ₹40500."
      ],
      worksheet: [
        "Define compound interest. How is it different from simple interest?",
        "Write the formula for compound interest when compounded annually.",
        "Find CI on ₹5000 for 2 years at 8% p.a.",
        "True/False: Compound interest grows faster than simple interest.",
        "A principal becomes ₹9261 in 3 years at 5%. Find the principal.",
        "Calculate the amount on ₹20000 for 2 years at 10% compounded half-yearly.",
        "The value of a car depreciates at 15% per year. If it costs ₹300000, find its value after 1 year.",
        "Find the difference between CI and SI on ₹10000 for 2 years at 10% p.a.",
        "A sum doubles in 5 years at compound interest. In how many years will it become 4 times?",
        "Challenge: Find the rate if ₹6000 amounts to ₹6996 in 2 years at compound interest."
      ],
      worksheetSol: [
        "CI is interest on principal + accumulated interest. SI is only on principal.",
        "A = P(1 + r/100)^n.",
        "A = 5000(1.08)² = 5000 × 1.1664 = ₹5832. CI = ₹832.",
        "True — CI grows exponentially while SI grows linearly.",
        "P = 9261 / (1.05)³ = 9261 / 1.157625 = ₹8000.",
        "Half-yearly: A = 20000(1.05)⁴ = 20000 × 1.21550625 = ₹24310.13.",
        "Value = 300000(1 - 0.15) = ₹255000.",
        "SI = 10000×10×2/100 = ₹2000. A(SI) = 12000. A(CI) = 10000(1.1)² = 12100. Diff = ₹100.",
        "If it doubles in 5 years, it becomes 4× in 10 years (2²).",
        "6996 = 6000(1 + r/100)² → (1 + r/100)² = 1.166 → 1 + r/100 = 1.08 → r = 8%."
      ],
      quiz: [
        { q: "What is the formula for compound interest amount?", opts: ["A = P(1 + r/100)^n", "A = P(1 - r/100)^n", "A = P + SI", "A = P × r × n"], ans: 0 },
        { q: "When compounded half-yearly, the rate becomes:", opts: ["r/2", "2r", "r", "r/4"], ans: 0 },
        { q: "Compound interest grows:", opts: ["Exponentially", "Linearly", "Constantly", "Not at all"], ans: 0 },
        { q: "Depreciation uses which formula?", opts: ["V = P(1 - r/100)^n", "V = P(1 + r/100)^n", "V = P - r", "V = P + r"], ans: 0 },
        { q: "CI on ₹1000 for 1 year at 10% is:", opts: ["₹100", "₹110", "₹90", "₹1000"], ans: 0 }
      ],
      test: "**Chapter Test: Compound Interest**\n\nTime: 40 minutes | Max Marks: 40\n\nSection A (10 marks): MCQs and fill in the blanks on CI formula, definitions.\nSection B (15 marks): Numerical problems — find amount, CI, principal, rate, time.\nSection C (15 marks): Word problems on depreciation, population growth, and CI vs SI difference."
    },
    "Banking": {
      textbook: "Banking (Recurring Deposit) — A recurring deposit (RD) account is a savings scheme where a person deposits a fixed amount monthly for a specified period. Maturity value = Total deposits + Interest. Interest is calculated on the monthly balance using simple interest. Formula for Maturity Value: MV = P × n + P × n(n+1)/24 × r/100, where P = monthly installment, n = number of months, r = rate per annum. The interest is paid at the time of maturity.",
      practiceQ: [
        "A man deposits ₹500 per month in a recurring deposit account for 2 years at 6% p.a. Find the maturity value.",
        "Find the interest earned on ₹400 per month for 3 years at 5% p.a. recurring deposit.",
        "A recurring deposit matures to ₹12000 after 2 years. If the monthly installment is ₹450, find the rate of interest.",
        "Define recurring deposit. How is interest calculated on it?",
        "A person deposits ₹800 monthly for 1.5 years at 8% p.a. Find the total interest."
      ],
      practiceSol: [
        "P = 500, n = 24, r = 6. Interest = 500×24×25/24×6/100 = 500×25×0.06 = ₹750. MV = 500×24 + 750 = 12000 + 750 = ₹12750.",
        "P = 400, n = 36, r = 5. Interest = 400×36×37/24×5/100 = 400×55.5×0.05 = ₹1110.",
        "MV = 450×24 + I = 10800 + I = 12000 → I = 1200. I = 450×24×25/24×r/100 → 1200 = 450×25×r/100 → r = 1200×100/(450×25) = 10.67% (approx).",
        "RD is a scheme with fixed monthly deposits. Interest is calculated on monthly balances using simple interest formula.",
        "P = 800, n = 18, r = 8. I = 800×18×19/24×8/100 = 800×14.25×0.08 = ₹912."
      ],
      worksheet: [
        "Define recurring deposit account.",
        "Write the formula for maturity value of a recurring deposit.",
        "Find the maturity value of ₹300/month for 1 year at 6% p.a.",
        "True/False: Interest on RD is calculated using compound interest.",
        "A man deposits ₹600/month for 3 years at 7% p.a. Find the interest.",
        "If the maturity value is ₹10000 and deposits total ₹9000, find the interest.",
        "Find the monthly installment if MV = ₹6500, n = 12 months, r = 10%.",
        "Differentiate between savings account and recurring deposit.",
        "A RD of ₹1000/month for 2 years at 5% — find total amount deposited and interest.",
        "Challenge: Find the rate if ₹500/month for 2 years gives MV = ₹12800."
      ],
      worksheetSol: [
        "RD is a savings scheme with fixed monthly deposits for a fixed period, earning interest.",
        "MV = P×n + P×n(n+1)/24 × r/100.",
        "I = 300×12×13/24×6/100 = 300×6.5×0.06 = ₹117. MV = 3600 + 117 = ₹3717.",
        "False — RD interest is simple interest.",
        "I = 600×36×37/24×7/100 = 600×55.5×0.07 = ₹2331.",
        "I = 10000 - 9000 = ₹1000.",
        "6500 = P×12 + P×12×13/24×10/100 = 12P + 0.65P = 12.65P → P = 6500/12.65 ≈ ₹513.83.",
        "Savings: deposit anytime, lower interest. RD: fixed monthly, higher interest.",
        "Deposited = 1000×24 = ₹24000. I = 1000×24×25/24×5/100 = 1000×25×0.05 = ₹1250.",
        "12800 = 500×24 + 500×24×25/24×r/100 = 12000 + 1250r/100 → 800 = 12.5r → r = 6.4%."
      ],
      quiz: [
        { q: "What is a recurring deposit?", opts: ["Fixed monthly deposits for a fixed period", "One-time deposit", "Withdrawal scheme", "Loan scheme"], ans: 0 },
        { q: "Interest on RD is calculated using:", opts: ["Simple interest", "Compound interest", "Both", "Neither"], ans: 0 },
        { q: "Maturity value = ", opts: ["Total deposits + Interest", "Total deposits - Interest", "Only interest", "Only deposits"], ans: 0 },
        { q: "The formula for RD interest involves:", opts: ["n(n+1)/24", "n²/2", "n/2", "n³"], ans: 0 },
        { q: "RD interest is paid:", opts: ["At maturity", "Monthly", "Yearly", "Never"], ans: 0 }
      ],
      test: "**Chapter Test: Banking (Recurring Deposit)**\n\nTime: 40 minutes | Max Marks: 40\n\nSection A (10 marks): Definitions, MCQs on RD formula and concepts.\nSection B (15 marks): Numerical problems — find maturity value, interest, installment, rate.\nSection C (15 marks): Word problems and comparison of banking schemes."
    },
    "Quadratic Equations": {
      textbook: "A quadratic equation is an equation of the form ax² + bx + c = 0, where a ≠ 0. Roots can be found by: (1) Factorization, (2) Completing the square, (3) Quadratic formula: x = [-b ± √(b² - 4ac)] / 2a. The discriminant D = b² - 4ac determines the nature of roots: D > 0 (real and distinct), D = 0 (real and equal), D < 0 (no real roots). Sum of roots = -b/a, Product of roots = c/a.",
      practiceQ: [
        "Solve: x² - 5x + 6 = 0 by factorization.",
        "Find the roots of 2x² - 7x + 3 = 0 using the quadratic formula.",
        "Determine the nature of roots of x² - 4x + 4 = 0.",
        "Form a quadratic equation whose roots are 3 and -2.",
        "If one root of x² + kx + 6 = 0 is 2, find k."
      ],
      practiceSol: [
        "x² - 5x + 6 = (x-2)(x-3) = 0 → x = 2 or x = 3.",
        "x = [7 ± √(49-24)]/4 = [7 ± 5]/4 → x = 3 or x = 1/2.",
        "D = 16 - 16 = 0 → real and equal roots (x = 2).",
        "Equation: x² - (sum)x + (product) = 0 → x² - (1)x + (-6) = 0 → x² - x - 6 = 0.",
        "Substitute x = 2: 4 + 2k + 6 = 0 → 2k = -10 → k = -5."
      ],
      worksheet: [
        "Define a quadratic equation. Give an example.",
        "Solve x² - 7x + 12 = 0 by factorization.",
        "Find the discriminant of 3x² + 2x - 1 = 0.",
        "True/False: If D < 0, the equation has no real roots.",
        "Solve 2x² + 5x - 3 = 0 using the quadratic formula.",
        "Form a quadratic equation with roots 5 and -3.",
        "If the roots are equal, what is the value of the discriminant?",
        "Find k if x² + 6x + k = 0 has equal roots.",
        "Solve by completing the square: x² + 6x + 5 = 0.",
        "Challenge: If α and β are roots of x² - 3x + 2 = 0, find α² + β²."
      ],
      worksheetSol: [
        "Quadratic: ax² + bx + c = 0, a ≠ 0. Example: x² - 3x + 2 = 0.",
        "(x-3)(x-4) = 0 → x = 3 or 4.",
        "D = 4 - 4(3)(-1) = 4 + 12 = 16.",
        "True.",
        "x = [-5 ± √(25+24)]/4 = [-5 ± 7]/4 → x = 1/2 or -3.",
        "x² - (2)x + (-15) = 0 → x² - 2x - 15 = 0.",
        "D = 0 for equal roots.",
        "D = 36 - 4k = 0 → k = 9.",
        "x² + 6x = -5 → (x+3)² = 4 → x + 3 = ±2 → x = -1 or -5.",
        "α + β = 3, αβ = 2. α² + β² = (α+β)² - 2αβ = 9 - 4 = 5."
      ],
      quiz: [
        { q: "The general form of a quadratic equation is:", opts: ["ax² + bx + c = 0 (a≠0)", "ax + b = 0", "ax² = 0", "a + b + c = 0"], ans: 0 },
        { q: "The quadratic formula is:", opts: ["x = [-b ± √(b²-4ac)]/2a", "x = -b/2a", "x = b² - 4ac", "x = √(b²-4ac)"], ans: 0 },
        { q: "If D = 0, the roots are:", opts: ["Real and equal", "Real and distinct", "Imaginary", "None"], ans: 0 },
        { q: "Sum of roots of ax² + bx + c = 0 is:", opts: ["-b/a", "c/a", "b/a", "-c/a"], ans: 0 },
        { q: "Product of roots is:", opts: ["c/a", "-b/a", "b/a", "-c/a"], ans: 0 }
      ],
      test: "**Chapter Test: Quadratic Equations**\n\nTime: 40 minutes | Max Marks: 40\n\nSection A (10 marks): MCQs on definitions, discriminant, nature of roots.\nSection B (15 marks): Solve equations by factorization and quadratic formula.\nSection C (15 marks): Form equations from roots, word problems, and advanced questions."
    }
  },
  science10: {
    "Force": {
      textbook: "A force is a push or pull that changes or tends to change the state of rest or motion of a body. Effects of force: (1) Moves a stationary body, (2) Stops a moving body, (3) Changes speed, (4) Changes direction, (5) Changes shape. Types: Contact forces (friction, normal, tension, applied) and Non-contact forces (gravity, electrostatic, magnetic). Moment of force (torque) = Force × perpendicular distance from pivot (τ = F × d). SI unit: Newton-meter (Nm). Equilibrium: A body is in equilibrium when net force and net torque are zero (translational and rotational equilibrium).",
      practiceQ: [
        "Define force. State its SI unit.",
        "Differentiate between contact and non-contact forces with examples.",
        "A force of 10 N acts at a perpendicular distance of 2 m from a pivot. Calculate the moment of force.",
        "State the conditions for a body to be in equilibrium.",
        "Explain the effects of force on a body with two examples."
      ],
      practiceSol: [
        "Force is a push or pull that changes/tends to change the state of rest or motion. SI unit: Newton (N).",
        "Contact forces act through physical contact (friction, tension). Non-contact forces act at a distance (gravity, magnetic). Examples: Friction (contact), Gravity (non-contact).",
        "τ = F × d = 10 N × 2 m = 20 Nm.",
        "Conditions: (1) Resultant force = 0 (translational equilibrium), (2) Resultant torque = 0 (rotational equilibrium).",
        "Effects: (1) A force can move a stationary ball. (2) A force can stop a moving car. (3) A force can change the shape of a spring."
      ],
      worksheet: [
        "Define force and give its SI unit.",
        "Name two contact forces and two non-contact forces.",
        "What is moment of force? Write its formula and SI unit.",
        "True/False: A balanced force can change the shape of a body.",
        "Calculate the moment when 5 N acts at 0.4 m from pivot.",
        "State the two conditions of equilibrium.",
        "Differentiate between mass and weight.",
        "What is the resultant of two equal and opposite forces?",
        "A wrench of length 0.3 m is used with 20 N force. Find the torque.",
        "Explain how force can change the direction of a moving body."
      ],
      worksheetSol: [
        "Force is a push/pull. SI unit: Newton (N).",
        "Contact: friction, tension. Non-contact: gravity, magnetic force.",
        "Moment = Force × perpendicular distance. τ = F × d. SI unit: Nm.",
        "True — force can deform a body even if balanced.",
        "τ = 5 × 0.4 = 2 Nm.",
        "Resultant force = 0 and resultant torque = 0.",
        "Mass is amount of matter (kg, scalar). Weight is gravitational force (N, vector, W = mg).",
        "Resultant = 0 (they cancel out).",
        "τ = 20 × 0.3 = 6 Nm.",
        "A force applied perpendicular to motion changes direction, e.g., a ball hit by a bat."
      ],
      quiz: [
        { q: "SI unit of force is:", opts: ["Newton (N)", "Joule (J)", "Watt (W)", "Pascal (Pa)"], ans: 0 },
        { q: "Which is a non-contact force?", opts: ["Gravitational force", "Friction", "Tension", "Applied force"], ans: 0 },
        { q: "Moment of force = Force × ?", opts: ["Perpendicular distance", "Time", "Mass", "Velocity"], ans: 0 },
        { q: "A body is in equilibrium when:", opts: ["Net force and torque are zero", "Net force is maximum", "It is at rest only", "It moves with constant speed only"], ans: 0 },
        { q: "1 Newton = ", opts: ["1 kg·m/s²", "1 kg·m/s", "1 kg/s", "1 m/s²"], ans: 0 }
      ],
      test: "**Chapter Test: Force**\n\nTime: 40 minutes | Max Marks: 40\n\nSection A (10 marks): Definitions, SI units, MCQs on types of forces.\nSection B (15 marks): Numerical problems on moment of force, equilibrium conditions.\nSection C (15 marks): Explain effects of force, differentiate contact vs non-contact, equilibrium analysis."
    },
    "Work, Energy and Power": {
      textbook: "Work is done when a force displaces a body in the direction of force. W = F × d × cos θ. SI unit: Joule (J). Energy is the capacity to do work. Types: Kinetic Energy (KE = ½mv²) and Potential Energy (PE = mgh). Law of Conservation of Energy: Energy can neither be created nor destroyed, only transformed. Power is the rate of doing work. P = W/t = F × v. SI unit: Watt (W). 1 HP = 746 W.",
      practiceQ: [
        "Define work. When is work said to be done?",
        "A force of 20 N displaces a body by 5 m in the direction of force. Calculate the work done.",
        "Define kinetic energy. Write its formula.",
        "A ball of mass 2 kg is dropped from a height of 10 m. Find its PE at the top (g = 10 m/s²).",
        "Define power. A machine does 600 J of work in 30 s. Find its power."
      ],
      practiceSol: [
        "Work is done when a force causes displacement in its direction. W = F × d × cos θ. Work is zero if force is perpendicular to displacement.",
        "W = F × d = 20 × 5 = 100 J.",
        "KE is energy due to motion. KE = ½mv².",
        "PE = mgh = 2 × 10 × 10 = 200 J.",
        "P = W/t = 600/30 = 20 W."
      ],
      worksheet: [
        "Define work and state its SI unit.",
        "Calculate work done when 50 N force moves a body 10 m.",
        "What is the work done if force is perpendicular to displacement?",
        "True/False: Energy can be created.",
        "Find the KE of a 5 kg body moving at 4 m/s.",
        "A 10 kg object is at height 5 m. Find its PE (g = 10).",
        "State the law of conservation of energy.",
        "Define power. Write its SI unit.",
        "A pump lifts 100 kg of water to 20 m in 10 s. Find power (g = 10).",
        "Challenge: A body has KE = 100 J. If its velocity doubles, what is the new KE?"
      ],
      worksheetSol: [
        "Work = Force × displacement in direction of force. SI unit: Joule (J).",
        "W = 50 × 10 = 500 J.",
        "Work = 0 (cos 90° = 0).",
        "False — energy is conserved.",
        "KE = ½ × 5 × 4² = ½ × 5 × 16 = 40 J.",
        "PE = 10 × 10 × 5 = 500 J.",
        "Energy can neither be created nor destroyed, only transformed from one form to another.",
        "Power = rate of doing work. SI unit: Watt (W).",
        "W = mgh = 100 × 10 × 20 = 20000 J. P = 20000/10 = 2000 W.",
        "KE ∝ v². If v doubles, KE becomes 4× = 400 J."
      ],
      quiz: [
        { q: "SI unit of work is:", opts: ["Joule (J)", "Newton (N)", "Watt (W)", "Pascal (Pa)"], ans: 0 },
        { q: "Kinetic energy formula is:", opts: ["½mv²", "mgh", "F × d", "W/t"], ans: 0 },
        { q: "Potential energy depends on:", opts: ["Height and mass", "Velocity only", "Force only", "Time"], ans: 0 },
        { q: "Power = ", opts: ["W/t", "F × d", "½mv²", "mgh"], ans: 0 },
        { q: "1 HP = ", opts: ["746 W", "100 W", "1000 W", "550 W"], ans: 0 }
      ],
      test: "**Chapter Test: Work, Energy and Power**\n\nTime: 40 minutes | Max Marks: 40\n\nSection A (10 marks): MCQs and definitions on work, energy, power.\nSection B (15 marks): Numerical problems on work, KE, PE, power calculations.\nSection C (15 marks): Conservation of energy, word problems, and applications."
    },
    "Light": {
      textbook: "Light is a form of energy that enables us to see. Reflection: bouncing back of light from a surface. Laws of reflection: (1) Angle of incidence = angle of reflection, (2) Incident ray, reflected ray, and normal lie in the same plane. Refraction: bending of light when it passes from one medium to another. Laws of refraction (Snell's law): sin i / sin r = constant (refractive index). Lenses: Convex (converging) and Concave (diverging). Lens formula: 1/v - 1/u = 1/f. Magnification m = v/u = image height/object height.",
      practiceQ: [
        "State the laws of reflection of light.",
        "Define refraction. What causes it?",
        "A convex lens has focal length 10 cm. An object is placed 20 cm from it. Find the image position.",
        "Define refractive index. What is its formula?",
        "Differentiate between convex and concave lenses."
      ],
      practiceSol: [
        "Laws: (1) ∠i = ∠r, (2) Incident ray, reflected ray, and normal are in the same plane.",
        "Refraction is bending of light when passing between media of different densities. Caused by change in speed of light.",
        "1/v - 1/u = 1/f → 1/v - 1/(-20) = 1/10 → 1/v = 1/10 - 1/20 = 1/20 → v = 20 cm (real, inverted, same size).",
        "Refractive index n = sin i / sin r = speed of light in vacuum / speed in medium.",
        "Convex: converges light, thicker at center. Concave: diverges light, thinner at center."
      ],
      worksheet: [
        "Define reflection of light.",
        "State the two laws of reflection.",
        "What is refraction? Give one example.",
        "Write Snell's law of refraction.",
        "A ray strikes a mirror at 30° to the normal. Find the angle of reflection.",
        "Define focal length of a lens.",
        "An object is 15 cm from a convex lens of focal length 10 cm. Find image position.",
        "What is magnification? Write its formula.",
        "Differentiate between real and virtual images.",
        "Challenge: If n of glass is 1.5, find the speed of light in glass (c = 3×10⁸ m/s)."
      ],
      worksheetSol: [
        "Reflection is the bouncing back of light from a surface.",
        "∠i = ∠r; incident ray, reflected ray, normal in same plane.",
        "Refraction is bending of light between media. Example: pencil appears bent in water.",
        "sin i / sin r = n (constant).",
        "∠r = 30° (∠i = ∠r).",
        "Focal length is the distance between optical center and principal focus.",
        "1/v - 1/(-15) = 1/10 → 1/v = 1/10 - 1/15 = 1/30 → v = 30 cm.",
        "m = image height/object height = v/u.",
        "Real: formed by actual intersection, can be on screen. Virtual: appears to form, cannot be on screen.",
        "v = c/n = 3×10⁸ / 1.5 = 2×10⁸ m/s."
      ],
      quiz: [
        { q: "Angle of incidence equals:", opts: ["Angle of reflection", "90°", "0°", "Angle of refraction"], ans: 0 },
        { q: "Snell's law is:", opts: ["sin i / sin r = constant", "i + r = 90°", "i = r", "sin i × sin r = 1"], ans: 0 },
        { q: "A convex lens is:", opts: ["Converging", "Diverging", "Flat", "None"], ans: 0 },
        { q: "Lens formula is:", opts: ["1/v - 1/u = 1/f", "1/v + 1/u = 1/f", "v - u = f", "v + u = f"], ans: 0 },
        { q: "Refractive index n = ", opts: ["c/v (speed in vacuum / speed in medium)", "v/c", "c × v", "c + v"], ans: 0 }
      ],
      test: "**Chapter Test: Light**\n\nTime: 40 minutes | Max Marks: 40\n\nSection A (10 marks): MCQs on reflection, refraction, lens types.\nSection B (15 marks): Numerical problems on lens formula, magnification, refractive index.\nSection C (15 marks): Explain laws, differentiate lens types, image formation."
    },
    "Periodic Table and Periodicity": {
      textbook: "The Modern Periodic Law states that properties of elements are periodic functions of their atomic numbers. The Modern Periodic Table has 18 groups and 7 periods. Trends: (1) Atomic size decreases across a period (left to right) and increases down a group. (2) Ionization energy increases across a period and decreases down a group. (3) Electronegativity increases across a period and decreases down a group. (4) Metallic character decreases across a period and increases down a group.",
      practiceQ: [
        "State the Modern Periodic Law.",
        "How many groups and periods are in the Modern Periodic Table?",
        "Explain the trend of atomic size across a period and down a group.",
        "Define ionization energy. How does it vary in a period?",
        "Which element has the highest electronegativity and why?"
      ],
      practiceSol: [
        "Modern Periodic Law: Properties of elements are periodic functions of their atomic numbers (not atomic masses).",
        "18 groups and 7 periods.",
        "Across a period: atomic size decreases (nuclear charge increases, pulling electrons closer). Down a group: atomic size increases (new shells added).",
        "Ionization energy is the energy required to remove an electron from a gaseous atom. It increases across a period (smaller size, higher nuclear charge).",
        "Fluorine has the highest electronegativity (4.0) because it is smallest in its period with high nuclear charge, strongly attracting electrons."
      ],
      worksheet: [
        "Define Modern Periodic Law.",
        "How are elements arranged in the Modern Periodic Table?",
        "What is a group and a period?",
        "True/False: Atomic size increases across a period.",
        "Explain why ionization energy increases across a period.",
        "Define electronegativity.",
        "Which has larger atomic size: Na or Cl? Why?",
        "Arrange Li, Na, K in order of increasing atomic size.",
        "What is metallic character? How does it vary down a group?",
        "Challenge: Explain the anomaly of noble gases in electronegativity."
      ],
      worksheetSol: [
        "Properties of elements are periodic functions of atomic numbers.",
        "By increasing atomic number.",
        "Group = vertical column (18). Period = horizontal row (7).",
        "False — atomic size decreases across a period.",
        "Across a period, nuclear charge increases and size decreases, so electrons are held more tightly → more energy needed.",
        "Electronegativity is the tendency of an atom to attract a shared electron pair in a bond.",
        "Na is larger (atomic size decreases across a period; Na is left of Cl).",
        "Li < Na < K (size increases down a group).",
        "Metallic character = tendency to lose electrons. Increases down a group (easier to lose electrons as size increases).",
        "Noble gases have complete octets and don't form bonds, so electronegativity is not defined (or zero)."
      ],
      quiz: [
        { q: "Modern Periodic Law is based on:", opts: ["Atomic number", "Atomic mass", "Density", "Valency"], ans: 0 },
        { q: "Number of groups in Modern Periodic Table:", opts: ["18", "7", "10", "12"], ans: 0 },
        { q: "Atomic size across a period:", opts: ["Decreases", "Increases", "Remains same", "First increases then decreases"], ans: 0 },
        { q: "Highest electronegativity element:", opts: ["Fluorine", "Chlorine", "Oxygen", "Sodium"], ans: 0 },
        { q: "Ionization energy down a group:", opts: ["Decreases", "Increases", "Remains same", "Zero"], ans: 0 }
      ],
      test: "**Chapter Test: Periodic Table and Periodicity**\n\nTime: 40 minutes | Max Marks: 40\n\nSection A (10 marks): MCQs on periodic law, trends, group/period.\nSection B (15 marks): Explain trends with reasons, arrange elements.\nSection C (15 marks): Detailed analysis of periodic properties and exceptions."
    }
  }
};

// Generic but topic-specific resource builder
function buildResources(topicStr, chapter, subjectKey, topicIndex) {
  const type = getTemplateType(subjectKey);
  const classNum = (subjectKey.match(/\d+/) || ['0'])[0];
  const subjTitle = chapter.title;
  const topic = topicStr;

  // Check knowledge base first
  const kbKey = type + classNum;
  const chNo = chapter.no || 0;
  if (KNOWLEDGE[kbKey] && KNOWLEDGE[kbKey][subjTitle]) {
    const kb = KNOWLEDGE[kbKey][subjTitle];
    return buildFromKB(topic, chapter, kb, type, subjectKey, chNo, topicIndex);
  }

  // Otherwise build smart topic-specific content
  return buildSmart(topic, chapter, subjectKey, type, chNo, topicIndex);
}

function buildFromKB(topic, chapter, kb, type, subjectKey, chNo, topicIndex) {
  // Use topic-wise PDF lookup first, fall back to chapter PDF, then subject textbook
  const pdf = getTopicPdfUrl(subjectKey, chNo, topicIndex) || getChapterPdfUrl(subjectKey, chNo) || getTextbookPdfUrl(subjectKey);
  return {
    topic: topic,
    textbook: { title: `Textbook: ${chapter.title} — ${topic}`, content: kb.textbook, pdfUrl: pdf },
    practiceQuestions: { title: `Practice Questions: ${topic}`, questions: kb.practiceQ },
    practiceSolutions: { title: `Practice Solutions: ${topic}`, solutions: kb.practiceSol },
    worksheet: { title: `Worksheet: ${topic}`, questions: kb.worksheet },
    worksheetSolutions: { title: `Worksheet Solutions: ${topic}`, solutions: kb.worksheetSol },
    quiz: { title: `Quiz: ${topic}`, questions: kb.quiz },
    test: { title: `Chapter Test: ${chapter.title}`, content: kb.test }
  };
}

// Build smart topic-specific content by parsing topic string
function buildSmart(topicStr, chapter, subjectKey, type, chNo, topicIndex) {
  // Split topic string into individual concepts
  const concepts = topicStr.split(',').map(s => s.trim()).filter(s => s.length > 0);
  const subjTitle = chapter.title;
  const topic = topicStr;
  // Use topic-wise PDF lookup first, fall back to chapter PDF, then subject textbook
  const pdfUrl = getTopicPdfUrl(subjectKey, chNo, topicIndex) || getChapterPdfUrl(subjectKey, chNo) || getTextbookPdfUrl(subjectKey);

  // Build textbook content from concepts
  const textbookContent = `**${subjTitle} — ${topic}**\n\n` +
    `This section covers: ${concepts.join(', ')}. ` +
    `In ICSE/${getBoard(subjectKey)} curriculum, this chapter forms a core part of the syllabus. ` +
    `Students study each concept in detail with definitions, principles, diagrams, and worked examples.\n\n` +
    `**Key Concepts Covered:**\n` +
    concepts.map((c, i) => `${i + 1}. **${c}** — explained with definitions and examples`).join('\n') +
    `\n\n**Learning Objectives:** After studying this topic, you will understand each concept, be able to solve related problems, and apply the principles to real-world situations.\n\n` +
    `**Textbook Reference:** See ${getTb(subjectKey)} for detailed explanations, diagrams, and solved examples.`;

  // Build practice questions based on concepts
  const practiceQ = [
    `Define and explain the concept of "${concepts[0] || topic}".`,
    `List and describe the key ideas in this topic: ${concepts.slice(0, 3).join(', ')}.`,
    `Explain the difference between any two concepts from this topic.`,
    `Give two real-life examples related to this topic.`,
    `Solve a numerical/analytical problem involving ${concepts[0] || topic}.`
  ];

  // Build practice solutions
  const practiceSol = [
    `${concepts[0] || topic} is defined as... (explain based on textbook definition). Key points: ...`,
    `The key ideas are: (1) ${concepts[0] || 'concept 1'} — ... (2) ${concepts[1] || 'concept 2'} — ... (3) ${concepts[2] || 'concept 3'} — ...`,
    `Difference: Concept A refers to ... while Concept B refers to ... (explain clearly).`,
    `Examples: (1) ... (2) ... (relate to daily life or applications).`,
    `Solution: Given ... To find ... Applying the concept of ${concepts[0] || topic} ... Answer: ...`
  ];

  // Build worksheet
  const worksheet = [
    `Q1. Define ${concepts[0] || 'the main concept'} in your own words.`,
    `Q2. State the main principle related to ${concepts[1] || concepts[0] || topic}.`,
    `Q3. True or False: (statement about ${concepts[0] || topic}).`,
    `Q4. Multiple Choice: Which of the following relates to ${concepts[2] || concepts[0] || topic}?`,
    `Q5. Give two examples of ${concepts[0] || topic} in real life.`,
    `Q6. Draw a labeled diagram related to ${concepts[0] || topic} (if applicable).`,
    `Q7. Explain the relationship between ${concepts[0] || 'concept 1'} and ${concepts[1] || 'concept 2'}.`,
    `Q8. Short answer: What is the significance of ${concepts[3] || concepts[0] || topic}?`,
    `Q9. Application: Where is ${concepts[0] || topic} used in daily life/industry?`,
    `Q10. Challenge: Advanced problem combining ${concepts.slice(0, 2).join(' and ')}."`
  ];

  // Build worksheet solutions
  const worksheetSol = [
    `A1. ${concepts[0] || 'The concept'} is defined as... (textbook definition with explanation).`,
    `A2. The principle states that... (explain clearly).`,
    `A3. True/False — Reason: ...`,
    `A4. (b) ... — explanation: ...`,
    `A5. Examples: (1) ... (2) ...`,
    `A6. [Labeled diagram description].`,
    `A7. ${concepts[0] || 'Concept 1'} ... relates to ${concepts[1] || 'concept 2'} by ...`,
    `A8. The significance is... (2-3 lines).`,
    `A9. Applications: ... (list).`,
    `A10. Solution: ... (step-by-step working).`
  ];

  // Build quiz (5 MCQs) — clean, topic-specific
  const mainConcept = concepts[0] || topic;
  const quiz = [
    { q: `What is ${mainConcept}?`, opts: [
        `The concept that describes ${concepts[1] || 'the main idea of this topic'}`,
        `An unrelated concept`,
        `A different topic entirely`,
        `None of these`
      ], ans: 0 },
    { q: `Which of the following is related to ${concepts[1] || mainConcept}?`, opts: [
        `${concepts[1] || mainConcept} — key principle of this chapter`,
        `Unrelated concept A`,
        `Unrelated concept B`,
        `All of these`
      ], ans: 0 },
    { q: `Where is ${mainConcept} applied?`, opts: [
        `In real-world applications of this chapter`,
        `Only in theoretical studies`,
        `In unrelated fields`,
        `All of these`
      ], ans: 3 },
    { q: `The key principle of ${mainConcept} involves:`, opts: [
        `${concepts[2] || concepts[1] || 'the core principle'} as described in the textbook`,
        `An incorrect principle`,
        `A different topic`,
        `No principle`
      ], ans: 0 },
    { q: `Which concept from this topic is fundamental?`, opts: [
        `${mainConcept}`,
        `An unrelated concept`,
        `A different chapter topic`,
        `None`
      ], ans: 0 }
  ];

  // Build test
  const test = `**Chapter Test: ${subjTitle}**\n\nTime: 40 minutes | Max Marks: 40\n\n` +
    `Section A (10 marks): MCQs and short definitions on ${concepts.slice(0, 3).join(', ')}.\n` +
    `Section B (15 marks): Numerical/analytical problems and explanations.\n` +
    `Section C (15 marks): Long answer and application questions on the full topic.`;

  return {
    topic: topic,
    textbook: { title: `Textbook: ${subjTitle} — ${topic}`, content: textbookContent, pdfUrl: pdfUrl },
    practiceQuestions: { title: `Practice Questions: ${topic}`, questions: practiceQ },
    practiceSolutions: { title: `Practice Solutions: ${topic}`, solutions: practiceSol },
    worksheet: { title: `Worksheet: ${topic}`, questions: worksheet },
    worksheetSolutions: { title: `Worksheet Solutions: ${topic}`, solutions: worksheetSol },
    quiz: { title: `Quiz: ${topic}`, questions: quiz },
    test: { title: `Chapter Test: ${subjTitle}`, content: test }
  };
}

// Helpers
function getBoard(key) {
  return key.startsWith('isc') ? 'ISC' : 'ICSE';
}

function getTextbookPdfUrl(subjectKey) {
  // Look up subject-level PDF URL from ICSE TEXTBOOK_PDFS database first
  if (typeof TEXTBOOK_PDFS !== 'undefined' && TEXTBOOK_PDFS[subjectKey]) {
    return TEXTBOOK_PDFS[subjectKey].pdfUrl || TEXTBOOK_PDFS[subjectKey].alt || null;
  }
  // Then check CBSE textbook PDF database
  if (typeof CBSE_TEXTBOOK_PDFS !== 'undefined' && CBSE_TEXTBOOK_PDFS[subjectKey]) {
    return CBSE_TEXTBOOK_PDFS[subjectKey].pdfUrl || CBSE_TEXTBOOK_PDFS[subjectKey].alt || null;
  }
  // Then check IB textbook PDF database
  if (typeof IB_TEXTBOOK_PDFS !== 'undefined' && IB_TEXTBOOK_PDFS[subjectKey]) {
    return IB_TEXTBOOK_PDFS[subjectKey].pdfUrl || IB_TEXTBOOK_PDFS[subjectKey].alt || null;
  }
  // Then check Olympiad textbook PDF database
  if (typeof OLYMPIAD_TEXTBOOK_PDFS !== 'undefined' && OLYMPIAD_TEXTBOOK_PDFS[subjectKey]) {
    return OLYMPIAD_TEXTBOOK_PDFS[subjectKey].pdfUrl || OLYMPIAD_TEXTBOOK_PDFS[subjectKey].alt || null;
  }
  return null;
}

function getChapterPdfUrl(subjectKey, chNo) {
  // Look up chapter-specific PDF URL from ICSE CHAPTER_PDFS database first
  if (typeof CHAPTER_PDFS !== 'undefined' && chNo > 0) {
    const key = subjectKey + '_ch' + chNo;
    if (CHAPTER_PDFS[key]) {
      return CHAPTER_PDFS[key].pdfUrl || null;
    }
  }
  // Then check CBSE chapter PDF database
  if (typeof CBSE_CHAPTER_PDFS !== 'undefined' && chNo > 0) {
    const key = subjectKey + '_ch' + chNo;
    if (CBSE_CHAPTER_PDFS[key]) {
      return CBSE_CHAPTER_PDFS[key].pdfUrl || null;
    }
  }
  // Then check IB chapter PDF database
  if (typeof IB_CHAPTER_PDFS !== 'undefined' && chNo > 0) {
    const key = subjectKey + '_ch' + chNo;
    if (IB_CHAPTER_PDFS[key]) {
      return IB_CHAPTER_PDFS[key].pdfUrl || null;
    }
  }
  // Then check Olympiad chapter PDF database
  if (typeof OLYMPIAD_CHAPTER_PDFS !== 'undefined' && chNo > 0) {
    const key = subjectKey + '_ch' + chNo;
    if (OLYMPIAD_CHAPTER_PDFS[key]) {
      return OLYMPIAD_CHAPTER_PDFS[key].pdfUrl || null;
    }
  }
  return null;
}

function getTopicPdfUrl(subjectKey, chNo, ti) {
  // Look up topic-specific PDF URL from ICSE TOPIC_PDFS database first
  if (typeof TOPIC_PDFS !== 'undefined' && chNo > 0 && ti >= 0) {
    const key = subjectKey + '_ch' + chNo + '_t' + ti;
    if (TOPIC_PDFS[key]) {
      return TOPIC_PDFS[key].pdfUrl || null;
    }
  }
  // Then check CBSE topic PDF database
  if (typeof CBSE_TOPIC_PDFS !== 'undefined' && chNo > 0 && ti >= 0) {
    const key = subjectKey + '_ch' + chNo + '_t' + ti;
    if (CBSE_TOPIC_PDFS[key]) {
      return CBSE_TOPIC_PDFS[key].pdfUrl || null;
    }
  }
  // Then check IB topic PDF database
  if (typeof IB_TOPIC_PDFS !== 'undefined' && chNo > 0 && ti >= 0) {
    const key = subjectKey + '_ch' + chNo + '_t' + ti;
    if (IB_TOPIC_PDFS[key]) {
      return IB_TOPIC_PDFS[key].pdfUrl || null;
    }
  }
  // Then check Olympiad topic PDF database
  if (typeof OLYMPIAD_TOPIC_PDFS !== 'undefined' && chNo > 0 && ti >= 0) {
    const key = subjectKey + '_ch' + chNo + '_t' + ti;
    if (OLYMPIAD_TOPIC_PDFS[key]) {
      return OLYMPIAD_TOPIC_PDFS[key].pdfUrl || null;
    }
  }
  // Fallback to chapter PDF if topic PDF not found
  return getChapterPdfUrl(subjectKey, chNo);
}

function getTb(key) {
  // CBSE/NCERT textbook names (check first since keys are short)
  const cbseTbMap = {
    'math': 'NCERT Mathematics', 'math2': 'NCERT Mathematics Class 2', 'math3': 'NCERT Mathematics Class 3',
    'math4': 'NCERT Mathematics Class 4', 'math5': 'NCERT Mathematics Class 5', 'math6': 'NCERT Mathematics Class 6',
    'math7': 'NCERT Mathematics Class 7', 'math8': 'NCERT Mathematics Class 8', 'math9': 'NCERT Mathematics Class 9',
    'math10': 'NCERT Mathematics Class 10', 'math11': 'NCERT Mathematics Class 11', 'math12': 'NCERT Mathematics Class 12',
    'english': 'NCERT English (Rimjhim)', 'english2': 'NCERT English Class 2 (Marigold)',
    'english3': 'NCERT English Class 3 (Marigold)', 'english4': 'NCERT English Class 4 (Marigold)',
    'english5': 'NCERT English Class 5 (Marigold)', 'english6': 'NCERT English Class 6 (Vasant)',
    'english7': 'NCERT English Class 7 (Malika)', 'english8': 'NCERT English Class 8 (Honeydew)',
    'english9': 'NCERT English Class 9 (Beehive)', 'english10': 'NCERT English Class 10 (First Flight)',
    'hindi': 'NCERT Hindi (Rimjhim)', 'hindi2': 'NCERT Hindi Class 2 (Rimjhim)',
    'hindi3': 'NCERT Hindi Class 3 (Rimjhim)', 'hindi4': 'NCERT Hindi Class 4 (Rimjhim)',
    'hindi5': 'NCERT Hindi Class 5 (Rimjhim)', 'hindi6': 'NCERT Hindi Class 6 (Vasant)',
    'hindi7': 'NCERT Hindi Class 7 (Aroh)', 'hindi8': 'NCERT Hindi Class 8 (Aroh)',
    'hindi9': 'NCERT Hindi Class 9 (Kshitij)', 'hindi10': 'NCERT Hindi Class 10 (Kshitij)',
    'evs': 'NCERT EVS', 'evs2': 'NCERT EVS Class 2', 'evs3': 'NCERT EVS Class 3',
    'evs4': 'NCERT EVS Class 4', 'evs5': 'NCERT EVS Class 5',
    'science': 'NCERT Science', 'science3': 'NCERT Science Class 3', 'science4': 'NCERT Science Class 4',
    'science5': 'NCERT Science Class 5', 'science6': 'NCERT Science Class 6', 'science7': 'NCERT Science Class 7',
    'science8': 'NCERT Science Class 8', 'science9': 'NCERT Science Class 9', 'science10': 'NCERT Science Class 10',
    'social': 'NCERT Social Science', 'social6': 'NCERT Social Science Class 6',
    'social7': 'NCERT Social Science Class 7', 'social8': 'NCERT Social Science Class 8',
    'social9': 'NCERT Social Science Class 9', 'social10': 'NCERT Social Science Class 10',
    'computer': 'NCERT Computer Science',
    'physics': 'NCERT Physics Class 11', 'physics12': 'NCERT Physics Class 12',
    'chemistry': 'NCERT Chemistry Class 11', 'chemistry12': 'NCERT Chemistry Class 12',
    'biology': 'NCERT Biology Class 11', 'biology12': 'NCERT Biology Class 12',
    'business': 'NCERT Business Studies Class 11', 'business12': 'NCERT Business Studies Class 12',
    'accountancy': 'NCERT Accountancy Class 11', 'accountancy12': 'NCERT Accountancy Class 12'
  };
  for (const [k, v] of Object.entries(cbseTbMap)) {
    if (key === k || key.startsWith(k + 'Class') || (key.startsWith(k) && !key.match(/[a-z]/i))) return v;
  }
  // ICSE/ISC textbook names
  const icseTbMap = {
    'icseMath': 'Selina/R.S. Aggarwal Mathematics', 'icsePhysics': 'Selina Concise Physics',
    'icseChemistry': 'Selina Concise Chemistry', 'icseBiology': 'Selina Concise Biology',
    'icseCompApp': 'Sumita Arora Computer Applications', 'icseEngLang': 'ICSE English Language',
    'icseEngLit': 'ICSE English Literature', 'icseHindi': 'ICSE Hindi Textbook',
    'icseHistCiv': 'Morning Star History & Civics', 'icseGeography': 'Total Geography',
    'iscPhysics': 'Dharmaraj/S. Chand Physics', 'iscChemistry': 'Dharmaraj Chemistry',
    'iscMath': 'Dharmaraj/S. Chand Mathematics', 'iscBiology': 'Dharmaraj Biology',
    'iscCompSci': 'Sumita Arora Computer Science', 'iscAccountancy': 'S. Chand Accountancy',
    'iscEconomics': 'S. Chand Economics', 'iscBizMgmt': 'S. Chand Business Management'
  };
  for (const [k, v] of Object.entries(icseTbMap)) {
    if (key.includes(k)) return v;
  }
  // IB (PYP/MYP/DP) textbook names
  if (key.startsWith('pyp')) return 'IB Primary Years Programme (PYP) Textbook';
  if (key.startsWith('myp')) return 'IB Middle Years Programme (MYP) Textbook';
  if (key.startsWith('dp')) return 'IB Diploma Programme (DP) Textbook';
  // Olympiad (SOF) textbook names
  if (key.startsWith('imo')) return 'International Mathematics Olympiad (IMO) Textbook';
  if (key.startsWith('iso')) return 'International Science Olympiad (ISO) Textbook';
  if (key.startsWith('ieo')) return 'International English Olympiad (IEO) Textbook';
  if (key.startsWith('igko')) return 'International General Knowledge Olympiad (IGKO) Textbook';
  if (key.startsWith('ico')) return 'International Computer Science Olympiad (ICO) Textbook';
  return 'NCERT/CBSE Textbook';
}

function getUnit(type, concept) {
  const units = {
    math: 'Dimensionless / depends on problem', science: 'SI unit (varies by concept)',
    english: 'N/A', hindi: 'N/A', social: 'N/A', computer: 'N/A', default: 'Varies'
  };
  return units[type] || units.default;
}

function getScientist(type, concept) {
  const scientists = {
    math: 'Mathematicians (varies)', science: 'Relevant physicist/chemist',
    english: 'Author of the text', hindi: 'रचयिता', social: 'Historian/relevant figure',
    computer: 'Computer scientist', default: 'Relevant scholar'
  };
  return scientists[type] || scientists.default;
}

// ===== Template type detection =====
function getTemplateType(key) {
  if (key.includes('Math')) return 'math';
  if (key.includes('EngLang') || key.includes('EngLit') || key.includes('English')) return 'english';
  if (key.includes('Hindi')) return 'hindi';
  if (key.includes('Science') || key.includes('Physics') || key.includes('Chemistry') || key.includes('Biology')) return 'science';
  if (key.includes('HistCiv') || key.includes('Geography')) return 'social';
  if (key.includes('CompApp') || key.includes('CompSci')) return 'computer';
  if (key.includes('Evs')) return 'science';
  if (key.includes('Accountancy') || key.includes('Economics') || key.includes('BizMgmt')) return 'social';
  return 'default';
}

// ===== Main generation function =====
function generateTopicResources(topicStr, chapter, subjectKey, topicIndex) {
  return buildResources(topicStr, chapter, subjectKey, topicIndex);
}

// Export
if (typeof module !== 'undefined') {
  module.exports = { generateTopicResources, getTemplateType, buildResources, KNOWLEDGE };
}
