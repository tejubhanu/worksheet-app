// Marty's Worksheet — NWEA MAP Reading Practice (Adaptive)
// Built 2026-11-30 for Bhanu / Marty, for the 2nd grade NWEA MAP
// Reading test on 2026-12-01. This is a PRACTICE test in the style
// of MAP Growth Reading — it is not an official NWEA test.
//
// HOW THE ADAPTIVE ENGINE WORKS (see index.html):
// - The session is 43 questions long, like the real MAP test.
// - It STARTS at Level 3 (on-grade for 2nd grade, approx RIT 186-200).
// - A correct answer moves the next question UP one level (max 5).
// - A wrong answer moves the next question DOWN one level (min 1).
// - If a level runs out of unused questions, the engine borrows the
//   nearest level with questions left, so a session never repeats
//   a question and never stalls.
// - Domains rotate Literature -> Informational -> Vocabulary so the
//   43 questions stay balanced, like the real test.
// - Every question is multiple choice, like the real test. There are
//   NO hints. Explanations appear only in Review mode after the test.
//
// THE BANK: 100 questions in a pool, 20 at each of 5 levels.
// Level 1 approx RIT 150-170 | Level 2 approx RIT 171-185
// Level 3 approx RIT 186-200 | Level 4 approx RIT 201-215
// Level 5 approx RIT 216-230
// RIT bands are rough practice bands, not official NWEA scores.
// Per level: 3 passages x 4 questions (12) + 8 vocabulary questions.

