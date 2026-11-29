// Marty's Worksheet — Mission 9: Bolt & the Deep Sea Station: The Calm Currents
// Drop-in replacement for questions.js in worksheet-app
// A deliberate EASY day (Bhanu's call, 2026-11-29): a confidence builder
// so Marty keeps his interest, with a return to the standard level
// planned for the next mission. Same concept families as Mission 8 —
// negatives, fractions, percent, geometry, ratio, division, data &
// chance — but with friendlier numbers, rounder values, one less step
// per question, and a few more multiple-choice questions. Bolt revisits
// the Deep Sea Station on a calm day: no storms, no gauntlet, just a
// smooth cruise past everything he has already learned to do.
// Same rules as Missions 3-8: no per-question help field anywhere in
// this file, short 'Tool' lines, explanations for Review.

const missionConfig = {
    themeTitle: "🌊 Bolt & the Deep Sea Station: The Calm Currents",
    themeColor: "linear-gradient(135deg, #0c4a6e 0%, #0891b2 50%, #67e8f9 100%)",
    themeIcon: "🌊",
    showStreakCounter: true,
    streakCounter: true,
    enableStreakBonus: true,
    streakThreshold: 3,
    questions: [
        // --- BAY 1: WARM-UP (Questions 1 - 5) ---
        {
            type: "text",
            question: "<b>Tool: Bridge Through Ten</b><br><i>How it works:</i> Add in two hops: first jump to the next round ten, then add what is left.<br><br><b>Mission:</b> The station crew collects 28 shells in the morning and 7 more after lunch. How many shells in total?",
            answer: "35",
            explanation: "28 + 2 = 30, then 30 + 5 = 35 shells."
        },
        {
            type: "text",
            question: "<b>Tool: Counting Up</b><br><i>How it works:</i> For a subtraction, count UP from the smaller number to the bigger one — the distance between them is the answer.<br><br><b>Mission:</b> The station tank held 50 litres of water. The crew used 17 litres. How many litres are left?",
            answer: "33",
            explanation: "Count up from 17: 17 to 20 is 3, 20 to 50 is 30. Total distance: 3 + 30 = 33."
        },
        {
            type: "mcq",
            question: "<b>Tool: Skip Counting</b><br><i>How it works:</i> Six fives is just counting by fives, six times: 5, 10, 15, 20, 25, 30.<br><br><b>Mission:</b> Six starfish each have 5 arms. How many arms in total?",
            options: ["30", "25", "35", "11"],
            answer: "30",
            explanation: "6 x 5 = 30 arms."
        },
        {
            type: "text",
            question: "<b>Tool: Near Doubles</b><br><i>How it works:</i> When two numbers are almost the same, double the rounder one and adjust by the difference.<br><br><b>Mission:</b> Bolt carries 19 bolts in one claw and 20 in the other. How many bolts in total?",
            answer: "39",
            explanation: "20 + 20 = 40, minus the 1 that 19 is short: 39 bolts."
        },
        {
            type: "mcq",
            question: "<b>Tool: Friendly Hundred</b><br><i>How it works:</i> Subtracting from 100: count up from the number to 100, in friendly hops through the next ten.<br><br><b>Mission:</b> What is 100 - 45?",
            options: ["55", "45", "65", "50"],
            answer: "55",
            explanation: "45 to 50 is 5, 50 to 100 is 50. Total: 5 + 50 = 55."
        },

        // --- BAY 2: BELOW ZERO, EASY MODE (Questions 6 - 10) ---
        {
            type: "text",
            question: "<b>Tool: First Dive</b><br><i>How it works:</i> The surface is 0. Every metre BELOW the surface is written with a minus sign.<br><br><b>Mission:</b> Bolt starts at the surface (0 metres) and sinks 4 metres. What is his depth? (Type it with the minus sign)",
            answer: "-4",
            explanation: "Four metres below the surface is written -4."
        },
        {
            type: "text",
            question: "<b>Tool: Rising Toward Zero</b><br><i>How it works:</i> Rising ADDS. From -5, rising 3 moves you closer to zero, not further away.<br><br><b>Mission:</b> A fish swims at -5 metres. It rises 3 metres. Where is it now?",
            answer: "-2",
            explanation: "-5 + 3 = -2. The fish is still below the surface, but only just."
        },
        {
            type: "mcq",
            question: "<b>Tool: Which Is Colder?</b><br><i>How it works:</i> With negatives, further from zero means colder. -7 is further from zero than -2.<br><br><b>Mission:</b> Two mornings at the station: one is -7 degrees, the other is -2 degrees. Which morning is COLDER?",
            options: ["-7", "-2", "They are equal"],
            answer: "-7",
            explanation: "-7 is further below zero, so it is the colder morning."
        },
        {
            type: "text",
            question: "<b>Tool: Back to the Surface</b><br><i>How it works:</i> Rising the exact distance you sank lands you back at zero — the surface.<br><br><b>Mission:</b> A mini-sub sits at -10 metres. It rises 10 metres. Where is it now?",
            answer: "0",
            explanation: "-10 + 10 = 0 — right back at the surface."
        },
        {
            type: "text",
            question: "<b>Tool: How Far Apart?</b><br><i>How it works:</i> Count the steps between the two depths on the number line.<br><br><b>Mission:</b> One crab sits at -3 metres and another at -8 metres. How many metres apart are they?",
            answer: "5",
            explanation: "From -8 up to -3 is 5 steps, so the crabs are 5 metres apart."
        },

        // --- BAY 3: FRIENDLY FRACTIONS (Questions 11 - 15) ---
        {
            type: "text",
            question: "<b>Tool: Half of a Set</b><br><i>How it works:</i> Half means split into two equal groups — just divide by 2.<br><br><b>Mission:</b> The crew bakes 20 muffins. Bolt eats half of them (for science). How many muffins did he eat?",
            answer: "10",
            explanation: "Half of 20 is 20 / 2 = 10 muffins."
        },
        {
            type: "text",
            question: "<b>Tool: Quarter of a Set</b><br><i>How it works:</i> A quarter is half of a half: halve, then halve again.<br><br><b>Mission:</b> What is 1/4 of 16?",
            answer: "4",
            explanation: "Half of 16 is 8, and half of 8 is 4."
        },
        {
            type: "text",
            question: "<b>Tool: Three Quarters</b><br><i>How it works:</i> Find one quarter first, then take three of them.<br><br><b>Mission:</b> A rope is 12 metres long. Marty uses 3/4 of it. How many metres does he use?",
            answer: "9",
            explanation: "One quarter of 12 is 3. Three quarters: 3 x 3 = 9 metres."
        },
        {
            type: "mcq",
            question: "<b>Tool: Half of a Half</b><br><i>How it works:</i> The fraction-multiplication rule from the Deep Sea Station, on the friendliest numbers there are: 1/2 x 1/2 multiplies straight across.<br><br><b>Mission:</b> What is 1/2 x 1/2?",
            options: ["1/4", "1/2", "2/2", "1/3"],
            answer: "1/4",
            explanation: "1 x 1 = 1 on top, 2 x 2 = 4 on the bottom: 1/4. Half of a half is a quarter."
        },
        {
            type: "mcq",
            question: "<b>Tool: Same-Denominator Adding</b><br><i>How it works:</i> When the denominators already match, just add the tops — the slices are the same size.<br><br><b>Mission:</b> What is 2/5 + 1/5?",
            options: ["3/5", "3/10", "2/10", "1/5"],
            answer: "3/5",
            explanation: "2 + 1 = 3 on top, and the denominator stays 5: 3/5."
        },

        // --- BAY 4: EASY PERCENT (Questions 16 - 20) ---
        {
            type: "text",
            question: "<b>Tool: 50% Is a Half</b><br><i>How it works:</i> 50% is the percent twin of 1/2. Halve the number and you are done.<br><br><b>Mission:</b> What is 50% of 80?",
            answer: "40",
            explanation: "Half of 80 is 40."
        },
        {
            type: "mcq",
            question: "<b>Tool: 10% Is a Tenth</b><br><i>How it works:</i> 10% means one tenth — just divide by 10.<br><br><b>Mission:</b> What is 10% of 50?",
            options: ["5", "10", "15", "50"],
            answer: "5",
            explanation: "50 / 10 = 5."
        },
        {
            type: "text",
            question: "<b>Tool: 25% Is a Quarter</b><br><i>How it works:</i> 25% is the percent twin of 1/4. Divide by 4 — or halve twice.<br><br><b>Mission:</b> What is 25% of 40?",
            answer: "10",
            explanation: "A quarter of 40 is 10."
        },
        {
            type: "mcq",
            question: "<b>Tool: Half Again</b><br><i>How it works:</i> Same 50% move, new number. Halving an even number is all it takes.<br><br><b>Mission:</b> What is 50% of 36?",
            options: ["18", "25", "13", "30"],
            answer: "18",
            explanation: "Half of 36 is 18."
        },
        {
            type: "text",
            question: "<b>Tool: Half Used, Half Left</b><br><i>How it works:</i> If you use 50% of something, exactly 50% remains — the two halves are twins.<br><br><b>Mission:</b> Bolt's battery holds 60 units. He uses 50% of it on a calm cruise. How many units are LEFT?",
            answer: "30",
            explanation: "50% of 60 is 30 used, so 30 units remain."
        },

        // --- BAY 5: SHAPES & ANGLES, GENTLE (Questions 21 - 25) ---
        {
            type: "mcq",
            question: "<b>Tool: Perimeter Walk</b><br><i>How it works:</i> Perimeter is a walk around the edge: add every side. A rectangle's sides come in two matching pairs.<br><br><b>Mission:</b> A rectangular garden at the station is 6 m long and 3 m wide. What is its perimeter?",
            options: ["18", "12", "24", "9"],
            answer: "18",
            explanation: "6 + 3 + 6 + 3 = 18 metres."
        },
        {
            type: "text",
            question: "<b>Tool: Rectangle Area</b><br><i>How it works:</i> Area is length x width — how many square tiles cover the floor.<br><br><b>Mission:</b> A rug is 5 m long and 4 m wide. What is its area in square metres?",
            answer: "20",
            explanation: "5 x 4 = 20 square metres."
        },
        {
            type: "text",
            question: "<b>Tool: Triangle Area, Small and Friendly</b><br><i>How it works:</i> The Archive rule: a triangle is half of its rectangle, so (base x height) / 2.<br><br><b>Mission:</b> A small triangular flag has base 6 cm and height 4 cm. What is its area in square cm?",
            answer: "12",
            explanation: "6 x 4 = 24, and half of that is 12 square cm."
        },
        {
            type: "mcq",
            question: "<b>Tool: The Right-Angle Pair</b><br><i>How it works:</i> Angles on a straight line add to 180. When one of them is exactly 90 — a perfect corner — the other one must be its twin.<br><br><b>Mission:</b> Two angles sit on a straight line. One is 90 degrees. What is the other?",
            options: ["90", "80", "100", "45"],
            answer: "90",
            explanation: "180 - 90 = 90 degrees. Two right angles make a straight line."
        },
        {
            type: "text",
            question: "<b>Tool: The Third Angle, Easy Numbers</b><br><i>How it works:</i> A triangle's angles add to 180. Add the two you know, then subtract from 180.<br><br><b>Mission:</b> A triangle has angles of 90 degrees and 40 degrees. What is the third angle?",
            answer: "50",
            explanation: "90 + 40 = 130, and 180 - 130 = 50 degrees."
        },

        // --- BAY 6: RATIO & DIVISION, EASY (Questions 26 - 30) ---
        {
            type: "text",
            question: "<b>Tool: Sharing Fairly — Ratio 1:1</b><br><i>How it works:</i> A ratio of 1:1 means perfectly equal shares: split the total in half.<br><br><b>Mission:</b> Marty and Bolt share 10 shells in the ratio 1:1. How many shells does each of them get?",
            answer: "5",
            explanation: "Equal shares: 10 / 2 = 5 shells each."
        },
        {
            type: "text",
            question: "<b>Tool: Unit Rate, Tiny Numbers</b><br><i>How it works:</i> The amount for ONE: divide the total by the count.<br><br><b>Mission:</b> A toy sub travels 20 metres in 2 seconds. How many metres does it travel in one second?",
            answer: "10",
            explanation: "20 / 2 = 10 metres per second."
        },
        {
            type: "mcq",
            question: "<b>Tool: Sharing Division</b><br><i>How it works:</i> Division is sharing equally: 36 shared into 4 groups — use the times table backwards (4 x 9 = 36).<br><br><b>Mission:</b> What is 36 divided by 4?",
            options: ["9", "8", "7", "12"],
            answer: "9",
            explanation: "4 x 9 = 36, so 36 / 4 = 9."
        },
        {
            type: "mcq",
            question: "<b>Tool: Ratio Simplifier, Easy Mode</b><br><i>How it works:</i> Divide both sides of the ratio by the same number — here, both sides halve.<br><br><b>Mission:</b> What is the ratio 2:4 in its simplest form?",
            options: ["1:2", "2:1", "4:2", "1:4"],
            answer: "1:2",
            explanation: "Divide both sides by 2: 2:4 becomes 1:2."
        },
        {
            type: "text",
            question: "<b>Tool: Gentle Map Scale</b><br><i>How it works:</i> Multiply the map distance by the scale value — every centimetre stands for the same real distance.<br><br><b>Mission:</b> On a treasure map, 1 cm stands for 2 km. A cave is 4 cm away on the map. How far is it really?",
            answer: "8",
            explanation: "4 x 2 = 8 km."
        },

        // --- BAY 7: CHANCE & DATA, FRIENDLY (Questions 31 - 35) ---
        {
            type: "mcq",
            question: "<b>Tool: Coin Chance</b><br><i>How it works:</i> A fair coin has two equally-likely sides, so heads is one out of two.<br><br><b>Mission:</b> Marty flips one fair coin. What is the probability it lands on heads?",
            options: ["1/2", "1/4", "3/4", "1/3"],
            answer: "1/2",
            explanation: "One winning side out of two equally-likely sides: 1/2."
        },
        {
            type: "mcq",
            question: "<b>Tool: Four-Section Spinner</b><br><i>How it works:</i> Count the winning sections, count all the sections: one red section out of four equal sections.<br><br><b>Mission:</b> A spinner has 4 equal sections and exactly 1 is red. What is the probability of landing on red?",
            options: ["1/4", "1/2", "4/4", "1/8"],
            answer: "1/4",
            explanation: "1 winning section out of 4: 1/4."
        },
        {
            type: "mcq",
            question: "<b>Tool: Mean of Two</b><br><i>How it works:</i> The mean of two numbers is exactly halfway between them: add them and halve.<br><br><b>Mission:</b> What is the mean of 10 and 20?",
            options: ["15", "10", "20", "30"],
            answer: "15",
            explanation: "10 + 20 = 30, and half of 30 is 15 — right in the middle."
        },
        {
            type: "text",
            question: "<b>Tool: Mode Spotter, Easy Mode</b><br><i>How it works:</i> The mode is the number that shows up most often. Count carefully.<br><br><b>Mission:</b> The station log shows: 3, 5, 3, 7, 3. What is the mode?",
            answer: "3",
            explanation: "3 appears three times — more than any other number."
        },
        {
            type: "text",
            question: "<b>Tool: Range, Small Set</b><br><i>How it works:</i> Range = biggest minus smallest. Nothing else to it.<br><br><b>Mission:</b> Three dives lasted 2, 5 and 9 minutes. What is the range of the dive times?",
            answer: "7",
            explanation: "9 - 2 = 7 minutes."
        },

        // --- BAY 8: THE CALM GAUNTLET (Questions 36 - 40) ---
        {
            type: "text",
            question: "<b>Calm Lock 1: One Sudoku Cell</b><br><i>How it works:</i> In 4x4 Sudoku each row holds 1, 2, 3 and 4 exactly once. The grid: Row 1: 3, 1, _, 2. Row 2: 2, 4, 1, 3. Row 3: 1, 3, 2, 4. Row 4: 4, 2, 3, 1.<br><br><b>Mission:</b> What number is missing from Row 1?",
            answer: "4",
            explanation: "Row 1 has 3, 1 and 2 — the only number missing from 1 to 4 is 4."
        },
        {
            type: "text",
            question: "<b>Calm Lock 2: Picture Equations</b><br><i>How it works:</i> Solve the line you can solve first, then carry the value into the next line.<br><br><b>Mission:</b> STAR + STAR = 6. STAR + MOON = 10. What number is MOON?",
            answer: "7",
            explanation: "STAR + STAR = 6 means STAR = 3. Then 3 + MOON = 10, so MOON = 7."
        },
        {
            type: "text",
            question: "<b>Calm Lock 3: The Friendly Gauss</b><br><i>How it works:</i> Pair the ends: 1 + 10, 2 + 9, 3 + 8, 4 + 7, 5 + 6 — every pair makes 11, and there are 5 pairs.<br><br><b>Mission:</b> What is 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 + 10?",
            answer: "55",
            explanation: "Five pairs, each summing to 11: 5 x 11 = 55."
        },
        {
            type: "text",
            question: "<b>Calm Lock 4: Two-Switch Panel</b><br><i>How it works:</i> A tiny binary panel, like Bolt's first day in the Robot Lab: the switches are worth 2 and 1, and ON switches add up.<br><br><b>Mission:</b> Both switches are ON: the 2-switch and the 1-switch. How much power flows?",
            answer: "3",
            explanation: "2 + 1 = 3 units of power."
        },
        {
            type: "text",
            question: "<b>Calm Lock 5: The Smooth Cruise Home</b><br><i>How it works:</i> A gentle accumulation: start with the total and apply each change in order.<br><br><b>Mission:</b> Bolt starts with 50 power units. He gains 20 from a solar buoy, spends 15 on the cruise home, then gains 10 more from a friendly current. How many units does he end with?",
            answer: "65",
            explanation: "50 + 20 = 70, then 70 - 15 = 55, then 55 + 10 = 65 units."
        }
    ]
};
