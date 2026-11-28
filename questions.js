// Marty's Worksheet — Mission 8: Bolt & the Deep Sea Station
// Drop-in replacement for questions.js in worksheet-app
// Story: Bolt descends to a research station on the ocean floor.
// Depth below the surface is written with negative numbers, which makes
// this the perfect home for the next frontiers from the 2026-11-25
// cheat-sheet analysis: adding/subtracting negatives as real operations,
// fraction MULTIPLICATION, formal ratio & proportion, angles around a
// point, parallelogram area, 2-digit divisors, and probability with
// sample spaces (coins, dice, spinners). Triangle area, straight-line
// angles and percent-of-a-quantity return for a second round.
// Same rules as Missions 3-7: no per-question help field anywhere in
// this file, short 'Tool' lines, explanations for Review.

const missionConfig = {
    themeTitle: "🌊 Bolt & the Deep Sea Station",
    themeColor: "linear-gradient(135deg, #082f49 0%, #0e7490 55%, #22d3ee 100%)",
    themeIcon: "🌊",
    showStreakCounter: true,
    streakCounter: true,
    enableStreakBonus: true,
    streakThreshold: 3,
    questions: [
        // --- LAB 1: BELOW ZERO (Questions 1 - 5) ---
        {
            type: "text",
            question: "<b>Tool: Depth Dial</b><br><i>How it works:</i> Depths below the surface are negative numbers. Rising ADDS to the depth number; sinking makes it more negative.<br><br><b>Mission:</b> Bolt's submarine sits at -30 metres. It rises 12 metres. What is its new depth? (Type it with the minus sign, like -18)",
            answer: "-18",
            explanation: "-30 + 12 = -18. Rising 12 metres from 30 down leaves him 18 metres below the surface."
        },
        {
            type: "text",
            question: "<b>Tool: Temperature Dropper</b><br><i>How it works:</i> A temperature DROP below zero keeps going in the negative direction: -8 and 5 colder is not -3, it is further from zero.<br><br><b>Mission:</b> The water outside the station is -8 degrees. Overnight it gets 5 degrees colder. What is the new temperature?",
            answer: "-13",
            explanation: "-8 - 5 = -13 degrees. Colder means further below zero."
        },
        {
            type: "mcq",
            question: "<b>Tool: Negative Comparator</b><br><i>How it works:</i> With negative numbers, the one FURTHER from zero is SMALLER — the opposite of positives. -9 is less than -4, even though 9 beats 4.<br><br><b>Mission:</b> Two depth gauges read -9 degrees and -4 degrees. Which reading is COLDER?",
            options: ["-9", "-4", "They are equal"],
            answer: "-9",
            explanation: "-9 is further below zero than -4, so -9 is colder (and smaller)."
        },
        {
            type: "text",
            question: "<b>Tool: Depth Trip Tracker</b><br><i>How it works:</i> Chain the moves in order, updating the depth after each one: sink = subtract, rise = add.<br><br><b>Mission:</b> A probe starts at -6 metres. It sinks 9 metres, then rises 4 metres. Where does it end?",
            answer: "-11",
            explanation: "-6 - 9 = -15, then -15 + 4 = -11 metres."
        },
        {
            type: "text",
            question: "<b>Tool: Distance Between Negatives</b><br><i>How it works:</i> The gap between two negative numbers is found by counting from one to the other on the number line — or subtracting and taking the positive size.<br><br><b>Mission:</b> One fish swims at -3 metres and another at -11 metres. How many metres apart are they vertically?",
            answer: "8",
            explanation: "From -11 up to -3 is 8 steps on the number line, so they are 8 metres apart."
        },

        // --- LAB 2: FRACTION MULTIPLIER (Questions 6 - 10) ---
        {
            type: "mcq",
            question: "<b>Tool: NEW — Fraction of a Fraction</b><br><i>How it works:</i> 'Of' means multiply, and fractions multiply straight across: tops with tops, bottoms with bottoms. Half of a quarter is a smaller piece than either.<br><br><b>Mission:</b> Marty eats 1/2 of the 1/4 of a pizza that was left. What fraction of the WHOLE pizza did he eat?",
            options: ["1/8", "2/4", "1/6", "3/4"],
            answer: "1/8",
            explanation: "1/2 x 1/4 = 1/8. Half of a quarter-slice is an eighth of the whole pizza."
        },
        {
            type: "text",
            question: "<b>Tool: Fraction Times a Whole</b><br><i>How it works:</i> Multiplying a fraction by a whole number is the same 'of a set' move as before: divide by the denominator, multiply by the numerator — it is just written as a multiplication now.<br><br><b>Mission:</b> The station has 12 oxygen tanks and 2/3 of them are full. How many full tanks is that? (Work out 2/3 x 12)",
            answer: "8",
            explanation: "12 / 3 = 4 per third, and 2 x 4 = 8 full tanks."
        },
        {
            type: "mcq",
            question: "<b>Tool: Third of a Third</b><br><i>How it works:</i> Straight across again: 1/3 x 1/3 multiplies the denominators 3 x 3.<br><br><b>Mission:</b> What is 1/3 x 1/3?",
            options: ["1/9", "2/3", "1/6", "2/6"],
            answer: "1/9",
            explanation: "1 x 1 = 1 on top, 3 x 3 = 9 on the bottom: 1/9."
        },
        {
            type: "mcq",
            question: "<b>Tool: Multiply and Simplify</b><br><i>How it works:</i> Multiply straight across first, then simplify the answer like any fraction: 6/15 has a common factor of 3.<br><br><b>Mission:</b> What is 2/3 x 3/5, in its simplest form?",
            options: ["2/5", "5/8", "1/2", "6/8"],
            answer: "2/5",
            explanation: "2/3 x 3/5 = 6/15, and 6/15 simplifies (divide top and bottom by 3) to 2/5."
        },
        {
            type: "mcq",
            question: "<b>Tool: Fraction Product Check</b><br><i>How it works:</i> Same straight-across rule — and notice the answer is SMALLER than both starting fractions. Multiplying two proper fractions always shrinks.<br><br><b>Mission:</b> What is 3/4 x 1/2?",
            options: ["3/8", "4/6", "1/2", "3/4"],
            answer: "3/8",
            explanation: "3 x 1 = 3 on top, 4 x 2 = 8 on the bottom: 3/8."
        },

        // --- LAB 3: RATIO & PROPORTION BAY (Questions 11 - 15) ---
        {
            type: "mcq",
            question: "<b>Tool: NEW — Ratio Simplifier</b><br><i>How it works:</i> A ratio compares two amounts, like 6 red fish to 9 blue fish. It simplifies exactly like a fraction: divide both sides by the same number.<br><br><b>Mission:</b> A reef has 6 red fish and 9 blue fish. What is the ratio of red to blue in its simplest form?",
            options: ["2:3", "3:2", "6:9", "1:3"],
            answer: "2:3",
            explanation: "Divide both sides by 3: 6:9 becomes 2:3."
        },
        {
            type: "text",
            question: "<b>Tool: Unit Rate Finder</b><br><i>How it works:</i> A unit rate is the amount for ONE of something: total divided by the count. It lets you compare speeds and prices fairly.<br><br><b>Mission:</b> Bolt's scooter travels 120 metres in 4 seconds. How many metres does it travel in ONE second?",
            answer: "30",
            explanation: "120 / 4 = 30 metres per second."
        },
        {
            type: "mcq",
            question: "<b>Tool: Map Scale Reader</b><br><i>How it works:</i> A scale is a proportion: every 1 cm on the map stands for the same real distance. Multiply the map distance by the scale value.<br><br><b>Mission:</b> On the station map, 1 cm stands for 5 km of ocean. The wreck is 7 cm away on the map. How far is it really?",
            options: ["35", "12", "30", "40"],
            answer: "35",
            explanation: "7 x 5 = 35 km."
        },
        {
            type: "text",
            question: "<b>Tool: Proportion Solver</b><br><i>How it works:</i> In a fair proportion, find the price of ONE first, then scale up to any amount.<br><br><b>Mission:</b> Three dive tickets cost 18 coins. At the same rate, how many coins do 5 tickets cost?",
            answer: "30",
            explanation: "One ticket: 18 / 3 = 6 coins. Five tickets: 5 x 6 = 30 coins."
        },
        {
            type: "text",
            question: "<b>Tool: Ratio Sharing</b><br><i>How it works:</i> To share in a ratio, add the parts to find the size of ONE part, then give out the parts.<br><br><b>Mission:</b> Marty and Bolt share 20 shells in the ratio 3:2 (Marty gets 3 parts, Bolt gets 2). How many shells does Marty get?",
            answer: "12",
            explanation: "Total parts: 3 + 2 = 5. One part: 20 / 5 = 4 shells. Marty's 3 parts: 3 x 4 = 12 shells."
        },

        // --- LAB 4: PERCENT POWER PLANT — ROUND 2 (Questions 16 - 20) ---
        {
            type: "text",
            question: "<b>Tool: Double-Ten Percent</b><br><i>How it works:</i> 20% is just 10% twice. Find 10% (divide by 10), then double it.<br><br><b>Mission:</b> What is 20% of 60?",
            answer: "12",
            explanation: "10% of 60 is 6. Double it: 20% is 12."
        },
        {
            type: "mcq",
            question: "<b>Tool: 75% as Three Quarters</b><br><i>How it works:</i> 75% is the percent twin of the fraction 3/4. When a percent matches a friendly fraction, use the fraction.<br><br><b>Mission:</b> The station batteries are at 75% of their 40-unit capacity. How many units is that?",
            options: ["30", "25", "35", "75"],
            answer: "30",
            explanation: "75% = 3/4, and 3/4 of 40 is 30 units."
        },
        {
            type: "text",
            question: "<b>Tool: Half-of-Ten Percent</b><br><i>How it works:</i> 5% is half of 10% — the same split the Percent Splitter used in the Archive, on a bigger number.<br><br><b>Mission:</b> What is 5% of 200?",
            answer: "10",
            explanation: "10% of 200 is 20, and half of that is 10."
        },
        {
            type: "text",
            question: "<b>Tool: Percent Remaining</b><br><i>How it works:</i> Using 35% means 65% remains. Find the percent of the amount that is LEFT, not the part used.<br><br><b>Mission:</b> A power cell holds 200 units. The station uses 35% of it. How many units REMAIN?",
            answer: "130",
            explanation: "35% of 200 is 70 used. Remaining: 200 - 70 = 130 units."
        },
        {
            type: "text",
            question: "<b>Tool: Ten Percent Off</b><br><i>How it works:</i> A 10% discount is the friendliest sale maths there is: knock off one tenth (divide by 10) and subtract.<br><br><b>Mission:</b> A waterproof torch costs 90 coins, on sale at 10% off. What is the sale price?",
            answer: "81",
            explanation: "10% of 90 is 9. Sale price: 90 - 9 = 81 coins."
        },

        // --- LAB 5: ANGLES & SHAPES WORKSHOP (Questions 21 - 25) ---
        {
            type: "text",
            question: "<b>Tool: NEW — Angles Around a Point</b><br><i>How it works:</i> Angles that meet at one point make a full turn: they always add to 360 degrees. A straight line was a half-turn (180); this is the whole spin.<br><br><b>Mission:</b> Bolt's sonar sweeps around a point in four angles: 100, 90, 60 and one unknown. What is the unknown angle?",
            answer: "110",
            explanation: "100 + 90 + 60 = 250. Full turn: 360 - 250 = 110 degrees."
        },
        {
            type: "mcq",
            question: "<b>Tool: Straight Line Return</b><br><i>How it works:</i> The Archive rule again: angles on a straight line add to 180. This time the known angle is not a round number.<br><br><b>Mission:</b> Two angles sit on a straight line. One is 38 degrees. What is the other?",
            options: ["142", "152", "138", "42"],
            answer: "142",
            explanation: "180 - 38 = 142 degrees."
        },
        {
            type: "text",
            question: "<b>Tool: Triangle Area — Bigger</b><br><i>How it works:</i> Still half the rectangle: (base x height) / 2. Watch for the rectangle product being an odd-looking number — halve carefully.<br><br><b>Mission:</b> A triangular sail has base 12 m and height 5 m. What is its area in square metres?",
            answer: "30",
            explanation: "12 x 5 = 60, and half of that is 30 square metres."
        },
        {
            type: "text",
            question: "<b>Tool: NEW — Parallelogram Area</b><br><i>How it works:</i> A parallelogram (a slanted rectangle) has area base x height — NO halving. It is a triangle's close cousin, and mixing the two rules up is the classic trap.<br><br><b>Mission:</b> A slanted station window is a parallelogram with base 7 m and height 4 m. What is its area in square metres?",
            answer: "28",
            explanation: "7 x 4 = 28 square metres. No halving — that rule belongs to triangles only."
        },
        {
            type: "text",
            question: "<b>Tool: The Third Angle</b><br><i>How it works:</i> A triangle's three angles always add to 180 degrees, so the missing one is 180 minus the two you know.<br><br><b>Mission:</b> A triangle has angles of 55 degrees and 65 degrees. What is the third angle?",
            answer: "60",
            explanation: "55 + 65 = 120, and 180 - 120 = 60 degrees."
        },

        // --- LAB 6: DIVISION DOCK (Questions 26 - 30) ---
        {
            type: "mcq",
            question: "<b>Tool: Two-Digit Divisor — Twelves</b><br><i>How it works:</i> Dividing by a 2-digit number uses the same times-table knowledge backwards: how many 12s live in 96?<br><br><b>Mission:</b> What is 96 divided by 12?",
            options: ["8", "7", "9", "12"],
            answer: "8",
            explanation: "8 x 12 = 96, so 96 / 12 = 8."
        },
        {
            type: "text",
            question: "<b>Tool: Two-Digit Divisor — Fifteens</b><br><i>How it works:</i> Build up in chunks: 15 x 10 = 150, then count how many more 15s fit in what is left.<br><br><b>Mission:</b> A rope 225 metres long is cut into 15-metre pieces. How many pieces are there?",
            answer: "15",
            explanation: "15 x 15 = 225, so there are 15 pieces."
        },
        {
            type: "text",
            question: "<b>Tool: Chunking Thirteens</b><br><i>How it works:</i> For awkward divisors, take a big friendly chunk first (13 x 20 is easy to check), then see what remains.<br><br><b>Mission:</b> What is 260 divided by 13?",
            answer: "20",
            explanation: "13 x 20 = 260 exactly, so 260 / 13 = 20."
        },
        {
            type: "text",
            question: "<b>Tool: Remainder Round-Up</b><br><i>How it works:</i> Sometimes a remainder means you need one MORE group: 17 people in boats of 4 leaves 1 person standing on the dock — and they need a boat too.<br><br><b>Mission:</b> Seventeen explorers must cross to the station. Each boat holds 4 explorers. How many boats are needed to carry EVERYONE?",
            answer: "5",
            explanation: "17 / 4 = 4 remainder 1. Four full boats plus one more for the last explorer: 5 boats."
        },
        {
            type: "text",
            question: "<b>Tool: Big Division</b><br><i>How it works:</i> Thousands divide the same way: how many 8s in 1000? Halve your way there: 1000 / 2 = 500, / 2 = 250, / 2 = 125 — three halvings make a division by 8.<br><br><b>Mission:</b> What is 1000 divided by 8?",
            answer: "125",
            explanation: "Halving three times: 1000, 500, 250, 125. So 1000 / 8 = 125."
        },

        // --- LAB 7: CHANCE COVE (Questions 31 - 35) ---
        {
            type: "mcq",
            question: "<b>Tool: NEW — Sample Space: Two Coins</b><br><i>How it works:</i> List EVERY equally-likely outcome first — the sample space. Two coins give: HH, HT, TH, TT. Four outcomes, and only one is double heads.<br><br><b>Mission:</b> Marty flips two fair coins. What is the probability that BOTH land on heads?",
            options: ["1/4", "1/2", "3/4", "1/3"],
            answer: "1/4",
            explanation: "Four equally-likely outcomes (HH, HT, TH, TT) and only HH is double heads: 1/4."
        },
        {
            type: "mcq",
            question: "<b>Tool: Dice Probability</b><br><i>How it works:</i> A fair die has 6 equally-likely faces, so any single face is 1 out of 6.<br><br><b>Mission:</b> Bolt rolls one fair six-sided die. What is the probability he rolls a 6?",
            options: ["1/6", "1/2", "6/6", "1/3"],
            answer: "1/6",
            explanation: "One winning face out of six equally-likely faces: 1/6."
        },
        {
            type: "mcq",
            question: "<b>Tool: Spinner Sample Space</b><br><i>How it works:</i> Count the winning sections, count ALL the sections, then simplify — the Archive's probability rule on a bigger spinner.<br><br><b>Mission:</b> A spinner has 8 equal sections numbered 1 to 8. What is the probability of landing on an EVEN number, simplified?",
            options: ["1/2", "3/8", "1/4", "5/8"],
            answer: "1/2",
            explanation: "Evens are 2, 4, 6, 8: four of eight sections, 4/8, which simplifies to 1/2."
        },
        {
            type: "mcq",
            question: "<b>Tool: Simplify the Chance</b><br><i>How it works:</i> Probability answers should be simplified like any fraction: 6 out of 8 is the same chance as 3 out of 4.<br><br><b>Mission:</b> A treasure pouch holds 6 gold shells and 2 plain shells. Marty grabs one without looking. What is the probability it is gold, simplified?",
            options: ["3/4", "6/2", "1/4", "2/8"],
            answer: "3/4",
            explanation: "6 gold out of 8 total is 6/8, which simplifies to 3/4."
        },
        {
            type: "text",
            question: "<b>Tool: Win Rate as a Percent</b><br><i>How it works:</i> Experimental probability can be written as a percent: wins divided by tries, out of 100. 12 out of 20 scales to 60 out of 100.<br><br><b>Mission:</b> In training races, Bolt won 12 out of 20. What is his win rate as a percent?",
            answer: "60",
            explanation: "12/20 = 60/100, so Bolt's win rate is 60%."
        },

        // --- LAB 8: THE STATION CORE GAUNTLET (Questions 36 - 40) ---
        {
            type: "text",
            question: "<b>Gauntlet Lock 1: The Deep Descent</b><br><i>How it works:</i> Chain the depth moves in order, just like the probe tracker — sink subtracts, rise adds, and the number stays negative until it crosses zero.<br><br><b>Mission:</b> The station elevator starts at -45 metres. It sinks another 15 metres, then rises 25 metres. Where does it stop?",
            answer: "-35",
            explanation: "-45 - 15 = -60, then -60 + 25 = -35 metres."
        },
        {
            type: "text",
            question: "<b>Gauntlet Lock 2: Fraction Then Subtract</b><br><i>How it works:</i> Two tools in sequence: first the fraction of the set, then the plain subtraction.<br><br><b>Mission:</b> The crew stores 80 oxygen bottles. Marty loads 3/4 of them onto the sub, then the crew uses 10 of the loaded bottles. How many loaded bottles are left?",
            answer: "50",
            explanation: "3/4 of 80 is 60 loaded. Then 60 - 10 = 50 bottles left."
        },
        {
            type: "text",
            question: "<b>Gauntlet Lock 3: The Great Fin</b><br><i>How it works:</i> Triangle area with bigger numbers — rectangle first, then halve.<br><br><b>Mission:</b> The station's great fin is a triangle with base 14 m and height 6 m. What is its area in square metres?",
            answer: "42",
            explanation: "14 x 6 = 84, and half of that is 42 square metres."
        },
        {
            type: "mcq",
            question: "<b>Gauntlet Lock 4: Mastermind Returns</b><br><i>How it works:</i> Combine ALL the feedback before deciding — the third guess, where both digits are right but swapped, is the one that locks the order. The secret is a 2-digit code with different digits.<br><br><b>Mission:</b> Guess 6-9: one digit correct, right place. Guess 9-3: one digit correct, right place. Guess 3-6: BOTH digits correct, both in the wrong place. What is the code?",
            options: ["63", "36", "69", "93"],
            answer: "63",
            explanation: "The third guess proves 3 and 6 are both in the code, swapped — so the code is 63. The other feedback agrees: 6 is in its right place in guess 1, and 3 is in its right place in guess 2."
        },
        {
            type: "text",
            question: "<b>Gauntlet Lock 5: Station Power Finale</b><br><i>How it works:</i> A full accumulation run: start with the total, apply each change in order — percent first (10% twice), then the plain amounts.<br><br><b>Mission:</b> The station starts the day with 500 power units. It spends 20% on lights, spends 75 units on motors, then gains 50 units from the solar kelp farm. How many units remain?",
            answer: "375",
            explanation: "20% of 500 is 100, so 500 - 100 = 400. Then 400 - 75 = 325, and 325 + 50 = 375 units."
        }
    ]
};
