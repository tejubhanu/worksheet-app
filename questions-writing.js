// Marty's Worksheet — Writing & Word Lab (Adaptive Vocabulary in Context)
// Built 2026-12-04. A word-adventure block in the same format as the
// Reading and Coding blocks. Uses the adaptive engine in writing.html:
// session of 25 questions drawn from this bank of 100.
// STARTS at Level 3 (mid-level). A correct answer moves the next
// question UP one level (max 5); a wrong answer moves it DOWN (min 1).
// If a level runs out, the engine borrows the nearest level, so a
// session never repeats a question and never stalls.
// Domains rotate Word Meanings -> Best Word -> Word Buddies -> Word Parts.
// Every question teaches the word INSIDE a mini story or sentence —
// vocabulary in context, never bare drill. Word Meanings questions open
// with a friendly "New Word" concept line. No hints during a session;
// explanations appear in Review mode, like the other blocks.
// Levels are rough practice bands (approx RIT):
// Level 1 150-170 | Level 2 171-185 | Level 3 186-200
// Level 4 201-215 | Level 5 216-230

const missionConfig = {
    themeTitle: "✏️ Writing & Word Lab — The Word Wizard's Tower",
    themeColor: "linear-gradient(135deg, #b45309 0%, #db2777 55%, #7c3aed 100%)",
    themeIcon: "✏️",
    showStreakCounter: true,
    streakCounter: true,
    enableStreakBonus: true,
    streakThreshold: 3,
    adaptive: true,
    sessionLength: 25,
    startLevel: 3,
    minLevel: 1,
    maxLevel: 5,
    domainRotation: ["Word Meanings", "Best Word", "Word Buddies", "Word Parts"],
    questionBank: [
        // ================= LEVEL 1 — approx RIT 150-170 =================
        {
            type: "mcq", level: 1, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>tiny</i> — a word for something really, really small!<br><br><b>Story:</b> The tiny ant crawled under a leaf to stay dry.<br><br><b>Question:</b> In this story, what does <i>tiny</i> mean?",
            options: ["Very small", "Very loud", "Very fast", "Very hungry"],
            answer: "Very small",
            explanation: "Tiny means very small. The ant was so tiny it could hide under one leaf!"
        },
        {
            type: "mcq", level: 1, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>glad</i> — a word for a happy feeling!<br><br><b>Story:</b> Mia was glad to see her grandma at the door.<br><br><b>Question:</b> In this story, what does <i>glad</i> mean?",
            options: ["Happy", "Sleepy", "Angry", "Cold"],
            answer: "Happy",
            explanation: "Glad means happy. Seeing her grandma made Mia feel glad."
        },
        {
            type: "mcq", level: 1, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>huge</i> — a word for something super big!<br><br><b>Story:</b> The whale is a huge animal. It is longer than a bus!<br><br><b>Question:</b> In this story, what does <i>huge</i> mean?",
            options: ["Very big", "Very quiet", "Very slow", "Very soft"],
            answer: "Very big",
            explanation: "Huge means very big — even bigger than big!"
        },
        {
            type: "mcq", level: 1, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>yell</i> — a word for talking in a very loud voice!<br><br><b>Story:</b> Please do not yell in the library. Use a soft voice.<br><br><b>Question:</b> In this story, what does <i>yell</i> mean?",
            options: ["To shout", "To whisper", "To sing", "To laugh"],
            answer: "To shout",
            explanation: "To yell means to shout — to talk very, very loudly."
        },
        {
            type: "mcq", level: 1, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>brave</i> — a word for someone who is not afraid!<br><br><b>Story:</b> The brave firefighter ran into the smoky house to save the cat.<br><br><b>Question:</b> In this story, what does <i>brave</i> mean?",
            options: ["Not afraid", "Very tired", "A little sick", "Really silly"],
            answer: "Not afraid",
            explanation: "Brave means not afraid, even when something is scary."
        },
        {
            type: "mcq", level: 1, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> The sun is so ___ today that I need my sunglasses!<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Bright", "Cold", "Quiet", "Sleepy"],
            answer: "Bright",
            explanation: "Sunglasses block bright light, so 'bright' fits best. The sun is bright!"
        },
        {
            type: "mcq", level: 1, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> Please ___ the door when you come inside.<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Close", "Eat", "Sing", "Draw"],
            answer: "Close",
            explanation: "You close a door. 'Close' is the only word that makes sense here."
        },
        {
            type: "mcq", level: 1, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> The baby bird flapped its wings and learned to ___.<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Fly", "Swim", "Dig", "Sleep"],
            answer: "Fly",
            explanation: "Birds flap their wings to fly. The baby bird learned to fly!"
        },
        {
            type: "mcq", level: 1, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> I ___ my teeth every morning and every night.<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Brush", "Wash", "Count", "Kick"],
            answer: "Brush",
            explanation: "You brush your teeth with a toothbrush, morning and night."
        },
        {
            type: "mcq", level: 1, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> The soup is too ___ to eat right now. I will wait for it to cool down.<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Hot", "Sweet", "Round", "Loud"],
            answer: "Hot",
            explanation: "Soup that needs to cool down is too hot. 'Hot' fits best."
        },
        {
            type: "mcq", level: 1, domain: "Word Buddies", skill: "Synonyms in Context",
            question: "<b>Story:</b> Sam is happy because his friend came to play.<br><br><b>Question:</b> Which word means almost the SAME as <i>happy</i>?",
            options: ["Joyful", "Sad", "Angry", "Tired"],
            answer: "Joyful",
            explanation: "Joyful and happy are word buddies — they mean almost the same thing."
        },
        {
            type: "mcq", level: 1, domain: "Word Buddies", skill: "Synonyms in Context",
            question: "<b>Story:</b> That is a big dog! It is taller than the table.<br><br><b>Question:</b> Which word means almost the SAME as <i>big</i>?",
            options: ["Large", "Little", "Thin", "Short"],
            answer: "Large",
            explanation: "Large means big. Big and large are synonyms — word buddies!"
        },
        {
            type: "mcq", level: 1, domain: "Word Buddies", skill: "Antonyms in Context",
            question: "<b>Story:</b> The cheetah is fast, but the turtle is not.<br><br><b>Question:</b> Which word means the OPPOSITE of <i>fast</i>?",
            options: ["Slow", "Quick", "Speedy", "Swift"],
            answer: "Slow",
            explanation: "Slow is the opposite of fast. Quick, speedy and swift all mean fast!"
        },
        {
            type: "mcq", level: 1, domain: "Word Buddies", skill: "Synonyms in Context",
            question: "<b>Story:</b> The movie will begin in five minutes. Get your popcorn ready!<br><br><b>Question:</b> In this story, <i>begin</i> means almost the same as…",
            options: ["Start", "End", "Watch", "Eat"],
            answer: "Start",
            explanation: "Begin and start are word buddies. The movie will start soon!"
        },
        {
            type: "mcq", level: 1, domain: "Word Buddies", skill: "Antonyms in Context",
            question: "<b>Story:</b> The library is a quiet place where people read.<br><br><b>Question:</b> Which word means the OPPOSITE of <i>quiet</i>?",
            options: ["Noisy", "Calm", "Soft", "Still"],
            answer: "Noisy",
            explanation: "Noisy is the opposite of quiet. A noisy place is full of sound."
        },
        {
            type: "mcq", level: 1, domain: "Word Parts", skill: "Prefix un-",
            question: "<b>Word Part:</b> The little word-part <i>un-</i> at the front of a word means <b>NOT</b>. Like <i>unhappy</i> = not happy!<br><br><b>Question:</b> What does <i>unhappy</i> mean?",
            options: ["Not happy", "Very happy", "Happy again", "Happy and loud"],
            answer: "Not happy",
            explanation: "Un- means not, so unhappy means not happy."
        },
        {
            type: "mcq", level: 1, domain: "Word Parts", skill: "Suffix -ful",
            question: "<b>Word Part:</b> The word-part <i>-ful</i> at the end of a word means <b>FULL OF</b>. Like <i>joyful</i> = full of joy!<br><br><b>Question:</b> A <i>helpful</i> friend is someone who is…",
            options: ["Full of help, ready to help", "Tired of helping", "Afraid to help", "Too busy to help"],
            answer: "Full of help, ready to help",
            explanation: "Helpful means full of help — a helpful friend loves to help!"
        },
        {
            type: "mcq", level: 1, domain: "Word Parts", skill: "Prefix re-",
            question: "<b>Word Part:</b> The word-part <i>re-</i> at the front of a word means <b>AGAIN</b>. Like <i>rebuild</i> = build again!<br><br><b>Question:</b> If you <i>reread</i> a book, you…",
            options: ["Read it again", "Read it one time", "Never read it", "Draw in it"],
            answer: "Read it again",
            explanation: "Re- means again, so reread means read again."
        },
        {
            type: "mcq", level: 1, domain: "Word Parts", skill: "Suffix -er",
            question: "<b>Word Part:</b> The word-part <i>-er</i> can name a person who does a job. A <i>runner</i> runs, a <i>singer</i> sings!<br><br><b>Question:</b> A <i>teacher</i> is a person who…",
            options: ["Teaches", "Eats lunch", "Drives a bus", "Builds houses"],
            answer: "Teaches",
            explanation: "Teach + er = teacher: a person who teaches."
        },
        {
            type: "mcq", level: 1, domain: "Word Parts", skill: "Prefix un-",
            question: "<b>Word Part:</b> Remember, <i>un-</i> can also UNDO something, like <i>untie</i> your shoes!<br><br><b>Question:</b> What does it mean to <i>unlock</i> a door?",
            options: ["To open it with a key", "To paint it", "To knock on it", "To hide it"],
            answer: "To open it with a key",
            explanation: "Unlock undoes the lock — you open the door with a key."
        },
        // ================= LEVEL 2 — approx RIT 171-185 =================
        {
            type: "mcq", level: 2, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>gigantic</i> — an even bigger word for BIG!<br><br><b>Story:</b> A gigantic tree stood by the road. Its branches reached over the whole street!<br><br><b>Question:</b> In this story, what does <i>gigantic</i> mean?",
            options: ["Very, very big", "Very old", "Very green", "Very quiet"],
            answer: "Very, very big",
            explanation: "Gigantic means very, very big — bigger than huge!"
        },
        {
            type: "mcq", level: 2, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>whisper</i> — a word for talking in the softest voice!<br><br><b>Story:</b> Lily whispered the secret into Ana's ear so nobody else could hear it.<br><br><b>Question:</b> In this story, what does <i>whispered</i> mean?",
            options: ["Spoke very softly", "Spoke very loudly", "Sang a song", "Asked a question"],
            answer: "Spoke very softly",
            explanation: "To whisper is to speak very softly, so only one person can hear."
        },
        {
            type: "mcq", level: 2, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>chilly</i> — a word for weather that makes you shiver a little!<br><br><b>Story:</b> It was a chilly morning, so Ben put on his jacket before going outside.<br><br><b>Question:</b> In this story, what does <i>chilly</i> mean?",
            options: ["A little bit cold", "Very hot", "Rainy and wet", "Dark and stormy"],
            answer: "A little bit cold",
            explanation: "Chilly means a little bit cold — cold enough for a jacket!"
        },
        {
            type: "mcq", level: 2, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>curious</i> — a word for really wanting to know something!<br><br><b>Story:</b> The curious cat stared at the box. It just had to find out what was inside!<br><br><b>Question:</b> In this story, what does <i>curious</i> mean?",
            options: ["Wanting to know more", "Feeling sleepy", "Being hungry", "Feeling scared"],
            answer: "Wanting to know more",
            explanation: "Curious means wanting to know more. Scientists are curious — and so are cats!"
        },
        {
            type: "mcq", level: 2, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>peek</i> — a word for a quick, secret look!<br><br><b>Story:</b> She peeked through the keyhole to see the surprise before the party.<br><br><b>Question:</b> In this story, what does <i>peeked</i> mean?",
            options: ["Looked quickly and secretly", "Looked for a long time", "Closed her eyes", "Looked at the floor"],
            answer: "Looked quickly and secretly",
            explanation: "To peek is to take a quick, secret look."
        },
        {
            type: "mcq", level: 2, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> Dark clouds filled the sky, and the rain began to ___.<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Pour", "Sleep", "Shine", "Grow"],
            answer: "Pour",
            explanation: "Heavy rain pours down from the clouds. 'Pour' fits best."
        },
        {
            type: "mcq", level: 2, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> The happy puppy ___ its tail when it saw Sam coming home.<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Wagged", "Bit", "Hid", "Broke"],
            answer: "Wagged",
            explanation: "Happy dogs wag their tails — they swing them back and forth!"
        },
        {
            type: "mcq", level: 2, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> Please ___ the ball to me so we can keep playing catch.<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Toss", "Drop", "Hide", "Wash"],
            answer: "Toss",
            explanation: "To toss is to throw gently. 'Toss the ball to me' fits best."
        },
        {
            type: "mcq", level: 2, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> The frog ___ from one rock to the next, all the way across the pond.<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Hopped", "Swam", "Crawled", "Rolled"],
            answer: "Hopped",
            explanation: "Frogs hop from place to place. 'Hopped' fits best."
        },
        {
            type: "mcq", level: 2, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> She ___ a deep hole in the garden to plant the little seed.<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Dug", "Filled", "Watered", "Watched"],
            answer: "Dug",
            explanation: "You dig a hole with a shovel. 'Dug' is the word for making a hole."
        },
        {
            type: "mcq", level: 2, domain: "Word Buddies", skill: "Synonyms in Context",
            question: "<b>Story:</b> Grandpa felt ill, so he stayed in bed and rested all day.<br><br><b>Question:</b> In this story, which word means almost the SAME as <i>ill</i>?",
            options: ["Sick", "Tired", "Busy", "Old"],
            answer: "Sick",
            explanation: "Ill and sick are word buddies — both mean not feeling well."
        },
        {
            type: "mcq", level: 2, domain: "Word Buddies", skill: "Antonyms in Context",
            question: "<b>Story:</b> The brave knight walked toward the dragon without fear.<br><br><b>Question:</b> Which word means the OPPOSITE of <i>brave</i>?",
            options: ["Afraid", "Strong", "Proud", "Kind"],
            answer: "Afraid",
            explanation: "Afraid is the opposite of brave. Brave means NOT afraid!"
        },
        {
            type: "mcq", level: 2, domain: "Word Buddies", skill: "Synonyms in Context",
            question: "<b>Story:</b> The smart student solved the puzzle in just one minute!<br><br><b>Question:</b> Which word means almost the SAME as <i>smart</i>?",
            options: ["Clever", "Funny", "Quiet", "Young"],
            answer: "Clever",
            explanation: "Clever and smart are synonyms — word buddies that mean quick-thinking."
        },
        {
            type: "mcq", level: 2, domain: "Word Buddies", skill: "Antonyms in Context",
            question: "<b>Story:</b> A piece of wood can float on top of the water.<br><br><b>Question:</b> Which word means the OPPOSITE of <i>float</i>?",
            options: ["Sink", "Drift", "Bob", "Splash"],
            answer: "Sink",
            explanation: "Sink is the opposite of float. Things that sink go under the water."
        },
        {
            type: "mcq", level: 2, domain: "Word Buddies", skill: "Synonyms in Context",
            question: "<b>Story:</b> \"Over here!\" the coach shouted across the field.<br><br><b>Question:</b> In this story, <i>shouted</i> means almost the same as…",
            options: ["Yelled", "Whispered", "Asked", "Cried"],
            answer: "Yelled",
            explanation: "Shouted and yelled are word buddies — both mean talking very loudly."
        },
        {
            type: "mcq", level: 2, domain: "Word Parts", skill: "Suffix -less",
            question: "<b>Word Part:</b> The word-part <i>-less</i> at the end of a word means <b>WITHOUT</b>. Like <i>homeless</i> = without a home!<br><br><b>Question:</b> A <i>fearless</i> knight is a knight who is…",
            options: ["Without fear", "Full of fear", "Afraid of dragons", "Very tired"],
            answer: "Without fear",
            explanation: "Fear + less = fearless: without fear. Just like brave!"
        },
        {
            type: "mcq", level: 2, domain: "Word Parts", skill: "Prefix pre-",
            question: "<b>Word Part:</b> The word-part <i>pre-</i> at the front of a word means <b>BEFORE</b>. Like <i>preheat</i> = heat before cooking!<br><br><b>Question:</b> A <i>preview</i> of a movie is…",
            options: ["A short look at it before the real show", "The end of the movie", "A movie you watch twice", "A very long movie"],
            answer: "A short look at it before the real show",
            explanation: "Pre- means before, so a preview is a look you get BEFORE the show."
        },
        {
            type: "mcq", level: 2, domain: "Word Parts", skill: "Prefix dis-",
            question: "<b>Word Part:</b> The word-part <i>dis-</i> can mean <b>NOT</b>, like <i>dishonest</i> = not honest!<br><br><b>Question:</b> If I <i>disagree</i> with your idea, it means…",
            options: ["I do not think the same way", "I love your idea", "I did not hear your idea", "I will draw your idea"],
            answer: "I do not think the same way",
            explanation: "Disagree means NOT agreeing — thinking a different way."
        },
        {
            type: "mcq", level: 2, domain: "Word Parts", skill: "Suffix -ful",
            question: "<b>Word Part:</b> Remember, <i>-ful</i> means <b>FULL OF</b>!<br><br><b>Question:</b> What does <i>joyful</i> mean?",
            options: ["Full of joy", "Without joy", "A little bit sad", "Tired and quiet"],
            answer: "Full of joy",
            explanation: "Joy + ful = joyful: full of joy, super happy!"
        },
        {
            type: "mcq", level: 2, domain: "Word Parts", skill: "Prefix mis-",
            question: "<b>Word Part:</b> The word-part <i>mis-</i> means <b>WRONG or BADLY</b>. Like <i>mistake</i>!<br><br><b>Question:</b> If you <i>misplace</i> your keys, you…",
            options: ["Put them in the wrong place", "Find them right away", "Give them away", "Paint them a new color"],
            answer: "Put them in the wrong place",
            explanation: "Misplace means to put something in the wrong place — uh oh, where are the keys?"
        },
        // ================= LEVEL 3 — approx RIT 186-200 =================
        {
            type: "mcq", level: 3, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>enormous</i> — a giant-sized word for giant-sized things!<br><br><b>Story:</b> An enormous elephant blocked the whole path. There was no room to walk around it!<br><br><b>Question:</b> In this story, what does <i>enormous</i> mean?",
            options: ["Extremely large", "Extremely old", "Extremely quiet", "Extremely fast"],
            answer: "Extremely large",
            explanation: "Enormous means extremely large — even bigger than gigantic!"
        },
        {
            type: "mcq", level: 3, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>ancient</i> — a word for things from a very, very long time ago!<br><br><b>Story:</b> The ancient castle had stood on the hill for a thousand years.<br><br><b>Question:</b> In this story, what does <i>ancient</i> mean?",
            options: ["Very old", "Very tall", "Very strong", "Very new"],
            answer: "Very old",
            explanation: "Ancient means very, very old — from long, long ago."
        },
        {
            type: "mcq", level: 3, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>vanish</i> — a magician's favorite word!<br><br><b>Story:</b> With a wave of the wand, the magician made the rabbit vanish. It was just gone!<br><br><b>Question:</b> In this story, what does <i>vanish</i> mean?",
            options: ["Disappear", "Jump up", "Change color", "Fall asleep"],
            answer: "Disappear",
            explanation: "To vanish is to disappear completely — poof, gone!"
        },
        {
            type: "mcq", level: 3, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>sturdy</i> — a word for things built strong!<br><br><b>Story:</b> The sturdy bridge was strong enough to hold the heaviest trucks.<br><br><b>Question:</b> In this story, what does <i>sturdy</i> mean?",
            options: ["Strong and well built", "Old and wobbly", "Long and thin", "Wet and slippery"],
            answer: "Strong and well built",
            explanation: "Sturdy means strong and well built — it will not fall apart."
        },
        {
            type: "mcq", level: 3, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>glance</i> — a word for a super-quick look!<br><br><b>Story:</b> He glanced at the clock, saw he was late, and hurried out the door.<br><br><b>Question:</b> In this story, what does <i>glanced</i> mean?",
            options: ["Looked quickly", "Stared for a long time", "Closed his eyes", "Looked angrily"],
            answer: "Looked quickly",
            explanation: "A glance is a quick look — just for a second!"
        },
        {
            type: "mcq", level: 3, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> The detective ___ every corner of the room, hunting for clues.<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Searched", "Painted", "Swept", "Decorated"],
            answer: "Searched",
            explanation: "Detectives search for clues — they look very carefully everywhere."
        },
        {
            type: "mcq", level: 3, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> Uh oh! The tub was too full, and water ___ over the edge onto the floor.<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Spilled", "Froze", "Climbed", "Vanished"],
            answer: "Spilled",
            explanation: "Water that flows over the edge has spilled. 'Spilled' fits best."
        },
        {
            type: "mcq", level: 3, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> The eagle spread its giant wings and ___ high above the trees.<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Soared", "Crawled", "Tumbled", "Dove"],
            answer: "Soared",
            explanation: "To soar is to fly high and smoothly. The eagle soared!"
        },
        {
            type: "mcq", level: 3, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> The heavy bag was too hard to carry, so she ___ it up the stairs, bump by bump.<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Dragged", "Threw", "Rolled", "Pushed"],
            answer: "Dragged",
            explanation: "To drag is to pull something heavy along the ground. She dragged the bag."
        },
        {
            type: "mcq", level: 3, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> At the end of the play, everyone in the audience ___ loudly and cheered.<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Applauded", "Whispered", "Yawned", "Waved"],
            answer: "Applauded",
            explanation: "To applaud is to clap your hands to show you loved the show!"
        },
        {
            type: "mcq", level: 3, domain: "Word Buddies", skill: "Synonyms in Context",
            question: "<b>Story:</b> Mom will purchase a ticket for the train ride tomorrow.<br><br><b>Question:</b> In this story, <i>purchase</i> means almost the same as…",
            options: ["Buy", "Sell", "Borrow", "Find"],
            answer: "Buy",
            explanation: "Purchase is a fancy word for buy. They are synonyms!"
        },
        {
            type: "mcq", level: 3, domain: "Word Buddies", skill: "Antonyms in Context",
            question: "<b>Story:</b> The generous king shared his gold with everyone in the village.<br><br><b>Question:</b> Which word means the OPPOSITE of <i>generous</i>?",
            options: ["Selfish", "Kind", "Wealthy", "Happy"],
            answer: "Selfish",
            explanation: "Selfish is the opposite of generous. A selfish person does not like to share."
        },
        {
            type: "mcq", level: 3, domain: "Word Buddies", skill: "Synonyms in Context",
            question: "<b>Story:</b> \"Can you assist me with this heavy box?\" asked Mr. Lee.<br><br><b>Question:</b> In this story, <i>assist</i> means almost the same as…",
            options: ["Help", "Watch", "Carry", "Open"],
            answer: "Help",
            explanation: "Assist is a grown-up word for help. Assist and help are word buddies."
        },
        {
            type: "mcq", level: 3, domain: "Word Buddies", skill: "Antonyms in Context",
            question: "<b>Story:</b> Our team celebrated a great victory after the final game.<br><br><b>Question:</b> Which word means the OPPOSITE of <i>victory</i>?",
            options: ["Defeat", "Prize", "Battle", "Party"],
            answer: "Defeat",
            explanation: "Defeat — losing the game — is the opposite of victory."
        },
        {
            type: "mcq", level: 3, domain: "Word Buddies", skill: "Synonyms in Context",
            question: "<b>Story:</b> The rapid river rushed down the mountain, splashing over the rocks.<br><br><b>Question:</b> In this story, <i>rapid</i> means almost the same as…",
            options: ["Very fast", "Very deep", "Very cold", "Very wide"],
            answer: "Very fast",
            explanation: "Rapid means very fast. A rapid river moves quickly!"
        },
        {
            type: "mcq", level: 3, domain: "Word Parts", skill: "Suffix -able",
            question: "<b>Word Part:</b> The word-part <i>-able</i> means <b>CAN BE</b>. Like <i>washable</i> = can be washed!<br><br><b>Question:</b> If a glass cup is <i>breakable</i>, it means the cup…",
            options: ["Can be broken", "Can never break", "Is already broken", "Is made of metal"],
            answer: "Can be broken",
            explanation: "Break + able = breakable: it CAN be broken. Careful with that cup!"
        },
        {
            type: "mcq", level: 3, domain: "Word Parts", skill: "Prefix over-",
            question: "<b>Word Part:</b> The word-part <i>over-</i> can mean <b>TOO MUCH</b>. Like <i>oversleep</i> = sleep too much!<br><br><b>Question:</b> If the cook <i>overcooked</i> the noodles, the noodles were…",
            options: ["Cooked too much", "Cooked perfectly", "Not cooked at all", "Cooked by someone else"],
            answer: "Cooked too much",
            explanation: "Overcooked means cooked too much. Mushy noodles!"
        },
        {
            type: "mcq", level: 3, domain: "Word Parts", skill: "Suffix -ness",
            question: "<b>Word Part:</b> The word-part <i>-ness</i> turns a word into the NAME of a quality. <i>Happy</i> becomes <i>happiness</i>!<br><br><b>Question:</b> What does <i>kindness</i> mean?",
            options: ["The quality of being kind", "A person who is kind", "To stop being kind", "Kind again"],
            answer: "The quality of being kind",
            explanation: "Kind + ness = kindness: the quality of being kind to others."
        },
        {
            type: "mcq", level: 3, domain: "Word Parts", skill: "Prefix under-",
            question: "<b>Word Part:</b> The word-part <i>under-</i> means <b>BELOW</b>, like in <i>underwater</i>!<br><br><b>Question:</b> An <i>underground</i> tunnel is a tunnel that is…",
            options: ["Below the ground", "Above the ground", "Across the ground", "Around the ground"],
            answer: "Below the ground",
            explanation: "Underground means below the ground — like a mole's tunnel!"
        },
        {
            type: "mcq", level: 3, domain: "Word Parts", skill: "Word Families",
            question: "<b>Word Family:</b> Some words belong to the same family — they share the same root! <i>Create</i>, <i>creator</i> and <i>creation</i> are one family.<br><br><b>Question:</b> Which word belongs to the same family as <i>create</i>?",
            options: ["Creation", "Destroy", "Picture", "Colorful"],
            answer: "Creation",
            explanation: "Creation shares the root 'creat' with create. They are in the same word family!"
        },
        // ================= LEVEL 4 — approx RIT 201-215 =================
        {
            type: "mcq", level: 4, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>peculiar</i> — a word for something odd in an interesting way!<br><br><b>Story:</b> The peculiar plant had purple leaves and square stems. Nobody had ever seen one like it!<br><br><b>Question:</b> In this story, what does <i>peculiar</i> mean?",
            options: ["Strange and unusual", "Beautiful and bright", "Tall and strong", "Sweet and tasty"],
            answer: "Strange and unusual",
            explanation: "Peculiar means strange and unusual — odd, but interesting!"
        },
        {
            type: "mcq", level: 4, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>cautious</i> — a word for being extra careful!<br><br><b>Story:</b> Be cautious on the icy steps. Walk slowly and hold the railing.<br><br><b>Question:</b> In this story, what does <i>cautious</i> mean?",
            options: ["Careful", "Quick", "Curious", "Confident"],
            answer: "Careful",
            explanation: "Cautious means careful — watching out so nothing goes wrong."
        },
        {
            type: "mcq", level: 4, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>imitate</i> — a word for copying what someone else does!<br><br><b>Story:</b> The clever parrot can imitate the teacher's voice. It sounds just like her!<br><br><b>Question:</b> In this story, what does <i>imitate</i> mean?",
            options: ["Copy", "Ignore", "Answer", "Follow"],
            answer: "Copy",
            explanation: "To imitate is to copy — to do or say the same thing as someone else."
        },
        {
            type: "mcq", level: 4, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>gleam</i> — a word for a soft, bright shine!<br><br><b>Story:</b> After Dad washed the car, it gleamed in the afternoon sun.<br><br><b>Question:</b> In this story, what does <i>gleamed</i> mean?",
            options: ["Shone brightly", "Moved slowly", "Made a loud noise", "Changed color"],
            answer: "Shone brightly",
            explanation: "To gleam is to shine brightly, like something clean and polished."
        },
        {
            type: "mcq", level: 4, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>require</i> — a grown-up word for something you truly need!<br><br><b>Story:</b> This tricky puzzle requires patience. You cannot rush it!<br><br><b>Question:</b> In this story, what does <i>requires</i> mean?",
            options: ["Needs", "Enjoys", "Avoids", "Forgets"],
            answer: "Needs",
            explanation: "Require means need. The puzzle needs patience to finish."
        },
        {
            type: "mcq", level: 4, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> The scientist carefully ___ the results of her experiment in her notebook.<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Recorded", "Erased", "Guessed", "Hid"],
            answer: "Recorded",
            explanation: "Scientists record results — they write them down carefully to keep them."
        },
        {
            type: "mcq", level: 4, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> All winter, the wolves ___ across the snowy plains, looking for food.<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Roamed", "Slept", "Hid", "Waited"],
            answer: "Roamed",
            explanation: "To roam is to wander over a wide area. The wolves roamed the plains."
        },
        {
            type: "mcq", level: 4, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> The whole crowd ___ in surprise when the magician vanished into thin air!<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Gasped", "Cheered", "Laughed", "Clapped"],
            answer: "Gasped",
            explanation: "To gasp is to breathe in suddenly from surprise. The crowd gasped!"
        },
        {
            type: "mcq", level: 4, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> He ___ the rope tightly to the dock so the boat would not drift away.<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Fastened", "Cut", "Dropped", "Painted"],
            answer: "Fastened",
            explanation: "To fasten is to tie or attach something firmly. He fastened the rope."
        },
        {
            type: "mcq", level: 4, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> On the warm spring day, dozens of bees ___ happily around the flowers.<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Buzzed", "Sang", "Danced", "Glowed"],
            answer: "Buzzed",
            explanation: "Bees buzz — they make a humming sound as they fly. 'Buzzed' fits best."
        },
        {
            type: "mcq", level: 4, domain: "Word Buddies", skill: "Synonyms in Context",
            question: "<b>Story:</b> Sleep is essential for a growing brain — you cannot skip it!<br><br><b>Question:</b> In this story, <i>essential</i> means almost the same as…",
            options: ["Needed", "Fun", "Easy", "Extra"],
            answer: "Needed",
            explanation: "Essential means needed — something you truly must have."
        },
        {
            type: "mcq", level: 4, domain: "Word Buddies", skill: "Antonyms in Context",
            question: "<b>Story:</b> When you blow air into a balloon, it expands and grows bigger and bigger.<br><br><b>Question:</b> Which word means the OPPOSITE of <i>expand</i>?",
            options: ["Shrink", "Stretch", "Fill", "Pop"],
            answer: "Shrink",
            explanation: "Shrink — getting smaller — is the opposite of expand."
        },
        {
            type: "mcq", level: 4, domain: "Word Buddies", skill: "Synonyms in Context",
            question: "<b>Story:</b> After the big lunch, Ben felt drowsy and his eyes kept closing.<br><br><b>Question:</b> In this story, <i>drowsy</i> means almost the same as…",
            options: ["Sleepy", "Hungry", "Grumpy", "Silly"],
            answer: "Sleepy",
            explanation: "Drowsy and sleepy are word buddies. Drowsy means almost asleep!"
        },
        {
            type: "mcq", level: 4, domain: "Word Buddies", skill: "Antonyms in Context",
            question: "<b>Story:</b> In the dry desert, water is scarce. Travelers must carry all they can.<br><br><b>Question:</b> Which word means the OPPOSITE of <i>scarce</i>?",
            options: ["Plentiful", "Precious", "Salty", "Hidden"],
            answer: "Plentiful",
            explanation: "Scarce means hard to find. Plentiful — lots and lots — is the opposite."
        },
        {
            type: "mcq", level: 4, domain: "Word Buddies", skill: "Synonyms in Context",
            question: "<b>Story:</b> Carry the fragile vase with two hands — it could break so easily!<br><br><b>Question:</b> In this story, <i>fragile</i> means almost the same as…",
            options: ["Easily broken", "Very heavy", "Very old", "Brightly colored"],
            answer: "Easily broken",
            explanation: "Fragile means easily broken. Fragile things need gentle hands!"
        },
        {
            type: "mcq", level: 4, domain: "Word Parts", skill: "Word Families",
            question: "<b>Word Family:</b> Watch a word grow! <i>Invent</i> (to make something new) grows into <i>invention</i> (the new thing that was made).<br><br><b>Question:</b> An <i>invention</i> is…",
            options: ["Something new that someone made", "A very old tool", "A broken machine", "A kind of game"],
            answer: "Something new that someone made",
            explanation: "Invent + tion = invention: a brand-new thing somebody made."
        },
        {
            type: "mcq", level: 4, domain: "Word Parts", skill: "Prefix trans-",
            question: "<b>Word Part:</b> The word-part <i>trans-</i> means <b>ACROSS</b>. It hides inside <i>transport</i>!<br><br><b>Question:</b> Trucks <i>transport</i> boxes across the country. What does <i>transport</i> mean?",
            options: ["Carry from place to place", "Build from boxes", "Count carefully", "Store in a warehouse"],
            answer: "Carry from place to place",
            explanation: "Transport means to carry things across from one place to another."
        },
        {
            type: "mcq", level: 4, domain: "Word Parts", skill: "Suffix -ous",
            question: "<b>Word Part:</b> The word-part <i>-ous</i> means <b>FULL OF</b>, a cousin of <i>-ful</i>! Like <i>famous</i> = full of fame.<br><br><b>Question:</b> A <i>dangerous</i> road is a road that is…",
            options: ["Full of danger", "Without danger", "Very long", "Brand new"],
            answer: "Full of danger",
            explanation: "Danger + ous = dangerous: full of danger. Be careful!"
        },
        {
            type: "mcq", level: 4, domain: "Word Parts", skill: "Prefix auto-",
            question: "<b>Word Part:</b> The word-part <i>auto-</i> means <b>SELF</b> — all by itself! It hides inside <i>automatic</i>.<br><br><b>Question:</b> The <i>automatic</i> door opened when we walked up. <i>Automatic</i> means…",
            options: ["Working by itself", "Very heavy", "Made of glass", "Always open"],
            answer: "Working by itself",
            explanation: "Automatic means working by itself — nobody has to push it!"
        },
        {
            type: "mcq", level: 4, domain: "Word Parts", skill: "Suffix -ist",
            question: "<b>Word Part:</b> The word-part <i>-ist</i> names a person who does something special. A <i>pianist</i> plays piano, an <i>artist</i> makes art!<br><br><b>Question:</b> Which word names a person who studies the stars?",
            options: ["Astronomer", "Telescope", "Galaxy", "Orbit"],
            answer: "Astronomer",
            explanation: "An astronomer is a person who studies the stars — the telescope is just their tool!"
        },
        // ================= LEVEL 5 — approx RIT 216-230 =================
        {
            type: "mcq", level: 5, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>magnificent</i> — a word for something so grand it takes your breath away!<br><br><b>Story:</b> The magnificent waterfall sparkled in the sunlight as it crashed into the pool below.<br><br><b>Question:</b> In this story, what does <i>magnificent</i> mean?",
            options: ["Wonderful and grand", "Loud and frightening", "Wet and cold", "High and dangerous"],
            answer: "Wonderful and grand",
            explanation: "Magnificent means wonderful and grand — truly amazing to see!"
        },
        {
            type: "mcq", level: 5, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>reluctant</i> — a word for when part of you says 'yes' but most of you says 'not yet'!<br><br><b>Story:</b> Sam was reluctant to jump into the cold pool. He stood at the edge, shivering, for a long time.<br><br><b>Question:</b> In this story, what does <i>reluctant</i> mean?",
            options: ["Not wanting to do something", "Excited to try something", "Afraid of water", "Ready right away"],
            answer: "Not wanting to do something",
            explanation: "Reluctant means not really wanting to do something — holding back."
        },
        {
            type: "mcq", level: 5, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>observe</i> — the scientist's word for watching like a detective!<br><br><b>Story:</b> Every night, the scientists observe the stars through their giant telescope and write down everything they see.<br><br><b>Question:</b> In this story, what does <i>observe</i> mean?",
            options: ["Watch carefully", "Look at quickly", "Draw pictures of", "Talk about"],
            answer: "Watch carefully",
            explanation: "To observe is to watch carefully and pay attention to every detail."
        },
        {
            type: "mcq", level: 5, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>transparent</i> — a word for things you can see right through!<br><br><b>Story:</b> The transparent jar let us see every marble inside without opening the lid.<br><br><b>Question:</b> In this story, what does <i>transparent</i> mean?",
            options: ["See-through", "Very strong", "Brightly colored", "Completely empty"],
            answer: "See-through",
            explanation: "Transparent means see-through — light passes right through it, like glass."
        },
        {
            type: "mcq", level: 5, domain: "Word Meanings", skill: "Meaning in Context",
            question: "<b>New Word:</b> <i>summit</i> — a mountain's most special word!<br><br><b>Story:</b> After three days of climbing, the team finally reached the summit of the mountain and planted their flag.<br><br><b>Question:</b> In this story, what does <i>summit</i> mean?",
            options: ["The very top", "The bottom", "The steepest path", "A mountain camp"],
            answer: "The very top",
            explanation: "The summit is the very top of a mountain — the highest point of all!"
        },
        {
            type: "mcq", level: 5, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> The librarian ___ all the books by topic, so readers could find them easily.<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Sorted", "Scattered", "Hid", "Stacked"],
            answer: "Sorted",
            explanation: "To sort is to organize things into groups. She sorted the books by topic."
        },
        {
            type: "mcq", level: 5, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> The old lighthouse ___ the ships to stay away from the sharp rocks.<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Warned", "Welcomed", "Watched", "Followed"],
            answer: "Warned",
            explanation: "To warn is to tell someone about danger ahead. The lighthouse warned the ships."
        },
        {
            type: "mcq", level: 5, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> Ideas ___ around in her mind as she planned her amazing new invention.<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Swirled", "Slept", "Froze", "Vanished"],
            answer: "Swirled",
            explanation: "To swirl is to move round and round. Her ideas swirled as she thought!"
        },
        {
            type: "mcq", level: 5, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> The engineer ___ a bridge strong enough to hold ten trucks at once.<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Designed", "Crossed", "Painted", "Repaired"],
            answer: "Designed",
            explanation: "To design is to plan and draw something before it is built. She designed the bridge."
        },
        {
            type: "mcq", level: 5, domain: "Best Word", skill: "Choose the Best Word",
            question: "<b>Story:</b> In the early morning, a soft white mist ___ the whole valley like a blanket.<br><br><b>Question:</b> Which word fits best in the blank?",
            options: ["Blanketed", "Lit", "Crossed", "Circled"],
            answer: "Blanketed",
            explanation: "Blanketed means covered completely, like a blanket. The mist blanketed the valley."
        },
        {
            type: "mcq", level: 5, domain: "Word Buddies", skill: "Synonyms in Context",
            question: "<b>Story:</b> The graduation ceremony will commence at noon, right after the speeches.<br><br><b>Question:</b> In this story, <i>commence</i> means almost the same as…",
            options: ["Begin", "End", "Continue", "Celebrate"],
            answer: "Begin",
            explanation: "Commence is a formal word for begin. Commence and begin are synonyms!"
        },
        {
            type: "mcq", level: 5, domain: "Word Buddies", skill: "Antonyms in Context",
            question: "<b>Story:</b> Those flowers are artificial — they are made of plastic, not grown in a garden.<br><br><b>Question:</b> Which word means the OPPOSITE of <i>artificial</i>?",
            options: ["Natural", "Colorful", "Pretty", "Fake"],
            answer: "Natural",
            explanation: "Artificial means made by people, not real. Natural is the opposite."
        },
        {
            type: "mcq", level: 5, domain: "Word Buddies", skill: "Synonyms in Context",
            question: "<b>Story:</b> The victorious team lifted the trophy high while the crowd cheered.<br><br><b>Question:</b> In this story, <i>victorious</i> means…",
            options: ["Having won", "Having lost", "Very tired", "Very proud of losing"],
            answer: "Having won",
            explanation: "Victorious means having won. A victorious team takes home the trophy!"
        },
        {
            type: "mcq", level: 5, domain: "Word Buddies", skill: "Antonyms in Context",
            question: "<b>Story:</b> The marker left a permanent stain on the shirt — it would never wash out.<br><br><b>Question:</b> Which word means the OPPOSITE of <i>permanent</i>?",
            options: ["Temporary", "Forever", "Dark", "Deep"],
            answer: "Temporary",
            explanation: "Permanent means lasting forever. Temporary — lasting only a short time — is the opposite."
        },
        {
            type: "mcq", level: 5, domain: "Word Buddies", skill: "Synonyms in Context",
            question: "<b>Story:</b> At the end of the book, the author concludes the story with one final surprise.<br><br><b>Question:</b> In this story, <i>concludes</i> means almost the same as…",
            options: ["Brings to an end", "Begins", "Repeats", "Illustrates"],
            answer: "Brings to an end",
            explanation: "To conclude is to bring something to an end — to finish it."
        },
        {
            type: "mcq", level: 5, domain: "Word Parts", skill: "Prefix bio-",
            question: "<b>Word Part:</b> The word-part <i>bio-</i> means <b>LIFE</b>. It starts the word <i>biology</i>!<br><br><b>Question:</b> Biology is the study of…",
            options: ["Living things", "Rocks and mountains", "Stars and planets", "Numbers and shapes"],
            answer: "Living things",
            explanation: "Bio- means life, so biology is the study of living things."
        },
        {
            type: "mcq", level: 5, domain: "Word Parts", skill: "Prefix micro-",
            question: "<b>Word Part:</b> The word-part <i>micro-</i> means <b>VERY SMALL</b>. It starts the word <i>microscope</i>!<br><br><b>Question:</b> A <i>microscope</i> is a tool that helps scientists…",
            options: ["See very small things", "See things far away", "Hear quiet sounds", "Measure heat"],
            answer: "See very small things",
            explanation: "Micro- means very small — a microscope makes tiny things look big!"
        },
        {
            type: "mcq", level: 5, domain: "Word Parts", skill: "Word Families",
            question: "<b>Word Family:</b> The root <i>port</i> means <b>CARRY</b>. It lives in <i>transport</i> (carry across) and <i>porter</i> (a person who carries bags).<br><br><b>Question:</b> Something that is <i>portable</i> is something that…",
            options: ["Can be carried", "Cannot be moved", "Carries people", "Is very heavy"],
            answer: "Can be carried",
            explanation: "Port (carry) + able (can be) = portable: it can be carried!"
        },
        {
            type: "mcq", level: 5, domain: "Word Parts", skill: "Word Families",
            question: "<b>Word Family:</b> Two word-parts team up in <i>autograph</i>: <i>auto-</i> means SELF and <i>graph</i> means WRITE!<br><br><b>Question:</b> An <i>autograph</i> is…",
            options: ["A person's own signature", "A photograph of a person", "A letter from a friend", "A drawing of a car"],
            answer: "A person's own signature",
            explanation: "Auto (self) + graph (write) = autograph: your own name, written by you!"
        },
        {
            type: "mcq", level: 5, domain: "Word Parts", skill: "Prefix pre-",
            question: "<b>Word Part:</b> Super-team alert! <i>Predict</i> joins <i>pre-</i> (before) with <i>dict</i> (say). Detectives and weather scientists love this word!<br><br><b>Question:</b> If you <i>predict</i> that it will rain tomorrow, you…",
            options: ["Say it will happen before it does", "Watch the rain falling", "Stop the rain", "Forget about the rain"],
            answer: "Say it will happen before it does",
            explanation: "Pre (before) + dict (say) = predict: to say something will happen BEFORE it does."
        }
    ]
};