const missionConfig = {
    themeTitle: "📚 NWEA MAP Reading — The Great Library Quest",
    themeColor: "linear-gradient(135deg, #312e81 0%, #6d28d9 55%, #c084fc 100%)",
    themeIcon: "📚",
    showStreakCounter: true,
    streakCounter: true,
    enableStreakBonus: true,
    streakThreshold: 3,
    adaptive: true,
    sessionLength: 43,
    startLevel: 3,
    minLevel: 1,
    maxLevel: 5,
    questionBank: [
        // ================= LEVEL 1 — RIT approx 150-170 =================
        // Passage L1-A (Fiction): Ben's Kite
        {
            type: "mcq", level: 1, domain: "Literature", skill: "Main Idea",
            question: "<b>Passage:</b><br>Ben had a red kite. He ran across the field and the kite went up, up, up. The wind pushed the kite high in the sky. Ben smiled. 'Fly, kite, fly!' he said.<br><br><b>Question:</b> What is this story mostly about?",
            options: ["Ben flying a kite", "Ben running a race", "A bird in the sky", "How to make a kite"],
            answer: "Ben flying a kite",
            explanation: "The whole story tells about Ben and his red kite going up into the sky."
        },
        {
            type: "mcq", level: 1, domain: "Literature", skill: "Detail",
            question: "<b>Passage:</b><br>Ben had a red kite. He ran across the field and the kite went up, up, up. The wind pushed the kite high in the sky. Ben smiled. 'Fly, kite, fly!' he said.<br><br><b>Question:</b> What color is Ben's kite?",
            options: ["Blue", "Red", "Green", "Yellow"],
            answer: "Red",
            explanation: "The first sentence says Ben had a red kite."
        },
        {
            type: "mcq", level: 1, domain: "Literature", skill: "Cause",
            question: "<b>Passage:</b><br>Ben had a red kite. He ran across the field and the kite went up, up, up. The wind pushed the kite high in the sky. Ben smiled. 'Fly, kite, fly!' he said.<br><br><b>Question:</b> What pushed the kite high in the sky?",
            options: ["A bird", "Ben's hands", "The wind", "A tree"],
            answer: "The wind",
            explanation: "The story says: The wind pushed the kite high in the sky."
        },
        {
            type: "mcq", level: 1, domain: "Literature", skill: "Feeling",
            question: "<b>Passage:</b><br>Ben had a red kite. He ran across the field and the kite went up, up, up. The wind pushed the kite high in the sky. Ben smiled. 'Fly, kite, fly!' he said.<br><br><b>Question:</b> How does Ben feel at the end of the story?",
            options: ["Sad", "Happy", "Tired", "Scared"],
            answer: "Happy",
            explanation: "Ben smiled and cheered for his kite, so he feels happy."
        },
        // Passage L1-B (Informational): Baby Ducks
        {
            type: "mcq", level: 1, domain: "Informational", skill: "Main Idea",
            question: "<b>Passage:</b><br>Baby ducks are called ducklings. Ducklings can swim. They follow their mother in a line. Their soft feathers help them stay warm.<br><br><b>Question:</b> What is this passage mostly about?",
            options: ["How fish swim", "Baby ducks", "Big dogs", "Winter snow"],
            answer: "Baby ducks",
            explanation: "Every sentence tells something about baby ducks, called ducklings."
        },
        {
            type: "mcq", level: 1, domain: "Informational", skill: "Detail",
            question: "<b>Passage:</b><br>Baby ducks are called ducklings. Ducklings can swim. They follow their mother in a line. Their soft feathers help them stay warm.<br><br><b>Question:</b> What are baby ducks called?",
            options: ["Puppies", "Cubs", "Ducklings", "Chicks"],
            answer: "Ducklings",
            explanation: "The first sentence says baby ducks are called ducklings."
        },
        {
            type: "mcq", level: 1, domain: "Informational", skill: "Detail",
            question: "<b>Passage:</b><br>Baby ducks are called ducklings. Ducklings can swim. They follow their mother in a line. Their soft feathers help them stay warm.<br><br><b>Question:</b> How do ducklings follow their mother?",
            options: ["In a circle", "In a line", "Under the water", "In a tree"],
            answer: "In a line",
            explanation: "The passage says they follow their mother in a line."
        },
        {
            type: "mcq", level: 1, domain: "Informational", skill: "Purpose of Detail",
            question: "<b>Passage:</b><br>Baby ducks are called ducklings. Ducklings can swim. They follow their mother in a line. Their soft feathers help them stay warm.<br><br><b>Question:</b> What do a duckling's soft feathers do?",
            options: ["Help it fly fast", "Help it stay warm", "Help it swim", "Help it find food"],
            answer: "Help it stay warm",
            explanation: "The last sentence says their soft feathers help them stay warm."
        },
        // Passage L1-C (Fiction): Rain Boots
        {
            type: "mcq", level: 1, domain: "Literature", skill: "Sequence",
            question: "<b>Passage:</b><br>It was raining. Ana put on her rain boots. She opened her umbrella. Then she splashed in a puddle. Splash, splash!<br><br><b>Question:</b> What did Ana do FIRST?",
            options: ["Splashed in a puddle", "Put on her rain boots", "Opened her umbrella", "Went to sleep"],
            answer: "Put on her rain boots",
            explanation: "Ana put on her boots first, then opened her umbrella, then splashed."
        },
        {
            type: "mcq", level: 1, domain: "Literature", skill: "Detail",
            question: "<b>Passage:</b><br>It was raining. Ana put on her rain boots. She opened her umbrella. Then she splashed in a puddle. Splash, splash!<br><br><b>Question:</b> What was the weather in the story?",
            options: ["Snowy", "Sunny", "Rainy", "Windy"],
            answer: "Rainy",
            explanation: "The story begins: It was raining."
        },
        {
            type: "mcq", level: 1, domain: "Literature", skill: "Sequence",
            question: "<b>Passage:</b><br>It was raining. Ana put on her rain boots. She opened her umbrella. Then she splashed in a puddle. Splash, splash!<br><br><b>Question:</b> What did Ana do LAST?",
            options: ["Put on her boots", "Opened her umbrella", "Splashed in a puddle", "Put on her hat"],
            answer: "Splashed in a puddle",
            explanation: "Splashing in the puddle is the last thing Ana does in the story."
        },
        {
            type: "mcq", level: 1, domain: "Literature", skill: "Setting",
            question: "<b>Passage:</b><br>It was raining. Ana put on her rain boots. She opened her umbrella. Then she splashed in a puddle. Splash, splash!<br><br><b>Question:</b> Why did Ana need an umbrella?",
            options: ["To block the sun", "Because it was raining", "To carry her boots", "Because it was dark"],
            answer: "Because it was raining",
            explanation: "People use umbrellas in the rain, and the story says it was raining."
        },
        // Level 1 Vocabulary (standalone)
        {
            type: "mcq", level: 1, domain: "Vocabulary", skill: "Synonym",
            question: "<b>Question:</b> Which word means the same as <i>big</i>?",
            options: ["Tiny", "Huge", "Fast", "Loud"],
            answer: "Huge",
            explanation: "Huge means very big."
        },
        {
            type: "mcq", level: 1, domain: "Vocabulary", skill: "Antonym",
            question: "<b>Question:</b> Which word means the opposite of <i>hot</i>?",
            options: ["Warm", "Cold", "Wet", "Soft"],
            answer: "Cold",
            explanation: "Cold is the opposite of hot."
        },
        {
            type: "mcq", level: 1, domain: "Vocabulary", skill: "Context Clues",
            question: "<b>Question:</b> Read the sentence: <i>The puppy was tiny. It could fit in my hand.</i> The word <i>tiny</i> means:",
            options: ["Very loud", "Very small", "Very fast", "Very hungry"],
            answer: "Very small",
            explanation: "Something that fits in your hand must be very small."
        },
        {
            type: "mcq", level: 1, domain: "Vocabulary", skill: "Context Clues",
            question: "<b>Question:</b> Read the sentence: <i>Sam was glad to see his friend.</i> The word <i>glad</i> means:",
            options: ["Angry", "Tired", "Happy", "Lost"],
            answer: "Happy",
            explanation: "You feel happy, or glad, when you see a friend."
        },
        {
            type: "mcq", level: 1, domain: "Vocabulary", skill: "Compound Word",
            question: "<b>Question:</b> Which word is made of two smaller words put together?",
            options: ["Running", "Sunshine", "Happy", "Teacher"],
            answer: "Sunshine",
            explanation: "Sunshine = sun + shine, two words put together."
        },
        {
            type: "mcq", level: 1, domain: "Vocabulary", skill: "Rhyming / Sound",
            question: "<b>Question:</b> Which word rhymes with <i>cat</i>?",
            options: ["Dog", "Hat", "Cup", "Sun"],
            answer: "Hat",
            explanation: "Cat and hat both end with the same sound: -at."
        },
        {
            type: "mcq", level: 1, domain: "Vocabulary", skill: "Multiple Meanings",
            question: "<b>Question:</b> Read the sentence: <i>The dog has a loud bark.</i> In this sentence, <i>bark</i> means:",
            options: ["The skin of a tree", "The sound a dog makes", "A boat", "A kind of candy"],
            answer: "The sound a dog makes",
            explanation: "A dog's bark is the sound it makes. Bark can also mean tree skin, but not here."
        },
        {
            type: "mcq", level: 1, domain: "Vocabulary", skill: "Antonym",
            question: "<b>Question:</b> Which word means the opposite of <i>up</i>?",
            options: ["Over", "Down", "In", "Out"],
            answer: "Down",
            explanation: "Down is the opposite of up."
        },
        // ================= LEVEL 2 — RIT approx 171-185 =================
        // Passage L2-A (Fiction): Maya and the Lost Library Book
        {
            type: "mcq", level: 2, domain: "Literature", skill: "Problem and Solution",
            question: "<b>Passage:</b><br>Maya could not find her library book. She looked under her bed. She looked in her backpack. Then she remembered: she had left it on the kitchen table after reading at breakfast. Maya put the book in her backpack right away so she would not forget it again.<br><br><b>Question:</b> What was Maya's problem?",
            options: ["Her backpack was torn", "She could not find her library book", "She did not like reading", "Her book was wet"],
            answer: "She could not find her library book",
            explanation: "The story begins with Maya unable to find her library book."
        },
        {
            type: "mcq", level: 2, domain: "Literature", skill: "Detail",
            question: "<b>Passage:</b><br>Maya could not find her library book. She looked under her bed. She looked in her backpack. Then she remembered: she had left it on the kitchen table after reading at breakfast. Maya put the book in her backpack right away so she would not forget it again.<br><br><b>Question:</b> Where was the book all along?",
            options: ["Under the bed", "In her backpack", "On the kitchen table", "At school"],
            answer: "On the kitchen table",
            explanation: "Maya remembered she left it on the kitchen table after breakfast."
        },
        {
            type: "mcq", level: 2, domain: "Literature", skill: "Sequence",
            question: "<b>Passage:</b><br>Maya could not find her library book. She looked under her bed. She looked in her backpack. Then she remembered: she had left it on the kitchen table after reading at breakfast. Maya put the book in her backpack right away so she would not forget it again.<br><br><b>Question:</b> What did Maya do BEFORE she remembered where the book was?",
            options: ["She put the book in her backpack", "She looked under her bed and in her backpack", "She ate breakfast", "She went to the library"],
            answer: "She looked under her bed and in her backpack",
            explanation: "Maya searched under her bed and in her backpack before she remembered."
        },
        {
            type: "mcq", level: 2, domain: "Literature", skill: "Inference",
            question: "<b>Passage:</b><br>Maya could not find her library book. She looked under her bed. She looked in her backpack. Then she remembered: she had left it on the kitchen table after reading at breakfast. Maya put the book in her backpack right away so she would not forget it again.<br><br><b>Question:</b> Why did Maya put the book in her backpack right away?",
            options: ["So she would not forget it again", "Because the table was dirty", "Because her mom told her to", "So her brother could read it"],
            answer: "So she would not forget it again",
            explanation: "The last sentence gives the reason: so she would not forget it again."
        },
        // Passage L2-B (Informational): How Bees Help Flowers
        {
            type: "mcq", level: 2, domain: "Informational", skill: "Main Idea",
            question: "<b>Passage:</b><br>Bees visit flowers to drink sweet nectar. As a bee crawls on a flower, yellow pollen sticks to its body. When the bee flies to the next flower, some pollen falls off. This helps the flower make seeds, so new flowers can grow.<br><br><b>Question:</b> What is this passage mostly about?",
            options: ["How bees make honey", "How bees help flowers grow", "Why bees sting", "Where bees sleep"],
            answer: "How bees help flowers grow",
            explanation: "The passage explains how bees carry pollen from flower to flower, helping new flowers grow."
        },
        {
            type: "mcq", level: 2, domain: "Informational", skill: "Cause and Effect",
            question: "<b>Passage:</b><br>Bees visit flowers to drink sweet nectar. As a bee crawls on a flower, yellow pollen sticks to its body. When the bee flies to the next flower, some pollen falls off. This helps the flower make seeds, so new flowers can grow.<br><br><b>Question:</b> Why do bees visit flowers?",
            options: ["To drink sweet nectar", "To sleep", "To hide from birds", "To build a nest"],
            answer: "To drink sweet nectar",
            explanation: "The first sentence says bees visit flowers to drink sweet nectar."
        },
        {
            type: "mcq", level: 2, domain: "Informational", skill: "Sequence",
            question: "<b>Passage:</b><br>Bees visit flowers to drink sweet nectar. As a bee crawls on a flower, yellow pollen sticks to its body. When the bee flies to the next flower, some pollen falls off. This helps the flower make seeds, so new flowers can grow.<br><br><b>Question:</b> What happens when a bee flies to the next flower?",
            options: ["The bee falls asleep", "Some pollen falls off", "The flower closes", "The bee loses its wings"],
            answer: "Some pollen falls off",
            explanation: "The passage says when the bee flies to the next flower, some pollen falls off."
        },
        {
            type: "mcq", level: 2, domain: "Informational", skill: "Vocabulary in Context",
            question: "<b>Passage:</b><br>Bees visit flowers to drink sweet nectar. As a bee crawls on a flower, yellow pollen sticks to its body. When the bee flies to the next flower, some pollen falls off. This helps the flower make seeds, so new flowers can grow.<br><br><b>Question:</b> In this passage, the word <i>pollen</i> is best described as:",
            options: ["A yellow powder on flowers", "A kind of honey", "A bee's wing", "A flower's leaf"],
            answer: "A yellow powder on flowers",
            explanation: "The passage calls it yellow pollen that sticks to the bee's body — a powder carried between flowers."
        },
        // Passage L2-C (Informational): The Night Owl
        {
            type: "mcq", level: 2, domain: "Informational", skill: "Main Idea",
            question: "<b>Passage:</b><br>Owls are night animals. They sleep during the day and hunt at night. An owl has big eyes that help it see in the dark. Its soft feathers let it fly without making a sound, so it can surprise the animals it hunts.<br><br><b>Question:</b> What is this passage mostly about?",
            options: ["How owls sleep all day", "How owls are built for the night", "Why owls have feathers", "Where owls build nests"],
            answer: "How owls are built for the night",
            explanation: "The passage tells how owls hunt at night, with big eyes and silent feathers."
        },
        {
            type: "mcq", level: 2, domain: "Informational", skill: "Detail",
            question: "<b>Passage:</b><br>Owls are night animals. They sleep during the day and hunt at night. An owl has big eyes that help it see in the dark. Its soft feathers let it fly without making a sound, so it can surprise the animals it hunts.<br><br><b>Question:</b> How do an owl's big eyes help it?",
            options: ["They help it hear", "They help it see in the dark", "They help it fly quietly", "They help it sleep"],
            answer: "They help it see in the dark",
            explanation: "The passage says its big eyes help it see in the dark."
        },
        {
            type: "mcq", level: 2, domain: "Informational", skill: "Cause and Effect",
            question: "<b>Passage:</b><br>Owls are night animals. They sleep during the day and hunt at night. An owl has big eyes that help it see in the dark. Its soft feathers let it fly without making a sound, so it can surprise the animals it hunts.<br><br><b>Question:</b> Why can an owl surprise the animals it hunts?",
            options: ["It is very fast", "It flies without making a sound", "It hunts during the day", "It is very small"],
            answer: "It flies without making a sound",
            explanation: "Its soft feathers let it fly silently, so the animals it hunts do not hear it coming."
        },
        {
            type: "mcq", level: 2, domain: "Informational", skill: "Compare Detail",
            question: "<b>Passage:</b><br>Owls are night animals. They sleep during the day and hunt at night. An owl has big eyes that help it see in the dark. Its soft feathers let it fly without making a sound, so it can surprise the animals it hunts.<br><br><b>Question:</b> When do owls sleep?",
            options: ["At night", "During the day", "In the winter", "They never sleep"],
            answer: "During the day",
            explanation: "Owls sleep during the day and hunt at night."
        },
        // Level 2 Vocabulary
        {
            type: "mcq", level: 2, domain: "Vocabulary", skill: "Prefix un-",
            question: "<b>Question:</b> Read the sentence: <i>Leo was unhappy when his tower fell.</i> The word <i>unhappy</i> means:",
            options: ["Very happy", "Not happy", "Happy again", "A little happy"],
            answer: "Not happy",
            explanation: "The prefix un- means not, so unhappy means not happy."
        },
        {
            type: "mcq", level: 2, domain: "Vocabulary", skill: "Prefix re-",
            question: "<b>Question:</b> Read the sentence: <i>Please reread the page.</i> The word <i>reread</i> means:",
            options: ["Read before", "Read again", "Do not read", "Read quickly"],
            answer: "Read again",
            explanation: "The prefix re- means again, so reread means read again."
        },
        {
            type: "mcq", level: 2, domain: "Vocabulary", skill: "Synonym",
            question: "<b>Question:</b> Which word means almost the same as <i>brave</i>?",
            options: ["Afraid", "Bold", "Quiet", "Weak"],
            answer: "Bold",
            explanation: "Bold can mean brave — not afraid to act."
        },
        {
            type: "mcq", level: 2, domain: "Vocabulary", skill: "Antonym",
            question: "<b>Question:</b> Which word means the opposite of <i>empty</i>?",
            options: ["Full", "Open", "Clean", "Light"],
            answer: "Full",
            explanation: "Full is the opposite of empty."
        },
        {
            type: "mcq", level: 2, domain: "Vocabulary", skill: "Context Clues",
            question: "<b>Question:</b> Read the sentence: <i>The park was peaceful in the morning. It was calm and quiet, with no loud noises.</i> The word <i>peaceful</i> means:",
            options: ["Noisy and busy", "Calm and quiet", "Dark and cold", "Funny and silly"],
            answer: "Calm and quiet",
            explanation: "The sentence gives the clue itself: calm and quiet, with no loud noises."
        },
        {
            type: "mcq", level: 2, domain: "Vocabulary", skill: "Suffix -ful",
            question: "<b>Question:</b> Read the sentence: <i>Be careful with that glass.</i> The word <i>careful</i> means:",
            options: ["Full of care", "Without care", "Care again", "A little care"],
            answer: "Full of care",
            explanation: "The suffix -ful means full of, so careful means full of care."
        },
        {
            type: "mcq", level: 2, domain: "Vocabulary", skill: "Multiple Meanings",
            question: "<b>Question:</b> Read the sentence: <i>Please turn on the light.</i> In this sentence, <i>light</i> means:",
            options: ["Not heavy", "Pale in color", "Something that helps you see", "To set on fire"],
            answer: "Something that helps you see",
            explanation: "You turn on a light so you can see. Light can also mean not heavy, but not in this sentence."
        },
        {
            type: "mcq", level: 2, domain: "Vocabulary", skill: "Context Clues",
            question: "<b>Question:</b> Read the sentence: <i>The enormous dog filled the whole doorway.</i> The word <i>enormous</i> means:",
            options: ["Very small", "Very large", "Very young", "Very sleepy"],
            answer: "Very large",
            explanation: "A dog that fills a whole doorway must be very large."
        },
        // ================= LEVEL 3 — RIT approx 186-200 (START) =================
        // Passage L3-A (Fiction): The Treehouse Ladder
        {
            type: "mcq", level: 3, domain: "Literature", skill: "Inference",
            question: "<b>Passage:</b><br>Jonah stared at the broken ladder of the treehouse. Two steps were missing, and the third step wobbled when he touched it. His little sister Priya stood below, holding a box of crayons and a sketchbook. 'We could use the rope,' Priya said. Jonah shook his head. 'The rope is for the bucket, not for people.' He ran to the garage and came back dragging an old wooden ladder. It was heavy, but when he leaned it against the tree, it did not move at all.<br><br><b>Question:</b> Why does Jonah refuse to use the rope?",
            options: ["He cannot find the rope", "He thinks the rope is not safe for people", "Priya is holding the rope", "The rope is too short"],
            answer: "He thinks the rope is not safe for people",
            explanation: "Jonah says the rope is for the bucket, not for people — he is worried about safety, so he finds a sturdy ladder instead."
        },
        {
            type: "mcq", level: 3, domain: "Literature", skill: "Character Trait",
            question: "<b>Passage:</b><br>Jonah stared at the broken ladder of the treehouse. Two steps were missing, and the third step wobbled when he touched it. His little sister Priya stood below, holding a box of crayons and a sketchbook. 'We could use the rope,' Priya said. Jonah shook his head. 'The rope is for the bucket, not for people.' He ran to the garage and came back dragging an old wooden ladder. It was heavy, but when he leaned it against the tree, it did not move at all.<br><br><b>Question:</b> Which word best describes Jonah?",
            options: ["Careless", "Responsible", "Lazy", "Silly"],
            answer: "Responsible",
            explanation: "Jonah rejects the unsafe rope and works hard to drag a heavy, steady ladder — that is responsible."
        },
        {
            type: "mcq", level: 3, domain: "Literature", skill: "Detail",
            question: "<b>Passage:</b><br>Jonah stared at the broken ladder of the treehouse. Two steps were missing, and the third step wobbled when he touched it. His little sister Priya stood below, holding a box of crayons and a sketchbook. 'We could use the rope,' Priya said. Jonah shook his head. 'The rope is for the bucket, not for people.' He ran to the garage and came back dragging an old wooden ladder. It was heavy, but when he leaned it against the tree, it did not move at all.<br><br><b>Question:</b> How does the reader know the old ladder is safer than the treehouse ladder?",
            options: ["It is painted a bright color", "It does not move at all when leaned on the tree", "It is taller than the tree", "Priya found it in the garage"],
            answer: "It does not move at all when leaned on the tree",
            explanation: "The broken ladder wobbled, but the old ladder did not move at all — that detail shows it is steady and safe."
        },
        {
            type: "mcq", level: 3, domain: "Literature", skill: "Prediction / Inference",
            question: "<b>Passage:</b><br>Jonah stared at the broken ladder of the treehouse. Two steps were missing, and the third step wobbled when he touched it. His little sister Priya stood below, holding a box of crayons and a sketchbook. 'We could use the rope,' Priya said. Jonah shook his head. 'The rope is for the bucket, not for people.' He ran to the garage and came back dragging an old wooden ladder. It was heavy, but when he leaned it against the tree, it did not move at all.<br><br><b>Question:</b> What will Jonah and Priya most likely do next?",
            options: ["Climb up and draw in the treehouse", "Fix the rope first", "Go back inside the house", "Build a new treehouse"],
            answer: "Climb up and draw in the treehouse",
            explanation: "Priya is holding crayons and a sketchbook, and now they have a safe way up — they will climb up to draw."
        },
        // Passage L3-B (Informational): From Egg to Frog
        {
            type: "mcq", level: 3, domain: "Informational", skill: "Main Idea",
            question: "<b>Passage:</b><br>A frog begins life as an egg laid in water. A tiny tadpole hatches from the egg. The tadpole has a long tail and breathes underwater like a fish. After a few weeks, the tadpole grows back legs, then front legs. Its tail shrinks until it disappears. Now it is an adult frog, able to live both on land and in water.<br><br><b>Question:</b> What is this passage mostly about?",
            options: ["What frogs eat", "How a frog changes as it grows", "Where frogs hide in winter", "How fish breathe underwater"],
            answer: "How a frog changes as it grows",
            explanation: "The whole passage follows a frog from egg to tadpole to adult."
        },
        {
            type: "mcq", level: 3, domain: "Informational", skill: "Sequence",
            question: "<b>Passage:</b><br>A frog begins life as an egg laid in water. A tiny tadpole hatches from the egg. The tadpole has a long tail and breathes underwater like a fish. After a few weeks, the tadpole grows back legs, then front legs. Its tail shrinks until it disappears. Now it is an adult frog, able to live both on land and in water.<br><br><b>Question:</b> What happens just BEFORE a tadpole's tail disappears?",
            options: ["It hatches from an egg", "It grows back legs, then front legs", "It becomes an adult frog", "It lays eggs in the water"],
            answer: "It grows back legs, then front legs",
            explanation: "In order: egg, tadpole, back legs then front legs, tail shrinks and disappears, adult frog."
        },
        {
            type: "mcq", level: 3, domain: "Informational", skill: "Compare",
            question: "<b>Passage:</b><br>A frog begins life as an egg laid in water. A tiny tadpole hatches from the egg. The tadpole has a long tail and breathes underwater like a fish. After a few weeks, the tadpole grows back legs, then front legs. Its tail shrinks until it disappears. Now it is an adult frog, able to live both on land and in water.<br><br><b>Question:</b> How is an adult frog different from a tadpole?",
            options: ["An adult frog has a long tail", "An adult frog can live on land and in water", "An adult frog breathes only underwater", "An adult frog has no legs"],
            answer: "An adult frog can live on land and in water",
            explanation: "The tadpole lives and breathes underwater; the adult frog can live on land and in water."
        },
        {
            type: "mcq", level: 3, domain: "Informational", skill: "Vocabulary in Context",
            question: "<b>Passage:</b><br>A frog begins life as an egg laid in water. A tiny tadpole hatches from the egg. The tadpole has a long tail and breathes underwater like a fish. After a few weeks, the tadpole grows back legs, then front legs. Its tail shrinks until it disappears. Now it is an adult frog, able to live both on land and in water.<br><br><b>Question:</b> In this passage, the word <i>hatches</i> means:",
            options: ["Swims away", "Comes out of an egg", "Hides from danger", "Grows legs"],
            answer: "Comes out of an egg",
            explanation: "A tadpole hatches — comes out — from the egg."
        },
        // Passage L3-C (Fiction / Fable): The Squirrel and the Acorn
        {
            type: "mcq", level: 3, domain: "Literature", skill: "Lesson / Moral",
            question: "<b>Passage:</b><br>All autumn, Squirrel buried acorns in the ground, a few each day. Grasshopper laughed. 'Why work now? There is food everywhere!' When winter came and snow covered the ground, Grasshopper found nothing to eat. But Squirrel dug up her acorns, one by one, and she shared a few with Grasshopper. 'Next year,' said Grasshopper, 'I will save a little each day, too.'<br><br><b>Question:</b> What lesson does this story teach?",
            options: ["Always share your food", "Preparing a little at a time helps you later", "Winter is the best season", "Grasshoppers cannot dig"],
            answer: "Preparing a little at a time helps you later",
            explanation: "Squirrel saved a few acorns each day and was ready for winter — and Grasshopper decides to do the same."
        },
        {
            type: "mcq", level: 3, domain: "Literature", skill: "Character Change",
            question: "<b>Passage:</b><br>All autumn, Squirrel buried acorns in the ground, a few each day. Grasshopper laughed. 'Why work now? There is food everywhere!' When winter came and snow covered the ground, Grasshopper found nothing to eat. But Squirrel dug up her acorns, one by one, and she shared a few with Grasshopper. 'Next year,' said Grasshopper, 'I will save a little each day, too.'<br><br><b>Question:</b> How does Grasshopper change by the end of the story?",
            options: ["He learns to dig acorns in winter", "He decides to save food ahead of time, like Squirrel", "He moves to a warmer place", "He stops talking to Squirrel"],
            answer: "He decides to save food ahead of time, like Squirrel",
            explanation: "At the end Grasshopper says he will save a little each day, too — he has learned Squirrel's lesson."
        },
        {
            type: "mcq", level: 3, domain: "Literature", skill: "Cause and Effect",
            question: "<b>Passage:</b><br>All autumn, Squirrel buried acorns in the ground, a few each day. Grasshopper laughed. 'Why work now? There is food everywhere!' When winter came and snow covered the ground, Grasshopper found nothing to eat. But Squirrel dug up her acorns, one by one, and she shared a few with Grasshopper. 'Next year,' said Grasshopper, 'I will save a little each day, too.'<br><br><b>Question:</b> Why did Grasshopper find nothing to eat in winter?",
            options: ["Squirrel took all the food", "Snow covered the ground and he had saved nothing", "He was asleep all winter", "The other animals ate his food"],
            answer: "Snow covered the ground and he had saved nothing",
            explanation: "Grasshopper saved nothing in autumn, and in winter snow covered the ground, so there was nothing to find."
        },
        {
            type: "mcq", level: 3, domain: "Literature", skill: "Detail",
            question: "<b>Passage:</b><br>All autumn, Squirrel buried acorns in the ground, a few each day. Grasshopper laughed. 'Why work now? There is food everywhere!' When winter came and snow covered the ground, Grasshopper found nothing to eat. But Squirrel dug up her acorns, one by one, and she shared a few with Grasshopper. 'Next year,' said Grasshopper, 'I will save a little each day, too.'<br><br><b>Question:</b> What does Squirrel do that shows she is kind?",
            options: ["She laughs at Grasshopper", "She shares some of her acorns with Grasshopper", "She buries acorns every day", "She digs up her acorns one by one"],
            answer: "She shares some of her acorns with Grasshopper",
            explanation: "Even though Grasshopper laughed at her, Squirrel shares her food with him."
        },
        // Level 3 Vocabulary
        {
            type: "mcq", level: 3, domain: "Vocabulary", skill: "Context Clues",
            question: "<b>Question:</b> Read the sentence: <i>The desert is arid, with almost no rain all year.</i> The word <i>arid</i> means:",
            options: ["Very wet", "Very dry", "Very cold", "Very noisy"],
            answer: "Very dry",
            explanation: "The clue is 'almost no rain all year' — an arid place is very dry."
        },
        {
            type: "mcq", level: 3, domain: "Vocabulary", skill: "Suffix -less",
            question: "<b>Question:</b> Read the sentence: <i>The puppy was fearless and ran right up to the big dog.</i> The word <i>fearless</i> means:",
            options: ["Full of fear", "Without fear", "Afraid again", "A little afraid"],
            answer: "Without fear",
            explanation: "The suffix -less means without, so fearless means without fear."
        },
        {
            type: "mcq", level: 3, domain: "Vocabulary", skill: "Synonym",
            question: "<b>Question:</b> Which word means almost the same as <i>rapid</i>?",
            options: ["Slow", "Swift", "Careful", "Heavy"],
            answer: "Swift",
            explanation: "Rapid and swift both mean fast."
        },
        {
            type: "mcq", level: 3, domain: "Vocabulary", skill: "Antonym",
            question: "<b>Question:</b> Which word means the opposite of <i>ancient</i>?",
            options: ["Old", "Modern", "Broken", "Giant"],
            answer: "Modern",
            explanation: "Ancient means very old; modern means new and of today — the opposite."
        },
        {
            type: "mcq", level: 3, domain: "Vocabulary", skill: "Prefix dis-",
            question: "<b>Question:</b> Read the sentence: <i>I disagree with that answer.</i> The word <i>disagree</i> means:",
            options: ["Agree again", "Not agree", "Agree first", "Agree a lot"],
            answer: "Not agree",
            explanation: "The prefix dis- can mean not, so disagree means not agree."
        },
        {
            type: "mcq", level: 3, domain: "Vocabulary", skill: "Context Clues",
            question: "<b>Question:</b> Read the sentence: <i>She whispered her secret so quietly that no one else could hear it.</i> The word <i>whispered</i> means:",
            options: ["Shouted", "Spoke very softly", "Sang a song", "Wrote a note"],
            answer: "Spoke very softly",
            explanation: "The clues 'so quietly that no one else could hear' tell you she spoke very softly."
        },
        {
            type: "mcq", level: 3, domain: "Vocabulary", skill: "Multiple Meanings",
            question: "<b>Question:</b> Read the sentence: <i>The bat flew out of the cave at dusk.</i> In this sentence, <i>bat</i> means:",
            options: ["A wooden stick for hitting a ball", "A flying animal", "A swing at a ball", "A kind of hat"],
            answer: "A flying animal",
            explanation: "Something that flies out of a cave is the animal bat, not the baseball bat."
        },
        {
            type: "mcq", level: 3, domain: "Vocabulary", skill: "Context Clues",
            question: "<b>Question:</b> Read the sentence: <i>After running all the way home, Jamal was exhausted and fell onto the couch.</i> The word <i>exhausted</i> means:",
            options: ["Very hungry", "Very tired", "Very excited", "Very late"],
            answer: "Very tired",
            explanation: "Running all the way home and falling onto the couch are clues that Jamal was very tired."
        },
        // ================= LEVEL 4 — RIT approx 201-215 =================
        // Passage L4-A (Fiction): The Lighthouse Keeper's Daughter
        {
            type: "mcq", level: 4, domain: "Literature", skill: "Inference",
            question: "<b>Passage:</b><br>Every evening, Nora helped her father light the lighthouse lamp before the sun went down. One stormy night, her father twisted his ankle on the wet steps and could not climb the tower. The wind howled and rain beat against the windows. Nora looked at the dark sea, then at the lamp key hanging by the door. Her hands shook as she took it. Step by step, counting each of the eighty-four stairs out loud, she climbed. When the lamp finally blazed across the waves, a ship's horn sounded in the distance — turning safely away from the rocks.<br><br><b>Question:</b> Why did Nora climb the tower alone?",
            options: ["She wanted to see the storm", "Her father was hurt and the lamp had to be lit", "She lost a bet with her father", "She was hiding from the rain"],
            answer: "Her father was hurt and the lamp had to be lit",
            explanation: "Her father twisted his ankle and could not climb, and ships needed the light — so Nora went herself."
        },
        {
            type: "mcq", level: 4, domain: "Literature", skill: "Character Trait",
            question: "<b>Passage:</b><br>Every evening, Nora helped her father light the lighthouse lamp before the sun went down. One stormy night, her father twisted his ankle on the wet steps and could not climb the tower. The wind howled and rain beat against the windows. Nora looked at the dark sea, then at the lamp key hanging by the door. Her hands shook as she took it. Step by step, counting each of the eighty-four stairs out loud, she climbed. When the lamp finally blazed across the waves, a ship's horn sounded in the distance — turning safely away from the rocks.<br><br><b>Question:</b> Which detail best shows that Nora was frightened but determined?",
            options: ["She helped her father every evening", "Her hands shook as she took the key, but she climbed step by step", "The ship's horn sounded in the distance", "The tower had eighty-four stairs"],
            answer: "Her hands shook as she took the key, but she climbed step by step",
            explanation: "Shaking hands show fear; climbing anyway, step by step, shows determination."
        },
        {
            type: "mcq", level: 4, domain: "Literature", skill: "Theme",
            question: "<b>Passage:</b><br>Every evening, Nora helped her father light the lighthouse lamp before the sun went down. One stormy night, her father twisted his ankle on the wet steps and could not climb the tower. The wind howled and rain beat against the windows. Nora looked at the dark sea, then at the lamp key hanging by the door. Her hands shook as she took it. Step by step, counting each of the eighty-four stairs out loud, she climbed. When the lamp finally blazed across the waves, a ship's horn sounded in the distance — turning safely away from the rocks.<br><br><b>Question:</b> Which sentence best states a theme of this story?",
            options: ["Lighthouses are dangerous places", "Being brave means acting even when you are afraid", "Storms always come at night", "Counting stairs helps you climb"],
            answer: "Being brave means acting even when you are afraid",
            explanation: "Nora is scared — her hands shake — but she climbs anyway to keep the ship safe. That is the story's theme."
        },
        {
            type: "mcq", level: 4, domain: "Literature", skill: "Cause and Effect",
            question: "<b>Passage:</b><br>Every evening, Nora helped her father light the lighthouse lamp before the sun went down. One stormy night, her father twisted his ankle on the wet steps and could not climb the tower. The wind howled and rain beat against the windows. Nora looked at the dark sea, then at the lamp key hanging by the door. Her hands shook as she took it. Step by step, counting each of the eighty-four stairs out loud, she climbed. When the lamp finally blazed across the waves, a ship's horn sounded in the distance — turning safely away from the rocks.<br><br><b>Question:</b> What happened because Nora lit the lamp?",
            options: ["The storm stopped at once", "A ship turned safely away from the rocks", "Her father's ankle healed", "The sun came up early"],
            answer: "A ship turned safely away from the rocks",
            explanation: "When the lamp blazed, a ship's horn sounded as it turned safely away from the rocks."
        },
        // Passage L4-B (Informational): Why Volcanoes Erupt
        {
            type: "mcq", level: 4, domain: "Informational", skill: "Main Idea",
            question: "<b>Passage:</b><br>Deep under the ground, rock can become so hot that it melts. This melted rock is called magma. Magma is lighter than the solid rock around it, so it slowly rises and collects in a chamber beneath a volcano. Gas bubbles form in the magma, building pressure like the fizz in a shaken soda bottle. When the pressure grows too great, the magma bursts through openings at the surface. Once magma reaches the surface, it is called lava.<br><br><b>Question:</b> What is this passage mostly about?",
            options: ["How lava cools into rock", "What causes a volcano to erupt", "Why soda bottles fizz", "Where volcanoes are found"],
            answer: "What causes a volcano to erupt",
            explanation: "The passage explains step by step how magma rises and pressure builds until an eruption happens."
        },
        {
            type: "mcq", level: 4, domain: "Informational", skill: "Vocabulary in Context",
            question: "<b>Passage:</b><br>Deep under the ground, rock can become so hot that it melts. This melted rock is called magma. Magma is lighter than the solid rock around it, so it slowly rises and collects in a chamber beneath a volcano. Gas bubbles form in the magma, building pressure like the fizz in a shaken soda bottle. When the pressure grows too great, the magma bursts through openings at the surface. Once magma reaches the surface, it is called lava.<br><br><b>Question:</b> According to the passage, magma and lava are different because:",
            options: ["Lava is colder than magma", "Magma is underground and lava is on the surface", "Lava is made of gas and magma is made of rock", "Magma only comes from soda bottles"],
            answer: "Magma is underground and lava is on the surface",
            explanation: "It is the same melted rock — called magma underground, and lava once it reaches the surface."
        },
        {
            type: "mcq", level: 4, domain: "Informational", skill: "Author's Comparison",
            question: "<b>Passage:</b><br>Deep under the ground, rock can become so hot that it melts. This melted rock is called magma. Magma is lighter than the solid rock around it, so it slowly rises and collects in a chamber beneath a volcano. Gas bubbles form in the magma, building pressure like the fizz in a shaken soda bottle. When the pressure grows too great, the magma bursts through openings at the surface. Once magma reaches the surface, it is called lava.<br><br><b>Question:</b> Why does the author compare magma pressure to a shaken soda bottle?",
            options: ["To show that volcanoes are filled with soda", "To help readers picture how pressure builds up and bursts out", "To explain how bottles are made", "To show that magma is cold and bubbly like a drink"],
            answer: "To help readers picture how pressure builds up and bursts out",
            explanation: "The comparison uses something familiar — fizz building in a shaken bottle — to make the invisible pressure inside a volcano easy to picture."
        },
        {
            type: "mcq", level: 4, domain: "Informational", skill: "Sequence / Cause Chain",
            question: "<b>Passage:</b><br>Deep under the ground, rock can become so hot that it melts. This melted rock is called magma. Magma is lighter than the solid rock around it, so it slowly rises and collects in a chamber beneath a volcano. Gas bubbles form in the magma, building pressure like the fizz in a shaken soda bottle. When the pressure grows too great, the magma bursts through openings at the surface. Once magma reaches the surface, it is called lava.<br><br><b>Question:</b> Which event happens FIRST in an eruption, according to the passage?",
            options: ["Magma bursts through the surface", "Rock underground melts into magma", "Gas bubbles build pressure", "Magma collects in a chamber"],
            answer: "Rock underground melts into magma",
            explanation: "First rock melts into magma; then it rises, collects, builds pressure, and only then bursts out."
        },
        // Passage L4-C (Informational): Inventing the Bicycle
        {
            type: "mcq", level: 4, domain: "Informational", skill: "Main Idea",
            question: "<b>Passage:</b><br>The first bicycles looked nothing like today's. In 1817, a German inventor built a wooden machine with two wheels — but no pedals. Riders pushed themselves along with their feet on the ground. Later, inventors added pedals to the front wheel, making a tall, wobbly machine nicknamed the penny-farthing because its wheels resembled two different-sized coins. Only when the chain-driven rear wheel arrived in the 1880s did the bicycle become safe and comfortable enough for almost anyone to ride.<br><br><b>Question:</b> What is this passage mostly about?",
            options: ["Why the penny-farthing was dangerous", "How the bicycle changed over time", "How to ride a bicycle safely", "German inventors of the 1800s"],
            answer: "How the bicycle changed over time",
            explanation: "The passage follows the bicycle from the pedal-less wooden machine to the chain-driven bicycle of the 1880s."
        },
        {
            type: "mcq", level: 4, domain: "Informational", skill: "Detail",
            question: "<b>Passage:</b><br>The first bicycles looked nothing like today's. In 1817, a German inventor built a wooden machine with two wheels — but no pedals. Riders pushed themselves along with their feet on the ground. Later, inventors added pedals to the front wheel, making a tall, wobbly machine nicknamed the penny-farthing because its wheels resembled two different-sized coins. Only when the chain-driven rear wheel arrived in the 1880s did the bicycle become safe and comfortable enough for almost anyone to ride.<br><br><b>Question:</b> How did riders move the first bicycle in 1817?",
            options: ["With pedals on the front wheel", "With a chain on the rear wheel", "By pushing with their feet on the ground", "With a small motor"],
            answer: "By pushing with their feet on the ground",
            explanation: "The 1817 machine had no pedals, so riders pushed themselves along with their feet."
        },
        {
            type: "mcq", level: 4, domain: "Informational", skill: "Inference",
            question: "<b>Passage:</b><br>The first bicycles looked nothing like today's. In 1817, a German inventor built a wooden machine with two wheels — but no pedals. Riders pushed themselves along with their feet on the ground. Later, inventors added pedals to the front wheel, making a tall, wobbly machine nicknamed the penny-farthing because its wheels resembled two different-sized coins. Only when the chain-driven rear wheel arrived in the 1880s did the bicycle become safe and comfortable enough for almost anyone to ride.<br><br><b>Question:</b> The reader can infer that the penny-farthing was hard to ride because the passage calls it:",
            options: ["Wooden and slow", "Tall and wobbly", "Safe and comfortable", "Chain-driven"],
            answer: "Tall and wobbly",
            explanation: "Tall and wobbly describes a machine that would be hard to balance and ride."
        },
        {
            type: "mcq", level: 4, domain: "Informational", skill: "Cause and Effect",
            question: "<b>Passage:</b><br>The first bicycles looked nothing like today's. In 1817, a German inventor built a wooden machine with two wheels — but no pedals. Riders pushed themselves along with their feet on the ground. Later, inventors added pedals to the front wheel, making a tall, wobbly machine nicknamed the penny-farthing because its wheels resembled two different-sized coins. Only when the chain-driven rear wheel arrived in the 1880s did the bicycle become safe and comfortable enough for almost anyone to ride.<br><br><b>Question:</b> What made bicycles safe enough for almost anyone to ride?",
            options: ["Adding pedals to the front wheel", "Building them out of wood", "The chain-driven rear wheel", "Making the front wheel taller"],
            answer: "The chain-driven rear wheel",
            explanation: "Only when the chain-driven rear wheel arrived in the 1880s did the bicycle become safe and comfortable for almost anyone."
        },
        // Level 4 Vocabulary
        {
            type: "mcq", level: 4, domain: "Vocabulary", skill: "Context Clues",
            question: "<b>Question:</b> Read the sentence: <i>The hikers were cautious on the icy path, taking slow, careful steps so they would not slip.</i> The word <i>cautious</i> means:",
            options: ["Careless", "Careful", "Speedy", "Curious"],
            answer: "Careful",
            explanation: "Slow, careful steps so they would not slip are the clues for cautious — careful."
        },
        {
            type: "mcq", level: 4, domain: "Vocabulary", skill: "Greek/Latin Root",
            question: "<b>Question:</b> The word part <i>port</i> means 'carry.' Which word means 'to carry something in from another country'?",
            options: ["Export", "Import", "Report", "Support"],
            answer: "Import",
            explanation: "Import = carry in. Export is carry out, report is carry back in words, support is carry from below."
        },
        {
            type: "mcq", level: 4, domain: "Vocabulary", skill: "Synonym",
            question: "<b>Question:</b> Which word is the best synonym for <i>essential</i> in this sentence: <i>Water is essential for all living things.</i>",
            options: ["Harmful", "Necessary", "Optional", "Ordinary"],
            answer: "Necessary",
            explanation: "Essential means necessary — something living things must have."
        },
        {
            type: "mcq", level: 4, domain: "Vocabulary", skill: "Antonym",
            question: "<b>Question:</b> Which word is the best antonym for <i>expand</i>?",
            options: ["Stretch", "Shrink", "Grow", "Open"],
            answer: "Shrink",
            explanation: "Expand means get bigger; shrink means get smaller."
        },
        {
            type: "mcq", level: 4, domain: "Vocabulary", skill: "Context Clues",
            question: "<b>Question:</b> Read the sentence: <i>Unlike his timid brother, who hid behind the door, Marcus marched boldly into the new classroom.</i> The word <i>timid</i> means:",
            options: ["Shy and easily frightened", "Loud and funny", "Tall and strong", "Angry and rude"],
            answer: "Shy and easily frightened",
            explanation: "The contrast clue 'unlike' plus hiding behind the door shows timid means shy and easily frightened."
        },
        {
            type: "mcq", level: 4, domain: "Vocabulary", skill: "Multiple Meanings",
            question: "<b>Question:</b> Read the sentence: <i>The workers will seal the jar so the jam stays fresh.</i> In this sentence, <i>seal</i> means:",
            options: ["An ocean animal", "To close tightly", "A stamp of approval", "To swim quickly"],
            answer: "To close tightly",
            explanation: "Sealing a jar means closing it tightly. A seal is also an animal, but that meaning does not fit here."
        },
        {
            type: "mcq", level: 4, domain: "Vocabulary", skill: "Prefix mis-",
            question: "<b>Question:</b> Read the sentence: <i>He misplaced his keys again.</i> The word <i>misplaced</i> most likely means:",
            options: ["Found his keys", "Put his keys in the wrong place and lost them", "Cleaned his keys", "Made new keys"],
            answer: "Put his keys in the wrong place and lost them",
            explanation: "The prefix mis- means wrongly, so misplaced means put in the wrong place."
        },
        {
            type: "mcq", level: 4, domain: "Vocabulary", skill: "Figurative Language",
            question: "<b>Question:</b> Read the sentence: <i>After the long race, her legs felt like jelly.</i> This means her legs felt:",
            options: ["Sweet and sticky", "Wobbly and weak", "Cold and numb", "Fast and strong"],
            answer: "Wobbly and weak",
            explanation: "'Like jelly' is a comparison — her legs wobbled and felt weak, not that they turned into food."
        },
        // ================= LEVEL 5 — RIT approx 216-230 =================
        // Passage L5-A (Fiction): The Clockmaker's Apprentice
        {
            type: "mcq", level: 5, domain: "Literature", skill: "Theme",
            question: "<b>Passage:</b><br>For three years, Tomas swept the clockmaker's shop and watched. Master Elena never let him touch the clocks. 'Patience first,' she always said. Tomas thought she did not trust him. Then one winter morning, Elena placed a broken pocket watch in his hand. 'The mainspring,' she said. 'You have watched me mend a hundred of them. Show me the hundred and first.' Tomas's fingers were steady. He had not realized that watching, all those years, had been its own kind of learning — his eyes had memorized what his hands had never practiced. When the watch ticked back to life, Elena smiled for the first time that winter. 'Now,' she said, 'you are a clockmaker.'<br><br><b>Question:</b> Which sentence best expresses a theme of this passage?",
            options: ["Watching carefully can be a powerful way to learn", "Masters never trust their students", "Pocket watches are easy to repair", "Patience is a waste of time"],
            answer: "Watching carefully can be a powerful way to learn",
            explanation: "Tomas discovers his years of watching were real learning — his eyes memorized what his hands had never practiced."
        },
        {
            type: "mcq", level: 5, domain: "Literature", skill: "Character Change",
            question: "<b>Passage:</b><br>For three years, Tomas swept the clockmaker's shop and watched. Master Elena never let him touch the clocks. 'Patience first,' she always said. Tomas thought she did not trust him. Then one winter morning, Elena placed a broken pocket watch in his hand. 'The mainspring,' she said. 'You have watched me mend a hundred of them. Show me the hundred and first.' Tomas's fingers were steady. He had not realized that watching, all those years, had been its own kind of learning — his eyes had memorized what his hands had never practiced. When the watch ticked back to life, Elena smiled for the first time that winter. 'Now,' she said, 'you are a clockmaker.'<br><br><b>Question:</b> How does Tomas's understanding of Elena change during the passage?",
            options: ["He decides she was right to make him wait, because the waiting was teaching him", "He learns she was retiring and needed a replacement", "He realizes she never liked him", "He discovers she could not repair watches herself"],
            answer: "He decides she was right to make him wait, because the waiting was teaching him",
            explanation: "At first Tomas thinks Elena does not trust him; by the end he understands the watching itself was the lesson."
        },
        {
            type: "mcq", level: 5, domain: "Literature", skill: "Inference from Detail",
            question: "<b>Passage:</b><br>For three years, Tomas swept the clockmaker's shop and watched. Master Elena never let him touch the clocks. 'Patience first,' she always said. Tomas thought she did not trust him. Then one winter morning, Elena placed a broken pocket watch in his hand. 'The mainspring,' she said. 'You have watched me mend a hundred of them. Show me the hundred and first.' Tomas's fingers were steady. He had not realized that watching, all those years, had been its own kind of learning — his eyes had memorized what his hands had never practiced. When the watch ticked back to life, Elena smiled for the first time that winter. 'Now,' she said, 'you are a clockmaker.'<br><br><b>Question:</b> The detail that Elena 'smiled for the first time that winter' most likely suggests that Elena is usually:",
            options: ["Unhappy with her shop", "Serious and not quick to show approval", "Afraid of broken watches", "Planning to close the shop"],
            answer: "Serious and not quick to show approval",
            explanation: "A first smile all winter shows Elena rarely shows emotion — her smile marks how meaningful Tomas's success is."
        },
        {
            type: "mcq", level: 5, domain: "Literature", skill: "Vocabulary in Context",
            question: "<b>Passage:</b><br>For three years, Tomas swept the clockmaker's shop and watched. Master Elena never let him touch the clocks. 'Patience first,' she always said. Tomas thought she did not trust him. Then one winter morning, Elena placed a broken pocket watch in his hand. 'The mainspring,' she said. 'You have watched me mend a hundred of them. Show me the hundred and first.' Tomas's fingers were steady. He had not realized that watching, all those years, had been its own kind of learning — his eyes had memorized what his hands had never practiced. When the watch ticked back to life, Elena smiled for the first time that winter. 'Now,' she said, 'you are a clockmaker.'<br><br><b>Question:</b> In the passage, the word <i>mend</i> means:",
            options: ["To watch", "To repair", "To sell", "To polish"],
            answer: "To repair",
            explanation: "Elena mends broken clocks — mend means repair or fix."
        },
        // Passage L5-B (Informational): Coral Reefs
        {
            type: "mcq", level: 5, domain: "Informational", skill: "Main Idea and Support",
            question: "<b>Passage:</b><br>Coral reefs cover less than one percent of the ocean floor, yet they support about a quarter of all ocean species. This astonishing variety exists because the reef provides three things at once: food, shelter, and safe places to raise young. Tiny algae living inside the coral supply food through a partnership with the coral animals. The reef's maze of holes and ledges offers hiding places from predators. And its calm, shallow lagoons protect eggs and young fish until they are strong enough for the open sea. Remove the reef, and thousands of species lose all three necessities at once.<br><br><b>Question:</b> Which detail best supports the idea that reefs are unusually important to ocean life?",
            options: ["Reefs are made of coral animals", "Reefs cover less than one percent of the ocean floor but support about a quarter of all ocean species", "Algae live inside coral", "Lagoons are calm and shallow"],
            answer: "Reefs cover less than one percent of the ocean floor but support about a quarter of all ocean species",
            explanation: "That contrast — tiny area, huge share of species — is the strongest evidence of the reef's importance."
        },
        {
            type: "mcq", level: 5, domain: "Informational", skill: "Text Structure",
            question: "<b>Passage:</b><br>Coral reefs cover less than one percent of the ocean floor, yet they support about a quarter of all ocean species. This astonishing variety exists because the reef provides three things at once: food, shelter, and safe places to raise young. Tiny algae living inside the coral supply food through a partnership with the coral animals. The reef's maze of holes and ledges offers hiding places from predators. And its calm, shallow lagoons protect eggs and young fish until they are strong enough for the open sea. Remove the reef, and thousands of species lose all three necessities at once.<br><br><b>Question:</b> How is this passage mainly organized?",
            options: ["It compares two different oceans", "It lists three ways reefs help species survive, with an example of each", "It tells the events of a reef's life in time order", "It describes a problem and then offers one solution"],
            answer: "It lists three ways reefs help species survive, with an example of each",
            explanation: "The passage names food, shelter, and safe places to raise young, then explains each one in turn."
        },
        {
            type: "mcq", level: 5, domain: "Informational", skill: "Inference",
            question: "<b>Passage:</b><br>Coral reefs cover less than one percent of the ocean floor, yet they support about a quarter of all ocean species. This astonishing variety exists because the reef provides three things at once: food, shelter, and safe places to raise young. Tiny algae living inside the coral supply food through a partnership with the coral animals. The reef's maze of holes and ledges offers hiding places from predators. And its calm, shallow lagoons protect eggs and young fish until they are strong enough for the open sea. Remove the reef, and thousands of species lose all three necessities at once.<br><br><b>Question:</b> Based on the passage, why would damage to a reef affect so many species so severely?",
            options: ["Because species depend on the reef for several basic needs at the same time", "Because ocean species cannot swim to other places", "Because algae are the only food in the ocean", "Because predators would move into the lagoons"],
            answer: "Because species depend on the reef for several basic needs at the same time",
            explanation: "The last sentence makes the point: removing the reef removes food, shelter, and nursery all at once."
        },
        {
            type: "mcq", level: 5, domain: "Informational", skill: "Vocabulary in Context",
            question: "<b>Passage:</b><br>Coral reefs cover less than one percent of the ocean floor, yet they support about a quarter of all ocean species. This astonishing variety exists because the reef provides three things at once: food, shelter, and safe places to raise young. Tiny algae living inside the coral supply food through a partnership with the coral animals. The reef's maze of holes and ledges offers hiding places from predators. And its calm, shallow lagoons protect eggs and young fish until they are strong enough for the open sea. Remove the reef, and thousands of species lose all three necessities at once.<br><br><b>Question:</b> In this passage, the word <i>necessities</i> means:",
            options: ["Hiding places", "Things that are needed", "Young animals", "Kinds of species"],
            answer: "Things that are needed",
            explanation: "Food, shelter, and a safe nursery are necessities — things the species need to survive."
        },
        // Passage L5-C (Fiction): The Map in the Attic
        {
            type: "mcq", level: 5, domain: "Literature", skill: "Inference",
            question: "<b>Passage:</b><br>The map was drawn in faded brown ink, and half of it was missing — torn away long ago, by the look of the ragged edge. 'X marks the garden,' Grandma said, squinting, 'but your great-grandfather never marked treasure. He marked where he buried his time capsules.' She tapped the corner, where tiny writing read: <i>For whoever is curious enough.</i> 'That would be you,' she said, and handed me a spade. I wanted to run straight to the garden. Instead, I studied the map's remaining landmarks — the oak, the well, the crooked fence — because with half the map gone, the landmarks were all I had.<br><br><b>Question:</b> Why does the narrator study the landmarks instead of running straight to the garden?",
            options: ["The garden is locked", "With half the map missing, the landmarks are the only guide left", "Grandma told her to wait until morning", "The spade is too heavy to carry quickly"],
            answer: "With half the map missing, the landmarks are the only guide left",
            explanation: "The narrator says it directly: with half the map gone, the landmarks were all she had to guide her."
        },
        {
            type: "mcq", level: 5, domain: "Literature", skill: "Point of View / Detail",
            question: "<b>Passage:</b><br>The map was drawn in faded brown ink, and half of it was missing — torn away long ago, by the look of the ragged edge. 'X marks the garden,' Grandma said, squinting, 'but your great-grandfather never marked treasure. He marked where he buried his time capsules.' She tapped the corner, where tiny writing read: <i>For whoever is curious enough.</i> 'That would be you,' she said, and handed me a spade. I wanted to run straight to the garden. Instead, I studied the map's remaining landmarks — the oak, the well, the crooked fence — because with half the map gone, the landmarks were all I had.<br><br><b>Question:</b> What does the tiny writing on the map suggest about the great-grandfather?",
            options: ["He wanted only a curious person to find what he buried", "He had forgotten where he buried the capsule", "He did not want anyone to find the capsule", "He wrote the map for Grandma alone"],
            answer: "He wanted only a curious person to find what he buried",
            explanation: "'For whoever is curious enough' is an invitation aimed at a curious finder — exactly who Grandma says the narrator is."
        },
        {
            type: "mcq", level: 5, domain: "Literature", skill: "Character Trait",
            question: "<b>Passage:</b><br>The map was drawn in faded brown ink, and half of it was missing — torn away long ago, by the look of the ragged edge. 'X marks the garden,' Grandma said, squinting, 'but your great-grandfather never marked treasure. He marked where he buried his time capsules.' She tapped the corner, where tiny writing read: <i>For whoever is curious enough.</i> 'That would be you,' she said, and handed me a spade. I wanted to run straight to the garden. Instead, I studied the map's remaining landmarks — the oak, the well, the crooked fence — because with half the map gone, the landmarks were all I had.<br><br><b>Question:</b> Which trait does the narrator show by studying the map first?",
            options: ["Impatience", "Thoughtfulness", "Shyness", "Forgetfulness"],
            answer: "Thoughtfulness",
            explanation: "She resists the urge to rush and thinks carefully first — a thoughtful approach to a hard problem."
        },
        {
            type: "mcq", level: 5, domain: "Literature", skill: "Word Meaning in Context",
            question: "<b>Passage:</b><br>The map was drawn in faded brown ink, and half of it was missing — torn away long ago, by the look of the ragged edge. 'X marks the garden,' Grandma said, squinting, 'but your great-grandfather never marked treasure. He marked where he buried his time capsules.' She tapped the corner, where tiny writing read: <i>For whoever is curious enough.</i> 'That would be you,' she said, and handed me a spade. I wanted to run straight to the garden. Instead, I studied the map's remaining landmarks — the oak, the well, the crooked fence — because with half the map gone, the landmarks were all I had.<br><br><b>Question:</b> In this passage, a <i>time capsule</i> is best defined as:",
            options: ["A box of objects buried to be discovered in the future", "A kind of treasure chest filled with gold", "A machine for travelling through time", "A map drawn in brown ink"],
            answer: "A box of objects buried to be discovered in the future",
            explanation: "Great-grandfather buried time capsules in the garden for a future finder — containers of objects meant to be opened later."
        },
        // Level 5 Vocabulary
        {
            type: "mcq", level: 5, domain: "Vocabulary", skill: "Context Clues",
            question: "<b>Question:</b> Read the sentence: <i>The instructions were ambiguous — two students read them and did two completely different projects.</i> The word <i>ambiguous</i> means:",
            options: ["Very long", "Open to more than one meaning", "Written in another language", "Extremely detailed"],
            answer: "Open to more than one meaning",
            explanation: "Two different readings of the same instructions show they could be understood in more than one way."
        },
        {
            type: "mcq", level: 5, domain: "Vocabulary", skill: "Connotation",
            question: "<b>Question:</b> Which word has the most POSITIVE feeling for describing a person who spends very little money?",
            options: ["Stingy", "Cheap", "Thrifty", "Greedy"],
            answer: "Thrifty",
            explanation: "All four suggest spending little, but thrifty praises it as wise; stingy, cheap, and greedy are insults."
        },
        {
            type: "mcq", level: 5, domain: "Vocabulary", skill: "Root and Affix",
            question: "<b>Question:</b> The root <i>spect</i> means 'look,' and the prefix <i>in-</i> can mean 'into.' The word <i>inspect</i> most likely means:",
            options: ["To look into something carefully", "To look away quickly", "To look at a picture", "To look like someone else"],
            answer: "To look into something carefully",
            explanation: "Inspect = look into — examining something closely."
        },
        {
            type: "mcq", level: 5, domain: "Vocabulary", skill: "Synonym in Context",
            question: "<b>Question:</b> Read the sentence: <i>The scientist's theory was confirmed when every experiment gave the same result.</i> In this sentence, <i>confirmed</i> is closest in meaning to:",
            options: ["Questioned", "Proved true", "Written down", "Changed completely"],
            answer: "Proved true",
            explanation: "Repeated identical results proved the theory true — they confirmed it."
        },
        {
            type: "mcq", level: 5, domain: "Vocabulary", skill: "Figurative Language",
            question: "<b>Question:</b> Read the sentence: <i>The classroom was a zoo during the last five minutes before the holiday.</i> This metaphor suggests the classroom was:",
            options: ["Filled with animals", "Wild and noisy", "Quiet and orderly", "Located next to a zoo"],
            answer: "Wild and noisy",
            explanation: "Calling the classroom a zoo compares its wild, noisy energy to a zoo — no real animals are involved."
        },
        {
            type: "mcq", level: 5, domain: "Vocabulary", skill: "Antonym in Context",
            question: "<b>Question:</b> Read the sentence: <i>Her answer was so vague that the teacher asked her to give specific details.</i> The word <i>vague</i> is the opposite of:",
            options: ["Long", "Specific", "Polite", "Honest"],
            answer: "Specific",
            explanation: "The sentence itself contrasts vague with specific details — vague means unclear and general."
        },
        {
            type: "mcq", level: 5, domain: "Vocabulary", skill: "Multiple Meanings",
            question: "<b>Question:</b> Read the sentence: <i>The novel's final chapter resolves the mystery.</i> In this sentence, <i>chapter</i> means:",
            options: ["A local branch of a club", "A main division of a book", "A period of history", "A meeting of officials"],
            answer: "A main division of a book",
            explanation: "A novel is a book, so chapter means one of its main divisions."
        },
        {
            type: "mcq", level: 5, domain: "Vocabulary", skill: "Context Clues",
            question: "<b>Question:</b> Read the sentence: <i>He was reluctant to dive from the high board, hesitating at the edge for nearly a minute before he finally jumped.</i> The word <i>reluctant</i> means:",
            options: ["Eager and excited", "Unwilling and hesitant", "Skilled and confident", "Angry and loud"],
            answer: "Unwilling and hesitant",
            explanation: "Hesitating at the edge for a minute is the clue — he was unwilling and hesitant."
        }
    ]
};
