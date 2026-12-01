// Marty's Worksheet — Coding & Robots (Adaptive Practice)
// Built 2026-12-01. A progressive coding block in the same format as
// the Math and Reading blocks. Uses the adaptive engine in the
// session pages: session of 30 questions drawn from this bank.
// STARTS at Level 2 (coding is a newer subject; the engine climbs
// fast — a correct answer moves up a level, a wrong one moves down).
// Levels are rough practice bands:
// Level 1 First Steps | Level 2 Beginner Coder | Level 3 Code Explorer
// Level 4 Code Builder | Level 5 Junior Programmer
// Strands (rotated by the engine): Sequencing, Loops, Conditionals,
// Variables & Data, Debugging. 15 questions per level, 75 total.
// Many questions open with a short 'Concept' line, like the Math
// missions, so the test also teaches. No hints; explanations in Review.

const missionConfig = {
    themeTitle: "🤖 Coding & Robots — Bolt's Programming Lab",
    themeColor: "linear-gradient(135deg, #0f766e 0%, #0369a1 55%, #22d3ee 100%)",
    themeIcon: "🤖",
    showStreakCounter: true,
    streakCounter: true,
    enableStreakBonus: true,
    streakThreshold: 3,
    adaptive: true,
    sessionLength: 30,
    startLevel: 2,
    minLevel: 1,
    maxLevel: 5,
    domainRotation: ["Sequencing", "Loops", "Conditionals", "Variables & Data", "Debugging"],
    questionBank: [
        // ================= LEVEL 1 — FIRST STEPS =================
        {
            type: "mcq", level: 1, domain: "Sequencing", skill: "Order of Steps",
            question: "<b>Concept:</b> A program is a list of steps done IN ORDER. Change the order and you change what happens.<br><br><b>Mission:</b> Bolt must: (1) charge battery, (2) open the door, (3) roll outside. If Bolt rolls outside FIRST, what goes wrong?",
            options: ["Nothing — order never matters", "He rolls out with an empty battery and gets stuck", "The door opens by itself", "He charges twice as fast"],
            answer: "He rolls out with an empty battery and gets stuck",
            explanation: "Steps must happen in order: charge first, then go. That is sequencing."
        },
        {
            type: "mcq", level: 1, domain: "Sequencing", skill: "Directions",
            question: "<b>Mission:</b> Bolt faces North. The code says: TURN RIGHT, MOVE 1. Which way does Bolt face after turning right from North?",
            options: ["South", "West", "East", "North"],
            answer: "East",
            explanation: "Facing North, a right turn points you East."
        },
        {
            type: "text", level: 1, domain: "Sequencing", skill: "Counting Moves",
            question: "<b>Mission:</b> Bolt's code says: MOVE, MOVE, MOVE, MOVE, MOVE. How many squares does Bolt move?",
            answer: "5",
            explanation: "Count the MOVE steps: there are 5."
        },
        {
            type: "mcq", level: 1, domain: "Loops", skill: "What a Loop Does",
            question: "<b>Concept:</b> A loop repeats steps so you don't have to write them again and again.<br><br><b>Mission:</b> REPEAT 3: (clap). How many claps happen?",
            options: ["1", "2", "3", "0"],
            answer: "3",
            explanation: "REPEAT 3 runs the step inside 3 times."
        },
        {
            type: "text", level: 1, domain: "Loops", skill: "Loop Count",
            question: "<b>Mission:</b> REPEAT 4: (MOVE 1 square). How many squares does Bolt move in total?",
            answer: "4",
            explanation: "4 repeats x 1 square = 4 squares."
        },
        {
            type: "mcq", level: 1, domain: "Loops", skill: "Loop vs Writing Out",
            question: "<b>Mission:</b> Which code does the same thing as: JUMP, JUMP, JUMP, JUMP, JUMP, JUMP?",
            options: ["REPEAT 6: (JUMP)", "REPEAT 3: (JUMP)", "JUMP 6 times means stop", "REPEAT 60: (JUMP)"],
            answer: "REPEAT 6: (JUMP)",
            explanation: "Six JUMPs written out = REPEAT 6 with one JUMP inside."
        },
        {
            type: "mcq", level: 1, domain: "Conditionals", skill: "If / Then",
            question: "<b>Concept:</b> IF makes a choice: the step inside only runs when the condition is true.<br><br><b>Mission:</b> Code: IF it is raining THEN take an umbrella. Today it is sunny. What does the program do?",
            options: ["Takes an umbrella", "Does not take an umbrella", "Waits for rain forever", "Takes two umbrellas"],
            answer: "Does not take an umbrella",
            explanation: "The condition 'it is raining' is false today, so the THEN step is skipped."
        },
        {
            type: "mcq", level: 1, domain: "Conditionals", skill: "True or False",
            question: "<b>Mission:</b> The condition is: battery is FULL. Bolt's battery shows 100%. Is the condition true or false?",
            options: ["True", "False", "Impossible to know", "True only at night"],
            answer: "True",
            explanation: "100% means full, so the condition is true."
        },
        {
            type: "mcq", level: 1, domain: "Conditionals", skill: "Events",
            question: "<b>Concept:</b> An event is something that STARTS code running — like pressing a button.<br><br><b>Mission:</b> Code: WHEN the green button is pressed, THEN Bolt dances. Nothing happens until someone...",
            options: ["Charges Bolt", "Presses the green button", "Says please", "Turns off the lights"],
            answer: "Presses the green button",
            explanation: "The event that starts this code is pressing the green button."
        },
        {
            type: "mcq", level: 1, domain: "Variables & Data", skill: "What a Variable Is",
            question: "<b>Concept:</b> A variable is a named box that stores a value, and the value can change.<br><br><b>Mission:</b> The variable SCORE = 10. Then Bolt earns 5 more points and the code adds them. What is SCORE now?",
            options: ["10", "5", "15", "50"],
            answer: "15",
            explanation: "10 + 5 = 15. The box named SCORE now holds 15."
        },
        {
            type: "text", level: 1, domain: "Variables & Data", skill: "Reading a Variable",
            question: "<b>Mission:</b> A variable named LIVES starts at 3. Bolt loses 1 life in a game. How many lives are left in LIVES?",
            answer: "2",
            explanation: "3 - 1 = 2 lives."
        },
        {
            type: "mcq", level: 1, domain: "Variables & Data", skill: "Binary Basics",
            question: "<b>Concept:</b> Computers store everything as bits: 1 means ON, 0 means OFF.<br><br><b>Mission:</b> A light panel shows bit 1. Is the light ON or OFF?",
            options: ["ON", "OFF", "Half on", "Broken"],
            answer: "ON",
            explanation: "Bit 1 = ON, bit 0 = OFF."
        },
        {
            type: "mcq", level: 1, domain: "Debugging", skill: "Spot the Bug",
            question: "<b>Concept:</b> Debugging means finding and fixing mistakes in code.<br><br><b>Mission:</b> Bolt should MOVE 2 squares, but the code says MOVE, TURN, MOVE, TURN — and Bolt ends up facing the wrong way. What is the bug?",
            options: ["There are extra TURN steps that should not be there", "Bolt needs a new battery", "MOVE steps are too fast", "There is no bug"],
            answer: "There are extra TURN steps that should not be there",
            explanation: "The two TURN steps are extra — removing them leaves MOVE, MOVE, which is what Bolt should do."
        },
        {
            type: "mcq", level: 1, domain: "Debugging", skill: "Expected vs Actual",
            question: "<b>Mission:</b> A program should make Bolt beep 2 times, but Bolt beeps 3 times. The code says REPEAT 3: (beep). What single change fixes it?",
            options: ["Change REPEAT 3 to REPEAT 2", "Add another beep", "Change beep to move", "Remove the loop"],
            answer: "Change REPEAT 3 to REPEAT 2",
            explanation: "The repeat count is the bug: 3 should be 2."
        },
        {
            type: "mcq", level: 1, domain: "Debugging", skill: "Following Steps",
            question: "<b>Mission:</b> Code: MOVE, MOVE, TURN LEFT, MOVE. Bolt starts facing North at (0,0). After MOVE, MOVE he is at (0,2). He turns left (now facing West) and moves once. Where is he?",
            options: ["(0, 3)", "(-1, 2)", "(1, 2)", "(0, 1)"],
            answer: "(-1, 2)",
            explanation: "Facing West from (0,2), one move goes to (-1, 2)."
        },
        // ================= LEVEL 2 — BEGINNER CODER =================
        {
            type: "text", level: 2, domain: "Sequencing", skill: "Grid Path",
            question: "<b>Mission:</b> Bolt starts at (0, 0) facing North. Code: MOVE 2, TURN RIGHT, MOVE 3. He ends at (x, y). What is x + y?",
            answer: "5",
            explanation: "North 2 to (0,2), turn East, move 3 to (3,2). x + y = 3 + 2 = 5."
        },
        {
            type: "mcq", level: 2, domain: "Sequencing", skill: "Algorithm",
            question: "<b>Concept:</b> An algorithm is a clear set of steps for solving a problem — like a recipe.<br><br><b>Mission:</b> Which of these is an algorithm for making a sandwich?",
            options: ["Bread, yummy, lunch", "Take bread, add cheese, add bread on top, eat", "Sandwiches are tasty", "Buy a shop"],
            answer: "Take bread, add cheese, add bread on top, eat",
            explanation: "An algorithm is ordered steps you can follow — the sandwich steps qualify."
        },
        {
            type: "mcq", level: 2, domain: "Sequencing", skill: "Step Order Logic",
            question: "<b>Mission:</b> Bolt's morning code got shuffled: (A) Roll to school (B) Wake up (C) Eat breakfast (D) Charge battery. Which order makes sense?",
            options: ["A, B, C, D", "B, D, C, A", "D, A, B, C", "C, A, D, B"],
            answer: "B, D, C, A",
            explanation: "Wake up, charge, eat, then roll to school — the only order where every step can actually happen."
        },
        {
            type: "text", level: 2, domain: "Loops", skill: "Loop Total",
            question: "<b>Mission:</b> REPEAT 5: (MOVE 2 squares). How many squares does Bolt move in total?",
            answer: "10",
            explanation: "5 repeats x 2 squares = 10 squares."
        },
        {
            type: "mcq", level: 2, domain: "Loops", skill: "Loop Drawing",
            question: "<b>Mission:</b> Bolt runs: REPEAT 4: (MOVE 2, TURN RIGHT). Starting facing North, this draws a shape. What shape?",
            options: ["A triangle", "A square", "A straight line", "A circle"],
            answer: "A square",
            explanation: "Four equal sides with a right turn after each side makes a square."
        },
        {
            type: "text", level: 2, domain: "Loops", skill: "Find the Repeat Count",
            question: "<b>Mission:</b> Bolt beeped 12 times using REPEAT n: (beep 3 times). What is n?",
            answer: "4",
            explanation: "12 / 3 = 4 repeats."
        },
        {
            type: "mcq", level: 2, domain: "Conditionals", skill: "If / Else",
            question: "<b>Concept:</b> IF / ELSE gives two paths: one if the condition is true, a different one if it is false.<br><br><b>Mission:</b> Code: IF battery is low THEN charge, ELSE roll outside. The battery is at 90%. What happens?",
            options: ["Bolt charges", "Bolt rolls outside", "Bolt does both", "Bolt stops forever"],
            answer: "Bolt rolls outside",
            explanation: "90% is not low, so the condition is false and the ELSE path runs: roll outside."
        },
        {
            type: "mcq", level: 2, domain: "Conditionals", skill: "Condition Check",
            question: "<b>Mission:</b> Code: IF score > 50 THEN you win. Priya's score is 50. Does she win?",
            options: ["Yes", "No — 50 is not greater than 50", "Yes, by 50 points", "The code crashes"],
            answer: "No — 50 is not greater than 50",
            explanation: "> means strictly greater. 50 is equal to 50, not greater, so the condition is false."
        },
        {
            type: "mcq", level: 2, domain: "Conditionals", skill: "NOT",
            question: "<b>Concept:</b> NOT flips a condition: NOT true = false, NOT false = true.<br><br><b>Mission:</b> Code: IF NOT raining THEN play outside. It IS raining. What happens?",
            options: ["Play outside", "Do not play outside", "Play outside with an umbrella only", "The code repeats"],
            answer: "Do not play outside",
            explanation: "Raining is true, so NOT raining is false — the step is skipped."
        },
        {
            type: "text", level: 2, domain: "Variables & Data", skill: "Variable Trace",
            question: "<b>Mission:</b> Follow the code: COINS = 4. Then COINS = COINS + 6. Then COINS = COINS - 3. What is COINS at the end?",
            answer: "7",
            explanation: "4 + 6 = 10, then 10 - 3 = 7."
        },
        {
            type: "mcq", level: 2, domain: "Variables & Data", skill: "Binary 3 Bits",
            question: "<b>Concept:</b> Binary bits have values. Three bits are worth 4, 2 and 1. Add the ON bits.<br><br><b>Mission:</b> The bits show 1-0-1 (values 4, 2, 1). What number is that?",
            options: ["3", "5", "6", "101"],
            answer: "5",
            explanation: "The 4 bit and the 1 bit are ON: 4 + 1 = 5."
        },
        {
            type: "mcq", level: 2, domain: "Variables & Data", skill: "Data Types",
            question: "<b>Mission:</b> A variable named PLAYER_NAME stores the value 'Marty'. A variable named SCORE stores 250. Which statement is true?",
            options: ["Both store the same kind of data", "PLAYER_NAME stores text and SCORE stores a number", "SCORE stores text", "Variables cannot store names"],
            answer: "PLAYER_NAME stores text and SCORE stores a number",
            explanation: "Variables can store different kinds of data — 'Marty' is text, 250 is a number."
        },
        {
            type: "mcq", level: 2, domain: "Debugging", skill: "Off By One",
            question: "<b>Mission:</b> Bolt should pick up 5 apples. His loop says REPEAT 4: (pick 1 apple), so he brings back 4. This kind of bug — one too few or one too many — is called:",
            options: ["A syntax error", "An off-by-one error", "A battery error", "A loop-de-loop"],
            answer: "An off-by-one error",
            explanation: "Running one time too few (or too many) is the classic off-by-one error. The fix: REPEAT 5."
        },
        {
            type: "mcq", level: 2, domain: "Debugging", skill: "Trace to Find Bug",
            question: "<b>Mission:</b> Code: MOVE 1, MOVE 1, TURN LEFT, MOVE 1. Bolt should end facing North, but he ends facing West. Which step causes it?",
            options: ["The first MOVE", "The TURN LEFT", "The last MOVE", "No step — the code is fine"],
            answer: "The TURN LEFT",
            explanation: "Bolt starts facing North; the TURN LEFT is the step that changes his direction to West."
        },
        {
            type: "text", level: 2, domain: "Debugging", skill: "Count the Bug",
            question: "<b>Mission:</b> A counter starts at 0. The code runs: add 1, add 1, add 1, add 2. The counter should be 4, but the code made it bigger. What did the counter actually reach?",
            answer: "5",
            explanation: "0 + 1 + 1 + 1 + 2 = 5 — one more than the target 4. The extra add is the bug to hunt."
        },
        // ================= LEVEL 3 — CODE EXPLORER =================
        {
            type: "text", level: 3, domain: "Sequencing", skill: "Coordinates",
            question: "<b>Mission:</b> Bolt starts at (2, 1) facing East. Code: MOVE 3, TURN LEFT, MOVE 2. Write his final position as (x, y) — type it like (5, 3).",
            answer: "(5, 3)",
            explanation: "East 3 from (2,1) is (5,1). Turn left to face North, move 2 to (5,3)."
        },
        {
            type: "mcq", level: 3, domain: "Sequencing", skill: "Decomposition",
            question: "<b>Concept:</b> Decomposition means breaking a big problem into smaller pieces you can solve one at a time.<br><br><b>Mission:</b> Bolt must cross a river, climb a hill, then open a gate. Which plan uses decomposition?",
            options: ["Think about all three at once and hope", "Write code for crossing, code for climbing, and code for the gate — then put them together", "Skip the river", "Ask the gate to open itself"],
            answer: "Write code for crossing, code for climbing, and code for the gate — then put them together",
            explanation: "Solving each smaller piece separately, then combining them, is decomposition."
        },
        {
            type: "mcq", level: 3, domain: "Sequencing", skill: "Pattern in Steps",
            question: "<b>Mission:</b> Bolt's dance steps repeat a pattern: STEP, SPIN, STEP, SPIN, STEP, ... What are the next two steps?",
            options: ["SPIN, STEP", "STEP, STEP", "JUMP, SPIN", "SPIN, SPIN"],
            answer: "SPIN, STEP",
            explanation: "The pattern alternates STEP, SPIN — after STEP comes SPIN, then STEP again."
        },
        {
            type: "text", level: 3, domain: "Loops", skill: "Nested Loop Intro",
            question: "<b>Concept:</b> A loop inside a loop multiplies: the inside loop runs fully for EVERY turn of the outside loop.<br><br><b>Mission:</b> REPEAT 3: ( REPEAT 2: (beep) ). How many beeps in total?",
            answer: "6",
            explanation: "3 outer repeats x 2 beeps each = 6 beeps."
        },
        {
            type: "text", level: 3, domain: "Loops", skill: "Loop With Growing Steps",
            question: "<b>Mission:</b> Bolt runs: REPEAT 4: (MOVE forward, then the move length grows by 1 each round: round lengths are 1, 2, 3, 4). How many squares in total?",
            answer: "10",
            explanation: "1 + 2 + 3 + 4 = 10 squares."
        },
        {
            type: "mcq", level: 3, domain: "Loops", skill: "While Loop",
            question: "<b>Concept:</b> A WHILE loop repeats UNTIL a condition changes — you may not know in advance how many times it will run.<br><br><b>Mission:</b> Code: WHILE battery < 100: (charge 10). Battery starts at 70. How many charges happen?",
            options: ["1", "2", "3", "Forever"],
            answer: "3",
            explanation: "70 → 80 → 90 → 100. At 100 the condition battery < 100 becomes false and the loop stops: 3 charges."
        },
        {
            type: "mcq", level: 3, domain: "Conditionals", skill: "AND",
            question: "<b>Concept:</b> AND needs BOTH parts true. OR needs only ONE part true.<br><br><b>Mission:</b> Code: IF (it is Saturday) AND (it is sunny) THEN picnic. It is Saturday but cloudy. Picnic or not?",
            options: ["Picnic", "No picnic — AND needs both to be true", "Picnic only if it rains", "The code cannot decide"],
            answer: "No picnic — AND needs both to be true",
            explanation: "Saturday is true but sunny is false. AND requires both, so the condition fails."
        },
        {
            type: "mcq", level: 3, domain: "Conditionals", skill: "OR",
            question: "<b>Mission:</b> Code: IF (score > 100) OR (lives = 0) THEN game over. Score is 40 and lives is 0. Game over?",
            options: ["Yes — one true part is enough for OR", "No — both parts must be true", "Only if the score were higher", "The game restarts instead"],
            answer: "Yes — one true part is enough for OR",
            explanation: "Lives = 0 is true, and OR needs just one true part."
        },
        {
            type: "text", level: 3, domain: "Conditionals", skill: "Counting True Conditions",
            question: "<b>Mission:</b> Bolt checks 4 doors. Door A: locked = true. Door B: locked = false. Door C: locked = false. Door D: locked = true. His code opens every door where locked is false. How many doors open?",
            answer: "2",
            explanation: "Doors B and C are not locked — 2 doors open."
        },
        {
            type: "text", level: 3, domain: "Variables & Data", skill: "Variable Trace 2",
            question: "<b>Mission:</b> Trace the code: X = 5. X = X * 2. X = X + 3. X = X - 4. What is X at the end?",
            answer: "9",
            explanation: "5 x 2 = 10, + 3 = 13, - 4 = 9."
        },
        {
            type: "mcq", level: 3, domain: "Variables & Data", skill: "Binary 5 Bits",
            question: "<b>Mission:</b> Five bits are worth 16, 8, 4, 2, 1. The panel shows 1-0-1-1-0. What number is stored?",
            options: ["22", "13", "26", "11"],
            answer: "22",
            explanation: "ON bits: 16 + 4 + 2 = 22."
        },
        {
            type: "mcq", level: 3, domain: "Variables & Data", skill: "Lists",
            question: "<b>Concept:</b> A list stores several values in order, like a shopping list the computer can read.<br><br><b>Mission:</b> The list is [apple, banana, cherry, date]. What is the 3rd item?",
            options: ["banana", "cherry", "date", "apple"],
            answer: "cherry",
            explanation: "Count in order: 1st apple, 2nd banana, 3rd cherry."
        },
        {
            type: "mcq", level: 3, domain: "Debugging", skill: "Infinite Loop",
            question: "<b>Mission:</b> Code: WHILE light is red: (wait). The light in this pretend town NEVER turns green... and there is no other way out of the loop. What is this bug called?",
            options: ["An infinite loop", "A syntax error", "A fast loop", "A nested loop"],
            answer: "An infinite loop",
            explanation: "If the condition can never become false, the loop never ends — an infinite loop."
        },
        {
            type: "text", level: 3, domain: "Debugging", skill: "Find the Wrong Line",
            question: "<b>Mission:</b> Bolt should end with 20 points. Code: Line 1: POINTS = 10. Line 2: POINTS = POINTS + 5. Line 3: POINTS = POINTS + 5. Line 4: POINTS = POINTS - 5. The result is 15, not 20. Which line number is the bug? (Type just the number)",
            answer: "4",
            explanation: "Lines 1-3 correctly build 10 + 5 + 5 = 20. Line 4 subtracts 5 and ruins it — that is the bug."
        },
        {
            type: "mcq", level: 3, domain: "Debugging", skill: "Testing",
            question: "<b>Concept:</b> Good programmers TEST their code with different inputs to catch bugs before users do.<br><br><b>Mission:</b> A game should work for scores of 0, 50 and 100. Testing only with 50 is weak because:",
            options: ["50 is an unlucky number", "Bugs often hide at the edges — like 0 or the maximum", "Testing is not needed at all", "Only the first test ever matters"],
            answer: "Bugs often hide at the edges — like 0 or the maximum",
            explanation: "Edge cases (0, maximum, empty) are where programs break most often, so testers always try them."
        },
        // ================= LEVEL 4 — CODE BUILDER =================
        {
            type: "text", level: 4, domain: "Sequencing", skill: "Shortest Path Reasoning",
            question: "<b>Mission:</b> Bolt is at (0, 0) and a star is at (3, 4). Bolt can only move North, South, East or West, one square per MOVE. What is the smallest number of MOVEs that can reach the star?",
            answer: "7",
            explanation: "He needs 3 East moves and 4 North moves in some order: 3 + 4 = 7 moves minimum."
        },
        {
            type: "mcq", level: 4, domain: "Sequencing", skill: "Functions Intro",
            question: "<b>Concept:</b> A function is a named mini-program you can reuse. Define it once, call it many times.<br><br><b>Mission:</b> GREET is defined as: (wave, beep). The main code calls GREET, GREET, GREET. How many waves happen?",
            options: ["1", "2", "3", "6"],
            answer: "3",
            explanation: "Each call runs the whole function once: 3 calls x 1 wave = 3 waves (and 3 beeps)."
        },
        {
            type: "text", level: 4, domain: "Sequencing", skill: "Function Calls Count",
            question: "<b>Mission:</b> Function SQUARE-DANCE does 4 spins per call. The main program calls SQUARE-DANCE inside REPEAT 3. How many spins in total?",
            answer: "12",
            explanation: "3 calls x 4 spins = 12 spins."
        },
        {
            type: "text", level: 4, domain: "Loops", skill: "Nested Loops Total",
            question: "<b>Mission:</b> REPEAT 4: ( REPEAT 5: (blink) ). How many blinks in total?",
            answer: "20",
            explanation: "Nested loops multiply: 4 x 5 = 20 blinks."
        },
        {
            type: "text", level: 4, domain: "Loops", skill: "Loop Accumulator",
            question: "<b>Mission:</b> TOTAL = 0. A loop runs 5 times, and each time it adds the loop count (1, then 2, then 3, then 4, then 5) to TOTAL. What is TOTAL at the end?",
            answer: "15",
            explanation: "1 + 2 + 3 + 4 + 5 = 15."
        },
        {
            type: "mcq", level: 4, domain: "Loops", skill: "Loop Exit Condition",
            question: "<b>Mission:</b> Code: REPEAT UNTIL Bolt reaches the door: (MOVE 1). The door is 6 squares away. How many times does the loop run?",
            options: ["Forever", "6 times", "1 time", "0 times"],
            answer: "6 times",
            explanation: "The loop repeats until the condition is met — after 6 moves Bolt reaches the door and it stops."
        },
        {
            type: "mcq", level: 4, domain: "Conditionals", skill: "Else-If Chain",
            question: "<b>Mission:</b> Code: IF temp > 30 THEN 'hot', ELSE IF temp > 20 THEN 'warm', ELSE 'cool'. The temperature is 25. What does the program say?",
            options: ["hot", "warm", "cool", "Nothing"],
            answer: "warm",
            explanation: "25 is not > 30, but it is > 20, so the second branch answers: warm."
        },
        {
            type: "text", level: 4, domain: "Conditionals", skill: "Nested Conditions Count",
            question: "<b>Mission:</b> Bolt inspects 5 robots. A robot passes IF it has (battery > 50) AND (wheels = 4). Robots: R1 battery 80, wheels 4. R2 battery 30, wheels 4. R3 battery 90, wheels 2. R4 battery 60, wheels 4. R5 battery 55, wheels 4. How many robots pass?",
            answer: "3",
            explanation: "R1, R4 and R5 meet both conditions. R2 fails battery, R3 fails wheels: 3 pass."
        },
        {
            type: "mcq", level: 4, domain: "Conditionals", skill: "Boolean Logic",
            question: "<b>Mission:</b> A = true, B = false. What is (A AND B) OR (NOT B)?",
            options: ["true", "false", "It cannot be worked out", "Only true at midnight"],
            answer: "true",
            explanation: "A AND B = false (B is false). NOT B = true. false OR true = true."
        },
        {
            type: "text", level: 4, domain: "Variables & Data", skill: "Swap Logic",
            question: "<b>Concept:</b> Swapping two variables needs a temporary holder — like swapping two cups of juice using a third cup.<br><br><b>Mission:</b> A = 7, B = 3. Code: TEMP = A. A = B. B = TEMP. What is A + B at the end?",
            answer: "10",
            explanation: "After the swap A = 3 and B = 7 — they traded places, so the total is still 3 + 7 = 10."
        },
        {
            type: "mcq", level: 4, domain: "Variables & Data", skill: "Binary Addition",
            question: "<b>Mission:</b> In binary, 1 + 1 = 10 (which is 2 in normal counting — write 0, carry 1). What is binary 101 + binary 1?",
            options: ["102", "110", "100", "111"],
            answer: "110",
            explanation: "101 is 5, plus 1 is 6, and 6 in binary is 110 (4 + 2)."
        },
        {
            type: "text", level: 4, domain: "Variables & Data", skill: "List Operations",
            question: "<b>Mission:</b> A list holds [4, 8, 15, 16, 23]. The code adds the 1st and the last items together. What is the result?",
            answer: "27",
            explanation: "First item 4 + last item 23 = 27."
        },
        {
            type: "mcq", level: 4, domain: "Debugging", skill: "Logic Error vs Crash",
            question: "<b>Mission:</b> A program runs without crashing, but it gives the WRONG answer: it says a rectangle's area is 12 when the sides are 3 and 5. This kind of bug is called:",
            options: ["A logic error — the code runs, but the thinking is wrong", "A power cut", "A perfect program", "A hardware failure"],
            answer: "A logic error — the code runs, but the thinking is wrong",
            explanation: "The program used 3 x 4 thinking (or similar) instead of 3 x 5 = 15. Running fine but answering wrong = logic error."
        },
        {
            type: "text", level: 4, domain: "Debugging", skill: "Trace and Fix",
            question: "<b>Mission:</b> The code should count down from 3 to 1: it prints 3, then subtracts 1, repeats while the number is > 0. But the code starts the number at 4 instead of 3, so it prints an extra number first. How many numbers does the buggy code print in total?",
            answer: "4",
            explanation: "Starting at 4 it prints 4, 3, 2, 1 — four numbers instead of three."
        },
        {
            type: "mcq", level: 4, domain: "Debugging", skill: "Rubber Duck Debugging",
            question: "<b>Concept:</b> Real programmers often explain their code out loud, line by line (sometimes to a rubber duck!), to spot bugs.<br><br><b>Mission:</b> Why does explaining code out loud help find bugs?",
            options: ["The duck fixes the code", "Saying each step forces you to notice where the code does something different from what you meant", "It makes the computer run faster", "Bugs are scared of noise"],
            answer: "Saying each step forces you to notice where the code does something different from what you meant",
            explanation: "Explaining line by line compares what you MEANT with what the code SAYS — mismatches are bugs."
        },
        // ================= LEVEL 5 — JUNIOR PROGRAMMER =================
        {
            type: "text", level: 5, domain: "Sequencing", skill: "Algorithm Efficiency",
            question: "<b>Concept:</b> Two algorithms can both be correct, but one may take far fewer steps.<br><br><b>Mission:</b> Bolt must find a red book among 100 books in a row. Plan A checks books one by one from the start — the red book is at position 87. Plan B uses a sorted shelf and halving search, taking 7 checks. How many MORE checks does Plan A take than Plan B?",
            answer: "80",
            explanation: "Plan A takes 87 checks, Plan B takes 7: 87 - 7 = 80 more checks."
        },
        {
            type: "mcq", level: 5, domain: "Sequencing", skill: "Function With Parameter",
            question: "<b>Concept:</b> A parameter is an input that changes how a function behaves — like ordering a pizza WITH a topping choice.<br><br><b>Mission:</b> Function DRAW-SQUARE(size) draws a square with sides of length size. What does DRAW-SQUARE(5) draw, and what is its perimeter?",
            options: ["A square with perimeter 20", "A square with perimeter 5", "A circle with perimeter 20", "Five separate squares"],
            answer: "A square with perimeter 20",
            explanation: "The parameter size = 5, so each side is 5 and the perimeter is 4 x 5 = 20."
        },
        {
            type: "text", level: 5, domain: "Sequencing", skill: "Recursion Pattern",
            question: "<b>Concept:</b> Recursion is when a process refers to a smaller version of itself — like a staircase where each step is built from the one before.<br><br><b>Mission:</b> A number machine follows this rule: start with 1, and each new number is the previous number x 2 + 1. The sequence goes 1, 3, 7, 15, ... What is the NEXT number?",
            answer: "31",
            explanation: "15 x 2 + 1 = 31."
        },
        {
            type: "text", level: 5, domain: "Loops", skill: "Nested Loops With Condition",
            question: "<b>Mission:</b> REPEAT 3: ( REPEAT 4: (add 1 star) ). Then a final line adds 2 more stars. How many stars in total?",
            answer: "14",
            explanation: "Nested loops: 3 x 4 = 12 stars, plus the final 2 = 14."
        },
        {
            type: "text", level: 5, domain: "Loops", skill: "Loop Total With Doubling",
            question: "<b>Mission:</b> A loop runs 4 times. Each round, Bolt collects twice as many gems as the round before: round 1 = 1 gem, round 2 = 2, round 3 = 4, round 4 = 8. How many gems in total?",
            answer: "15",
            explanation: "1 + 2 + 4 + 8 = 15 gems."
        },
        {
            type: "mcq", level: 5, domain: "Loops", skill: "Choosing the Right Loop",
            question: "<b>Mission:</b> Bolt must knock on doors until someone answers — he does not know which door it will be. Which loop fits best?",
            options: ["REPEAT exactly 3 times", "REPEAT UNTIL someone answers", "REPEAT 1000 times no matter what", "No loop — knock once only"],
            answer: "REPEAT UNTIL someone answers",
            explanation: "When you don't know the number of tries in advance, a condition-based loop (until/while) is the right tool."
        },
        {
            type: "mcq", level: 5, domain: "Conditionals", skill: "Complex Boolean",
            question: "<b>Mission:</b> A rocket launches IF (fuel = full) AND ( (pilot ready) OR (auto-pilot on) ). Fuel is full, the pilot is NOT ready, and auto-pilot is ON. Does it launch?",
            options: ["Yes — fuel is full and the OR part is satisfied by auto-pilot", "No — the pilot must be ready", "No — fuel must be more than full", "It launches only halfway"],
            answer: "Yes — fuel is full and the OR part is satisfied by auto-pilot",
            explanation: "Outer AND: fuel full = true. Inner OR: pilot false OR auto-pilot true = true. true AND true = launch."
        },
        {
            type: "mcq", level: 5, domain: "Conditionals", skill: "Counting With Two Conditions",
            question: "<b>Mission:</b> Numbers from 1 to 20. Bolt collects a number IF it is even OR it is a multiple of 5. How many numbers does he collect?",
            options: ["10", "12", "14", "8"],
            answer: "12",
            explanation: "Evens: 10 numbers (2,4,...,20). Multiples of 5: 5, 10, 15, 20 — but 10 and 20 are already counted as evens, so add only 5 and 15: 10 + 2 = 12."
        },
        {
            type: "mcq", level: 5, domain: "Conditionals", skill: "Truth Table Reasoning",
            question: "<b>Mission:</b> For the rule (A OR B) AND (NOT A): if A is true and B is true, what is the result?",
            options: ["true", "false", "It depends on B only", "The rule is broken"],
            answer: "false",
            explanation: "A OR B = true. NOT A = false. true AND false = false."
        },
        {
            type: "text", level: 5, domain: "Variables & Data", skill: "Full Program Trace",
            question: "<b>Mission:</b> Trace carefully: A = 2. B = 3. A = A + B. B = A x B. A = B - A. What is A at the end?",
            answer: "10",
            explanation: "A = 2 + 3 = 5. B = 5 x 3 = 15. A = 15 - 5 = 10."
        },
        {
            type: "mcq", level: 5, domain: "Variables & Data", skill: "Binary to Big Values",
            question: "<b>Mission:</b> Eight bits are worth 128, 64, 32, 16, 8, 4, 2, 1. The byte shows 0-1-1-0-0-0-0-1. What number is stored?",
            options: ["97", "65", "96", "129"],
            answer: "97",
            explanation: "ON bits: 64 + 32 + 1 = 97."
        },
        {
            type: "text", level: 5, domain: "Variables & Data", skill: "Average From a List",
            question: "<b>Concept:</b> Programs often crunch lists of data — totals, counts and averages.<br><br><b>Mission:</b> A program stores Bolt's daily steps in a list: [120, 150, 180, 150]. It computes the average. What average does it report?",
            answer: "150",
            explanation: "Total = 120 + 150 + 180 + 150 = 600. Average = 600 / 4 = 150."
        },
        {
            type: "mcq", level: 5, domain: "Debugging", skill: "Heisenbug Thinking",
            question: "<b>Mission:</b> A game works perfectly 9 times out of 10, but sometimes the hero falls through the floor near a corner. What is the smartest first debugging step?",
            options: ["Rewrite the whole game", "Try to make the bug happen on purpose — find exactly WHERE and WHEN it happens, then look at that code", "Ignore it — it usually works", "Blame the player"],
            answer: "Try to make the bug happen on purpose — find exactly WHERE and WHEN it happens, then look at that code",
            explanation: "Reproducing a bug reliably is the key first step: once you can trigger it (near a corner), you know which code to inspect."
        },
        {
            type: "text", level: 5, domain: "Debugging", skill: "Binary Search the Bug",
            question: "<b>Concept:</b> Programmers hunt bugs by halves: test the middle step — if the value is already wrong there, the bug is in the first half.<br><br><b>Mission:</b> A 16-step program gives a wrong final answer. You check step 8 and the value is already wrong. Then you check step 4 and the value is still correct. The bug must be in steps 5 to 8. How many steps is that range?",
            answer: "4",
            explanation: "Steps 5, 6, 7 and 8 — a range of 4 steps to search next."
        },
        {
            type: "mcq", level: 5, domain: "Debugging", skill: "Reading an Error Like a Detective",
            question: "<b>Mission:</b> A program stops with the message: 'Line 12: variable POINTS is not defined.' What is the most likely cause?",
            options: ["The computer is broken", "Line 12 uses POINTS, but the program never created it — maybe it was named POINTZ somewhere, or the creating line was deleted", "The program needs more battery", "Error messages are always wrong"],
            answer: "Line 12 uses POINTS, but the program never created it — maybe it was named POINTZ somewhere, or the creating line was deleted",
            explanation: "'Not defined' means the name was used before it was ever created — often a spelling mismatch between two lines."
        }
    ]
};
