// Marty's Worksheet — Mission 10: Bolt & the Sky Harbor
// DRAFT — prepared 2026-11-29, NOT committed. For tomorrow (Mon Nov 30),
// when Bhanu said the level goes back to the original/standard level
// after Mission 9's easy confidence-builder day.
// Story: Bolt leaves the Deep Sea Station and rises to a floating
// sky harbor — airships, wind farms, cloud docks. New frontiers from
// the 2026-11-25 cheat-sheet analysis: multiplying decimals, fraction
// division (how many quarters in a whole), volume of a box, symmetry,
// mean with a .5 answer, median of an even set, prime factorisation,
// LCM/GCF, classic logic (Sudoku, always-true/counterexample,
// cryptarithm, working backward, halving search), 7-switch binary,
// XOR chains, grid loops, debugging, gears/belts/levers, wheel rollout.
// Same rules as Missions 3-9: no per-question help field anywhere in
// this file, short 'Tool' lines, explanations for Review.
// 40 questions: 15 MCQ / 25 text. Every answer was checked by hand
// while writing; verify again by node before committing.

const missionConfig = {
    themeTitle: "☁️ Bolt & the Sky Harbor",
    themeColor: "linear-gradient(135deg, #1e3a8a 0%, #0284c7 55%, #7dd3fc 100%)",
    themeIcon: "☁️",
    showStreakCounter: true,
    streakCounter: true,
    enableStreakBonus: true,
    streakThreshold: 3,
    questions: [
        // --- DOCK 1: DECIMAL SKIES & FRACTION DIVISION (Questions 1 - 5) ---
        {
            type: "text",
            question: "<b>Tool: Decimal Times a Whole</b><br><i>How it works:</i> A decimal times a whole number is just repeated adding: 0.5 is a half, so 0.5 six times is three wholes.<br><br><b>Mission:</b> Each cloud crate weighs 0.5 kg. What do 6 crates weigh in kg?",
            answer: "3",
            explanation: "0.5 x 6 = 3 kg — six halves make three wholes."
        },
        {
            type: "mcq",
            question: "<b>Tool: NEW — Decimal Times Decimal</b><br><i>How it works:</i> Multiply the digits as if there were no decimal points (3 x 4 = 12), then put back two decimal places — one from each number. Tenths times tenths gives hundredths.<br><br><b>Mission:</b> What is 0.3 x 0.4?",
            options: ["0.12", "0.7", "1.2", "0.07"],
            answer: "0.12",
            explanation: "3 x 4 = 12, and two decimal places in total gives 0.12."
        },
        {
            type: "text",
            question: "<b>Tool: NEW — How Many Quarters?</b><br><i>How it works:</i> Dividing by a fraction asks how many of that piece fit inside: there are 4 quarters in every whole, so dividing by 1/4 is the same as multiplying by 4.<br><br><b>Mission:</b> Bolt has 2 whole sky-cakes. He cuts them into quarter-cake slices. How many quarter slices does he get?",
            answer: "8",
            explanation: "2 wholes x 4 quarters per whole = 8 slices. (2 divided by 1/4 is 8.)"
        },
        {
            type: "text",
            question: "<b>Tool: Money Decimals</b><br><i>How it works:</i> 2.5 is two wholes and a half. Times 4, the halves pair up into wholes.<br><br><b>Mission:</b> A sky-ticket costs 2.5 coins. How much do 4 tickets cost?",
            answer: "10",
            explanation: "2.5 x 4 = 10 coins. (Four halves make two wholes, plus 2 x 4 = 8.)"
        },
        {
            type: "mcq",
            question: "<b>Tool: Dividing by a Third</b><br><i>How it works:</i> Same move as the quarters: there are 3 thirds in every whole.<br><br><b>Mission:</b> What is 3 divided by 1/3?",
            options: ["9", "1", "3", "6"],
            answer: "9",
            explanation: "3 wholes x 3 thirds per whole = 9. (3 divided by 1/3 is 9.)"
        },

        // --- DOCK 2: VOLUME, SYMMETRY & ANGLES (Questions 6 - 10) ---
        {
            type: "text",
            question: "<b>Tool: NEW — Volume of a Box</b><br><i>How it works:</i> Volume is length x width x height — how many 1-unit cubes fit inside the box. Multiply in any order.<br><br><b>Mission:</b> A cargo crate is 5 m long, 3 m wide and 2 m high. What is its volume in cubic metres?",
            answer: "30",
            explanation: "5 x 3 x 2 = 30 cubic metres."
        },
        {
            type: "mcq",
            question: "<b>Tool: Triangle Area — Round 3</b><br><i>How it works:</i> Still half the rectangle: (base x height) / 2. Bigger numbers, same rule.<br><br><b>Mission:</b> A triangular sail has base 10 m and height 8 m. What is its area in square metres?",
            options: ["40", "80", "18", "20"],
            answer: "40",
            explanation: "10 x 8 = 80, and half of that is 40 square metres."
        },
        {
            type: "text",
            question: "<b>Tool: Parallelogram Area — Round 2</b><br><i>How it works:</i> A parallelogram is base x height with NO halving — the triangle trap again.<br><br><b>Mission:</b> A slanted solar panel is a parallelogram with base 9 m and height 6 m. What is its area in square metres?",
            answer: "54",
            explanation: "9 x 6 = 54 square metres. No halving — that rule belongs to triangles only."
        },
        {
            type: "text",
            question: "<b>Tool: Angles Around a Point — Harder</b><br><i>How it works:</i> Angles around a point always add to 360 degrees, the full turn.<br><br><b>Mission:</b> Four wind vanes meet at a point with angles 120, 80, 70 and one unknown. What is the unknown angle?",
            answer: "90",
            explanation: "120 + 80 + 70 = 270. Full turn: 360 - 270 = 90 degrees."
        },
        {
            type: "mcq",
            question: "<b>Tool: NEW — Lines of Symmetry</b><br><i>How it works:</i> A line of symmetry folds a shape onto itself exactly. A regular hexagon has a fold through every corner AND through every edge midpoint.<br><br><b>Mission:</b> How many lines of symmetry does a regular hexagon have?",
            options: ["6", "3", "4", "2"],
            answer: "6",
            explanation: "Three folds through opposite corners and three through opposite edges: 6 lines in total."
        },

        // --- DOCK 3: DATA & CHANCE, ROUND 2 (Questions 11 - 15) ---
        {
            type: "text",
            question: "<b>Tool: Mean of Four</b><br><i>How it works:</i> Add all the numbers, then divide by how many there are.<br><br><b>Mission:</b> Four airships carry 4, 7, 10 and 11 crates. What is the mean number of crates?",
            answer: "8",
            explanation: "4 + 7 + 10 + 11 = 32, and 32 / 4 = 8 crates."
        },
        {
            type: "mcq",
            question: "<b>Tool: NEW — Median of an Even Set</b><br><i>How it works:</i> With an even count there is no single middle number — the median is halfway between the two middle numbers.<br><br><b>Mission:</b> The wind speeds are 3, 7, 9, 12, 15 and 20. What is the median?",
            options: ["10.5", "9", "12", "10"],
            answer: "10.5",
            explanation: "The two middle numbers are 9 and 12. Halfway between them is (9 + 12) / 2 = 10.5."
        },
        {
            type: "text",
            question: "<b>Tool: Mean That Is Not Whole</b><br><i>How it works:</i> A mean does not have to be a whole number — sometimes the total splits with a half left over.<br><br><b>Mission:</b> What is the mean of 3, 5, 8 and 10? (Type it as a decimal, like 6.5)",
            answer: "6.5",
            explanation: "3 + 5 + 8 + 10 = 26, and 26 / 4 = 6.5."
        },
        {
            type: "mcq",
            question: "<b>Tool: Reading a Bar Graph</b><br><i>How it works:</i> Read each bar's height against the scale, then compare — the tallest bar wins.<br><br><b>Mission:</b> Rocket launches by day: Monday 5, Tuesday 8, Wednesday 6, Thursday 9. On which day were the MOST rockets launched?",
            options: ["Thursday", "Tuesday", "Wednesday", "Monday"],
            answer: "Thursday",
            explanation: "Thursday's bar reaches 9 — taller than Tuesday's 8, Wednesday's 6 and Monday's 5."
        },
        {
            type: "text",
            question: "<b>Tool: Win Rate as a Percent — Round 2</b><br><i>How it works:</i> Wins divided by tries, scaled to out of 100. 15 out of 25 is the same rate as 60 out of 100.<br><br><b>Mission:</b> In sky races, Bolt won 15 out of 25. What is his win rate as a percent?",
            answer: "60",
            explanation: "15/25 = 3/5 = 60/100, so Bolt's win rate is 60%."
        },

        // --- DOCK 4: PRIMES, FACTORS, LCM & GCF (Questions 16 - 20) ---
        {
            type: "mcq",
            question: "<b>Tool: NEW — Prime Factorisation</b><br><i>How it works:</i> Break a number into prime pieces only: 36 splits into 6 x 6, and each 6 splits into 2 x 3.<br><br><b>Mission:</b> Which is the prime factorisation of 36?",
            options: ["2 x 2 x 3 x 3", "2 x 3 x 6", "4 x 9", "2 x 18"],
            answer: "2 x 2 x 3 x 3",
            explanation: "36 = 6 x 6 = (2 x 3) x (2 x 3) = 2 x 2 x 3 x 3. The other options still contain composite numbers."
        },
        {
            type: "text",
            question: "<b>Tool: LCM — When Cycles Meet</b><br><i>How it works:</i> The LCM is the first number that is a multiple of BOTH numbers. List multiples until they meet.<br><br><b>Mission:</b> What is the lowest common multiple of 6 and 8?",
            answer: "24",
            explanation: "Multiples of 6: 6, 12, 18, 24. Multiples of 8: 8, 16, 24. They first meet at 24."
        },
        {
            type: "text",
            question: "<b>Tool: GCF — Biggest Shared Factor</b><br><i>How it works:</i> List the factors of each number and take the biggest one they share.<br><br><b>Mission:</b> What is the greatest common factor of 18 and 24?",
            answer: "6",
            explanation: "Factors of 18: 1, 2, 3, 6, 9, 18. Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24. Biggest shared: 6."
        },
        {
            type: "mcq",
            question: "<b>Tool: Prime Spotter</b><br><i>How it works:</i> A prime has exactly two factors: 1 and itself. Check each number for a divisor other than 1 and itself.<br><br><b>Mission:</b> Which of these numbers is PRIME?",
            options: ["29", "27", "33", "39"],
            answer: "29",
            explanation: "27 = 3 x 9, 33 = 3 x 11, 39 = 3 x 13. Only 29 has no divisor except 1 and 29."
        },
        {
            type: "text",
            question: "<b>Tool: Flashing Beacons</b><br><i>How it works:</i> Two repeating cycles meet again after their LCM seconds.<br><br><b>Mission:</b> One beacon flashes every 9 seconds and another every 12 seconds. They flash together now. In how many seconds do they next flash together?",
            answer: "36",
            explanation: "Multiples of 9: 9, 18, 27, 36. Multiples of 12: 12, 24, 36. They meet at 36 seconds."
        },

        // --- DOCK 5: CLASSIC LOGIC RETURNS (Questions 21 - 25) ---
        {
            type: "text",
            question: "<b>Tool: Sudoku Cell Hunt</b><br><i>How it works:</i> In 4x4 Sudoku each row and each column holds 1, 2, 3 and 4 exactly once. The missing cell must be the number its row AND its column are both missing.<br><br><b>Mission:</b> The grid: Row 1: 1, 2, 3, 4. Row 2: 3, 4, _, 2. Row 3: 2, 1, 4, 3. Row 4: 4, 3, 2, 1. What number goes in the blank in Row 2?",
            answer: "1",
            explanation: "Row 2 has 3, 4 and 2 — it is missing 1. Column 3 has 3, 4 and 2 — it is also missing 1. So the blank is 1."
        },
        {
            type: "mcq",
            question: "<b>Tool: NEW — Always True or One Counterexample?</b><br><i>How it works:</i> A claim about ALL numbers dies with a single counterexample — one example that breaks it.<br><br><b>Mission:</b> Which of these claims is FALSE?",
            options: ["The product of two odd numbers is even", "The sum of two even numbers is even", "The product of two even numbers is even", "An odd number plus an even number is odd"],
            answer: "The product of two odd numbers is even",
            explanation: "Counterexample: 3 x 5 = 15, which is odd — so the claim is false. Odd x odd is always odd."
        },
        {
            type: "text",
            question: "<b>Tool: Cryptarithm — Double It</b><br><i>How it works:</i> A letter stands for one digit everywhere it appears. Doubling a 3-digit number to reach 702 means the number itself is half of 702.<br><br><b>Mission:</b> In ABC + ABC = 702, each letter is a different digit. What is the number ABC?",
            answer: "351",
            explanation: "702 / 2 = 351, so A = 3, B = 5, C = 1 — three different digits. Check: 351 + 351 = 702."
        },
        {
            type: "text",
            question: "<b>Tool: Working Backward — Machine</b><br><i>How it works:</i> Undo the machine in reverse: the last step undoes first. The machine multiplies by 3, then subtracts 5.<br><br><b>Mission:</b> Bolt's machine multiplies a number by 3, then subtracts 5, and the output is 25. What number went in?",
            answer: "10",
            explanation: "Undo: 25 + 5 = 30, then 30 / 3 = 10. Check: 10 x 3 - 5 = 25."
        },
        {
            type: "mcq",
            question: "<b>Tool: Halving Search</b><br><i>How it works:</i> Each yes/no question splits the possible numbers in half. Track the range after every answer.<br><br><b>Mission:</b> Marty thinks of a number from 1 to 100. Greater than 50? YES. Greater than 75? NO. Greater than 62? YES. Greater than 68? NO. Which range must the number be in?",
            options: ["63 to 68", "51 to 62", "69 to 75", "76 to 100"],
            answer: "63 to 68",
            explanation: "After the answers the number is above 62 and at most 68: 63, 64, 65, 66, 67 or 68."
        },

        // --- DOCK 6: COMPUTING — SKY SYSTEMS (Questions 26 - 30) ---
        {
            type: "text",
            question: "<b>Tool: Seven-Switch Binary Panel</b><br><i>How it works:</i> Seven switches worth 64, 32, 16, 8, 4, 2, 1. ON switches add up; OFF switches add nothing.<br><br><b>Mission:</b> The panel shows 1-0-1-0-1-0-1 (switches 64, 32, 16, 8, 4, 2, 1 in order). How much power flows?",
            answer: "85",
            explanation: "64 + 16 + 4 + 1 = 85. The 32, 8 and 2 switches are OFF."
        },
        {
            type: "mcq",
            question: "<b>Tool: XOR Gate</b><br><i>How it works:</i> XOR means 'exactly one': it outputs 1 only when the two inputs are DIFFERENT.<br><br><b>Mission:</b> An XOR gate gets inputs 1 and 0. What is its output?",
            options: ["1", "0", "2", "It depends"],
            answer: "1",
            explanation: "The inputs are different (1 and 0), so XOR outputs 1."
        },
        {
            type: "text",
            question: "<b>Tool: Grid Loop — Three Turns</b><br><i>How it works:</i> Run the loop step by step: forward 2, turn right, and repeat. Track the position AND the facing after each turn.<br><br><b>Mission:</b> Bolt starts at (0, 0) facing North and runs REPEAT 3: (forward 2, turn right). Where does he end? (Type it like (2, 0))",
            answer: "(2, 0)",
            explanation: "North to (0, 2), turn East to (2, 2), turn South to (2, 0). Three moves end at (2, 0), facing West."
        },
        {
            type: "text",
            question: "<b>Tool: Memory Counter</b><br><i>How it works:</i> A counter is a variable updated step by step — work through the program in order, one line at a time.<br><br><b>Mission:</b> The counter starts at 5. Then: add 7, multiply by 2, subtract 4. What is the counter now?",
            answer: "20",
            explanation: "5 + 7 = 12, then 12 x 2 = 24, then 24 - 4 = 20."
        },
        {
            type: "mcq",
            question: "<b>Tool: Debugging — Off By One</b><br><i>How it works:</i> If a loop ran fewer times than planned, the distance travelled tells you how many repeats actually happened.<br><br><b>Mission:</b> The program says REPEAT 4: forward 3. Bolt should travel 12 steps, but he only travelled 9. How many repeats actually ran?",
            options: ["3", "4", "2", "5"],
            answer: "3",
            explanation: "9 / 3 = 3 repeats ran. One repeat was skipped — the classic off-by-one bug."
        },

        // --- DOCK 7: HOW THINGS WORK — WIND & GEARS (Questions 31 - 35) ---
        {
            type: "mcq",
            question: "<b>Tool: Gear Ratios — Bigger</b><br><i>How it works:</i> Teeth divided by teeth is the speed multiplier: a 48-tooth gear driving a 12-tooth gear spins the small one 4 times per big turn.<br><br><b>Mission:</b> A 48-tooth gear drives a 12-tooth gear. The big gear turns 3 times. How many turns does the small gear make?",
            options: ["12", "4", "9", "36"],
            answer: "12",
            explanation: "48 / 12 = 4 turns per big turn. 4 x 3 = 12 turns."
        },
        {
            type: "mcq",
            question: "<b>Tool: Belt Drive Direction</b><br><i>How it works:</i> Meshed gears FLIP direction, but a belt does NOT flip — the driven pulley follows the driver.<br><br><b>Mission:</b> Two pulleys are joined by a belt. The driver pulley turns clockwise. Which way does the driven pulley turn?",
            options: ["Clockwise", "Anticlockwise", "It does not turn", "It turns twice as fast"],
            answer: "Clockwise",
            explanation: "A belt drive keeps the direction: the driven pulley turns clockwise too."
        },
        {
            type: "text",
            question: "<b>Tool: Balance Lever</b><br><i>How it works:</i> A lever balances when weight x distance is equal on both sides.<br><br><b>Mission:</b> On the left, 6 kg sits 4 m from the pivot. On the right, a weight sits 3 m from the pivot. How many kg must it be to balance?",
            answer: "8",
            explanation: "Left side: 6 x 4 = 24. Right side needs 24 too: 24 / 3 = 8 kg."
        },
        {
            type: "text",
            question: "<b>Tool: Wheel Rollout</b><br><i>How it works:</i> Distance divided by circumference is the number of turns. Each turn rolls the wheel forward by one circumference.<br><br><b>Mission:</b> A wheel has circumference 2 m. How many full turns does it make to travel 30 m?",
            answer: "15",
            explanation: "30 / 2 = 15 turns."
        },
        {
            type: "text",
            question: "<b>Tool: Unit Rate — Probes</b><br><i>How it works:</i> Find the rate for ONE first, then scale up to any count.<br><br><b>Mission:</b> Six probes scan 36 items per minute. At the same rate, how many items per minute do 9 probes scan?",
            answer: "54",
            explanation: "One probe: 36 / 6 = 6 per minute. Nine probes: 9 x 6 = 54 per minute."
        },

        // --- DOCK 8: THE SKY HARBOR GAUNTLET (Questions 36 - 40) ---
        {
            type: "text",
            question: "<b>Gauntlet Lock 1: Percent Then Fraction</b><br><i>How it works:</i> Two tools in sequence: first the percent of the starting total, then a fraction of what REMAINS.<br><br><b>Mission:</b> The harbor stores 240 power units. It spends 25% of them, then spends 1/3 of what remains. How many units are left?",
            answer: "120",
            explanation: "25% of 240 is 60, leaving 180. Then 1/3 of 180 is 60, leaving 120 units."
        },
        {
            type: "text",
            question: "<b>Gauntlet Lock 2: Working Backward — Three Steps</b><br><i>How it works:</i> Undo every step in reverse order: halve undoes doubling, subtract undoes adding.<br><br><b>Mission:</b> Marty picks a number, doubles it, adds 18, then halves the result — and gets 29. What number did he pick?",
            answer: "20",
            explanation: "Undo: 29 x 2 = 58, then 58 - 18 = 40, then 40 / 2 = 20. Check: 20 doubled is 40, + 18 = 58, halved is 29."
        },
        {
            type: "mcq",
            question: "<b>Gauntlet Lock 3: Mastermind Returns</b><br><i>How it works:</i> Combine ALL the feedback before deciding — the third guess, where both digits are right but swapped, is the one that locks the order. The secret is a 2-digit code with different digits.<br><br><b>Mission:</b> Guess 4-7: one digit correct, right place. Guess 7-9: one digit correct, right place. Guess 9-4: BOTH digits correct, both in the wrong place. What is the code?",
            options: ["49", "94", "47", "79"],
            answer: "49",
            explanation: "The third guess proves 9 and 4 are both in the code, swapped — so the code is 49. The other feedback agrees: 4 is in its right place in guess 1, and 9 is in its right place in guess 2."
        },
        {
            type: "text",
            question: "<b>Gauntlet Lock 4: Power Accumulation</b><br><i>How it works:</i> A full accumulation run: percent first (15% of the start), then the plain amounts, in order.<br><br><b>Mission:</b> The harbor starts the day with 600 power units. It spends 15% on lights, spends 80 units on motors, then gains 150 units from the wind farm. How many units remain?",
            answer: "580",
            explanation: "15% of 600 is 90, so 600 - 90 = 510. Then 510 - 80 = 430, and 430 + 150 = 580 units."
        },
        {
            type: "text",
            question: "<b>Gauntlet Lock 5: The Shortfall</b><br><i>How it works:</i> Add the three sources first — the wind is twice the solar, the batteries give half of their sum — then compare with the target.<br><br><b>Mission:</b> The harbor needs 1000 power units. Solar gives 180, wind gives twice the solar, and batteries give half of solar-plus-wind combined. How many units SHORT is the harbor?",
            answer: "190",
            explanation: "Wind: 2 x 180 = 360. Solar + wind = 540. Batteries: half of 540 = 270. Total: 180 + 360 + 270 = 810. Shortfall: 1000 - 810 = 190 units."
        }
    ]
};
