// Marty's Worksheet — Mission 11: Bolt & the Crystal Caves
// Prepared 2026-12-07 at Bhanu's request: a new math mission ~20% EASIER
// than the standard Mission 5/6/8/10 level. Same concept families as
// Mission 10 (decimals, fractions, percent, geometry, data, number
// theory, classic logic, robot/CS), but friendlier rounder numbers,
// one less step per question, and 20 MCQ / 20 text (more multiple
// choice than usual). Confidence callbacks included on purpose: the
// Gauss pairing trick, a one-cell Sudoku, a 4-switch binary panel.
// Story: Bolt descends into the Crystal Caves — glowing gem chambers,
// mine carts, crystal gardens. Same rules as Missions 3-10: no
// per-question help field anywhere, short 'Tool' lines, explanations
// for Review Mode. Every answer checked while writing; re-verify by
// node before committing.

const missionConfig = {
    themeTitle: "💎 Bolt & the Crystal Caves",
    themeColor: "linear-gradient(135deg, #3b0764 0%, #7c3aed 55%, #c4b5fd 100%)",
    themeIcon: "💎",
    showStreakCounter: true,
    streakCounter: true,
    enableStreakBonus: true,
    streakThreshold: 3,
    questions: [
        // --- CHAMBER 1: NUMBERS & OPERATIONS (Questions 1 - 8) ---
        {
            type: "mcq",
            question: "<b>Tool: Quick Multiplication</b><br><i>How it works:</i> Multiply the digits, then place the zero: 48 × 5 is 48 × 10 ÷ 2 = 240.<br><br><b>Mission:</b> A mine cart carries 48 kg of crystals. The crew fills 5 carts. How many kilograms is that in total?",
            options: ["230", "240", "254", "204"],
            answer: "240",
            explanation: "48 × 5 = 240. Trick: 48 × 10 = 480, and half of 480 is 240."
        },
        {
            type: "text",
            question: "<b>Tool: Sharing Division</b><br><i>How it works:</i> Division splits a total into equal groups: 936 ÷ 4 asks how big each of 4 equal groups is.<br><br><b>Mission:</b> The cave crew collected 936 gems and packed them equally into 4 treasure chests. How many gems are in each chest?",
            answer: "234",
            explanation: "936 ÷ 4 = 234. Check: 234 × 4 = 936."
        },
        {
            type: "mcq",
            question: "<b>Tool: Adding Decimals</b><br><i>How it works:</i> Line up the decimal points and add each column, just like whole numbers.<br><br><b>Mission:</b> One crystal weighs 7.5 grams and a second weighs 2.25 grams. What is their total weight in grams?",
            options: ["9.25", "9.7", "9.75", "10.75"],
            answer: "9.75",
            explanation: "7.50 + 2.25 = 9.75. The decimal points stay in line."
        },
        {
            type: "text",
            question: "<b>Tool: Decimal Times a Whole</b><br><i>How it works:</i> 0.4 means 4 tenths. 0.4 × 30 is the same as 4 × 3 with one decimal shift: 12.<br><br><b>Mission:</b> Each glow-shard is worth 0.4 cave coins. Bolt trades 30 shards. How many cave coins does he get?",
            answer: "12",
            explanation: "0.4 × 30 = 12. Think: 4 × 30 = 120, and one decimal place moves it to 12.0."
        },
        {
            type: "mcq",
            question: "<b>Tool: Cave Temperatures (Negative Numbers)</b><br><i>How it works:</i> On the number line, start at −3 and climb 7 steps to the right: −3, −2, −1, 0, 1, 2, 3, 4.<br><br><b>Mission:</b> Deep in the cave it is −3 degrees. Near the crystal garden it is 7 degrees warmer. What is the temperature there?",
            options: ["-4", "4", "10", "-10"],
            answer: "4",
            explanation: "−3 + 7 = 4. Climbing 7 from −3 passes 0 and lands on 4."
        },
        {
            type: "text",
            question: "<b>Tool: Percent of a Round Number</b><br><i>How it works:</i> Percent means 'out of 100'. 15% of 200 is 15 out of every 100, twice: 15 × 2 = 30.<br><br><b>Mission:</b> The cave holds 200 lanterns, and 15% of them are crystal-powered. How many lanterns are crystal-powered?",
            answer: "30",
            explanation: "10% of 200 is 20 and 5% is 10, so 15% is 20 + 10 = 30."
        },
        {
            type: "mcq",
            question: "<b>Tool: Fraction of a Group</b><br><i>How it works:</i> 3/4 of 24: split 24 into 4 equal parts (6 each), then take 3 parts: 6 × 3 = 18.<br><br><b>Mission:</b> Bolt found 24 gems and gave 3/4 of them to the Crystal Keeper. How many gems did he give away?",
            options: ["12", "18", "20", "32"],
            answer: "18",
            explanation: "24 ÷ 4 = 6 per part, and 3 parts is 6 × 3 = 18."
        },
        {
            type: "text",
            question: "<b>Tool: Adding Fractions</b><br><i>How it works:</i> 1/2 is the same as 2/4. With matching bottoms, just add the tops: 2/4 + 1/4 = 3/4.<br><br><b>Mission:</b> A tunnel is dug in two days: 1/2 of it on Monday and 1/4 on Tuesday. What fraction of the tunnel is dug? (Write it like 3/4)",
            answer: "3/4",
            explanation: "1/2 = 2/4, and 2/4 + 1/4 = 3/4."
        },

        // --- CHAMBER 2: FRACTIONS, DECIMALS & RATIOS (Questions 9 - 13) ---
        {
            type: "mcq",
            question: "<b>Tool: Fraction vs Decimal</b><br><i>How it works:</i> Turn the fraction into a decimal to compare: 5/8 = 5 ÷ 8 = 0.625.<br><br><b>Mission:</b> Two crystals are weighed. One is 0.6 kg and the other is 5/8 kg. Which one is heavier?",
            options: ["0.6 kg", "5/8 kg", "They are equal", "Impossible to tell"],
            answer: "5/8 kg",
            explanation: "5/8 = 0.625, and 0.625 is more than 0.6."
        },
        {
            type: "text",
            question: "<b>Tool: Fraction Times a Whole</b><br><i>How it works:</i> 2/3 of a rope 9 metres long: 9 ÷ 3 = 3 per part, times 2 parts = 6.<br><br><b>Mission:</b> Bolt's climbing rope is 9 metres long. He uses 2/3 of it to cross a chasm. How many metres does he use?",
            answer: "6",
            explanation: "2/3 × 9 = 18/3 = 6 metres."
        },
        {
            type: "mcq",
            question: "<b>Tool: Dividing by a Fraction</b><br><i>How it works:</i> 'How many halves fit in 12?' Each whole holds 2 halves, so 12 wholes hold 24.<br><br><b>Mission:</b> A crystal slab is 12 metres long. Bolt cuts it into pieces of 1/2 metre. How many pieces does he get?",
            options: ["6", "12", "24", "36"],
            answer: "24",
            explanation: "12 ÷ 1/2 = 12 × 2 = 24 pieces."
        },
        {
            type: "text",
            question: "<b>Tool: Decimal to Fraction</b><br><i>How it works:</i> 0.8 is 8 tenths = 8/10, and dividing top and bottom by 2 simplifies it to 4/5.<br><br><b>Mission:</b> A gem's shine rating is 0.8. Write 0.8 as a fraction in its simplest form (like 4/5).",
            answer: "4/5",
            explanation: "0.8 = 8/10 = 4/5 after dividing top and bottom by 2."
        },
        {
            type: "mcq",
            question: "<b>Tool: Simplifying a Ratio</b><br><i>How it works:</i> A ratio shrinks when both sides divide by the same number: 6:10 ÷ 2 = 3:5.<br><br><b>Mission:</b> A pouch holds 6 red gems and 4 blue gems. What is the ratio of red gems to ALL the gems, in its simplest form?",
            options: ["6:10", "3:5", "6:4", "2:3"],
            answer: "3:5",
            explanation: "There are 10 gems in total, so red:total = 6:10, which simplifies to 3:5."
        },

        // --- CHAMBER 3: CRYSTAL GEOMETRY (Questions 14 - 19) ---
        {
            type: "text",
            question: "<b>Tool: Perimeter</b><br><i>How it works:</i> Walk all the way around a rectangle: two lengths and two widths. 2 × (9 + 6) = 30.<br><br><b>Mission:</b> A crystal garden plot is 9 metres long and 6 metres wide. Bolt strings lights all the way around its edge. How many metres of lights does he need?",
            answer: "30",
            explanation: "Perimeter = 2 × (9 + 6) = 2 × 15 = 30 metres."
        },
        {
            type: "mcq",
            question: "<b>Tool: Area of a Square</b><br><i>How it works:</i> A square's area is side × side: 7 rows of 7 tiles.<br><br><b>Mission:</b> A square crystal tile has sides of 7 cm. What is its area in square centimetres?",
            options: ["14", "28", "42", "49"],
            answer: "49",
            explanation: "7 × 7 = 49 square centimetres."
        },
        {
            type: "text",
            question: "<b>Tool: Area of a Triangle</b><br><i>How it works:</i> A triangle is half of a rectangle: base × height ÷ 2. 10 × 4 ÷ 2 = 20.<br><br><b>Mission:</b> A triangular crystal has a base of 10 cm and a height of 4 cm. What is its area in square centimetres?",
            answer: "20",
            explanation: "10 × 4 = 40, and half of 40 is 20 square centimetres."
        },
        {
            type: "mcq",
            question: "<b>Tool: Straight-Line Angles</b><br><i>How it works:</i> Angles on a straight line always add to 180°. 180 − 65 = 115.<br><br><b>Mission:</b> A crystal beam leans on a flat rock, making a 65° angle on one side. What is the angle on the other side of the beam?",
            options: ["95°", "105°", "115°", "125°"],
            answer: "115°",
            explanation: "180 − 65 = 115 degrees."
        },
        {
            type: "text",
            question: "<b>Tool: Volume of a Box</b><br><i>How it works:</i> Volume = length × width × height. 4 × 3 × 2 = 24.<br><br><b>Mission:</b> A treasure chest is 4 dm long, 3 dm wide and 2 dm deep. What is its volume in cubic decimetres?",
            answer: "24",
            explanation: "4 × 3 × 2 = 24 cubic decimetres."
        },
        {
            type: "mcq",
            question: "<b>Tool: Lines of Symmetry</b><br><i>How it works:</i> Fold the shape so both halves match exactly. A square folds 4 ways: across, down, and both diagonals.<br><br><b>Mission:</b> How many lines of symmetry does a square crystal window have?",
            options: ["2", "4", "6", "8"],
            answer: "4",
            explanation: "A square has 4 lines of symmetry: vertical, horizontal, and the two diagonals."
        },

        // --- CHAMBER 4: CAVE DATA & CHANCE (Questions 20 - 24) ---
        {
            type: "text",
            question: "<b>Tool: The Mean</b><br><i>How it works:</i> Add everything up, then share it equally: (4 + 6 + 8 + 10) ÷ 4 = 28 ÷ 4 = 7.<br><br><b>Mission:</b> Four mine carts carried 4, 6, 8 and 10 gems. What is the mean (average) load per cart?",
            answer: "7",
            explanation: "Total is 28 gems, and 28 ÷ 4 carts = 7 per cart."
        },
        {
            type: "mcq",
            question: "<b>Tool: The Median</b><br><i>How it works:</i> Line the numbers up in order and pick the one in the middle: 3, 7, 9 → the middle is 7.<br><br><b>Mission:</b> Three crystals weigh 3 g, 9 g and 7 g. What is the median weight?",
            options: ["3", "6", "7", "9"],
            answer: "7",
            explanation: "In order: 3, 7, 9. The middle value is 7."
        },
        {
            type: "text",
            question: "<b>Tool: The Range</b><br><i>How it works:</i> Range = biggest − smallest. It shows how spread out the numbers are.<br><br><b>Mission:</b> Gem sizes in a pouch are 5, 9, 12 and 17 carats. What is the range of the sizes?",
            answer: "12",
            explanation: "17 − 5 = 12 carats."
        },
        {
            type: "mcq",
            question: "<b>Tool: Probability</b><br><i>How it works:</i> Probability = (ways it can happen) ÷ (all possible results). 3 red out of 5 gems is 3/5.<br><br><b>Mission:</b> A pouch holds 3 red gems and 2 blue gems. Bolt picks one without looking. What is the probability it is red?",
            options: ["2/5", "3/5", "3/2", "1/5"],
            answer: "3/5",
            explanation: "3 red gems out of 5 gems in total gives 3/5."
        },
        {
            type: "text",
            question: "<b>Tool: Reading a Bar Chart</b><br><i>How it works:</i> Read each bar's height, then add: the chart shows Monday 4 gems, Tuesday 7 gems, Wednesday 5 gems.<br><br><b>Mission:</b> Using the bar chart in the Tool line — Monday 4, Tuesday 7, Wednesday 5 — how many gems were mined in the three days altogether?",
            answer: "16",
            explanation: "4 + 7 + 5 = 16 gems."
        },

        // --- CHAMBER 5: PATTERNS & NUMBER SECRETS (Questions 25 - 29) ---
        {
            type: "mcq",
            question: "<b>Tool: Doubling Patterns</b><br><i>How it works:</i> Each term doubles the one before: 5, 10, 20, 40, so next is 40 × 2.<br><br><b>Mission:</b> A magic crystal splits into more crystals every hour: 5, 10, 20, 40… How many are there after the next split?",
            options: ["60", "70", "80", "100"],
            answer: "80",
            explanation: "Each step doubles: 40 × 2 = 80."
        },
        {
            type: "text",
            question: "<b>Tool: The Gauss Pairing Trick</b><br><i>How it works:</i> Pair the first and last numbers: 1 + 20 = 21, 2 + 19 = 21… there are 10 pairs, and 10 × 21 = 210.<br><br><b>Mission:</b> Crystals are numbered 1 to 20 along a tunnel wall. Use the pairing trick: what is 1 + 2 + 3 + … + 20?",
            answer: "210",
            explanation: "10 pairs each summing to 21 gives 10 × 21 = 210."
        },
        {
            type: "mcq",
            question: "<b>Tool: Prime or Not?</b><br><i>How it works:</i> A prime number has exactly two factors: 1 and itself. But 51 = 3 × 17, so it has extra factors hiding inside.<br><br><b>Mission:</b> A cave door is carved with the claim '51 is a prime number'. Is the claim true?",
            options: ["True", "False"],
            answer: "False",
            explanation: "51 = 3 × 17, so 51 is not prime. The digit trick: 5 + 1 = 6, which divides by 3 — so 51 does too."
        },
        {
            type: "text",
            question: "<b>Tool: Lowest Common Multiple</b><br><i>How it works:</i> List multiples until two lists meet: 4 → 4, 8, 12… and 6 → 6, 12… They first meet at 12.<br><br><b>Mission:</b> One lantern blinks every 4 seconds and another every 6 seconds. They just blinked together. In how many seconds will they blink together again?",
            answer: "12",
            explanation: "Multiples of 4: 4, 8, 12. Multiples of 6: 6, 12. First match: 12 seconds."
        },
        {
            type: "mcq",
            question: "<b>Tool: Greatest Common Factor</b><br><i>How it works:</i> Find the biggest number that divides both: 12's factors include 6, and 18's factors include 6 — nothing bigger fits both.<br><br><b>Mission:</b> What is the greatest common factor (GCF) of 12 and 18?",
            options: ["3", "4", "6", "12"],
            answer: "6",
            explanation: "Factors of 12: 1, 2, 3, 4, 6, 12. Factors of 18: 1, 2, 3, 6, 9, 18. Biggest shared: 6."
        },

        // --- CHAMBER 6: LOGIC GALLERY (Questions 30 - 34) ---
        {
            type: "text",
            question: "<b>Tool: Mini Sudoku</b><br><i>How it works:</i> Every row, column and 2×2 box needs the numbers 1, 2, 3, 4 exactly once. The grid is:<br>Row 1: 1, 2, 3, ?<br>Row 2: 3, 4, 1, 2<br>Row 3: 2, 1, 4, 3<br>Row 4: 4, 3, 2, 1<br><br><b>Mission:</b> What number belongs in the ? cell in Row 1?",
            answer: "4",
            explanation: "Row 1 already has 1, 2 and 3, so the missing number is 4. Its column and box agree."
        },
        {
            type: "text",
            question: "<b>Tool: Cryptarithm</b><br><i>How it works:</i> Each letter is a digit, and different letters are different digits. AB + AB = 84 means 2 × AB = 84, so AB = 84 ÷ 2.<br><br><b>Mission:</b> In the cave code AB + AB = 84, what is the number AB?",
            answer: "42",
            explanation: "AB = 84 ÷ 2 = 42, so A = 4 and B = 2 — different digits, as the rule requires."
        },
        {
            type: "mcq",
            question: "<b>Tool: Careful Logic</b><br><i>How it works:</i> 'Every crystal glows blue' does NOT mean 'everything that glows blue is a crystal'. Other things can glow blue too!<br><br><b>Mission:</b> Every crystal in this cave glows blue. Bolt finds a gem outside the cave that glows blue. Is it CERTAIN that the gem is a cave crystal?",
            options: ["Yes — it glows blue, so it must be a crystal", "Not certain — other gems can glow blue too", "Yes — all blue things are crystals"],
            answer: "Not certain — other gems can glow blue too",
            explanation: "The rule only goes one way: crystals glow blue. A blue glow alone can't prove where the gem came from."
        },
        {
            type: "text",
            question: "<b>Tool: Working Backwards</b><br><i>How it works:</i> Undo each step in reverse: the answer was 26, before adding 6 it was 20, and before doubling it was 10.<br><br><b>Mission:</b> The Crystal Keeper doubled a secret number of gems, then added 6, and got 26. What was the secret number?",
            answer: "10",
            explanation: "(26 − 6) ÷ 2 = 20 ÷ 2 = 10. Check forwards: 10 × 2 + 6 = 26."
        },
        {
            type: "mcq",
            question: "<b>Tool: The Halving Search</b><br><i>How it works:</i> Guess the middle, then keep only the half that can hold the answer: 16 → 8 → 4 → 2 → 1. Four halvings corner any number from 1 to 16.<br><br><b>Mission:</b> A gem is hidden in one of 16 numbered boxes. Each guess, Bolt is told 'higher' or 'lower'. What is the MOST guesses he could ever need?",
            options: ["2", "4", "8", "16"],
            answer: "4",
            explanation: "Each guess halves the search: 16, 8, 4, 2, 1 — so 4 guesses always corner it."
        },

        // --- CHAMBER 7: ROBOT MINERS (Questions 35 - 38) ---
        {
            type: "mcq",
            question: "<b>Tool: Binary Switches</b><br><i>How it works:</i> Four switches are worth 8, 4, 2 and 1. Add up only the ON switches: ON, OFF, ON, OFF = 8 + 2 = 10.<br><br><b>Mission:</b> A cave door panel shows switches worth 8, 4, 2, 1 set to ON, OFF, ON, OFF. What number opens the door?",
            options: ["6", "9", "10", "12"],
            answer: "10",
            explanation: "Only the 8 and 2 switches are ON: 8 + 2 = 10."
        },
        {
            type: "mcq",
            question: "<b>Tool: Grid Navigation</b><br><i>How it works:</i> Track position as (right-steps, up-steps). Right adds to the first number, Up adds to the second.<br><br><b>Mission:</b> A robot miner starts at (0, 0). It moves Right 3, Up 2, then Right 1. Where does it end?",
            options: ["(3, 2)", "(4, 2)", "(2, 4)", "(4, 3)"],
            answer: "(4, 2)",
            explanation: "Right moves: 3 + 1 = 4. Up moves: 2. Final position (4, 2)."
        },
        {
            type: "mcq",
            question: "<b>Tool: Loops</b><br><i>How it works:</i> A loop repeats its instruction: 'repeat 4 times: add 3' runs the add step 4 times: 3 + 3 + 3 + 3 = 12.<br><br><b>Mission:</b> Bolt's counter starts at 0. The program says: repeat 4 times — add 3. What does the counter show at the end?",
            options: ["3", "7", "12", "15"],
            answer: "12",
            explanation: "4 repeats × 3 = 12."
        },
        {
            type: "text",
            question: "<b>Tool: Debugging a Counter</b><br><i>How it works:</i> Run the program step by step and track the counter: start 5, then +2 = 7, +2 = 9, −3 = 6.<br><br><b>Mission:</b> A buggy program runs: start at 5, add 2, add 2, subtract 3. What number does it end on?",
            answer: "6",
            explanation: "5 + 2 = 7, 7 + 2 = 9, 9 − 3 = 6."
        },

        // --- THE CRYSTAL HEART: FINALE (Questions 39 - 40) ---
        {
            type: "text",
            question: "<b>Tool: Two-Step Treasure Split</b><br><i>How it works:</i> Do one step at a time: 24 gems, give away 1/4 (6), leaving 18; then 18 ÷ 3 bags = 6 per bag.<br><br><b>Mission:</b> Bolt collects 24 gems. He gives 1/4 of them to the Crystal Keeper, then splits the rest equally into 3 bags. How many gems are in each bag?",
            answer: "6",
            explanation: "24 − 6 = 18 gems left, and 18 ÷ 3 = 6 per bag."
        },
        {
            type: "text",
            question: "<b>Tool: Mastermind — The Final Lock</b><br><i>How it works:</i> Use every clue. Guess 8-5 scored: BOTH digits correct, BOTH in the wrong place. So the code uses 8 and 5 — but swapped!<br><br><b>Mission:</b> The Crystal Heart is locked by a 2-digit code. One clue: the guess 8-5 has both digits correct but both in the wrong place. What is the code?",
            answer: "58",
            explanation: "The digits are 8 and 5, and both must move: 8 leaves first place, 5 leaves second place. The only arrangement left is 58."
        }
    ]
};
