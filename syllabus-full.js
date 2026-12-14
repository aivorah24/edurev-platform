// ===== Comprehensive NCERT/CBSE Class 1-12 Syllabus Database =====
// Latest syllabus with chapter-wise topics AND concepts for all subjects

const fullSyllabus = {
    // ==================== CLASS 1 ====================
    math: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Maths Magic (Class 1)",
        chapters: [
            { no: 1, title: "Shapes and Space", topics: ["2D shapes - circle, square, triangle, rectangle", "3D shapes - sphere, cube, cylinder, cone", "Sorting shapes", "Patterns with shapes"], concepts: ["A shape is the outline of an object", "2D shapes are flat; 3D shapes are solid", "Objects around us have different shapes", "Sorting groups similar objects together", "Patterns repeat in a rule"] },
            { no: 2, title: "Numbers 1-9", topics: ["Counting 1 to 9", "Number names and numerals", "Comparing quantities", "More than, less than, equal to"], concepts: ["Numbers tell us how many", "Counting is matching objects to numbers", "Comparing helps decide which is more or fewer", "Symbols >, <, = compare quantities", "One-to-one correspondence"] },
            { no: 3, title: "Addition", topics: ["Adding 1, 2, 3 to a number", "Addition using objects", "Addition facts up to 9", "Word problems"], concepts: ["Addition means putting together", "The plus sign (+) means add", "Addition can be shown with pictures", "Order does not change the sum", "Word problems need careful reading"] },
            { no: 4, title: "Subtraction", topics: ["Taking away", "Subtraction facts up to 9", "Relationship between addition and subtraction", "Simple word problems"], concepts: ["Subtraction means taking away", "The minus sign (−) means subtract", "Subtraction is the opposite of addition", "We can check subtraction with addition", "Word problems show what to subtract"] },
            { no: 5, title: "Numbers 10-20", topics: ["Counting 10 to 20", "Number names", "Before, after, between", "Ordering numbers"], concepts: ["Numbers after 9 continue the counting sequence", "Each number comes after the previous one", "Between means in the middle of two numbers", "Ordering arranges numbers from small to large", "Number line helps count forward and backward"] },
            { no: 6, title: "Days, Months, Seasons", topics: ["7 days of the week", "12 months of the year", "4 seasons", "Reading a calendar"], concepts: ["Time is measured in days, weeks, months, years", "A week has 7 days in a fixed order", "A year has 12 months", "Seasons change with weather", "Calendars help track dates"] },
            { no: 7, title: "Measurement", topics: ["Long and short", "Heavy and light", "Tall and small", "Comparing lengths"], concepts: ["Measurement compares sizes and weights", "Longer objects have more length", "Heavier objects weigh more", "We compare directly by placing together", "Everyday objects help estimate size"] },
            { no: 8, title: "Time", topics: ["Reading o'clock", "Morning, afternoon, evening", "Sequence of daily activities"], concepts: ["A day has 24 hours", "Clock has hour and minute hands", "Activities happen in a daily order", "Time tells us when things happen", "Morning, afternoon, evening divide the day"] },
            { no: 9, title: "Money", topics: ["Coins and notes", "Counting money", "Simple transactions"], concepts: ["Money is used to buy things", "Coins and notes have different values", "We count money to know total value", "Buying and selling are money transactions", "Saving money is important"] },
            { no: 10, title: "Patterns", topics: ["Number patterns", "Shape patterns", "Color patterns", "Creating patterns"], concepts: ["A pattern follows a rule", "Patterns repeat or grow", "We can find the next item in a pattern", "Creating patterns builds logic", "Patterns appear in nature and daily life"] },
            { no: 11, title: "Numbers 21-50", topics: ["Counting 21 to 50", "Tens and ones", "Place value introduction", "Comparing 2-digit numbers"], concepts: ["Two-digit numbers have tens and ones", "Place value tells the value of a digit", "10 ones make 1 ten", "Comparing starts from the tens place", "Number line extends to larger numbers"] },
            { no: 12, title: "Data Handling", topics: ["Tally marks", "Simple pictographs", "Sorting and organizing"], concepts: ["Data is collected information", "Tally marks count in groups of 5", "Pictographs use pictures to show data", "Sorting groups similar items", "Charts help read data easily"] }
        ]
    },
    english: {
        title: "English", icon: "🔤", board: "NCERT",
        textbook: "Rimjh (Class 1)",
        chapters: [
            { no: 1, title: "The Root and the Seed", topics: ["Reading simple sentences", "New vocabulary", "Story comprehension", "Speaking practice"], concepts: ["Stories have a beginning, middle, and end", "Vocabulary grows with new words", "Reading aloud improves fluency", "Comprehension means understanding", "Speaking builds confidence"] },
            { no: 2, title: "I Love My India", topics: ["National flag", "Vocabulary - country, map", "Reading rhymes", "Speaking - My country"], concepts: ["India is our country", "The flag represents our nation", "Rhymes make learning fun", "Maps show places", "Patriotism is love for one's country"] },
            { no: 3, title: "My Body", topics: ["Body parts vocabulary", "Functions of body parts", "Singing rhymes", "Writing sentences"], concepts: ["Our body has many parts", "Each part has a function", "We should keep our body clean", "Sentences describe ideas", "Writing practices hand-eye coordination"] },
            { no: 4, title: "My Family", topics: ["Family members", "Relationships", "Reading passages", "Family tree"], concepts: ["Family is our first support system", "Relationships connect family members", "Passages give information", "A family tree shows connections", "Respecting family is important"] },
            { no: 5, title: "Numbers", topics: ["Number words 1-20", "Counting objects", "Number rhymes", "Writing numbers in words and figures"], concepts: ["Numbers can be written as words or figures", "Counting links numbers to objects", "Rhymes aid memory", "Writing numbers builds numeracy", "Numbers are used everywhere"] },
            { no: 6, title: "Days and Months", topics: ["Days of week", "Months of year", "Reading calendar", "My birthday"], concepts: ["Time is organized into days and months", "A calendar tracks dates", "Birthdays mark our birth date", "Sequencing helps remember order", "Knowing dates is useful"] },
            { no: 7, title: "Animals", topics: ["Farm and wild animals", "Animal sounds", "What animals eat", "Reading and matching"], concepts: ["Animals live in different places", "Animals make different sounds", "Animals eat different food", "Matching links related items", "Animals are part of nature"] },
            { no: 8, title: "Birds", topics: ["Common birds", "Birds' nests", "Parts of a bird", "Poems about birds"], concepts: ["Birds have feathers and wings", "Birds build nests for their young", "Birds fly, sing, and lay eggs", "Poems express feelings", "Observation builds knowledge"] },
            { no: 9, title: "Food", topics: ["Fruits and vegetables", "Healthy food", "Where food comes from", "Table manners"], concepts: ["Food gives us energy", "Fruits and vegetables are healthy", "Food comes from plants and animals", "Manners show respect at the table", "Balanced diet keeps us healthy"] },
            { no: 10, title: "Transport", topics: ["Land, water, air transport", "Vehicles", "Traffic rules", "How I come to school"], concepts: ["Transport moves us from place to place", "Vehicles differ by land, water, air", "Traffic rules keep us safe", "Different vehicles serve different needs", "Safety first while traveling"] }
        ],
        grammarTopics: ["Nouns (naming words)", "Pronouns (I, you, he, she, it)", "Verbs (action words)", "Adjectives (describing words)", "Articles (a, an, the)", "Prepositions (in, on, under)", "Singular and Plural", "Male and Female", "Opposites", "Capital letters and full stop"]
    },
    hindi: {
        title: "Hindi", icon: "📖", board: "NCERT",
        textbook: "सिंह और मछली / आस-पास (Class 1)",
        chapters: [
            { no: 1, title: "मेरा पारिवार", topics: ["परिवार के सदस्य", "संबंध", "पढ़न और लखन"], concepts: ["परिवार हमारा सहारा ह", "संबंध प्यार स बनते ह", "पढ़न स ज्ञान मिलता ह", "लखन स अभिव्यक्ति होती ह", "सभी सदस्य एक-दूसरे की मदद करते ह"] },
            { no: 2, title: "हमार शरीर", topics: ["शरीर के अंग", "अंगों के काम", "स्वच्छता"], concepts: ["शरीर के अंग अलग-अलग काम करते ह", "आंख स देखते ह, कान स सुनते ह", "स्वच्छता सार्वजनिक स्वास्थ्य ह", "शरीर की संरक्षण ज़रूरी ह", "संतुलित आहार स्वास्थ्य के लिए ज़रूरी ह"] },
            { no: 3, title: "खान-पान", topics: ["खाने की वस्तुएँ", "फल और सब्जियाँ", "स्वस्थ खाना"], concepts: ["खाना हमें ऊर्जा देता ह", "फल और सब्जियाँ स्वस्थ ह", "संतुलित आहार ज़रूरी ह", "खाने स पहले हाथ धोन चाहिए", "पानी शरीर के लिए ज़रूरी ह"] },
            { no: 4, title: "पक्षी", topics: ["आम पक्षी", "पक्षियों का घोंसला", "पक्षी और उनका भोजन"], concepts: ["पक्षी उड़ते ह", "पक्षी घोंसला बनाते ह", "पक्षी अलग-अलग भोजन खाते ह", "पक्षी पर्यावरण का हिस्सा हैं", "पक्षियों की रक्षा करनी चाहिए"] },
            { no: 5, title: "जानवर", topics: ["खेत के जानवर", "जंगल के जानवर", "जानवरों की आवाज"], concepts: ["जानवरों के दो प्रकार हैं", "घरेलू जानवर हमें उपयोग देते हैं", "जंगली जानवर खतरनाक हो सकते हैं", "हर जानवर की आवाज अलग ह", "जानवरों की देखभाल करनी चाहिए"] },
            { no: 6, title: "रंग", topics: ["मुख्य रंग", "विभिन्न वस्तुओं के रंग"], concepts: ["रंग वस्तुओं को सुन्दर बनाते हैं", "मुख्य रंग लाल, पीला, नीला हैं", "हरी वस्तु हरे रंग की होती ह", "रंगों का मिलन नए रंग देता ह", "रंग हमें वस्तुओं को पहचानने में मदद करते हैं"] },
            { no: 7, title: "गिनती", topics: ["1 से 20 तक गिनती", "संख्याएँ और शब्द"], concepts: ["गिनती संख्याओं स की जाती ह", "हर संख्या का शब्द होता ह", "गिनती स मान जानते ह", "संख्याएँ दैनिक जीवन में उपयोगी हैं", "गिनती स गणित की नींव रखती ह"] },
            { no: 8, title: "मौसम", topics: ["गरमी, सरदी, बरसात", "मौसम और कपड़े"], concepts: ["मौसम बदलते रहते हैं", "गरमी में पतलून और शर्टर", "सरदी में गरम कपड़े पहनते हैं", "बरसात में छत्री लेते हैं", "मौसम के अनुसार जीवन चलता ह"] }
        ],
        grammarTopics: ["व्यंजन और स्वर", "वर्णमाला (44 अक्षर)", "शब्द और वाक्य", "एकवचन और बहुवचन", "पुल्लिंग और स्त्रीलिंग", "समर्थ और विलोम", "सहज पठन"]
    },
    evs: {
        title: "Environmental Studies", icon: "🌱", board: "NCERT",
        textbook: "Marra Gyaan (Class 1)",
        chapters: [
            { no: 1, title: "Family Members and Relationships", topics: ["Members of family", "Relationships", "Family tree", "Respecting elders"], concepts: ["Family is our primary social unit", "Relationships define family roles", "Elders deserve respect and care", "Family tree maps generations", "Love and cooperation bind families"] },
            { no: 2, title: "The Human Body", topics: ["External body parts", "Five senses", "Functions of body parts", "Personal hygiene"], concepts: ["The body has external and internal parts", "Five senses help us perceive the world", "Each organ performs a specific function", "Hygiene prevents disease", "Body needs care and exercise"] },
            { no: 3, title: "Food We Eat", topics: ["Types of food", "Where food comes from", "Healthy food", "Water sources"], concepts: ["Food provides energy and nutrients", "Food comes from plants and animals", "Balanced diet includes all food groups", "Clean water is essential for life", "Wasting food is wrong"] },
            { no: 4, title: "Shelter", topics: ["Types of houses", "Rooms in a house", "Keeping house clean", "Safety at home"], concepts: ["Shelter protects from weather and danger", "Houses are made of different materials", "Different rooms serve different purposes", "Cleanliness prevents germs", "Home safety rules prevent accidents"] },
            { no: 5, title: "Water", topics: ["Sources of water", "Uses of water", "Saving water", "Water safety"], concepts: ["Water is essential for all living things", "Water comes from rivers, wells, taps", "We must save water", "Clean water prevents water-borne diseases", "Water is used for drinking, washing, farming"] },
            { no: 6, title: "Travel", topics: ["Modes of transport", "Road safety", "Traffic signals", "Public transport"], concepts: ["Transport helps us move places", "Land, water, and air transport exist", "Traffic signals control movement", "Road safety rules save lives", "Public transport reduces pollution"] },
            { no: 7, title: "Things We Do", topics: ["Daily activities", "Days of week", "Seasons", "Festivals"], concepts: ["Daily routine structures our day", "Days and seasons follow a cycle", "Festivals bring joy and togetherness", "Activities vary with time and place", "Time management is important"] },
            { no: 8, title: "Plants Around Us", topics: ["Parts of a plant", "Trees, shrubs, herbs", "Growing a plant", "Caring for plants"], concepts: ["Plants have roots, stem, leaves, flowers", "Plants give us oxygen and food", "Plants need water, sunlight, and soil", "Trees provide shade and fruit", "We must protect plants"] },
            { no: 9, title: "Animals Around Us", topics: ["Domestic animals", "Wild animals", "Animal products", "Caring for animals"], concepts: ["Domestic animals live with humans", "Wild animals live in forests", "Animals give milk, wool, eggs", "Animals need food, water, shelter", "We should treat animals kindly"] },
            { no: 10, title: "Safety and Good Habits", topics: ["Safety rules", "Do's and Don'ts", "Politeness", "Helping others"], concepts: ["Safety rules prevent accidents", "Good habits lead to a healthy life", "Politeness shows good character", "Helping others is a virtue", "Following rules keeps society orderly"] }
        ]
    },
    science: {
        title: "Science", icon: "🔬", board: "NCERT",
        textbook: "Science (Class 1)",
        chapters: [
            { no: 1, title: "Living and Non-Living Things", topics: ["Difference between living and non-living", "Living things grow, eat, and move", "Plants and animals are living", "Stones, chairs are non-living"], concepts: ["Living things grow, eat, and reproduce", "Plants and animals are living", "Non-living things do not grow or move", "Living things need air, water, and food", "Science studies the natural world"] },
            { no: 2, title: "Plants", topics: ["Parts of a plant", "Plants need water, air, sunlight", "Big trees and small plants", "Fruits and vegetables come from plants"], concepts: ["Plants have roots, stem, leaves, flowers", "Plants need water, sunlight, and soil", "Plants produce oxygen and food", "Trees provide shade and fruit", "We must protect plants"] },
            { no: 3, title: "Animals", topics: ["Domestic and wild animals", "What animals eat", "Where animals live", "Animal sounds", "Baby animals"], concepts: ["Domestic animals live with humans", "Wild animals live in forests", "Animals have different food habits", "Animal sounds are species-specific", "We should care for animals"] },
            { no: 4, title: "The Weather", topics: ["Sunny, rainy, cloudy, windy days", "Hot and cold", "Seasons (summer, winter, rainy)", "What we wear in different weather"], concepts: ["Weather changes daily", "Seasons follow a cycle", "Clothing depends on weather", "Weather affects daily life", "Climate is long-term weather pattern"] },
            { no: 5, title: "The Sun and the Moon", topics: ["The Sun gives us light and heat", "Day and night", "The Moon changes shape", "Stars in the sky"], concepts: ["The Sun is a star that gives light and heat", "Day and night are caused by Earth's rotation", "The Moon reflects sunlight", "Stars are distant suns", "The solar system has the Sun and planets"] },
            { no: 6, title: "Materials Around Us", topics: ["Things are made of different materials (wood, plastic, metal, cloth)", "Hard and soft things", "Things that float and sink", "Transparent and opaque"], concepts: ["Materials have different properties", "Hardness, transparency, and texture vary", "Materials come from nature or are made", "Some materials float, some sink", "Properties determine use"] }
        ]
    },
    social: {
        title: "Social Science", icon: "🌍", board: "CBSE",
        textbook: "Social Science (Class 1)",
        chapters: [
            { no: 1, title: "Myself and My Family", topics: ["My name, age, address", "Family members and relationships", "Types of family (nuclear and joint)", "Family functions"], concepts: ["Family is the primary social unit", "Relationships define family roles", "Nuclear families have parents and children", "Joint families have multiple generations", "Family provides love and support"] },
            { no: 2, title: "My School", topics: ["Parts of school (classroom, playground, library, office)", "People in school (principal, teachers, staff)", "Rules in school", "Things I do at school"], concepts: ["School is a place of learning", "Teachers guide students", "School has different areas", "Rules maintain order", "School builds knowledge and skills"] },
            { no: 3, title: "My Neighbourhood", topics: ["Places near my home (market, hospital, post office, park)", "People who help us (doctor, policeman, postman, driver)", "Community helpers"], concepts: ["Neighbourhood is where we live", "Community helpers serve society", "Places serve different purposes", "Helping others is important", "Community builds support"] },
            { no: 4, title: "India - My Country", topics: ["National flag (Tiranga) and its colors", "National symbols (emblem, anthem, bird - peacock, animal - tiger)", "Capital - New Delhi", "Languages of India", "Festivals of India"], concepts: ["India is our country", "The flag represents our nation", "National symbols unite us", "India is diverse in language and culture", "Festivals celebrate culture"] },
            { no: 5, title: "Directions and Map", topics: ["Basic directions (North, South, East, West)", "What is a map (simple idea)", "Symbols on a map", "Map of India (basic)"], concepts: ["Directions help us navigate", "Maps represent places", "Symbols show features on maps", "Maps are useful tools", "Geography studies places"] },
            { no: 6, title: "Good Manners and Values", topics: ["Respecting elders and teachers", "Helping others", "Truthfulness and honesty", "Cleanliness", "Saving energy and water"], concepts: ["Good manners show respect", "Helping others builds community", "Honesty is a virtue", "Cleanliness prevents disease", "Saving resources is important"] }
        ]
    },
    computer: {
        title: "Computer Science", icon: "🤖", board: "NCERT/CBSE",
        textbook: "Computer Science (Class 1)",
        chapters: [
            { no: 1, title: "Introduction to Computer", topics: ["What is a computer", "Uses of computer in daily life", "Input and output devices", "Computer is a smart machine"], concepts: ["A computer is an electronic device", "Computers process information", "Input devices send data", "Output devices show results", "Computers are used everywhere"] },
            { no: 2, title: "Parts of a Computer", topics: ["Monitor, keyboard, mouse, CPU", "Input devices", "Output devices", "System unit"], concepts: ["A computer has hardware components", "Monitor displays information", "Keyboard and mouse are input devices", "CPU is the brain of the computer", "Hardware works together"] },
            { no: 3, title: "The Keyboard", topics: ["Types of keys", "Alphabetic keys, number keys", "Space bar, Enter, Shift", "Function keys"], concepts: ["The keyboard is an input device", "Keys have specific functions", "Alphabetic keys type letters", "Number keys type digits", "Special keys perform actions"] },
            { no: 4, title: "The Mouse", topics: ["Parts of mouse", "Click, double-click, drag", "Using mouse in games"], concepts: ["The mouse is an input device", "Clicking selects items", "Double-clicking opens items", "Dragging moves items", "Mouse controls the cursor"] },
            { no: 5, title: "Introduction to MS Paint", topics: ["Opening MS Paint", "Drawing tools", "Shapes and colors", "Saving drawings"], concepts: ["MS Paint is a drawing program", "Tools create images", "Shapes and colors make pictures", "Saving preserves work", "Art and technology combine"] },
            { no: 6, title: "Introduction to Robotics", topics: ["What is a robot", "Types of robots", "Robot parts", "Robot commands"], concepts: ["A robot is a machine that performs tasks", "Robots can be programmed", "Robots have sensors and actuators", "Commands tell robots what to do", "Robotics combines technology and engineering"] }
        ]
    },

    // ==================== CLASS 2 ====================
    math2: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Maths Magic (Class 2)",
        chapters: [
            { no: 1, title: "Numbers Up to 99", topics: ["Counting 1-99", "Number names", "Comparing numbers", "Ordering numbers", "Before/after/between"], concepts: ["Two-digit numbers have tens and ones", "Place value determines a digit's worth", "Comparing uses >, <, = symbols", "Ordering arranges numbers sequentially", "Number patterns help count efficiently"] },
            { no: 2, title: "Addition", topics: ["Adding 2-digit numbers", "Addition with carry-over", "Word problems", "Adding three numbers"], concepts: ["Addition combines quantities", "Carry-over occurs when ones exceed 9", "Column addition aligns place values", "Word problems apply addition to real life", "Order does not affect the sum"] },
            { no: 3, title: "Subtraction", topics: ["Subtracting 2-digit numbers", "Subtraction with borrowing", "Word problems", "Missing numbers"], concepts: ["Subtraction finds the difference", "Borrowing is needed when ones are insufficient", "Addition checks subtraction accuracy", "Missing number problems use inverse operations", "Real-life situations require subtraction"] },
            { no: 4, title: "Time", topics: ["Days, weeks, months", "Reading clock (hour hand)", "Morning/afternoon/night", "Sequence of events"], concepts: ["Time is measured in standard units", "Clock has 12 hours and 60 minutes", "Day divides into morning, afternoon, night", "Events follow a chronological order", "Calendars track dates and days"] },
            { no: 5, title: "Measurement", topics: ["Length - long/short", "Weight - heavy/light", "Capacity - full/empty", "Comparing quantities"], concepts: ["Measurement compares physical quantities", "Length is measured in standard units", "Weight indicates heaviness", "Capacity measures how much a container holds", "Comparison helps estimate and order"] },
            { no: 6, title: "Money", topics: ["Coins and notes up to 100", "Adding money", "Subtracting money", "Simple shopping"], concepts: ["Money facilitates buying and selling", "Coins and notes have denominations", "Adding money gives total cost", "Subtracting money calculates change", "Budgeting teaches financial responsibility"] },
            { no: 7, title: "Shapes", topics: ["2D shapes", "3D shapes", "Sides and corners", "Patterns with shapes"], concepts: ["2D shapes are flat with sides and corners", "3D shapes have faces, edges, and vertices", "Shapes are classified by properties", "Patterns repeat using shapes", "Geometry studies shapes and their properties"] },
            { no: 8, title: "Data Handling", topics: ["Tally marks", "Pictographs", "Reading charts", "Sorting data"], concepts: ["Data is organized information", "Tally marks count in groups of five", "Pictographs represent data visually", "Charts help interpret information", "Sorting groups similar data together"] }
        ]
    },
    english2: {
        title: "English", icon: "🔤", board: "NCERT",
        textbook: "Rimjh (Class 2)",
        chapters: [
            { no: 1, title: "The Magic Pot", topics: ["Reading story", "New vocabulary", "Comprehension", "Retelling"], concepts: ["Stories teach moral lessons", "Vocabulary expands reading ability", "Comprehension means understanding text", "Retelling improves memory and expression", "Folktales entertain and educate"] },
            { no: 2, title: "I Am Going to See the Sea", topics: ["Vocabulary - sea, beach", "Reading passage", "Speaking practice"], concepts: ["Nature inspires wonder and curiosity", "New places broaden our experience", "Reading builds vocabulary", "Speaking develops communication", "Descriptive language creates imagery"] },
            { no: 3, title: "My First School", topics: ["School vocabulary", "Reading about school", "Writing sentences"], concepts: ["School is a place of learning", "Teachers guide students", "Friendship begins at school", "Writing expresses thoughts", "Routine builds discipline"] },
            { no: 4, title: "The Magic Glasses", topics: ["Story reading", "New vocabulary", "Comprehension questions"], concepts: ["Perspective changes how we see things", "Stories use imagination", "Questions check understanding", "Vocabulary aids comprehension", "Reading improves critical thinking"] },
            { no: 5, title: "The Magic Paintbrush", topics: ["Reading story", "Character description", "Speaking"], concepts: ["Creativity is a valuable skill", "Characters drive a story", "Speaking builds confidence", "Art and language connect", "Kindness is rewarded in stories"] },
            { no: 6, title: "Chhau Dance", topics: ["Indian culture", "Vocabulary", "Reading and understanding"], concepts: ["India has rich cultural diversity", "Dance is a form of expression", "Cultural practices preserve heritage", "Reading introduces new traditions", "Respect for culture unites people"] },
            { no: 7, title: "The Magic of Bells", topics: ["Temple bells", "Reading passage", "Vocabulary building"], concepts: ["Bells have cultural and religious significance", "Sound travels through vibrations", "Reading builds knowledge", "Vocabulary enhances expression", "Traditions connect generations"] },
            { no: 8, title: "The Magic of Numbers", topics: ["Number stories", "Reading and counting"], concepts: ["Numbers are everywhere in life", "Math makes stories interesting", "Counting is a fundamental skill", "Reading combines literacy and numeracy", "Patterns exist in numbers"] }
        ],
        grammarTopics: ["Nouns - common/proper", "Pronouns", "Verbs", "Adjectives", "Articles", "Prepositions", "Singular/Plural (add s, es, ies)", "Gender", "Opposites", "Days and months"]
    },
    hindi2: {
        title: "Hindi", icon: "📖", board: "NCERT",
        textbook: "आस-पास (Class 2)",
        chapters: [
            { no: 1, title: "मेरा परिवार", topics: ["परिवार", "संबंध", "पठन और रचन"], concepts: ["परिवार सार्वजनिक संपर्क ह", "संबंध प्यार और समर्पण स बनते ह", "पठन स ज्ञान वृद्धि होती ह", "रचन स अभिव्यक्ति होती ह", "सामूहिक जीवन सहयोग स चलता ह"] },
            { no: 2, title: "हमारा शरीर", topics: ["शरीर के अंग", "काम", "स्वच्छता"], concepts: ["शरीर के अंग विशेष कार्य करते ह", "स्वस्थ शरीर स्वस्थ मन का आधार ह", "स्वच्छता स रोग निवारण होता ह", "शरीर की देखभाल ज़रूरी ह", "अभ्यास स शरीर मजबूत होता ह"] },
            { no: 3, title: "खान-पान", topics: ["भोजन", "फल-सब्जियाँ", "स्वस्थ भोजन"], concepts: ["भोजन ऊर्जा का स्रोत ह", "संतुलित आहार स्वस्थता देता ह", "फल और सब्जियाँ पोषण स भरपूर ह", "समय पर खाना सेहत के लिए अहम ह", "पानी शरीर के लिए आवश्यक ह"] },
            { no: 4, title: "पशु-पंछी", topics: ["घरेलू पशु", "पंछी", "आवाज"], concepts: ["पशु-पंछी प्रकृति का हिस्सा हैं", "घरेलू पशु मानव की सेवा करते हैं", "हर पशु की आवाज अलग होती ह", "पशु-पंछी की संरक्षण करनी चाहिए", "पशु-पंछी स मानव को कई उपयोग मिलते हैं"] },
            { no: 5, title: "खेल-कूद", topics: ["खेल", "खेल के उपकरण", "शारीरिक गतिविधि"], concepts: ["खेल शरीर और मन को तंदुरस्त रखते हैं", "खेल में सहयोग और नैतिकता सिखती ह", "नियमित व्यायाम सेहत के लिए अहम ह", "खेल कौशल और रणनीति की आवश्यकता ह", "खेल में मज़ा और सिकहन दोनों होते हैं"] },
            { no: 6, title: "मौसम", topics: ["गरमी, सरदी, बरसात", "मौसम के कपड़े"], concepts: ["मौसम बदलते रहते हैं", "हर ऋतु की खूबी अलग होती ह", "मौसम के अनुरूप कपड़े पहनने चाहिए", "मौसम कृषि और जीवन पर प्रभाव डालता ह", "प्रकृति की सुन्दरता मौसम स दिखती ह"] }
        ],
        grammarTopics: ["संज्ञा", "सर्वनाम", "क्रिया", "विशेषण", "एकवचन/बहुवचन", "लिंग"]
    },
    evs2: {
        title: "EVS", icon: "🌱", board: "NCERT",
        textbook: "Vasanta (Class 2)",
        chapters: [
            { no: 1, title: "Family and Friends", topics: ["Family members", "Relationships", "Joint vs nuclear family"], concepts: ["Family is the basic social unit", "Relationships define roles and responsibilities", "Joint families have multiple generations", "Nuclear families have parents and children", "Friendship builds social skills"] },
            { no: 2, title: "My Body", topics: ["Body parts", "Five senses", "Keeping clean"], concepts: ["Body parts perform specific functions", "Five senses help perceive the environment", "Cleanliness prevents germs and disease", "Exercise keeps the body strong", "Health is wealth"] },
            { no: 3, title: "Food", topics: ["Types of food", "Healthy eating", "Water sources"], concepts: ["Food provides energy and nutrients", "Balanced diet includes all food groups", "Clean water is essential for survival", "Wasting food is disrespectful", "Healthy eating prevents disease"] },
            { no: 4, title: "Our Home", topics: ["Types of houses", "Rooms", "Furniture"], concepts: ["Houses protect from weather and danger", "Different rooms serve different purposes", "Furniture makes homes comfortable", "Clean homes prevent disease", "Homes are made of various materials"] },
            { no: 5, title: "Animals", topics: ["Domestic and wild", "Animal homes", "What they eat"], concepts: ["Domestic animals live with humans", "Wild animals live in natural habitats", "Animals have different food habits", "Animal homes vary by species", "We should care for animals"] },
            { no: 6, title: "Plants", topics: ["Parts of plants", "Trees and flowers", "Uses of plants"], concepts: ["Plants have roots, stem, leaves, flowers", "Plants produce oxygen and food", "Trees provide shade and fruit", "Flowers attract pollinators", "Plants are essential for life"] },
            { no: 7, title: "Transport", topics: ["Land, water, air transport", "Road safety"], concepts: ["Transport connects places", "Different vehicles serve different needs", "Road safety rules prevent accidents", "Public transport reduces pollution", "Transport enables trade and travel"] },
            { no: 8, title: "Good Habits", topics: ["Personal hygiene", "Politeness", "Helping others"], concepts: ["Good habits lead to a healthy life", "Politeness shows good character", "Helping others builds community", "Following rules maintains order", "Positive habits shape personality"] }
        ]
    },

    // ==================== CLASS 3 ====================
    math3: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Mathematics (Class 3)",
        chapters: [
            { no: 1, title: "Numbers Up to 999", topics: ["Counting 1-999", "Place value (hundreds, tens, ones)", "Comparing numbers", "Ordering numbers"], concepts: ["Three-digit numbers have hundreds, tens, ones", "Place value determines digit worth", "Comparing starts from the highest place", "Expanded form shows place value", "Number patterns build logic"] },
            { no: 2, title: "Addition", topics: ["3-digit addition", "Addition with carry", "Word problems", "Estimation"], concepts: ["Addition combines quantities", "Carry-over occurs when sum exceeds 9", "Estimation gives approximate answers", "Word problems apply math to real life", "Column method aligns place values"] },
            { no: 3, title: "Subtraction", topics: ["3-digit subtraction", "Subtraction with borrowing", "Word problems"], concepts: ["Subtraction finds the difference", "Borrowing is needed when digit is smaller", "Addition verifies subtraction", "Word problems require careful reading", "Regrouping changes place values"] },
            { no: 4, title: "Multiplication", topics: ["Introduction to multiplication", "Tables 2-5", "Multiplying 2-digit by 1-digit", "Word problems"], concepts: ["Multiplication is repeated addition", "Tables speed up calculation", "Multiplying by 10 adds a zero", "Word problems apply multiplication", "Order does not change the product"] },
            { no: 5, title: "Division", topics: ["Introduction to division", "Division as sharing", "Division tables", "Simple division"], concepts: ["Division is sharing equally", "Division is the inverse of multiplication", "Remainder is what is left over", "Tables help divide quickly", "Division distributes quantities"] },
            { no: 6, title: "Time", topics: ["Reading clock (hours and minutes)", "AM and PM", "Days, weeks, months, years", "Calendar"], concepts: ["Clock measures hours and minutes", "AM is before noon, PM after", "Time units are standardized", "Calendar tracks dates and events", "Duration measures time elapsed"] },
            { no: 7, title: "Money", topics: ["Adding and subtracting money", "Making bills", "Shopping word problems"], concepts: ["Money facilitates transactions", "Bills record purchases", "Adding money gives total cost", "Subtracting money calculates change", "Budgeting teaches financial planning"] },
            { no: 8, title: "Measurement", topics: ["Length (cm, m)", "Weight (kg, g)", "Capacity (L, mL)", "Converting units"], concepts: ["Standard units ensure accurate measurement", "1 m = 100 cm, 1 kg = 1000 g", "Converting units requires multiplication/division", "Measurement is used in daily life", "Tools measure different quantities"] },
            { no: 9, title: "Shapes and Space", topics: ["2D and 3D shapes", "Sides and corners", "Symmetry", "Patterns"], concepts: ["2D shapes are flat, 3D shapes are solid", "Symmetry means matching halves", "Patterns repeat in a rule", "Shapes are classified by properties", "Space is the area objects occupy"] },
            { no: 10, title: "Data Handling", topics: ["Tally marks", "Pictographs", "Bar graphs", "Reading charts"], concepts: ["Data is organized information", "Tally marks count in groups of five", "Graphs represent data visually", "Charts help interpret information", "Data analysis reveals patterns"] }
        ]
    },
    english3: {
        title: "English", icon: "🔤", board: "NCERT",
        textbook: "Marigold (Class 3)",
        chapters: [
            { no: 1, title: "The Titi Bird", topics: ["Reading story", "New vocabulary", "Comprehension", "Speaking"], concepts: ["Stories have a plot and characters", "Vocabulary enhances understanding", "Comprehension checks reading ability", "Speaking builds communication skills", "Nature inspires storytelling"] },
            { no: 2, title: "Our First School", topics: ["Family as first school", "Reading passage", "Writing"], concepts: ["Family is the first learning environment", "Parents are first teachers", "Reading develops literacy", "Writing expresses thoughts", "Learning happens everywhere"] },
            { no: 3, title: "A Day with Nandu", topics: ["Elephant story", "Vocabulary", "Comprehension"], concepts: ["Elephants are intelligent animals", "Stories teach about animals", "Vocabulary expands knowledge", "Comprehension ensures understanding", "Animals deserve respect and care"] },
            { no: 4, title: "A Trip to Bhopal", topics: ["Travel story", "Reading and understanding", "Writing"], concepts: ["Travel broadens horizons", "Reading builds knowledge", "Writing records experiences", "Places have historical significance", "Observation enhances learning"] },
            { no: 5, title: "The Best Christmas", topics: ["Christmas story", "Vocabulary", "Comprehension"], concepts: ["Festivals bring joy and togetherness", "Stories convey values", "Vocabulary aids comprehension", "Cultural awareness builds respect", "Reading improves language skills"] },
            { no: 6, title: "A Talk with Dad", topics: ["Conversation", "Reading dialogue", "Writing"], concepts: ["Dialogue shows character interaction", "Conversations build relationships", "Reading dialogue improves fluency", "Writing captures spoken words", "Family communication is important"] },
            { no: 7, title: "Golu Grows a Nose", topics: ["Elephant story", "Reading", "Retelling"], concepts: ["Curiosity leads to discovery", "Stories teach lessons", "Retelling improves memory", "Reading builds vocabulary", "Imagination enriches stories"] },
            { no: 8, title: "The Panchayat", topics: ["Village story", "Reading", "Understanding"], concepts: ["Panchayat is a village governing body", "Democracy starts at the grassroots", "Reading introduces civic concepts", "Understanding society is important", "Community decision-making matters"] }
        ],
        grammarTopics: ["Nouns - common, proper, collective", "Pronouns", "Verbs - present, past, future", "Adjectives", "Articles (a, an, the)", "Prepositions", "Plurals (irregular)", "Gender", "Degrees of comparison", "Punctuation"]
    },
    hindi3: {
        title: "Hindi", icon: "📖", board: "NCERT",
        textbook: "Vasanta Bhag 1 (Class 3)",
        chapters: [
            { no: 1, title: "जानपद", topics: ["गद्य", "पठन", "रचन"], concepts: ["जानपद संस्कृति का हिस्सा ह", "गद्य स संचार होता ह", "पठन स ज्ञान वृद्धि होती ह", "रचन स अभिव्यक्ति होती ह", "साहित्य स मानवीय मूल्य सिक्हते हैं"] },
            { no: 2, title: "बालगोबिन भगत", topics: ["कहानी", "पठन", "समझ"], concepts: ["कहानियाँ नैतिक संदेश देती हैं", "पात्र कहानी को आकर्षक बनाते हैं", "पठन स भाषा कौशल बढ़ता ह", "समझ स सार निकलता ह", "अनुभव जीवन की सबसे बड़ी पढ़ाई ह"] },
            { no: 3, title: "खेल-कूद", topics: ["खेल", "शारीरिक गतिविधि"], concepts: ["खेल शरीर और मन को तंदुरस्त रखते हैं", "खेल में सहयोग और नैतिकता सिखती ह", "नियमित व्यायाम सेहत के लिए अहम ह", "खेल कौशल और रणनीति की आवश्यकता ह", "खेल में मज़ा और सिकहन दोनों होते हैं"] },
            { no: 4, title: "पशु-पंछी", topics: ["जानवर", "पंछी", "उनके गुण"], concepts: ["पशु-पंछी प्रकृति का हिस्सा हैं", "हर पशु की विशेषता अलग होती ह", "पशु-पंछी की संरक्षण करनी चाहिए", "पशु-पंछी स मानव को उपयोग मिलते हैं", "प्रकृति और जीवन आपस में जुड़े हैं"] },
            { no: 5, title: "खान-पान", topics: ["भोजन", "स्वस्थ आहार"], concepts: ["भोजन ऊर्जा का स्रोत ह", "संतुलित आहार स्वस्थता देता ह", "समय पर खाना सेहत के लिए अहम ह", "पानी शरीर के लिए आवश्यक ह", "भोजन बर्बाद न करना चाहिए"] },
            { no: 6, title: "मौसम", topics: ["मौसम", "ऋतुएँ"], concepts: ["मौसम बदलते रहते हैं", "हर ऋतु की खूबी अलग होती ह", "मौसम कृषि और जीवन पर प्रभाव डालता ह", "प्रकृति की सुन्दरता मौसम स दिखती ह", "मौसम के अनुरूप जीवन चलता ह"] },
            { no: 7, title: "यातायात", topics: ["विभिन्न वाहन", "सड़क सुरक्षा"], concepts: ["यातायात स्थानों को जोड़ती ह", "विभिन्न वाहन अलग-अलग आवश्यकताओँ को पूरा करते हैं", "सड़क सुरक्षा जान बचाती ह", "नियमों का पालन करना चाहिए", "सार्वजनिक यातायात पर्यटन कम करती ह"] }
        ],
        grammarTopics: ["संज्ञा", "सर्वनाम", "क्रिया", "विशेषण", "सामान्य और विशेष", "लिंग", "वचन", "समसामयिकी"]
    },
    evs3: {
        title: "EVS", icon: "🌱", board: "NCERT",
        textbook: "Vasanta (Class 3)",
        chapters: [
            { no: 1, title: "Family and Friends", topics: ["Family relationships", "Joint family", "Family changes"], concepts: ["Family is the primary social unit", "Relationships define roles and responsibilities", "Joint families have multiple generations", "Families change over time", "Love and cooperation bind families"] },
            { no: 2, title: "Food We Eat", topics: ["Food from plants and animals", "Regional food", "Food waste"], concepts: ["Food provides energy and nutrients", "Different regions have different cuisines", "Food comes from plants and animals", "Wasting food is wrong", "Balanced diet ensures health"] },
            { no: 3, title: "Shelter", topics: ["Types of houses", "Materials used", "Furniture"], concepts: ["Shelter protects from weather and danger", "Houses are made of different materials", "Furniture makes homes comfortable", "Clean homes prevent disease", "Homes reflect culture and climate"] },
            { no: 4, title: "Water", topics: ["Sources of water", "Water cycle (basic)", "Saving water"], concepts: ["Water is essential for all living things", "Water comes from rivers, wells, rain", "Water cycle circulates water on Earth", "We must save water", "Clean water prevents disease"] },
            { no: 5, title: "Plants", topics: ["Parts of plants", "Uses of plants", "Growing plants"], concepts: ["Plants have roots, stem, leaves, flowers", "Plants give us oxygen, food, and shelter", "Plants need water, sunlight, and soil", "Growing plants teaches responsibility", "We must protect plants"] },
            { no: 6, title: "Animals", topics: ["Domestic and wild", "Animal care", "Endangered animals"], concepts: ["Domestic animals live with humans", "Wild animals live in natural habitats", "Animals need food, water, and shelter", "Endangered animals need protection", "We should treat animals kindly"] },
            { no: 7, title: "Transport and Communication", topics: ["Modes of transport", "Communication methods", "Mail and telephone"], concepts: ["Transport connects places", "Communication shares information", "Technology has improved transport and communication", "Different modes serve different needs", "Communication builds relationships"] },
            { no: 8, title: "Work We Do", topics: ["Different professions", "Community helpers", "Respecting work"], concepts: ["Different jobs serve society", "Community helpers make life easier", "All work is important and respectable", "Hard work leads to success", "Cooperation builds community"] }
        ]
    },
    science3: {
        title: "Science", icon: "🔬", board: "NCERT",
        textbook: "Science (Class 3)",
        chapters: [
            { no: 1, title: "Living and Non-Living", topics: ["Characteristics of living things", "Plants and animals", "Non-living things"], concepts: ["Living things grow, eat, and reproduce", "Plants and animals are living", "Non-living things do not grow or move", "Living things need air, water, and food", "Science studies the natural world"] },
            { no: 2, title: "The Human Body", topics: ["Body systems (basic)", "Five senses", "Health and hygiene"], concepts: ["The body has different systems", "Five senses help us perceive the world", "Health depends on diet and hygiene", "Exercise keeps the body strong", "Cleanliness prevents disease"] },
            { no: 3, title: "Food", topics: ["Sources of food", "Nutrients", "Balanced diet"], concepts: ["Food comes from plants and animals", "Nutrients keep us healthy", "Balanced diet includes all food groups", "Water is essential for life", "Healthy eating prevents disease"] },
            { no: 4, title: "Plants", topics: ["Parts of plants", "Plant growth", "Uses of plants"], concepts: ["Plants have roots, stem, leaves, flowers", "Plants need water, sunlight, and soil", "Plants produce oxygen and food", "Trees provide shade and fruit", "We must protect plants"] },
            { no: 5, title: "Animals", topics: ["Classification of animals", "Habitat", "Food chain (basic)"], concepts: ["Animals are classified by characteristics", "Habitat is where animals live", "Animals eat plants or other animals", "Food chain shows energy flow", "Animals are part of the ecosystem"] },
            { no: 6, title: "Water", topics: ["States of water", "Water cycle", "Water conservation"], concepts: ["Water exists in three states", "Water cycle circulates water on Earth", "Water is essential for life", "We must conserve water", "Clean water prevents disease"] },
            { no: 7, title: "Weather and Seasons", topics: ["Weather elements", "Seasons", "Clothing and weather"], concepts: ["Weather changes daily", "Seasons follow a cycle", "Clothing depends on weather", "Weather affects daily life", "Climate is long-term weather pattern"] },
            { no: 8, title: "Materials", topics: ["Types of materials", "Properties", "Uses of materials"], concepts: ["Materials have different properties", "Materials are used for different purposes", "Hardness, transparency, and texture vary", "Materials come from nature or are made", "Choosing materials depends on use"] }
        ]
    },

    // ==================== CLASS 4 ====================
    math4: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Mathematics (Class 4)",
        chapters: [
            { no: 1, title: "Numbers Up to 99999", topics: ["Place value (ten thousands)", "Reading and writing large numbers", "Comparing numbers", "Expanded form"], concepts: ["Five-digit numbers have ten thousands place", "Place value determines digit worth", "Comparing starts from highest place value", "Expanded form breaks down numbers", "Large numbers are used in real life"] },
            { no: 2, title: "Addition and Subtraction", topics: ["4 and 5 digit addition", "Subtraction with borrowing", "Word problems", "Estimation"], concepts: ["Addition combines quantities", "Subtraction finds the difference", "Borrowing is needed when digit is smaller", "Estimation gives approximate answers", "Word problems apply math to real life"] },
            { no: 3, title: "Multiplication", topics: ["Tables 2-20", "Multiplying 3 and 4 digit numbers", "Word problems", "Properties of multiplication"], concepts: ["Multiplication is repeated addition", "Tables speed up calculation", "Properties: commutative, associative, distributive", "Multiplying by 10, 100 adds zeros", "Word problems apply multiplication"] },
            { no: 4, title: "Division", topics: ["Division of large numbers", "Division with remainder", "Word problems", "Relationship between multiplication and division"], concepts: ["Division is sharing equally", "Remainder is what is left over", "Division is the inverse of multiplication", "Dividend = divisor × quotient + remainder", "Word problems apply division"] },
            { no: 5, title: "Fractions", topics: ["Introduction to fractions", "Types of fractions", "Equivalent fractions", "Adding and subtracting fractions"], concepts: ["A fraction represents a part of a whole", "Numerator is the top, denominator is the bottom", "Equivalent fractions represent the same value", "Like fractions have the same denominator", "Fractions are used in daily life"] },
            { no: 6, title: "Decimals", topics: ["Introduction to decimals", "Reading and writing decimals", "Converting fractions to decimals"], concepts: ["Decimals are another way to write fractions", "Decimal point separates whole and part", "Tenths and hundredths are decimal places", "Decimals are used in money and measurement", "Converting fractions to decimals uses division"] },
            { no: 7, title: "Money", topics: ["Adding and subtracting money", "Bills and invoices", "Budgeting"], concepts: ["Money facilitates transactions", "Bills record purchases", "Adding money gives total cost", "Budgeting teaches financial planning", "Saving money is important"] },
            { no: 8, title: "Measurement", topics: ["Length, weight, capacity conversions", "Perimeter of shapes", "Area (basic)"], concepts: ["Standard units ensure accurate measurement", "Perimeter is the distance around a shape", "Area is the space inside a shape", "Converting units requires multiplication/division", "Measurement is used in construction and daily life"] },
            { no: 9, title: "Time", topics: ["24-hour clock", "Duration", "Calendar calculations"], concepts: ["24-hour clock runs from 00:00 to 23:59", "Duration is the time between two events", "Calendar tracks dates and events", "Time zones exist for different regions", "Time management is important"] },
            { no: 10, title: "Data Handling", topics: ["Pictographs", "Bar graphs", "Reading and interpreting data"], concepts: ["Data is organized information", "Graphs represent data visually", "Bar graphs compare quantities", "Reading charts reveals patterns", "Data analysis supports decision-making"] }
        ]
    },
    english4: {
        title: "English", icon: "🔤", board: "NCERT",
        textbook: "Marigold (Class 4)",
        chapters: [
            { no: 1, title: "A Tale of Two Birds", topics: ["Reading story", "Moral of the story", "Vocabulary", "Comprehension"], concepts: ["Stories teach moral lessons", "Character determines behavior", "Vocabulary enhances understanding", "Comprehension checks reading ability", "Folktales entertain and educate"] },
            { no: 2, title: "The Story of Amrita", topics: ["Environmental story", "Reading", "Discussion"], concepts: ["Environment needs protection", "Stories convey values", "Reading builds knowledge", "Discussion deepens understanding", "Conservation is everyone's responsibility"] },
            { no: 3, title: "An Indian-American Woman in Space", topics: ["Kalpana Chawla", "Biography", "Reading passage"], concepts: ["Biographies inspire and educate", "Kalpana Chawla broke barriers", "Dreams can be achieved with hard work", "Reading builds knowledge", "Women contribute to science"] },
            { no: 4, title: "The Day I Saved Dad", topics: ["Story reading", "New words", "Comprehension"], concepts: ["Courage helps in difficult situations", "Stories teach problem-solving", "Vocabulary aids comprehension", "Family bonds are important", "Quick thinking saves lives"] },
            { no: 5, title: "Home", topics: ["Poem reading", "Understanding poetry", "Vocabulary"], concepts: ["Poetry expresses emotions", "Home is a place of comfort", "Imagery creates mental pictures", "Rhyme and rhythm make poems musical", "Reading poetry improves language skills"] },
            { no: 6, title: "The Story of Rohit", topics: ["Story", "Reading and writing", "Character analysis"], concepts: ["Characters drive a story", "Reading builds literacy", "Writing expresses thoughts", "Character analysis develops critical thinking", "Stories reflect real life"] },
            { no: 7, title: "The Big Bell", topics: ["Story reading", "Vocabulary building", "Comprehension"], concepts: ["Sound travels through vibrations", "Stories convey messages", "Vocabulary enhances expression", "Comprehension ensures understanding", "Reading improves language skills"] },
            { no: 8, title: "Our First School", topics: ["Family and learning", "Reading passage"], concepts: ["Family is the first learning environment", "Parents are first teachers", "Reading develops literacy", "Learning happens everywhere", "Education shapes the future"] }
        ],
        grammarTopics: ["Nouns - types", "Pronouns - types", "Verbs - tenses (present, past, future)", "Adjectives - degrees", "Adverbs", "Articles", "Prepositions", "Conjunctions", "Interjections", "Voice (active/passive)", "Direct/Indirect speech"]
    },
    hindi4: {
        title: "Hindi", icon: "📖", board: "NCERT",
        textbook: "Vasanta Bhag 1 (Class 4)",
        chapters: [
            { no: 1, title: "चिड़िया का डेरा", topics: ["कहानी", "पठन", "रचन"], concepts: ["कहानियाँ नैतिक संदेश देती हैं", "पठन स ज्ञान वृद्धि होती ह", "रचन स अभिव्यक्ति होती ह", "पक्षी प्रकृति का हिस्सा हैं", "साहित्य स मानवीय मूल्य सिक्हते हैं"] },
            { no: 2, title: "अकबर और बीरबल", topics: ["कहानी", "समझ", "लखन"], concepts: ["अकबर न्यायी शासक थे", "बीरबल चतुर और विद्वान थे", "कहानियाँ समस्या सामान हल सिक्हाती हैं", "पठन स ज्ञान वृद्धि होती ह", "बुद्धि स कठिन समस्याएँ हल होती हैं"] },
            { no: 3, title: "मेरा परिवार", topics: ["परिवार", "संबंध", "रचन"], concepts: ["परिवार सार्वजनिक संपर्क ह", "संबंध प्यार और समर्पण स बनते ह", "रचन स अभिव्यक्ति होती ह", "परिवार में सहयोग ज़रूरी ह", "सभी सदस्य एक-दूसरे की मदद करते हैं"] },
            { no: 4, title: "पशु-पंछी", topics: ["जानवर", "पंछी", "गुण"], concepts: ["पशु-पंछी प्रकृति का हिस्सा हैं", "हर पशु की विशेषता अलग होती ह", "पशु-पंछी की संरक्षण करनी चाहिए", "पशु-पंछी स मानव को उपयोग मिलते हैं", "प्रकृति और जीवन आपस में जुड़े हैं"] },
            { no: 5, title: "खेल-कूद", topics: ["खेल", "ओलंपिक", "भारतीय खेल"], concepts: ["खेल शरीर और मन को तंदुरस्त रखते हैं", "खेल में सहयोग और नैतिकता सिक्हती ह", "ओलंपिक विश्व का बड़ा खेल है", "भारतीय खेल अलग-अलग हैं", "नियमित व्यायाम सेहत के लिए अहम ह"] },
            { no: 6, title: "विज्ञान", topics: ["विज्ञान की खोजें", "आविष्कार"], concepts: ["विज्ञान जीवन को आसान बनाता ह", "आविष्कार सुविधा देते हैं", "खोजें ज्ञान वृद्धि करती हैं", "विज्ञान का उपयोग सभी क्षेत्रों में होता ह", "नवीनता स विकास होता ह"] },
            { no: 7, title: "संस्कृति", topics: ["भारतीय संस्कृति", "त्योहार"], concepts: ["भारतीय संस्कृति समृद्ध है", "त्योहार आनंद और एकता लाते हैं", "संस्कृति परंपरा को जीवित रखती ह", "सभी धर्म और समुदाय एक हैं", "संस्कृति की रक्षा करनी चाहिए"] }
        ],
        grammarTopics: ["संज्ञा", "सर्वनाम", "क्रिया", "विशेषण", "समसामयिकी", "लिंग", "वचन", "साधन"]
    },
    evs4: {
        title: "EVS", icon: "🌱", board: "NCERT",
        textbook: "Vasanta (Class 4)",
        chapters: [
            { no: 1, title: "Going to School", topics: ["Types of schools", "School life", "Importance of education"], concepts: ["Schools provide formal education", "Education empowers individuals", "Different schools have different facilities", "Teachers guide students", "Education leads to a better future"] },
            { no: 2, title: "Food and Health", topics: ["Balanced diet", "Food hygiene", "Diseases"], concepts: ["Balanced diet includes all nutrients", "Food hygiene prevents disease", "Diseases can be prevented", "Health is wealth", "Clean food and water are essential"] },
            { no: 3, title: "Water", topics: ["Water sources", "Water purification", "Water conservation"], concepts: ["Water is essential for life", "Water comes from various sources", "Water must be purified before use", "We must conserve water", "Water scarcity is a global issue"] },
            { no: 4, title: "Shelter", topics: ["Types of houses", "Building materials", "Home safety"], concepts: ["Houses protect from weather and danger", "Building materials vary by region", "Home safety prevents accidents", "Clean homes prevent disease", "Homes reflect culture and climate"] },
            { no: 5, title: "Travel", topics: ["Modes of transport", "Road safety", "Maps and directions"], concepts: ["Transport connects places", "Road safety rules prevent accidents", "Maps help navigate", "Different transport serves different needs", "Travel broadens horizons"] },
            { no: 6, title: "Plants and Animals", topics: ["Plant diversity", "Animal habitats", "Ecosystem (basic)"], concepts: ["Plants and animals are part of the ecosystem", "Habitat is where organisms live", "Biodiversity is important", "We must protect plants and animals", "Ecosystems are interconnected"] },
            { no: 7, title: "Our Country", topics: ["States of India", "Flags and symbols", "National festivals"], concepts: ["India is a diverse country", "States have their own identity", "National symbols unite us", "Festivals celebrate culture", "Patriotism is love for one's country"] },
            { no: 8, title: "Community", topics: ["Community helpers", "Local government", "Citizenship"], concepts: ["Community helpers serve society", "Local government manages communities", "Citizenship involves rights and duties", "Cooperation builds community", "Respecting others is important"] }
        ]
    },
    science4: {
        title: "Science", icon: "🔬", board: "NCERT",
        textbook: "Science (Class 4)",
        chapters: [
            { no: 1, title: "Living Things and Environment", topics: ["Characteristics of living things", "Habitat", "Ecosystem basics"], concepts: ["Living things grow, eat, and reproduce", "Habitat is where organisms live", "Ecosystem includes living and non-living", "Organisms depend on each other", "Environment affects all life"] },
            { no: 2, title: "Human Body and Health", topics: ["Body systems", "Nutrition", "Diseases and prevention"], concepts: ["Body has different systems", "Nutrition keeps us healthy", "Diseases can be prevented", "Exercise and rest are important", "Hygiene prevents disease"] },
            { no: 3, title: "Food", topics: ["Sources of food", "Nutrients", "Food preservation"], concepts: ["Food comes from plants and animals", "Nutrients keep us healthy", "Food preservation prevents spoilage", "Balanced diet ensures health", "Food waste should be avoided"] },
            { no: 4, title: "Plants", topics: ["Plant parts and functions", "Photosynthesis (basic)", "Plant reproduction"], concepts: ["Plants have roots, stem, leaves, flowers", "Photosynthesis makes food", "Plants reproduce through seeds", "Plants need water, sunlight, and soil", "Plants are essential for life"] },
            { no: 5, title: "Animals", topics: ["Animal classification", "Life cycle", "Adaptation"], concepts: ["Animals are classified by characteristics", "Life cycle shows growth stages", "Adaptation helps survival", "Animals have different habitats", "Biodiversity is important"] },
            { no: 6, title: "Water and Air", topics: ["Properties of water and air", "Water cycle", "Air pollution"], concepts: ["Water exists in three states", "Air is a mixture of gases", "Water cycle circulates water", "Pollution harms the environment", "We must conserve water and air"] },
            { no: 7, title: "Matter and Materials", topics: ["States of matter", "Properties of materials", "Changes in matter"], concepts: ["Matter exists in three states", "Materials have different properties", "Changes can be physical or chemical", "Matter is made of particles", "Properties determine use"] },
            { no: 8, title: "Force and Motion", topics: ["Types of force", "Push and pull", "Simple machines"], concepts: ["Force causes motion", "Push and pull are types of force", "Simple machines make work easier", "Friction opposes motion", "Force and motion are related"] }
        ]
    },

    // ==================== CLASS 5 ====================
    math5: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Mathematics (Class 5)",
        chapters: [
            { no: 1, title: "Numbers", topics: ["Numbers up to 9999999", "Place value", "Roman numerals", "Estimation and rounding"], concepts: ["Large numbers have multiple place values", "Place value determines digit worth", "Roman numerals use letters for numbers", "Estimation gives approximate answers", "Rounding simplifies numbers"] },
            { no: 2, title: "Operations on Whole Numbers", topics: ["Addition, subtraction, multiplication, division", "Word problems", "Properties of operations"], concepts: ["Four operations work with whole numbers", "Properties: commutative, associative, distributive", "Word problems apply operations", "Order of operations matters", "Operations are interconnected"] },
            { no: 3, title: "Fractions", topics: ["Types of fractions", "Equivalent fractions", "Comparing fractions", "Operations on fractions"], concepts: ["Fractions represent parts of a whole", "Equivalent fractions have the same value", "Comparing uses common denominators", "Operations on fractions follow rules", "Fractions are used in daily life"] },
            { no: 4, title: "Decimals", topics: ["Decimal notation", "Converting fractions to decimals", "Operations on decimals"], concepts: ["Decimals are another way to write fractions", "Decimal point separates whole and part", "Operations on decimals follow place value", "Converting uses division", "Decimals are used in money and measurement"] },
            { no: 5, title: "Algebra", topics: ["Introduction to variables", "Simple expressions", "Patterns and sequences"], concepts: ["Variables represent unknown values", "Expressions combine numbers and variables", "Patterns follow a rule", "Algebra generalizes arithmetic", "Patterns appear in nature and math"] },
            { no: 6, title: "Ratio and Proportion", topics: ["Understanding ratio", "Proportion", "Unitary method"], concepts: ["Ratio compares two quantities", "Proportion states two ratios are equal", "Unitary method finds value of one unit", "Ratios are used in recipes and maps", "Proportion helps solve problems"] },
            { no: 7, title: "Percentage", topics: ["Introduction to percentage", "Converting fractions to percentage", "Word problems"], concepts: ["Percentage means per hundred", "Converting uses multiplication by 100", "Percentages compare parts to whole", "Percentages are used in discounts and interest", "Word problems apply percentages"] },
            { no: 8, title: "Geometry", topics: ["Lines, angles, shapes", "Perimeter and area", "Symmetry", "3D shapes"], concepts: ["Lines and angles form shapes", "Perimeter is the distance around", "Area is the space inside", "Symmetry means matching halves", "3D shapes have faces, edges, vertices"] },
            { no: 9, title: "Measurement", topics: ["Length, mass, capacity", "Time and money", "Unit conversions"], concepts: ["Standard units ensure accuracy", "Converting units requires multiplication/division", "Measurement is used in daily life", "Time and money are measured differently", "Tools measure different quantities"] },
            { no: 10, title: "Data Handling", topics: ["Collection of data", "Pictographs, bar graphs", "Interpretation"], concepts: ["Data is organized information", "Graphs represent data visually", "Interpretation reveals patterns", "Data supports decision-making", "Statistics studies data"] }
        ]
    },
    english5: {
        title: "English", icon: "🔤", board: "NCERT",
        textbook: "Marigold (Class 5)",
        chapters: [
            { no: 1, title: "The Magic of Mirrors", topics: ["Reading story", "Vocabulary", "Comprehension"], concepts: ["Mirrors reflect light", "Stories teach lessons", "Vocabulary enhances understanding", "Comprehension checks reading ability", "Science and stories connect"] },
            { no: 2, title: "A Shadow", topics: ["Poem reading", "Understanding poetry", "Vocabulary"], concepts: ["Shadows are formed by blocking light", "Poetry expresses emotions", "Imagery creates mental pictures", "Rhyme and rhythm make poems musical", "Reading poetry improves language skills"] },
            { no: 3, title: "A Child's Garden", topics: ["Poem", "Imagery", "Appreciation"], concepts: ["Gardens represent nature and beauty", "Poetry uses imagery", "Appreciation develops aesthetic sense", "Reading improves language skills", "Nature inspires creativity"] },
            { no: 4, title: "The Little Crayfish", topics: ["Story reading", "Moral", "Comprehension"], concepts: ["Stories teach moral lessons", "Crayfish are aquatic animals", "Vocabulary aids comprehension", "Moral lessons guide behavior", "Reading builds knowledge"] },
            { no: 5, title: "A Game of Catch", topics: ["Story", "Character analysis", "Discussion"], concepts: ["Stories reflect real life", "Character analysis develops critical thinking", "Discussion deepens understanding", "Games teach teamwork", "Reading builds literacy"] },
            { no: 6, title: "The Little Big Man", topics: ["Story reading", "New words", "Retelling"], concepts: ["Stories entertain and educate", "Retelling improves memory", "Vocabulary enhances expression", "Reading builds knowledge", "Imagination enriches stories"] },
            { no: 7, title: "Bholu the Bear", topics: ["Story", "Animal care", "Reading"], concepts: ["Animals deserve care and respect", "Stories convey values", "Reading builds literacy", "Vocabulary aids comprehension", "Nature and animals are connected"] },
            { no: 8, title: "The Magic Pot", topics: ["Folktale", "Reading and understanding"], concepts: ["Folktales are traditional stories", "Magic represents imagination", "Reading builds knowledge", "Stories convey moral lessons", "Culture is preserved through stories"] }
        ],
        grammarTopics: ["Nouns - all types", "Pronouns - all types", "Verbs - all tenses", "Adjectives and adverbs", "Articles", "Prepositions", "Conjunctions", "Interjections", "Active and Passive voice", "Direct and Indirect speech", "Punctuation and capitalization"]
    },
    hindi5: {
        title: "Hindi", icon: "📖", board: "NCERT",
        textbook: "Vasanta Bhag 1 (Class 5)",
        chapters: [
            { no: 1, title: "चिड़िया का डेरा", topics: ["कहानी", "पठन", "रचन"], concepts: ["कहानियाँ नैतिक संदेश देती हैं", "पठन स ज्ञान वृद्धि होती ह", "रचन स अभिव्यक्ति होती ह", "पक्षी प्रकृति का हिस्सा हैं", "साहित्य स मानवीय मूल्य सिक्हते हैं"] },
            { no: 2, title: "मेरा परिवार", topics: ["परिवार", "संबंध", "रचन"], concepts: ["परिवार सार्वजनिक संपर्क ह", "संबंध प्यार और समर्पण स बनते ह", "रचन स अभिव्यक्ति होती ह", "परिवार में सहयोग ज़रूरी ह", "सभी सदस्य एक-दूसरे की मदद करते हैं"] },
            { no: 3, title: "पशु-पंछी", topics: ["जानवर", "पंछी", "गुण"], concepts: ["पशु-पंछी प्रकृति का हिस्सा हैं", "हर पशु की विशेषता अलग होती ह", "पशु-पंछी की संरक्षण करनी चाहिए", "पशु-पंछी स मानव को उपयोग मिलते हैं", "प्रकृति और जीवन आपस में जुड़े हैं"] },
            { no: 4, title: "खेल-कूद", topics: ["खेल", "ओलंपिक"], concepts: ["खेल शरीर और मन को तंदुरस्त रखते हैं", "खेल में सहयोग और नैतिकता सिक्हती ह", "ओलंपिक विश्व का बड़ा खेल है", "नियमित व्यायाम सेहत के लिए अहम ह", "खेल कौशल और रणनीति की आवश्यकता ह"] },
            { no: 5, title: "विज्ञान", topics: ["विज्ञान की खोजें"], concepts: ["विज्ञान जीवन को आसान बनाता ह", "आविष्कार सुविधा देते हैं", "खोजें ज्ञान वृद्धि करती हैं", "विज्ञान का उपयोग सभी क्षेत्रों में होता ह", "नवीनता स विकास होता ह"] },
            { no: 6, title: "संस्कृति", topics: ["भारतीय संस्कृति"], concepts: ["भारतीय संस्कृति समृद्ध है", "संस्कृति परंपरा को जीवित रखती ह", "सभी धर्म और समुदाय एक हैं", "संस्कृति की रक्षा करनी चाहिए", "सांस्कृतिक विविधता भारत की पहचान ह"] },
            { no: 7, title: "प्रकृति", topics: ["प्रकृति", "पर्यावरण"], concepts: ["प्रकृति जीवन का स्रोत है", "पर्यावरण की संरक्षण ज़रूरी ह", "प्रदूषण प्रकृति को नुकसान पहुँचाता ह", "पेड़ लगाने स पर्यावरण सुधरता ह", "प्रकृति और मानव आपस में जुड़े हैं"] }
        ],
        grammarTopics: ["संज्ञा", "सर्वनाम", "क्रिया", "विशेषण", "समसामयिकी", "लिंग", "वचन", "साधन"]
    },
    evs5: {
        title: "EVS", icon: "🌱", board: "NCERT",
        textbook: "Vasanta (Class 5)",
        chapters: [
            { no: 1, title: "Super Senses", topics: ["Animal senses", "How animals perceive the world", "Human senses"], concepts: ["Animals have different senses", "Senses help perceive the environment", "Human senses are five", "Some animals have superior senses", "Senses are essential for survival"] },
            { no: 2, title: "All About Animals", topics: ["Animal classification", "Diet habits", "Animal care"], concepts: ["Animals are classified by characteristics", "Animals have different diet habits", "Animal care is important", "Biodiversity is valuable", "We must protect animals"] },
            { no: 3, title: "From Tasting to Digestion", topics: ["Taste and smell", "Digestive system", "Healthy eating"], concepts: ["Taste and smell are senses", "Digestion breaks down food", "Healthy eating ensures good health", "The digestive system has many parts", "Nutrition is essential for growth"] },
            { no: 4, title: "Mangoes Round the Year", topics: ["Food preservation", "Seasonal food", "Food spoilage"], concepts: ["Food preservation prevents spoilage", "Seasonal food is fresh and healthy", "Different methods preserve food", "Food waste should be avoided", "Traditional methods preserve food"] },
            { no: 5, title: "Seeds and Water", topics: ["Seed dispersal", "Water transport in plants", "Germination"], concepts: ["Seeds disperse in different ways", "Water is transported in plants", "Germination is seed growth", "Plants need water and sunlight", "Seeds grow into new plants"] },
            { no: 6, title: "Every Drop Counts", topics: ["Water sources", "Water conservation", "Rainwater harvesting"], concepts: ["Water is essential for life", "We must conserve water", "Rainwater harvesting collects rain", "Water scarcity is a global issue", "Clean water prevents disease"] },
            { no: 7, title: "Experiments with Water", topics: ["Floating and sinking", "Dissolving", "Water properties"], concepts: ["Objects float or sink based on density", "Some substances dissolve in water", "Water has unique properties", "Experiments reveal scientific principles", "Observation is key to learning"] },
            { no: 8, title: "Oceans", topics: ["Ocean life", "Ocean resources", "Marine conservation"], concepts: ["Oceans cover most of Earth", "Oceans have diverse life", "Oceans provide resources", "Marine conservation is important", "Oceans affect climate"] }
        ]
    },
    science5: {
        title: "Science", icon: "🔬", board: "NCERT",
        textbook: "Science (Class 5)",
        chapters: [
            { no: 1, title: "Food and Nutrition", topics: ["Nutrients", "Balanced diet", "Deficiency diseases"], concepts: ["Nutrients keep us healthy", "Balanced diet includes all food groups", "Deficiency diseases occur from lack of nutrients", "Food provides energy", "Healthy eating prevents disease"] },
            { no: 2, title: "Human Body and Health", topics: ["Digestive system", "Respiratory system", "Circulatory system", "Health and hygiene"], concepts: ["Body has different systems", "Each system performs a function", "Health depends on diet and hygiene", "Exercise keeps the body strong", "Cleanliness prevents disease"] },
            { no: 3, title: "Plants", topics: ["Plant reproduction", "Photosynthesis", "Plant adaptations"], concepts: ["Plants reproduce through seeds", "Photosynthesis makes food", "Plants adapt to their environment", "Plants need water, sunlight, and soil", "Plants are essential for life"] },
            { no: 4, title: "Animals", topics: ["Animal classification", "Life cycles", "Adaptation", "Endangered species"], concepts: ["Animals are classified by characteristics", "Life cycles show growth stages", "Adaptation helps survival", "Endangered species need protection", "Biodiversity is important"] },
            { no: 5, title: "Water", topics: ["Water cycle", "States of water", "Water conservation", "Water pollution"], concepts: ["Water exists in three states", "Water cycle circulates water", "We must conserve water", "Pollution harms water sources", "Clean water is essential for life"] },
            { no: 6, title: "Air and Atmosphere", topics: ["Composition of air", "Air pollution", "Importance of air"], concepts: ["Air is a mixture of gases", "Oxygen is essential for life", "Air pollution harms health", "Atmosphere protects Earth", "We must reduce pollution"] },
            { no: 7, title: "Matter and Materials", topics: ["States of matter", "Mixtures and solutions", "Separation techniques"], concepts: ["Matter exists in three states", "Mixtures combine substances", "Solutions are homogeneous mixtures", "Separation techniques isolate components", "Properties determine use"] },
            { no: 8, title: "Force, Energy and Motion", topics: ["Types of force", "Energy forms", "Simple machines", "Speed and motion"], concepts: ["Force causes motion", "Energy has different forms", "Simple machines make work easier", "Speed measures how fast something moves", "Force and energy are related"] }
        ]
    },

    // ==================== CLASS 6 ====================
    math6: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Mathematics (Class 6)",
        chapters: [
            { no: 1, title: "Knowing Our Numbers", topics: ["Large numbers", "Place value", "Estimation", "BODMAS", "Roman numerals"], concepts: ["Numbers help count and measure", "Place value determines digit worth", "Estimation gives approximate values", "BODMAS defines order of operations", "Roman numerals use letters for numbers"] },
            { no: 2, title: "Whole Numbers", topics: ["Natural and whole numbers", "Properties", "Patterns"], concepts: ["Natural numbers start from 1", "Whole numbers include 0", "Properties: commutative, associative, distributive", "Patterns follow rules", "Number lines show order"] },
            { no: 3, title: "Playing with Numbers", topics: ["Factors and multiples", "Prime and composite", "Divisibility rules", "LCM and HCF"], concepts: ["Factors divide a number exactly", "Multiples are products of a number", "Prime numbers have only 2 factors", "LCM is the least common multiple", "HCF is the highest common factor"] },
            { no: 4, title: "Basic Geometrical Ideas", topics: ["Point, line, ray, segment", "Angles", "Triangles, quadrilaterals, circles"], concepts: ["A point has no dimension", "A line extends infinitely", "An angle is formed by two rays", "Shapes are classified by sides and angles", "Geometry studies shapes and space"] },
            { no: 5, title: "Understanding Elementary Shapes", topics: ["Measuring angles", "Types of triangles", "Polygons", "3D shapes"], concepts: ["Angles are measured in degrees", "Triangles have 3 sides", "Polygons have many sides", "3D shapes have faces, edges, vertices", "Shapes are classified by properties"] },
            { no: 6, title: "Integers", topics: ["Positive and negative integers", "Number line", "Addition and subtraction of integers"], concepts: ["Integers include positive, negative, and zero", "Number line shows integer order", "Adding negatives moves left", "Subtracting a negative is adding", "Integers are used in real life"] },
            { no: 7, title: "Fractions", topics: ["Types of fractions", "Equivalent fractions", "Comparing fractions", "Operations on fractions"], concepts: ["Fractions represent parts of a whole", "Equivalent fractions have the same value", "Comparing uses common denominators", "Operations follow fraction rules", "Fractions are used in daily life"] },
            { no: 8, title: "Decimals", topics: ["Decimal notation", "Comparing decimals", "Operations on decimals"], concepts: ["Decimals are another way to write fractions", "Decimal point separates whole and part", "Comparing uses place value", "Operations follow decimal rules", "Decimals are used in money and measurement"] },
            { no: 9, title: "Data Handling", topics: ["Recording data", "Pictographs", "Bar graphs", "Interpretation"], concepts: ["Data is organized information", "Pictographs use pictures", "Bar graphs compare quantities", "Interpretation reveals patterns", "Data supports decision-making"] },
            { no: 10, title: "Mensuration", topics: ["Perimeter", "Area of rectangle and square"], concepts: ["Perimeter is the distance around a shape", "Area is the space inside a shape", "Formulas calculate perimeter and area", "Units measure length and area", "Mensuration applies to real objects"] },
            { no: 11, title: "Algebra", topics: ["Variables", "Expressions", "Equations", "Solving simple equations"], concepts: ["Variables represent unknown values", "Expressions combine numbers and variables", "Equations have an equal sign", "Solving finds the value of the variable", "Algebra generalizes arithmetic"] }
        ]
    },
    science6: {
        title: "Science", icon: "🔬", board: "NCERT",
        textbook: "Science (Class 6)",
        chapters: [
            { no: 1, title: "Food: Where Does It Come From?", topics: ["Sources of food", "Plant and animal products", "Ingredients"], concepts: ["Food comes from plants and animals", "Plants provide grains, fruits, vegetables", "Animals provide milk, eggs, meat", "Ingredients combine to make food", "Food is essential for life"] },
            { no: 2, title: "Components of Food", topics: ["Nutrients - carbohydrates, proteins, fats, vitamins, minerals", "Balanced diet", "Deficiency diseases"], concepts: ["Nutrients keep us healthy", "Balanced diet includes all nutrients", "Deficiency diseases occur from lack of nutrients", "Carbohydrates give energy", "Proteins build and repair tissues"] },
            { no: 3, title: "Fibre to Fabric", topics: ["Natural and synthetic fibres", "Spinning and weaving", "Cotton and wool"], concepts: ["Fibres are used to make fabric", "Natural fibres come from plants and animals", "Synthetic fibres are man-made", "Spinning converts fibre to yarn", "Weaving converts yarn to fabric"] },
            { no: 4, title: "Sorting Materials into Groups", topics: ["Properties of materials", "Classification", "Transparency, hardness, solubility"], concepts: ["Materials have different properties", "Classification groups similar materials", "Transparency lets light pass", "Hardness resists scratching", "Solubility is dissolving in a solvent"] },
            { no: 5, title: "Separation of Substances", topics: ["Methods of separation", "Handpicking, winnowing, filtration, evaporation"], concepts: ["Mixtures can be separated", "Different methods suit different mixtures", "Handpicking separates large particles", "Filtration separates solids from liquids", "Evaporation recovers dissolved solids"] },
            { no: 6, title: "Changes Around Us", topics: ["Reversible and irreversible changes", "Physical and chemical changes"], concepts: ["Changes occur in nature", "Reversible changes can be undone", "Irreversible changes cannot be undone", "Physical changes alter form only", "Chemical changes form new substances"] },
            { no: 7, title: "Getting to Know Plants", topics: ["Parts of plants", "Types of plants", "Photosynthesis, transpiration"], concepts: ["Plants have roots, stem, leaves, flowers", "Plants make food through photosynthesis", "Transpiration releases water vapor", "Plants are classified by size", "Plants are essential for life"] },
            { no: 8, title: "Body Movements", topics: ["Skeleton, bones, joints", "Movements in animals"], concepts: ["Skeleton supports the body", "Bones protect internal organs", "Joints allow movement", "Muscles pull bones to move", "Different animals move differently"] },
            { no: 9, title: "The Living Organisms and Their Surroundings", topics: ["Habitat, adaptation", "Characteristics of living things"], concepts: ["Habitat is where organisms live", "Adaptation helps survival", "Living things grow, eat, and reproduce", "Organisms depend on their environment", "Biodiversity is valuable"] },
            { no: 10, title: "Motion and Measurement of Distances", topics: ["Types of motion", "Units of measurement", "Measuring length"], concepts: ["Motion is change in position", "Types: linear, circular, periodic", "Standard units ensure accuracy", "Length is measured in meters", "Measurement is used in daily life"] },
            { no: 11, title: "Light, Shadows and Reflections", topics: ["Sources of light, opaque, transparent, translucent", "Formation of shadows, pinhole camera", "Reflection"], concepts: ["Light travels in straight lines", "Shadows form when light is blocked", "Opaque objects block light", "Transparent objects let light pass", "Reflection bounces light off surfaces"] },
            { no: 12, title: "Electricity and Circuits", topics: ["Electric cell, bulb, switch", "Circuit diagram, conductors and insulators"], concepts: ["Electricity flows in a circuit", "A cell provides electric energy", "Conductors allow current to flow", "Insulators block current", "Circuits power devices"] },
            { no: 13, title: "Fun with Magnets", topics: ["Types of magnets, magnetic and non-magnetic materials", "Properties of magnets, making a magnet", "Compass"], concepts: ["Magnets attract magnetic materials", "Magnets have north and south poles", "Like poles repel, unlike attract", "Compass uses a magnet to find direction", "Magnets have many uses"] },
            { no: 14, title: "Water", topics: ["Sources of water, water cycle", "States of water, evaporation, condensation", "Conservation of water"], concepts: ["Water exists in three states", "Water cycle circulates water", "Evaporation turns water to vapor", "Condensation forms clouds", "We must conserve water"] },
            { no: 15, title: "Air Around Us", topics: ["Composition of air, properties of air", "Importance of air, oxygen cycle", "Air pollution"], concepts: ["Air is a mixture of gases", "Oxygen is essential for respiration", "Air supports combustion", "Air pollution harms health", "We must reduce pollution"] }
        ]
    },
    social6: {
        title: "Social Science", icon: "🌍", board: "NCERT",
        textbook: "Our Past I / The Earth Our Habitat / Diksha (Class 6)",
        chapters: [
            { no: 1, title: "History - From the Beginning of Time", topics: ["Early humans, Stone Age", "Development of agriculture, first cities"], concepts: ["Humans evolved over millions of years", "Stone Age is divided into three periods", "Agriculture led to settled life", "First cities developed in river valleys", "History studies the past"] },
            { no: 2, title: "History - What, Where, How and When", topics: ["Sources of history, archaeology", "Reading the past"], concepts: ["History is studied through sources", "Archaeology studies ancient remains", "Written and oral sources exist", "Historians interpret evidence", "The past shapes the present"] },
            { no: 3, title: "Geography - The Earth in the Solar System", topics: ["Solar system, planets, moon, asteroid, meteoroid, galaxy"], concepts: ["Earth is part of the solar system", "The Sun is the center of the solar system", "Planets orbit the Sun", "The Moon orbits Earth", "Galaxies contain billions of stars"] },
            { no: 4, title: "Geography - Globe: Latitudes and Longitudes", topics: ["Globe, latitudes, longitudes, heat zones, time zones"], concepts: ["Globe is a model of Earth", "Latitudes measure distance from the equator", "Longitudes measure distance from the prime meridian", "Heat zones depend on latitude", "Time zones exist for different longitudes"] },
            { no: 5, title: "Geography - Major Domains of the Earth", topics: ["Lithosphere, atmosphere, hydrosphere, biosphere", "Continents, oceans"], concepts: ["Earth has four major domains", "Lithosphere is the solid part", "Atmosphere is the air layer", "Hydrosphere is the water layer", "Biosphere is where life exists"] },
            { no: 6, title: "Geography - Major Landforms", topics: ["Mountains, plateaus, plains, river, wind, glacier actions"], concepts: ["Landforms are shaped by natural forces", "Mountains are high landforms", "Plains are flat areas", "Rivers, wind, and glaciers erode land", "Landforms affect human life"] },
            { no: 7, title: "Geography - Our Country India", topics: ["India's location, states, physical divisions, rivers"], concepts: ["India is a large country", "India has 28 states and 8 UTs", "Physical divisions include mountains, plains, plateaus", "Rivers support agriculture and life", "India is diverse in culture and geography"] },
            { no: 8, title: "Geography - India: Climate, Vegetation and Wildlife", topics: ["Climate, seasons, natural vegetation, wildlife"], concepts: ["India has a monsoon climate", "Seasons are summer, winter, rainy", "Vegetation varies by climate", "Wildlife is diverse", "Conservation protects biodiversity"] },
            { no: 9, title: "Civics - What is Society", topics: ["Society and community, diversity, unity in diversity"], concepts: ["Society is a group of people", "Community shares common interests", "Diversity makes society rich", "Unity in diversity is India's strength", "Cooperation builds society"] },
            { no: 10, title: "Civics - The Constitution", topics: ["Constitution of India, fundamental rights, democratic values"], concepts: ["Constitution is the supreme law", "Fundamental rights protect citizens", "Democratic values guide governance", "Constitution ensures justice and equality", "Citizens have rights and duties"] }
        ]
    },
    english6: {
        title: "English", icon: "🔤", board: "NCERT",
        textbook: "Honeycomb (Class 6)",
        chapters: [
            { no: 1, title: "Who I Am", topics: ["Poem reading, self-identity, vocabulary"], concepts: ["Poetry expresses emotions", "Self-identity is knowing oneself", "Vocabulary enhances expression", "Reading improves language skills", "Identity shapes personality"] },
            { no: 2, title: "The Kite", topics: ["Story reading, vocabulary, comprehension"], concepts: ["Stories entertain and educate", "Kites are a form of play", "Vocabulary aids comprehension", "Comprehension checks understanding", "Reading builds literacy"] },
            { no: 3, title: "A Tale of Two Birds", topics: ["Story, moral, comprehension"], concepts: ["Stories teach moral lessons", "Character determines behavior", "Moral lessons guide conduct", "Reading builds knowledge", "Folktales preserve culture"] },
            { no: 4, title: "The Wonder called Sleep", topics: ["Sleep and dreams, reading passage, discussion"], concepts: ["Sleep is essential for health", "Dreams occur during sleep", "Reading builds knowledge", "Discussion deepens understanding", "Health depends on rest"] },
            { no: 5, title: "The Tiny Seed", topics: ["Story, life lesson, vocabulary"], concepts: ["Stories convey life lessons", "Seeds grow into plants", "Patience leads to growth", "Vocabulary enhances expression", "Nature inspires learning"] },
            { no: 6, title: "A Different Kind of School", topics: ["Story reading, character analysis, writing"], concepts: ["Schools have different approaches", "Character analysis develops critical thinking", "Writing expresses thoughts", "Education shapes the future", "Reading builds literacy"] },
            { no: 7, title: "A Shadow", topics: ["Poem, imagery, appreciation"], concepts: ["Shadows are formed by blocking light", "Poetry uses imagery", "Appreciation develops aesthetic sense", "Reading improves language skills", "Nature inspires creativity"] },
            { no: 8, title: "A Little Princess", topics: ["Story reading, new words, comprehension"], concepts: ["Stories entertain and educate", "Vocabulary aids comprehension", "Comprehension checks understanding", "Reading builds knowledge", "Character traits matter"] }
        ],
        grammarTopics: ["Nouns", "Pronouns", "Verbs and tenses", "Adjectives", "Adverbs", "Prepositions", "Conjunctions", "Articles", "Voice", "Speech", "Punctuation"]
    },
    hindi6: {
        title: "Hindi", icon: "📖", board: "NCERT",
        textbook: "Vasant Bhag 1 (Class 6)",
        chapters: [
            { no: 1, title: "जानपद", topics: ["गद्य, पठन, रचन"], concepts: ["जानपद संस्कृति का हिस्सा ह", "गद्य स संचार होता ह", "पठन स ज्ञान वृद्धि होती ह", "रचन स अभिव्यक्ति होती ह", "साहित्य स मानवीय मूल्य सिक्हते हैं"] },
            { no: 2, title: "बालगोबिन भगत", topics: ["कहानी, पठन, समझ"], concepts: ["कहानियाँ नैतिक संदेश देती हैं", "पात्र कहानी को आकर्षक बनाते हैं", "पठन स भाषा कौशल बढ़ता ह", "समझ स सार निकलता ह", "अनुभव जीवन की सबसे बड़ी पढ़ाई ह"] },
            { no: 3, title: "पोछतान", topics: ["कहानी, समसामयिकी"], concepts: ["कहानियाँ सामाजिक मुद्दों को उठाती हैं", "समसामयिकी स जगत जानकारी मिलती ह", "पठन स ज्ञान वृद्धि होती ह", "समझ स सार निकलता ह", "सामाजिक चेतना ज़रूरी ह"] },
            { no: 4, title: "पैर", topics: ["कहानी, व्यंग्य"], concepts: ["व्यंग्य स सामाजिक दुर्गतियाँ दिखाई जाती हैं", "कहानियाँ नैतिक संदेश देती हैं", "पठन स ज्ञान वृद्धि होती ह", "व्यंग्य स चेतना जगती ह", "सामाजिक सुधार ज़रूरी ह"] },
            { no: 5, title: "चिंखोली", topics: ["कहानी, पठन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "पठन स ज्ञान वृद्धि होती ह", "पात्र कहानी को आकर्षक बनाते हैं", "समझ स सार निकलता ह", "अनुभव जीवन की पढ़ाई ह"] },
            { no: 6, title: "सबसे पुरासच", topics: ["कहानी, समझ"], concepts: ["कहानियाँ सत्य को उजागर करती हैं", "समझ स सार निकलता ह", "पठन स ज्ञान वृद्धि होती ह", "अनुभव जीवन की सबसे बड़ी पढ़ाई ह", "सच हमेशा जीतता ह"] },
            { no: 7, title: "पतंग", topics: ["कहानी, रचन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "रचन स अभिव्यक्ति होती ह", "पतंग उड़ान की प्रतीक ह", "पठन स ज्ञान वृद्धि होती ह", "खेल और शिक्षा दोनों ज़रूरी हैं"] }
        ],
        grammarTopics: ["संज्ञा", "सर्वनाम", "क्रिया", "विशेषण", "सामान्य और विशेष", "लिंग", "वचन", "समसामयिकी"]
    },

    // ==================== CLASS 7 ====================
    math7: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Mathematics (Class 7)",
        chapters: [
            { no: 1, title: "Integers", topics: ["Positive and negative integers, addition, subtraction, multiplication, division", "Properties"], concepts: ["Integers include positive, negative, and zero", "Operations on integers follow rules", "Multiplying two negatives gives a positive", "Properties: commutative, associative, distributive", "Integers are used in real life"] },
            { no: 2, title: "Fractions and Decimals", topics: ["Operations on fractions and decimals, mixed fractions, word problems"], concepts: ["Fractions represent parts of a whole", "Decimals are another way to write fractions", "Operations follow specific rules", "Mixed fractions combine whole and fraction", "Word problems apply concepts"] },
            { no: 3, title: "Data Handling", topics: ["Arithmetic mean, range, bar graphs, probability basics"], concepts: ["Mean is the average of data", "Range is the difference between max and min", "Bar graphs compare quantities", "Probability measures likelihood", "Data analysis reveals patterns"] },
            { no: 4, title: "Simple Equations", topics: ["Forming equations, solving equations, applications"], concepts: ["Equations have an equal sign", "Solving finds the value of the variable", "Equations model real situations", "Balance method solves equations", "Algebra generalizes arithmetic"] },
            { no: 5, title: "Lines and Angles", topics: ["Types of angles, pairs of angles, parallel lines, transversal"], concepts: ["Angles are measured in degrees", "Complementary angles sum to 90°", "Supplementary angles sum to 180°", "Parallel lines never meet", "Transversal creates angle pairs"] },
            { no: 6, title: "The Triangle and its Properties", topics: ["Types of triangles, angle sum property, Pythagoras theorem, medians and altitudes"], concepts: ["Triangles have 3 sides and 3 angles", "Angle sum is always 180°", "Pythagoras theorem relates sides of right triangle", "Medians connect vertex to midpoint", "Altitudes are perpendicular to sides"] },
            { no: 7, title: "Congruence of Triangles", topics: ["Congruent figures, criteria for congruence, SSS, SAS, ASA, RHS"], concepts: ["Congruent figures are identical in shape and size", "SSS: three sides equal", "SAS: two sides and included angle equal", "ASA: two angles and included side equal", "RHS: right angle, hypotenuse, side"] },
            { no: 8, title: "Comparing Quantities", topics: ["Ratios and percentages, profit and loss, simple interest, tax"], concepts: ["Ratio compares two quantities", "Percentage means per hundred", "Profit = SP − CP", "Simple interest = P×R×T/100", "Tax is added to the price"] },
            { no: 9, title: "Rational Numbers", topics: ["Introduction to rational numbers, operations, comparison, number line"], concepts: ["Rational numbers can be written as p/q", "Operations follow fraction rules", "Comparison uses common denominators", "Number line shows rational numbers", "Rational numbers include integers and fractions"] },
            { no: 10, title: "Practical Geometry", topics: ["Constructing parallel lines, constructing triangles"], concepts: ["Geometry uses tools for construction", "Parallel lines are equidistant", "Triangles are constructed with given measurements", "Ruler and compass are used", "Accuracy is important in construction"] },
            { no: 11, title: "Perimeter and Area", topics: ["Perimeter of various shapes, area of rectangle, square, triangle, circle"], concepts: ["Perimeter is the distance around a shape", "Area is the space inside a shape", "Formulas calculate perimeter and area", "Circle area = πr²", "Units measure length and area"] },
            { no: 12, title: "Algebraic Expressions", topics: ["Terms, factors, coefficients, types of expressions, addition and subtraction"], concepts: ["Expressions combine numbers and variables", "Terms are separated by + or −", "Coefficients are numerical factors", "Like terms can be combined", "Algebra generalizes arithmetic"] },
            { no: 13, title: "Exponents and Powers", topics: ["Laws of exponents, powers of 10, standard form"], concepts: ["Exponents show repeated multiplication", "Laws: am × an = am+n", "Powers of 10 are used for large numbers", "Standard form writes very large/small numbers", "Exponents simplify calculations"] },
            { no: 14, title: "Symmetry", topics: ["Line symmetry, rotational symmetry, order of symmetry"], concepts: ["Line symmetry divides a shape into matching halves", "Rotational symmetry occurs when a shape looks the same after rotation", "Order is the number of times it matches", "Many natural objects have symmetry", "Symmetry is aesthetically pleasing"] },
            { no: 15, title: "Visualising Solid Shapes", topics: ["2D and 3D shapes, faces, edges, vertices, nets"], concepts: ["3D shapes have length, width, and height", "Faces, edges, and vertices define 3D shapes", "Nets are 2D patterns that fold into 3D", "Views show different perspectives", "Visualization helps understand shapes"] }
        ]
    },
    science7: {
        title: "Science", icon: "🔬", board: "NCERT",
        textbook: "Science (Class 7)",
        chapters: [
            { no: 1, title: "Nutrition in Plants", topics: ["Autotrophic and heterotrophic nutrition, photosynthesis, factors affecting, nutrients"], concepts: ["Plants make their own food (autotrophs)", "Photosynthesis uses sunlight, water, CO2", "Chlorophyll captures light energy", "Factors: light, water, temperature", "Plants are the base of food chains"] },
            { no: 2, title: "Nutrition in Animals", topics: ["Modes of nutrition, feeding in amoeba, digestive system in humans, digestion in ruminants"], concepts: ["Animals are heterotrophs", "Digestion breaks down food", "Human digestive system has many organs", "Ruminants have complex stomachs", "Nutrients are absorbed in the intestine"] },
            { no: 3, title: "Fibre to Fabric", topics: ["Wool and silk, rearing of sheep and silkworm, processing of fibres to fabric"], concepts: ["Wool comes from sheep", "Silk comes from silkworms", "Rearing involves caring for animals", "Processing converts fibre to fabric", "Fabric is used for clothing"] },
            { no: 4, title: "Heat", topics: ["Hot and cold, temperature, thermometer, conduction, convection, radiation"], concepts: ["Heat is a form of energy", "Temperature measures hotness", "Conduction transfers heat through solids", "Convection transfers heat through fluids", "Radiation transfers heat without a medium"] },
            { no: 5, title: "Acids, Bases and Salts", topics: ["Types of acids and bases, indicators, neutralization"], concepts: ["Acids are sour and turn litmus red", "Bases are bitter and turn litmus blue", "Indicators show acidity or basicity", "Neutralization forms salt and water", "pH scale measures acidity/basicity"] },
            { no: 6, title: "Physical and Chemical Changes", topics: ["Physical changes, chemical changes, rusting, crystallization"], concepts: ["Physical changes alter form only", "Chemical changes form new substances", "Rusting is a chemical change", "Crystallization forms pure crystals", "Changes are part of daily life"] },
            { no: 7, title: "Weather, Climate and Adaptations", topics: ["Elements of weather, climate, adaptations of animals in different climates"], concepts: ["Weather is day-to-day atmospheric condition", "Climate is long-term weather pattern", "Adaptations help survival", "Animals adapt to their climate", "Climate affects ecosystems"] },
            { no: 8, title: "Winds, Storms and Cyclones", topics: ["Wind formation, thunderstorms, cyclones, safety measures"], concepts: ["Wind is moving air", "Uneven heating causes wind", "Cyclones are violent storms", "Thunderstorms involve lightning and rain", "Safety measures protect during storms"] },
            { no: 9, title: "Soil", topics: ["Types of soil, soil profile, properties of soil"], concepts: ["Soil supports plant growth", "Types: sandy, clay, loamy", "Soil profile has horizons", "Properties affect water retention", "Soil is a vital natural resource"] },
            { no: 10, title: "Respiration in Organisms", topics: ["Types of respiration, breathing mechanism, cellular respiration, anaerobic respiration"], concepts: ["Respiration releases energy from food", "Aerobic respiration uses oxygen", "Anaerobic respiration occurs without oxygen", "Breathing exchanges gases", "Energy is used for life processes"] },
            { no: 11, title: "Transportation in Plants and Animals", topics: ["Transport in plants, circulatory system, excretion"], concepts: ["Plants transport water and food", "Xylem and phloem are transport tissues", "Blood transports substances in animals", "Heart pumps blood", "Excretion removes waste"] },
            { no: 12, title: "Reproduction in Plants", topics: ["Vegetative propagation, sexual reproduction, pollination, fertilization, seed dispersal"], concepts: ["Plants reproduce sexually and asexually", "Pollination transfers pollen", "Fertilization forms a zygote", "Seeds disperse in various ways", "Reproduction ensures species survival"] },
            { no: 13, title: "Motion and Time", topics: ["Types of motion, speed, time, distance-time graph, measurement of time"], concepts: ["Motion is change in position", "Speed = distance/time", "Distance-time graphs show motion", "Time is measured with clocks", "Uniform and non-uniform motion exist"] },
            { no: 14, title: "Electric Current and its Effects", topics: ["Heating effect, magnetic effect, electromagnets, electric circuits, fuses"], concepts: ["Current produces heat and magnetism", "Heating effect powers appliances", "Magnetic effect creates electromagnets", "Fuses protect circuits", "Circuits power devices"] },
            { no: 15, title: "Light", topics: ["Reflection, mirrors (plane, concave, convex), lenses (convex, concave), rainbow, white light"], concepts: ["Light travels in straight lines", "Reflection bounces light", "Mirrors form images", "Lenses refract light", "White light splits into colors"] },
            { no: 16, title: "Water: A Precious Resource", topics: ["Water resources, water scarcity, water conservation, rainwater harvesting"], concepts: ["Water is essential for life", "Fresh water is limited", "Scarcity affects many regions", "Conservation ensures availability", "Rainwater harvesting collects rain"] }
        ]
    },
    social7: {
        title: "Social Science", icon: "🌍", board: "NCERT",
        textbook: "Our Past II / Our Environment / Social and Political Life II (Class 7)",
        chapters: [
            { no: 1, title: "History - Tracing Changes Through a Thousand Years", topics: ["Medieval India, periodization, dynasties, cultural developments"], concepts: ["Medieval period spans 8th-18th century", "Dynasties ruled different regions", "Cultural developments enriched society", "Periodization divides history", "History studies change over time"] },
            { no: 2, title: "History - New Kings and Kingdoms", topics: ["Gupta Empire, regional kingdoms, administration, Samudragupta, Harshavardhana"], concepts: ["Gupta Empire was a golden age", "Regional kingdoms emerged after", "Administration maintained order", "Kings patronized art and learning", "Empires shaped Indian history"] },
            { no: 3, title: "History - The Delhi Sultans", topics: ["Delhi Sultanate, Slave dynasty, Khilji, Tughlaq, Sayyid, Lodi"], concepts: ["Delhi Sultanate ruled from 1206-1526", "Five dynasties ruled the Sultanate", "Administration was centralized", "Culture flourished under Sultans", "Sultanate influenced Indian politics"] },
            { no: 4, title: "History - The Mughal Empire", topics: ["Babur, Akbar, administration, religion, art and architecture"], concepts: ["Mughal Empire ruled from 1526-1857", "Akbar was a great administrator", "Religious tolerance was practiced", "Art and architecture flourished", "Mughals shaped Indian culture"] },
            { no: 5, title: "Geography - Environment", topics: ["Natural and human environment, ecosystem, biosphere"], concepts: ["Environment includes natural and human elements", "Ecosystem is a community of organisms", "Biosphere is the zone of life", "Human activity affects the environment", "Conservation protects the environment"] },
            { no: 6, title: "Geography - Inside the Earth", topics: ["Layers of the Earth, rocks, minerals, rock cycle"], concepts: ["Earth has crust, mantle, and core", "Rocks are made of minerals", "Three types of rocks exist", "Rock cycle transforms rocks", "Earth's interior is studied indirectly"] },
            { no: 7, title: "Geography - Major Landforms of the Earth", topics: ["Mountains, plateaus, plains, internal and external processes"], concepts: ["Landforms are shaped by internal and external forces", "Mountains are high landforms", "Plateaus are elevated flatlands", "Plains are low and flat", "Processes: folding, faulting, erosion"] },
            { no: 8, title: "Geography - Inside Our Earth", topics: ["Crust, mantle, core, types of rocks"], concepts: ["Crust is the outermost layer", "Mantle is beneath the crust", "Core is the innermost layer", "Rocks are classified by formation", "Minerals are building blocks of rocks"] },
            { no: 9, title: "Geography - Our Changing Earth", topics: ["Endogenic and exogenic forces, earthquakes, volcanoes"], concepts: ["Endogenic forces act inside Earth", "Exogenic forces act on the surface", "Earthquakes are sudden movements", "Volcanoes release magma", "Forces shape the landscape"] },
            { no: 10, title: "Civics - Equality in India", topics: ["Equality, government schemes, discrimination, reservation"], concepts: ["Equality is a fundamental right", "Government schemes promote equality", "Discrimination is unjust", "Reservation provides opportunities", "Social justice is a goal"] },
            { no: 11, title: "Civics - Understanding Media", topics: ["Media types, role of media, media and society, advertising"], concepts: ["Media informs and educates", "Types: print, broadcast, digital", "Media shapes public opinion", "Advertising promotes products", "Media literacy is important"] }
        ]
    },
    english7: {
        title: "English", icon: "🔤", board: "NCERT",
        textbook: "Honeycomb (Class 7)",
        chapters: [
            { no: 1, title: "The Tiny Teacher", topics: ["Ants, reading passage, vocabulary"], concepts: ["Ants are social insects", "Stories teach lessons through nature", "Vocabulary enhances understanding", "Reading builds knowledge", "Observation reveals details"] },
            { no: 2, title: "The Little Girl", topics: ["Story reading, character analysis, comprehension"], concepts: ["Characters drive a story", "Character analysis develops critical thinking", "Comprehension checks understanding", "Reading builds literacy", "Stories reflect real life"] },
            { no: 3, title: "A Truly Beautiful Mind", topics: ["Einstein, biography, reading passage"], concepts: ["Biographies inspire and educate", "Einstein was a great scientist", "Reading builds knowledge", "Hard work leads to success", "Science changes the world"] },
            { no: 4, title: "The Comet", topics: ["Story, science and fiction, discussion"], concepts: ["Science fiction combines science and imagination", "Comets are celestial objects", "Discussion deepens understanding", "Reading builds knowledge", "Science inspires stories"] },
            { no: 5, title: "The Bear and the Travellers", topics: ["Fable, moral, reading"], concepts: ["Fables teach moral lessons", "Moral: true friends are tested in trouble", "Reading builds literacy", "Stories convey values", "Character reveals truth"] },
            { no: 6, title: "A Game of Chance", topics: ["Story reading, new words, comprehension"], concepts: ["Stories entertain and educate", "Vocabulary aids comprehension", "Comprehension checks understanding", "Reading builds knowledge", "Luck and skill matter"] },
            { no: 7, title: "The Sunita Williams Story", topics: ["Biography, space travel, reading"], concepts: ["Biographies inspire and educate", "Sunita Williams is a space explorer", "Space travel is challenging", "Reading builds knowledge", "Women contribute to science"] },
            { no: 8, title: "The Invention of Video Telephone", topics: ["Story, technology, discussion"], concepts: ["Technology connects people", "Inventions improve life", "Discussion deepens understanding", "Reading builds knowledge", "Communication evolves"] }
        ],
        grammarTopics: ["Nouns and pronouns", "Verbs and tenses", "Adjectives and adverbs", "Prepositions", "Conjunctions", "Voice", "Speech", "Punctuation and capitalization"]
    },
    hindi7: {
        title: "Hindi", icon: "📖", board: "NCERT",
        textbook: "Vasant Bhag 2 (Class 7)",
        chapters: [
            { no: 1, title: "कामायनी", topics: ["पठन, समझ, रचन"], concepts: ["कामायनी महाकाव्य ह", "पठन स ज्ञान वृद्धि होती ह", "रचन स अभिव्यक्ति होती ह", "साहित्य स मानवीय मूल्य सिक्हते हैं", "काव्य स सौन्दर्यबोध विकसित होता ह"] },
            { no: 2, title: "बालगोबिन भगत", topics: ["कहानी, समझ"], concepts: ["कहानियाँ नैतिक संदेश देती हैं", "पात्र कहानी को आकर्षक बनाते हैं", "पठन स भाषा कौशल बढ़ता ह", "समझ स सार निकलता ह", "अनुभव जीवन की पढ़ाई ह"] },
            { no: 3, title: "पैर", topics: ["कहानी, व्यंग्य"], concepts: ["व्यंग्य स सामाजिक दुर्गतियाँ दिखाई जाती हैं", "कहानियाँ नैतिक संदेश देती हैं", "पठन स ज्ञान वृद्धि होती ह", "व्यंग्य स चेतना जगती ह", "सामाजिक सुधार ज़रूरी ह"] },
            { no: 4, title: "चिंखोली", topics: ["कहानी, पठन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "पठन स ज्ञान वृद्धि होती ह", "पात्र कहानी को आकर्षक बनाते हैं", "समझ स सार निकलता ह", "अनुभव जीवन की पढ़ाई ह"] },
            { no: 5, title: "सबसे पुरासच", topics: ["कहानी, समझ"], concepts: ["कहानियाँ सत्य को उजागर करती हैं", "समझ स सार निकलता ह", "पठन स ज्ञान वृद्धि होती ह", "अनुभव जीवन की सबसे बड़ी पढ़ाई ह", "सच हमेशा जीतता ह"] },
            { no: 6, title: "पतंग", topics: ["कहानी, रचन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "रचन स अभिव्यक्ति होती ह", "पतंग उड़ान की प्रतीक ह", "पठन स ज्ञान वृद्धि होती ह", "खेल और शिक्षा दोनों ज़रूरी हैं"] },
            { no: 7, title: "अंधापन", topics: ["कहानी, समसामयिकी"], concepts: ["कहानियाँ सामाजिक मुद्दों को उठाती हैं", "समसामयिकी स जगत जानकारी मिलती ह", "पठन स ज्ञान वृद्धि होती ह", "समझ स सार निकलता ह", "सामाजिक चेतना ज़रूरी ह"] }
        ],
        grammarTopics: ["संज्ञा", "सर्वनाम", "क्रिया", "विशेषण", "समसामयिकी", "लिंग", "वचन"]
    },

    // ==================== CLASS 8 ====================
    math8: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Mathematics (Class 8)",
        chapters: [
            { no: 1, title: "Rational Numbers", topics: ["Properties of rational numbers, number line, operations, finding rational numbers between two numbers"], concepts: ["Rational numbers can be written as p/q", "Properties: commutative, associative, distributive", "Number line shows rational numbers", "Operations follow fraction rules", "Infinite rational numbers exist between two numbers"] },
            { no: 2, title: "Linear Equations in One Variable", topics: ["Solving linear equations, applications, equations reducible to linear form"], concepts: ["Linear equations have degree 1", "Solving isolates the variable", "Applications model real situations", "Equations can be simplified", "Balance method solves equations"] },
            { no: 3, title: "Understanding Quadrilaterals", topics: ["Types of quadrilaterals, properties, angle sum property, special quadrilaterals"], concepts: ["Quadrilaterals have 4 sides", "Angle sum is 360°", "Types: parallelogram, rectangle, square, rhombus, trapezium", "Properties define each type", "Diagonals have special properties"] },
            { no: 4, title: "Practical Geometry", topics: ["Constructing quadrilaterals, steps of construction"], concepts: ["Geometry uses tools for construction", "Quadrilaterals are constructed with given measurements", "Steps ensure accuracy", "Ruler and compass are used", "Construction follows a sequence"] },
            { no: 5, title: "Data Handling", topics: ["Organizing data, histograms, pie charts, probability"], concepts: ["Data is organized for analysis", "Histograms show frequency distribution", "Pie charts show proportions", "Probability measures likelihood", "Data supports decision-making"] },
            { no: 6, title: "Squares and Square Roots", topics: ["Properties of squares, finding square roots, Pythagorean triples"], concepts: ["A square is a number multiplied by itself", "Square root is the inverse operation", "Perfect squares have integer roots", "Pythagorean triples satisfy a²+b²=c²", "Square roots are used in geometry"] },
            { no: 7, title: "Cubes and Cube Roots", topics: ["Properties of cubes, finding cube roots, cubes of negative numbers"], concepts: ["A cube is a number multiplied three times", "Cube root is the inverse operation", "Perfect cubes have integer roots", "Cubes of negative numbers are negative", "Cubes are used in volume calculations"] },
            { no: 8, title: "Comparing Quantities", topics: ["Ratios and percentages, profit, loss, discount, simple and compound interest, tax"], concepts: ["Ratio compares two quantities", "Percentage means per hundred", "Profit = SP − CP, Loss = CP − SP", "Compound interest earns interest on interest", "Tax is added to the price"] },
            { no: 9, title: "Algebraic Expressions and Identities", topics: ["Terms, factors, coefficients, operations on expressions, standard identities"], concepts: ["Expressions combine numbers and variables", "Terms are separated by + or −", "Standard identities simplify calculations", "Operations follow algebraic rules", "Algebra generalizes arithmetic"] },
            { no: 10, title: "Visualising Solid Shapes", topics: ["2D and 3D shapes, faces, edges, vertices, nets, viewing different parts"], concepts: ["3D shapes have length, width, and height", "Faces, edges, and vertices define 3D shapes", "Nets are 2D patterns that fold into 3D", "Views show different perspectives", "Visualization helps understand shapes"] },
            { no: 11, title: "Mensuration", topics: ["Area of trapezium, polygon, surface area and volume of cube, cuboid, cylinder"], concepts: ["Mensuration calculates area and volume", "Formulas apply to different shapes", "Surface area is the total outer area", "Volume is the space inside", "Units measure area and volume"] },
            { no: 12, title: "Exponents and Powers", topics: ["Laws of exponents, negative exponents, standard form"], concepts: ["Exponents show repeated multiplication", "Laws: am × an = am+n, am/an = am−n", "Negative exponents indicate reciprocals", "Standard form writes very large/small numbers", "Exponents simplify calculations"] },
            { no: 13, title: "Direct and Inverse Proportions", topics: ["Direct proportion, inverse proportion, word problems"], concepts: ["Direct proportion: as one increases, the other increases", "Inverse proportion: as one increases, the other decreases", "Proportions model real situations", "Word problems apply concepts", "Constant of proportionality relates variables"] },
            { no: 14, title: "Factorisation", topics: ["Factorising expressions, division of polynomials, finding errors"], concepts: ["Factorisation breaks expressions into factors", "Common factors are extracted", "Identities help factorise", "Division of polynomials uses factorisation", "Checking prevents errors"] },
            { no: 15, title: "Introduction to Graphs", topics: ["Line graphs, bar graphs, Cartesian system, plotting points"], concepts: ["Graphs represent data visually", "Cartesian system has x and y axes", "Points are plotted using coordinates", "Line graphs show trends", "Graphs support data analysis"] },
            { no: 16, title: "Playing with Numbers", topics: ["Games with numbers, divisibility rules, cryptarithms"], concepts: ["Numbers have interesting properties", "Divisibility rules simplify checks", "Cryptarithms use letters for digits", "Games make math fun", "Patterns reveal number properties"] }
        ]
    },
    science8: {
        title: "Science", icon: "🔬", board: "NCERT",
        textbook: "Science (Class 8)",
        chapters: [
            { no: 1, title: "Crop Production and Management", topics: ["Agricultural practices, crop varieties, irrigation, soil management"], concepts: ["Agriculture produces food", "Crop varieties affect yield", "Irrigation provides water", "Soil management maintains fertility", "Technology improves agriculture"] },
            { no: 2, title: "Microorganisms: Friend and Foe", topics: ["Types of microorganisms, beneficial and harmful, diseases, fermentation"], concepts: ["Microorganisms are microscopic", "Some are beneficial (yeast, bacteria)", "Some cause diseases", "Fermentation uses microorganisms", "Microorganisms are everywhere"] },
            { no: 3, title: "Synthetic Fibres and Plastics", topics: ["Types of fibres, plastics and their uses, environmental impact"], concepts: ["Synthetic fibres are man-made", "Plastics are versatile materials", "Plastics are non-biodegradable", "Environmental impact is significant", "Recycling reduces waste"] },
            { no: 4, title: "Materials: Metals and Non-Metals", topics: ["Physical and chemical properties, reactivity, uses, alloys"], concepts: ["Metals are shiny and conductive", "Non-metals are dull and insulating", "Reactivity series ranks metals", "Alloys are mixtures of metals", "Properties determine use"] },
            { no: 5, title: "Coal and Petroleum", topics: ["Formation of coal and petroleum, fossil fuels, refining, products, conservation"], concepts: ["Coal and petroleum are fossil fuels", "They formed over millions of years", "Refining separates petroleum components", "Fossil fuels are non-renewable", "Conservation is essential"] },
            { no: 6, title: "Combustion and Flame", topics: ["Combustion, types of flames, fuel efficiency, pollution"], concepts: ["Combustion is burning with oxygen", "Flames have different zones", "Fuel efficiency maximizes energy", "Combustion produces pollutants", "Clean fuels reduce pollution"] },
            { no: 7, title: "Conservation of Plants and Animals", topics: ["Deforestation, wildlife conservation, biosphere reserves, Red Data Book, endemic species"], concepts: ["Deforestation destroys habitats", "Wildlife conservation protects species", "Biosphere reserves protect ecosystems", "Red Data Book lists endangered species", "Endemic species are unique to a region"] },
            { no: 8, title: "Cell - Structure and Functions", topics: ["Plant and animal cells, cell organelles, tissues, unicellular and multicellular"], concepts: ["Cell is the basic unit of life", "Plant cells have cell walls and chloroplasts", "Animal cells lack cell walls", "Organelles perform specific functions", "Tissues are groups of cells"] },
            { no: 9, title: "Reproduction in Animals", topics: ["Modes of reproduction, binary fission, budding, fertilization (internal, external), development"], concepts: ["Reproduction ensures species survival", "Asexual reproduction involves one parent", "Sexual reproduction involves two parents", "Fertilization forms a zygote", "Development leads to a new organism"] },
            { no: 10, title: "Reaching the Age of Adolescence", topics: ["Puberty, hormonal changes, reproductive health, adolescent diet, addiction"], concepts: ["Adolescence is a transition period", "Puberty brings physical changes", "Hormones regulate development", "Reproductive health is important", "Healthy habits prevent addiction"] },
            { no: 11, title: "Force and Pressure", topics: ["Types of force, pressure, atmospheric pressure, applications"], concepts: ["Force causes motion or change", "Pressure is force per unit area", "Atmospheric pressure is air weight", "Pressure increases with depth", "Force and pressure have many applications"] },
            { no: 12, title: "Friction", topics: ["Types of friction, advantages and disadvantages, increasing and decreasing friction"], concepts: ["Friction opposes motion", "Types: static, sliding, rolling", "Friction has advantages and disadvantages", "Methods increase or decrease friction", "Friction is essential for movement"] },
            { no: 13, title: "Sound", topics: ["Production and propagation of sound, vibrating bodies, loudness, pitch, range of hearing, noise pollution"], concepts: ["Sound is produced by vibration", "Sound travels through a medium", "Loudness depends on amplitude", "Pitch depends on frequency", "Noise pollution harms health"] },
            { no: 14, title: "Chemical Effects of Electric Current", topics: ["Conductivity of liquids, electroplating, applications"], concepts: ["Some liquids conduct electricity", "Electrolytes conduct current", "Electroplating coats metals", "Chemical effects have applications", "Current causes chemical changes"] },
            { no: 15, title: "Some Natural Phenomena", topics: ["Lightning, earthquakes, seismic waves, safety measures, earthquake-resistant structures"], concepts: ["Lightning is an electric discharge", "Earthquakes are sudden movements", "Seismographs record earthquakes", "Safety measures protect during disasters", "Earthquake-resistant structures reduce damage"] },
            { no: 16, title: "Light", topics: ["Reflection of light, laws of reflection, mirrors, images, regular and diffuse reflection"], concepts: ["Light travels in straight lines", "Laws of reflection: angle of incidence = angle of reflection", "Mirrors form images", "Regular reflection occurs on smooth surfaces", "Diffuse reflection occurs on rough surfaces"] }
        ]
    },
    social8: {
        title: "Social Science", icon: "🌍", board: "NCERT",
        textbook: "Our Past III / Resources and Development / Social and Political Life III (Class 8)",
        chapters: [
            { no: 1, title: "History - How, When and Where", topics: ["Historical periods, colonial records, sources of history, archives"], concepts: ["History is studied through sources", "Colonial records provide information", "Archives preserve documents", "Periodization divides history", "Sources are classified as primary and secondary"] },
            { no: 2, title: "History - From Trade to Territory", topics: ["East India Company, Company rule, administrative changes, Diwani"], concepts: ["East India Company started as traders", "Company gained political power", "Diwani gave revenue rights", "Administrative changes consolidated power", "Colonialism affected India"] },
            { no: 3, title: "History - Ruling the Cities", topics: ["Urban administration, municipal corporations, governance"], concepts: ["Cities need administration", "Municipal corporations manage cities", "Governance provides services", "Urbanization increased during colonial rule", "City planning is important"] },
            { no: 4, title: "History - When People Rebel", topics: ["Revolt of 1857, causes, events, consequences"], concepts: ["Revolt of 1857 was a major uprising", "Causes: political, economic, social, religious", "Events spread across India", "Consequences: end of Company rule", "The revolt shaped Indian nationalism"] },
            { no: 5, title: "Geography - Resources", topics: ["Types of resources, resource development, sustainable development"], concepts: ["Resources are useful materials", "Types: natural, human, human-made", "Resource development meets needs", "Sustainable development protects future", "Conservation ensures availability"] },
            { no: 6, title: "Geography - Agriculture", topics: ["Types of farming, major crops, agricultural development, Green Revolution"], concepts: ["Agriculture produces food", "Types: subsistence, commercial", "Major crops: rice, wheat, cotton", "Green Revolution increased production", "Technology improves agriculture"] },
            { no: 7, title: "Geography - Industries", topics: ["Types of industries, industrial location, impact of industries"], concepts: ["Industries process raw materials", "Types: primary, secondary, tertiary", "Location depends on factors", "Industries impact economy and environment", "Industrialization drives development"] },
            { no: 8, title: "Geography - Population", topics: ["Population distribution, density, growth, composition, migration"], concepts: ["Population is the number of people", "Distribution varies by region", "Density is people per unit area", "Growth depends on birth and death rates", "Migration affects population"] },
            { no: 9, title: "Civics - The Indian Constitution", topics: ["Constitution making, fundamental rights and duties, secularism, democracy"], concepts: ["Constitution is the supreme law", "Fundamental rights protect citizens", "Fundamental duties guide behavior", "Secularism treats all religions equally", "Democracy ensures people's rule"] },
            { no: 10, title: "Civics - Understanding Laws", topics: ["Making laws, law and justice, legal system, role of MLAs"], concepts: ["Laws are made by the legislature", "Laws maintain order and justice", "Legal system interprets and enforces laws", "MLAs represent people", "Rule of law applies to all"] }
        ]
    },
    english8: {
        title: "English", icon: "🔤", board: "NCERT",
        textbook: "Honeycomb (Class 8)",
        chapters: [
            { no: 1, title: "The Best Christmas Present in the World", topics: ["Story reading, war and peace, vocabulary"], concepts: ["Stories convey values", "War and peace are contrasting themes", "Vocabulary enhances understanding", "Compassion transcends conflict", "Reading builds knowledge"] },
            { no: 2, title: "The Tsunami", topics: ["Tsunami story, natural disaster, reading passage"], concepts: ["Tsunamis are large ocean waves", "Natural disasters cause destruction", "Stories document real events", "Reading builds knowledge", "Preparedness saves lives"] },
            { no: 3, title: "Glimpses of the Past", topics: ["History, reading passage, vocabulary"], concepts: ["History studies the past", "Reading builds knowledge", "Vocabulary enhances understanding", "The past shapes the present", "Historical awareness is important"] },
            { no: 4, title: "Bepin Choudhury's Lapse of Memory", topics: ["Story, character analysis, comprehension"], concepts: ["Stories explore human psychology", "Character analysis develops critical thinking", "Memory is a cognitive function", "Comprehension checks understanding", "Reading builds literacy"] },
            { no: 5, title: "The Summit Within", topics: ["Mountaineering, reading passage, discussion"], concepts: ["Mountaineering is a challenging sport", "The summit represents achievement", "Reading builds knowledge", "Discussion deepens understanding", "Perseverance leads to success"] },
            { no: 6, title: "This is Jody's Fawn", topics: ["Story, animal care, reading"], concepts: ["Stories convey values", "Animal care is a responsibility", "Reading builds literacy", "Compassion is a virtue", "Nature and humans are connected"] },
            { no: 7, title: "A Short Monsoon Diary", topics: ["Diary entry, monsoon, descriptive writing"], concepts: ["Diaries record personal experiences", "Monsoon is a seasonal phenomenon", "Descriptive writing creates imagery", "Reading builds knowledge", "Observation enhances writing"] },
            { no: 8, title: "The Great Stone Face", topics: ["Story, moral, reading comprehension"], concepts: ["Stories teach moral lessons", "The moral: true greatness is inner", "Reading builds literacy", "Character reveals truth", "Virtue is rewarded"] }
        ],
        grammarTopics: ["Tenses", "Modals", "Subject-verb concord", "Determiners", "Prepositions", "Conjunctions", "Reported speech", "Voice", "Punctuation"]
    },
    hindi8: {
        title: "Hindi", icon: "📖", board: "NCERT",
        textbook: "Vasant Bhag 3 (Class 8)",
        chapters: [
            { no: 1, title: "जानपद", topics: ["गद्य, पठन, रचन"], concepts: ["जानपद संस्कृति का हिस्सा ह", "गध्य स संचार होता ह", "पठन स ज्ञान वृद्धि होती ह", "रचन स अभिव्यक्ति होती ह", "साहित्य स मानवीय मूल्य सिक्हते हैं"] },
            { no: 2, title: "कामायनी", topics: ["पठन, समझ"], concepts: ["कामायनी महाकाव्य ह", "पठन स ज्ञान वृद्धि होती ह", "समझ स सार निकलता ह", "काव्य स सौन्दर्यबोध विकसित होता ह", "साहित्य स मानवीय मूल्य सिक्हते हैं"] },
            { no: 3, title: "बालगोबिन भगत", topics: ["कहानी, समझ"], concepts: ["कहानियाँ नैतिक संदेश देती हैं", "पात्र कहानी को आकर्षक बनाते हैं", "पठन स भाषा कौशल बढ़ता ह", "समझ स सार निकलता ह", "अनुभव जीवन की पढ़ाई ह"] },
            { no: 4, title: "पैर", topics: ["कहानी, व्यंग्य"], concepts: ["व्यंग्य स सामाजिक दुर्गतियाँ दिखाई जाती हैं", "कहानियाँ नैतिक संदेश देती हैं", "पठन स ज्ञान वृद्धि होती ह", "व्यंग्य स चेतना जगती ह", "सामाजिक सुधार ज़रूरी ह"] },
            { no: 5, title: "चिंखोली", topics: ["कहानी, पठन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "पठन स ज्ञान वृद्धि होती ह", "पात्र कहानी को आकर्षक बनाते हैं", "समझ स सार निकलता ह", "अनुभव जीवन की पढ़ाई ह"] },
            { no: 6, title: "सबसे पुरासच", topics: ["कहानी, समझ"], concepts: ["कहानियाँ सत्य को उजागर करती हैं", "समझ स सार निकलता ह", "पठन स ज्ञान वृद्धि होती ह", "अनुभव जीवन की सबसे बड़ी पढ़ाई ह", "सच हमेशा जीतता ह"] },
            { no: 7, title: "पतंग", topics: ["कहानी, रचन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "रचन स अभिव्यक्ति होती ह", "पतंग उड़ान की प्रतीक ह", "पठन स ज्ञान वृद्धि होती ह", "खेल और शिक्षा दोनों ज़रूरी हैं"] }
        ],
        grammarTopics: ["संज्ञा", "सर्वनाम", "क्रिया", "विशेषण", "समसामयिकी", "लिंग", "वचन", "साधन"]
    },

    // ==================== CLASS 9 ====================
    math9: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Mathematics (Class 9)",
        chapters: [
            { no: 1, title: "Number Systems", topics: ["Real numbers, rational and irrational numbers, decimal expansions, laws of exponents"], concepts: ["Real numbers include rational and irrational", "Rational numbers have terminating/repeating decimals", "Irrational numbers have non-repeating decimals", "Laws of exponents apply to real numbers", "Number line represents all real numbers"] },
            { no: 2, title: "Polynomials", topics: ["Types of polynomials, zeros of polynomials, algebraic identities, factorisation"], concepts: ["Polynomials have variables with whole number exponents", "Zeros are values that make polynomial zero", "Identities: (a+b)², (a−b)², a²−b²", "Factorisation breaks polynomials into factors", "Remainder and factor theorems apply"] },
            { no: 3, title: "Coordinate Geometry", topics: ["Cartesian plane, coordinates, plotting points"], concepts: ["Cartesian plane has x and y axes", "Coordinates (x, y) locate points", "Quadrants divide the plane", "Plotting visualizes relationships", "Origin is (0, 0)"] },
            { no: 4, title: "Linear Equations in Two Variables", topics: ["Equation of a line, graphs, solutions"], concepts: ["Linear equations have two variables", "Graph is a straight line", "Solutions are points on the line", "Infinite solutions exist", "Equation: ax + by + c = 0"] },
            { no: 5, title: "Introduction to Euclid's Geometry", topics: ["Euclid's geometry, axioms and postulates, theorems"], concepts: ["Euclid systematized geometry", "Axioms are self-evident truths", "Postulates are geometric assumptions", "Theorems are proved statements", "Geometry is logically structured"] },
            { no: 6, title: "Lines and Angles", topics: ["Types of angles, parallel lines and transversal, angle sum property"], concepts: ["Angles are measured in degrees", "Parallel lines never meet", "Transversal creates angle pairs", "Corresponding and alternate angles are equal", "Angle properties solve problems"] },
            { no: 7, title: "Triangles", topics: ["Congruence of triangles, criteria (SAS, ASA, SSS, RHS), inequalities in a triangle"], concepts: ["Congruent triangles are identical", "Criteria: SAS, ASA, SSS, RHS", "Inequalities relate sides and angles", "Triangle angle sum is 180°", "Congruence proves geometric properties"] },
            { no: 8, title: "Quadrilaterals", topics: ["Types of quadrilaterals, properties, mid-point theorem"], concepts: ["Quadrilaterals have 4 sides", "Parallelogram has opposite sides equal", "Diagonals bisect each other", "Mid-point theorem relates to triangles", "Properties define each type"] },
            { no: 9, title: "Areas of Parallelograms and Triangles", topics: ["Area formulas, figures on same base and between same parallels"], concepts: ["Area measures the space inside", "Parallelogram and triangle areas are related", "Figures on same base and between parallels have equal areas", "Formulas calculate area", "Area is used in real life"] },
            { no: 10, title: "Circles", topics: ["Parts of a circle, chords, arcs, sectors, angles in a circle, cyclic quadrilaterals"], concepts: ["A circle is a set of equidistant points", "Chords, arcs, and sectors are parts", "Angles subtended by arcs are related", "Cyclic quadrilaterals have opposite angles summing to 180°", "Circle theorems solve problems"] },
            { no: 11, title: "Constructions", topics: ["Bisecting angles, constructing triangles, perpendicular bisectors"], concepts: ["Constructions use ruler and compass", "Angle bisector divides angle equally", "Perpendicular bisector is at 90°", "Triangles are constructed with given measurements", "Accuracy is important"] },
            { no: 12, title: "Heron's Formula", topics: ["Area of triangle using Heron's formula, area of quadrilaterals"], concepts: ["Heron's formula finds area from sides", "Semi-perimeter is half the perimeter", "Formula works for any triangle", "Quadrilaterals are split into triangles", "Area is used in real life"] },
            { no: 13, title: "Surface Areas and Volumes", topics: ["Cube, cuboid, cylinder, cone, sphere, surface area and volume"], concepts: ["Surface area is the total outer area", "Volume is the space inside", "Formulas apply to 3D shapes", "Units measure area and volume", "Shapes are used in real life"] },
            { no: 14, title: "Statistics", topics: ["Data collection, frequency distribution, mean, median, mode"], concepts: ["Statistics studies data", "Frequency distribution organizes data", "Mean is the average", "Median is the middle value", "Mode is the most frequent value"] },
            { no: 15, title: "Probability", topics: ["Experimental probability, events and outcomes"], concepts: ["Probability measures likelihood", "Experimental probability uses trials", "Probability ranges from 0 to 1", "Events and outcomes are related", "Probability is used in decision-making"] }
        ]
    },
    science9: {
        title: "Science", icon: "🔬", board: "NCERT",
        textbook: "Science (Class 9)",
        chapters: [
            { no: 1, title: "Matter in Our Surroundings", topics: ["States of matter, change of state, evaporation, boiling, melting, kinetic theory"], concepts: ["Matter exists in three states", "Particles are in constant motion", "Change of state depends on temperature and pressure", "Evaporation causes cooling", "Kinetic theory explains behavior of matter"] },
            { no: 2, title: "Is Matter Around Us Pure", topics: ["Pure substances, mixtures, types of mixtures, separation techniques, solutions"], concepts: ["Pure substances have fixed composition", "Mixtures combine substances physically", "Types: homogeneous and heterogeneous", "Separation techniques isolate components", "Solutions are homogeneous mixtures"] },
            { no: 3, title: "Atoms and Molecules", topics: ["Law of conservation of mass, atomic and molecular masses, mole concept"], concepts: ["Atoms are the building blocks of matter", "Law of conservation of mass: mass is neither created nor destroyed", "Atomic mass is the mass of an atom", "Mole connects macro and micro scales", "Chemical formulas represent molecules"] },
            { no: 4, title: "Structure of the Atom", topics: ["Subatomic particles, models of atom (Thomson, Rutherford, Bohr), electronic configuration"], concepts: ["Atoms have protons, neutrons, and electrons", "Thomson proposed the plum pudding model", "Rutherford discovered the nucleus", "Bohr proposed fixed energy levels", "Electronic configuration determines properties"] },
            { no: 5, title: "The Fundamental Unit of Life", topics: ["Cell structure, plant and animal cells, cell organelles"], concepts: ["Cell is the basic unit of life", "Plant cells have cell walls and chloroplasts", "Animal cells lack cell walls", "Organelles perform specific functions", "Cells combine to form tissues"] },
            { no: 6, title: "Tissues", topics: ["Plant tissues, animal tissues, types and functions"], concepts: ["Tissues are groups of similar cells", "Plant tissues: meristematic and permanent", "Animal tissues: epithelial, connective, muscular, nervous", "Tissues perform specific functions", "Tissues combine to form organs"] },
            { no: 7, title: "Diversity in Living Organisms", topics: ["Classification of organisms, five kingdom classification, plant and animal groups"], concepts: ["Classification organizes living things", "Five kingdoms: Monera, Protista, Fungi, Plantae, Animalia", "Plants and animals are classified by features", "Diversity reflects evolution", "Classification aids study"] },
            { no: 8, title: "Motion", topics: ["Distance and displacement, speed and velocity, acceleration, equations of motion"], concepts: ["Motion is change in position", "Distance is total path, displacement is shortest", "Speed is distance/time, velocity is displacement/time", "Acceleration is change in velocity", "Equations describe motion"] },
            { no: 9, title: "Force and Laws of Motion", topics: ["Newton's laws, momentum, conservation of momentum, friction"], concepts: ["Force causes motion or change", "Newton's first law: inertia", "Newton's second law: F = ma", "Newton's third law: action-reaction", "Momentum is conserved in isolated systems"] },
            { no: 10, title: "Gravitation", topics: ["Universal law of gravitation, free fall, mass and weight, thrust and pressure"], concepts: ["Every mass attracts every other mass", "Gravitational force depends on mass and distance", "Free fall is motion under gravity", "Mass is constant, weight varies", "Pressure is force per unit area"] },
            { no: 11, title: "Work and Energy", topics: ["Work, energy, power, kinetic and potential energy, law of conservation of energy"], concepts: ["Work is done when force moves an object", "Energy is the capacity to do work", "Kinetic energy is energy of motion", "Potential energy is stored energy", "Energy is conserved"] },
            { no: 12, title: "Sound", topics: ["Production and propagation, reflection of sound, echo, reverberation, ultrasound"], concepts: ["Sound is produced by vibration", "Sound travels through a medium", "Reflection produces echo", "Reverberation is prolonged sound", "Ultrasound has high frequency"] },
            { no: 13, title: "Why Do We Fall Ill", topics: ["Health and diseases, types of diseases, prevention and treatment"], concepts: ["Health is physical, mental, and social well-being", "Diseases are infectious or non-infectious", "Prevention is better than cure", "Vaccination prevents diseases", "Treatment cures diseases"] },
            { no: 14, title: "Natural Resources", topics: ["Air, water, soil, biogeochemical cycles, pollution"], concepts: ["Natural resources are essential for life", "Biogeochemical cycles circulate elements", "Air, water, and soil are interconnected", "Pollution harms resources", "Conservation ensures sustainability"] },
            { no: 15, title: "Improvement in Food Resources", topics: ["Crop production, animal husbandry, plant and animal breeding, food processing"], concepts: ["Food resources are improved through science", "Crop production uses better varieties", "Animal husbandry improves livestock", "Breeding enhances yield and quality", "Food processing preserves food"] }
        ]
    },
    social9: {
        title: "Social Science", icon: "🌍", board: "NCERT",
        textbook: "India and the Contemporary World II / Contemporary India II / Democratic Politics II (Class 9)",
        chapters: [
            { no: 1, title: "History - The French Revolution", topics: ["Causes of revolution, events, impact"], concepts: ["French Revolution overthrew monarchy", "Causes: social inequality, financial crisis, Enlightenment ideas", "Events: Storming of Bastille, Reign of Terror", "Impact: democracy, human rights", "Revolution inspired global change"] },
            { no: 2, title: "History - Socialism in Europe and the Russian Revolution", topics: ["Socialism, Russian Revolution, Soviet Union"], concepts: ["Socialism advocates collective ownership", "Russian Revolution overthrew the Tsar", "Bolsheviks led the revolution", "Soviet Union was a socialist state", "Revolution shaped global politics"] },
            { no: 3, title: "Geography - India: Size and Location", topics: ["India's location, neighbouring countries, states and UTs, time standard"], concepts: ["India is a large country", "India has 28 states and 8 UTs", "Neighbouring countries: Pakistan, China, etc.", "Indian Standard Time is based on 82.5°E", "Location affects climate and trade"] },
            { no: 4, title: "Geography - Physical Features of India", topics: ["Himalayas, Northern Plains, Peninsular Plateau, coasts, islands"], concepts: ["India has diverse physical features", "Himalayas are young fold mountains", "Northern Plains are fertile", "Peninsular Plateau is old and stable", "Coasts and islands have unique features"] },
            { no: 5, title: "Geography - Drainage", topics: ["River systems (Indus, Ganga, Brahmaputra), lakes, importance of rivers"], concepts: ["Rivers are vital water sources", "Indus, Ganga, and Brahmaputra are major rivers", "Rivers support agriculture and life", "Lakes store water", "Drainage systems shape the landscape"] },
            { no: 6, title: "Geography - Climate", topics: ["Climate controls, monsoon, seasons, climatic regions"], concepts: ["Climate is long-term weather pattern", "Monsoon is the dominant climate feature", "Seasons: winter, summer, rainy", "Climate controls: latitude, altitude, distance from sea", "Climate affects life and agriculture"] },
            { no: 7, title: "Civics - What is Democracy", topics: ["Democracy, features of democracy, importance, challenges"], concepts: ["Democracy is rule by the people", "Features: free elections, rule of law, fundamental rights", "Democracy ensures accountability", "Challenges: inequality, corruption", "Democracy is the best form of government"] },
            { no: 8, title: "Civics - Constitutional Design", topics: ["Constitution making, values in constitution, fundamental rights, directive principles"], concepts: ["Constitution is the supreme law", "Constitution making involved deliberation", "Values: justice, liberty, equality, fraternity", "Fundamental rights protect citizens", "Directive principles guide governance"] }
        ]
    },
    english9: {
        title: "English", icon: "🔤", board: "NCERT",
        textbook: "Beehive (Class 9)",
        chapters: [
            { no: 1, title: "The Fun They Had", topics: ["Story reading, future of education, vocabulary"], concepts: ["Stories explore future possibilities", "Education evolves with technology", "Vocabulary enhances understanding", "Human interaction is valuable", "Reading builds knowledge"] },
            { no: 2, title: "The Sound of Music", topics: ["Poem reading, nature and music, appreciation"], concepts: ["Poetry expresses emotions", "Nature and music inspire creativity", "Appreciation develops aesthetic sense", "Reading improves language skills", "Art enriches life"] },
            { no: 3, title: "The Little Girl", topics: ["Story, character analysis, comprehension"], concepts: ["Characters drive a story", "Character analysis develops critical thinking", "Comprehension checks understanding", "Reading builds literacy", "Stories reflect real life"] },
            { no: 4, title: "A Truly Beautiful Mind", topics: ["Einstein biography, reading passage"], concepts: ["Biographies inspire and educate", "Einstein was a great scientist", "Reading builds knowledge", "Hard work leads to success", "Science changes the world"] },
            { no: 5, title: "The Snake and the Mirror", topics: ["Story, humour, reading"], concepts: ["Stories entertain and educate", "Humour makes stories engaging", "Reading builds literacy", "Vocabulary aids comprehension", "Stories convey values"] },
            { no: 6, title: "My Childhood", topics: ["APJ Abdul Kalam, biography, reading"], concepts: ["Biographies inspire and educate", "Kalam was a great leader", "Reading builds knowledge", "Hard work leads to success", "Dreams can be achieved"] },
            { no: 7, title: "Playing with Numbers", topics: ["Story, mathematics and fun, reading"], concepts: ["Mathematics can be fun", "Stories make learning engaging", "Reading builds literacy", "Patterns exist in numbers", "Curiosity drives learning"] },
            { no: 8, title: "The Little Girl's Big Adventure", topics: ["Story reading, comprehension"], concepts: ["Stories entertain and educate", "Adventure builds character", "Reading builds literacy", "Comprehension checks understanding", "Courage overcomes fear"] }
        ],
        grammarTopics: ["Tenses", "Modals", "Subject-verb agreement", "Determiners", "Prepositions", "Conjunctions", "Reported speech", "Voice", "Punctuation"]
    },
    hindi9: {
        title: "Hindi", icon: "📖", board: "NCERT",
        textbook: "Kshitij Bhag 1 (Class 9)",
        chapters: [
            { no: 1, title: "बालपन", topics: ["कहानी, पठन, रचन"], concepts: ["बचपन ज़िंदगी का अनमोल समय ह", "कहानियाँ नैतिक संदेश देती हैं", "पठन स ज्ञान वृद्धि होती ह", "रचन स अभिव्यक्ति होती ह", "अनुभव जीवन की पढ़ाई ह"] },
            { no: 2, title: "दो बैठक", topics: ["कहानी, समझ"], concepts: ["कहानियाँ नैतिक संदेश देती हैं", "पठन स ज्ञान वृद्धि होती ह", "समझ स सार निकलता ह", "अनुभव जीवन की पढ़ाई ह", "सच हमेशा जीतता ह"] },
            { no: 3, title: "सबसे पुरासच", topics: ["कहानी, समझ"], concepts: ["कहानियाँ सत्य को उजागर करती हैं", "समझ स सार निकलता ह", "पठन स ज्ञान वृद्धि होती ह", "अनुभव जीवन की सबसे बड़ी पढ़ाई ह", "सच हमेशा जीतता ह"] },
            { no: 4, title: "चिंखोली", topics: ["कहानी, पठन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "पठन स ज्ञान वृद्धि होती ह", "समझ स सार निकलता ह", "अनुभव जीवन की पढ़ाई ह", "कहानियाँ नैतिक संदेश देती हैं"] },
            { no: 5, title: "पतंग", topics: ["कहानी, रचन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "रचन स अभिव्यक्ति होती ह", "पतंग उड़ान की प्रतीक ह", "पठन स ज्ञान वृद्धि होती ह", "खेल और शिक्षा दोनों ज़रूरी हैं"] },
            { no: 6, title: "अंधापन", topics: ["कहानी, समसामयिकी"], concepts: ["कहानियाँ सामाजिक मुद्दों को उठाती हैं", "समसामयिकी स जगत जानकारी मिलती ह", "पठन स ज्ञान वृद्धि होती ह", "समझ स सार निकलता ह", "सामाजिक चेतना ज़रूरी ह"] },
            { no: 7, title: "कामायनी", topics: ["पठन, समझ"], concepts: ["कामायनी महाकाव्य ह", "पठन स ज्ञान वृद्धि होती ह", "समझ स सार निकलता ह", "काव्य स सौन्दर्यबोध विकसित होता ह", "साहित्य स मानवीय मूल्य सिक्हते हैं"] }
        ],
        grammarTopics: ["संज्ञा", "सर्वनाम", "क्रिया", "विशेषण", "समसामयिकी", "लिंग", "वचन", "संधि", "समास"]
    },

    // ==================== CLASS 10 ====================
    math10: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Mathematics (Class 10)",
        chapters: [
            { no: 1, title: "Real Numbers", topics: ["Euclid's division lemma, fundamental theorem of arithmetic, irrational numbers, decimal expansions"], concepts: ["Euclid's lemma finds HCF", "Fundamental theorem: every number has unique prime factorization", "Irrational numbers cannot be expressed as p/q", "Decimal expansions are terminating or repeating for rationals", "Real numbers include all rational and irrational"] },
            { no: 2, title: "Polynomials", topics: ["Zeros of polynomials, relationship between zeros and coefficients, division algorithm"], concepts: ["Zeros are values that make polynomial zero", "Sum and product of zeros relate to coefficients", "Division algorithm: p(x) = g(x)·q(x) + r(x)", "Quadratic and cubic polynomials have 2 and 3 zeros", "Factorisation finds zeros"] },
            { no: 3, title: "Pair of Linear Equations in Two Variables", topics: ["Algebraic methods (substitution, elimination, cross-multiplication), graphical method, equations reducible to linear form"], concepts: ["Linear equations have two variables", "Solutions are points where lines meet", "Methods: substitution, elimination, cross-multiplication", "Graphical method shows intersection", "Equations can be reducible to linear form"] },
            { no: 4, title: "Quadratic Equations", topics: ["Standard form, solving by factorisation, completing the square, quadratic formula, nature of roots"], concepts: ["Quadratic equations have degree 2", "Standard form: ax² + bx + c = 0", "Methods: factorisation, completing the square, formula", "Discriminant determines nature of roots", "Roots are real or complex"] },
            { no: 5, title: "Arithmetic Progressions", topics: ["AP and its terms, n-th term, sum of first n terms"], concepts: ["AP has a constant common difference", "n-th term: aₙ = a + (n−1)d", "Sum: Sₙ = n/2[2a + (n−1)d]", "AP appears in daily life", "Formulas calculate terms and sums"] },
            { no: 6, title: "Triangles", topics: ["Similarity, criteria for similarity, Pythagoras theorem and its converse"], concepts: ["Similar triangles have same shape", "Criteria: AA, SSS, SAS", "Pythagoras: a² + b² = c² in right triangle", "Converse also holds", "Similarity proves geometric properties"] },
            { no: 7, title: "Coordinate Geometry", topics: ["Distance formula, section formula, area of triangle"], concepts: ["Distance formula finds distance between points", "Section formula divides a line segment", "Area of triangle uses coordinates", "Coordinate geometry links algebra and geometry", "Formulas solve problems"] },
            { no: 8, title: "Introduction to Trigonometry", topics: ["Trigonometric ratios, ratios of specific angles, trigonometric identities"], concepts: ["Trigonometry studies triangles", "Ratios: sin, cos, tan, cosec, sec, cot", "Specific angles: 0°, 30°, 45°, 60°, 90°", "Identities: sin²θ + cos²θ = 1", "Trigonometry has many applications"] },
            { no: 9, title: "Some Applications of Trigonometry", topics: ["Height and distance, angle of elevation and depression"], concepts: ["Trigonometry measures heights and distances", "Angle of elevation is above horizontal", "Angle of depression is below horizontal", "Real-life applications: towers, buildings", "Formulas solve problems"] },
            { no: 10, title: "Circles", topics: ["Tangent to a circle, number of tangents from a point"], concepts: ["Tangent touches circle at one point", "Tangent is perpendicular to radius", "Number of tangents from a point varies", "Circle theorems solve problems", "Circles have many properties"] },
            { no: 11, title: "Constructions", topics: ["Division of line segment, constructing tangents to a circle"], concepts: ["Constructions use ruler and compass", "Line segments are divided in ratios", "Tangents are constructed to circles", "Accuracy is important", "Constructions follow a sequence"] },
            { no: 12, title: "Areas Related to Circles", topics: ["Perimeter and area of a circle, areas of sector and segment"], concepts: ["Circle area = πr², perimeter = 2πr", "Sector is a part of a circle", "Segment is between a chord and arc", "Formulas calculate areas", "Areas are used in real life"] },
            { no: 13, title: "Surface Areas and Volumes", topics: ["Combination of solids, conversion of solids, frustum of a cone"], concepts: ["Surface area is the total outer area", "Volume is the space inside", "Solids can be combined and converted", "Frustum is a part of a cone", "Formulas calculate areas and volumes"] },
            { no: 14, title: "Statistics", topics: ["Mean, median, mode of grouped data, cumulative frequency graph (ogive)"], concepts: ["Statistics studies data", "Mean, median, mode measure central tendency", "Grouped data uses class intervals", "Ogive shows cumulative frequency", "Data analysis reveals patterns"] },
            { no: 15, title: "Probability", topics: ["Theoretical probability, complementary events"], concepts: ["Probability measures likelihood", "Theoretical probability uses equally likely outcomes", "Complementary events sum to 1", "Probability ranges from 0 to 1", "Probability is used in decision-making"] }
        ]
    },
    science10: {
        title: "Science", icon: "🔬", board: "NCERT",
        textbook: "Science (Class 10)",
        chapters: [
            { no: 1, title: "Chemical Reactions and Equations", topics: ["Types of chemical reactions, balancing equations, effects of oxidation reactions"], concepts: ["Chemical reactions form new substances", "Equations represent reactions", "Balancing conserves mass", "Types: combination, decomposition, displacement, double displacement", "Oxidation and reduction occur together"] },
            { no: 2, title: "Acids, Bases and Salts", topics: ["Chemical properties, pH scale, salts and their uses"], concepts: ["Acids are sour and turn litmus red", "Bases are bitter and turn litmus blue", "pH scale measures acidity/basicity", "Salts are formed by neutralization", "Acids, bases, and salts have many uses"] },
            { no: 3, title: "Metals and Non-metals", topics: ["Physical and chemical properties, reactivity series, extraction of metals, corrosion"], concepts: ["Metals are shiny and conductive", "Non-metals are dull and insulating", "Reactivity series ranks metals", "Extraction involves reduction", "Corrosion damages metals"] },
            { no: 4, title: "Carbon and its Compounds", topics: ["Bonding in carbon, versatile nature, chemical properties, soaps and detergents"], concepts: ["Carbon forms four covalent bonds", "Carbon compounds are diverse", "Catenation allows long chains", "Soaps and detergents clean", "Organic chemistry studies carbon"] },
            { no: 5, title: "Life Processes", topics: ["Nutrition, respiration, transportation, excretion, in plants and animals"], concepts: ["Life processes maintain life", "Nutrition provides energy", "Respiration releases energy", "Transportation moves substances", "Excretion removes waste"] },
            { no: 6, title: "Control and Coordination", topics: ["Nervous system, reflex action, hormones in animals and plants"], concepts: ["Control and coordination maintain homeostasis", "Nervous system transmits signals", "Reflex action is involuntary", "Hormones regulate functions", "Plants use hormones for growth"] },
            { no: 7, title: "How Do Organisms Reproduce", topics: ["Asexual and sexual reproduction, reproduction in plants and humans, reproductive health"], concepts: ["Reproduction ensures species survival", "Asexual reproduction involves one parent", "Sexual reproduction involves two parents", "Reproductive health is important", "Contraception prevents pregnancy"] },
            { no: 8, title: "Heredity and Evolution", topics: ["Mendel's laws, sex determination, evolution and classification"], concepts: ["Heredity passes traits to offspring", "Mendel's laws explain inheritance", "Sex is determined by chromosomes", "Evolution explains diversity", "Classification organizes life"] },
            { no: 9, title: "Light - Reflection and Refraction", topics: ["Reflection by spherical mirrors, refraction, lenses, lens formula and magnification"], concepts: ["Light reflects off surfaces", "Spherical mirrors form images", "Refraction bends light", "Lenses refract light", "Formulas calculate image properties"] },
            { no: 10, title: "The Human Eye and the Colourful World", topics: ["Structure of eye, defects of vision, dispersion, scattering of light"], concepts: ["The eye forms images on the retina", "Defects: myopia, hypermetropia, presbyopia", "Dispersion splits white light", "Scattering causes sky color", "Vision is essential"] },
            { no: 11, title: "Electricity", topics: ["Ohm's law, resistance, resistivity, series and parallel circuits, heating effect"], concepts: ["Ohm's law: V = IR", "Resistance opposes current", "Series and parallel circuits differ", "Heating effect powers appliances", "Electricity has many uses"] },
            { no: 12, title: "Magnetic Effects of Electric Current", topics: ["Magnetic field, field lines, electromagnetic induction, electric motor, generator"], concepts: ["Current produces magnetic field", "Field lines show field direction", "Electromagnetic induction generates current", "Motors convert electrical to mechanical energy", "Generators convert mechanical to electrical energy"] },
            { no: 13, title: "Sources of Energy", topics: ["Conventional and non-conventional sources, environmental consequences, energy crisis"], concepts: ["Energy sources power life", "Conventional: coal, petroleum, gas", "Non-conventional: solar, wind, hydro", "Energy use has environmental impact", "Conservation is essential"] },
            { no: 14, title: "Our Environment", topics: ["Ecosystem, trophic levels, ozone depletion, waste management"], concepts: ["Ecosystem includes living and non-living", "Trophic levels show energy flow", "Ozone protects from UV radiation", "Waste management reduces pollution", "Conservation protects the environment"] },
            { no: 15, title: "Management of Natural Resources", topics: ["Conservation of resources, sustainable development, Chipko movement"], concepts: ["Natural resources are limited", "Conservation ensures sustainability", "Sustainable development meets present needs without compromising future", "Chipko movement protected forests", "Community participation is important"] }
        ]
    },
    social10: {
        title: "Social Science", icon: "🌍", board: "NCERT",
        textbook: "India and the Contemporary World II / Contemporary India II / Democratic Politics II (Class 10)",
        chapters: [
            { no: 1, title: "History - The Rise of Nationalism in Europe", topics: ["French Revolution, nationalism, unification of Germany and Italy, Greece"], concepts: ["Nationalism emerged in 19th century Europe", "French Revolution spread nationalist ideas", "Germany and Italy were unified", "Greece fought for independence", "Nationalism shaped modern Europe"] },
            { no: 2, title: "History - Nationalism in India", topics: ["Non-cooperation, Civil Disobedience, Salt March, Quit India"], concepts: ["Nationalism grew in India under British rule", "Non-cooperation movement boycotted British", "Civil Disobedience included Salt March", "Quit India demanded British exit", "Nationalism led to independence"] },
            { no: 3, title: "History - The Making of a Global World", topics: ["World economy, trade, migration, Great Depression, colonialism"], concepts: ["Globalization connects the world", "Trade and migration link economies", "Great Depression affected globally", "Colonialism exploited colonies", "Global economy is interconnected"] },
            { no: 4, title: "History - Age of Industrialisation", topics: ["Industrial Revolution, proto-industrialization, factory system, workers"], concepts: ["Industrial Revolution transformed production", "Proto-industrialization preceded factories", "Factory system centralized production", "Workers faced difficult conditions", "Industrialization changed society"] },
            { no: 5, title: "Geography - Resources and Development", topics: ["Types of resources, land use, soil types, conservation"], concepts: ["Resources are useful materials", "Land use varies by region", "Soil types affect agriculture", "Conservation ensures sustainability", "Development balances needs and conservation"] },
            { no: 6, title: "Geography - Agriculture", topics: ["Types of farming, major crops, food security, Green Revolution"], concepts: ["Agriculture produces food", "Types: subsistence, commercial", "Major crops: rice, wheat, cotton", "Food security ensures availability", "Green Revolution increased production"] },
            { no: 7, title: "Geography - Minerals and Energy Resources", topics: ["Types of minerals, energy resources, conservation, non-conventional energy"], concepts: ["Minerals are essential for industry", "Energy resources power life", "Conservation ensures sustainability", "Non-conventional energy is clean", "Resources are limited"] },
            { no: 8, title: "Geography - Life Lines of National Economy", topics: ["Transport, communication, trade, tourism"], concepts: ["Transport connects places", "Communication shares information", "Trade exchanges goods and services", "Tourism boosts economy", "Life lines support development"] },
            { no: 9, title: "Civics - Power Sharing", topics: ["Power sharing in Belgium and Sri Lanka, importance of power sharing"], concepts: ["Power sharing distributes authority", "Belgium shares power among communities", "Sri Lanka centralized power", "Power sharing prevents conflict", "Democracy requires power sharing"] },
            { no: 10, title: "Civics - Federalism", topics: ["Federalism in India, decentralisation, Panchayati Raj, women's representation"], concepts: ["Federalism divides power between levels", "India has a federal structure", "Decentralisation empowers local bodies", "Panchayati Raj governs villages", "Women's representation promotes equality"] }
        ]
    },
    english10: {
        title: "English", icon: "🔤", board: "NCERT",
        textbook: "First Flight (Class 10)",
        chapters: [
            { no: 1, title: "A Letter to God", topics: ["Story reading, faith and hope, vocabulary"], concepts: ["Stories convey values", "Faith and hope sustain people", "Vocabulary enhances understanding", "Compassion is a virtue", "Reading builds knowledge"] },
            { no: 2, title: "Nelson Mandela: Long Walk to Freedom", topics: ["Biography, struggle for freedom, reading passage"], concepts: ["Biographies inspire and educate", "Mandela fought against apartheid", "Freedom is a fundamental right", "Reading builds knowledge", "Courage overcomes oppression"] },
            { no: 3, title: "Two Stories about Flying", topics: ["Stories, courage and determination, reading"], concepts: ["Stories teach lessons", "Courage and determination lead to success", "Reading builds literacy", "Vocabulary aids comprehension", "Perseverance overcomes challenges"] },
            { no: 4, title: "From the Diary of Anne Frank", topics: ["Diary, WWII, reading passage"], concepts: ["Diaries record personal experiences", "WWII was a global conflict", "Anne Frank documented her life", "Reading builds knowledge", "History teaches lessons"] },
            { no: 5, title: "The Hundred Dresses", topics: ["Story, bullying and empathy, reading"], concepts: ["Bullying harms others", "Empathy understands others' feelings", "Stories convey values", "Reading builds literacy", "Kindness matters"] },
            { no: 6, title: "Misunderstanding", topics: ["Story, communication, reading"], concepts: ["Misunderstandings arise from poor communication", "Clear communication prevents conflict", "Stories convey values", "Reading builds literacy", "Understanding is important"] },
            { no: 7, title: "Glimpses of India", topics: ["Stories about India, culture, reading"], concepts: ["India has diverse culture", "Stories document life", "Reading builds knowledge", "Culture enriches life", "Diversity is India's strength"] },
            { no: 8, title: "Mijbil the Otter", topics: ["Story, animals and humans, reading"], concepts: ["Animals and humans can bond", "Stories convey values", "Reading builds literacy", "Nature inspires", "Compassion matters"] }
        ],
        grammarTopics: ["Tenses", "Modals", "Subject-verb agreement", "Determiners", "Prepositions", "Conjunctions", "Reported speech", "Voice", "Clauses", "Punctuation"]
    },
    hindi10: {
        title: "Hindi", icon: "📖", board: "NCERT",
        textbook: "Kshitij Bhag 2 (Class 10)",
        chapters: [
            { no: 1, title: "बालपन", topics: ["कहानी, पठन, रचन"], concepts: ["बचपन ज़िंदगी का अनमोल समय ह", "कहानियाँ नैतिक संदेश देती हैं", "पठन स ज्ञान वृद्धि होती ह", "रचन स अभिव्यक्ति होती ह", "अनुभव जीवन की पढ़ाई ह"] },
            { no: 2, title: "दो बैठक", topics: ["कहानी, समझ"], concepts: ["कहानियाँ नैतिक संदेश देती हैं", "पठन स ज्ञान वृद्धि होती ह", "समझ स सार निकलता ह", "अनुभव जीवन की पढ़ाई ह", "सच हमेशा जीतता ह"] },
            { no: 3, title: "सबसे पुरासच", topics: ["कहानी, समझ"], concepts: ["कहानियाँ सत्य को उजागर करती हैं", "समझ स सार निकलता ह", "पठन स ज्ञान वृद्धि होती ह", "अनुभव जीवन की सबसे बड़ी पढ़ाई ह", "सच हमेशा जीतता ह"] },
            { no: 4, title: "चिंखोली", topics: ["कहानी, पठन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "पठन स ज्ञान वृद्धि होती ह", "समझ स सार निकलता ह", "अनुभव जीवन की पढ़ाई ह", "कहानियाँ नैतिक संदेश देती हैं"] },
            { no: 5, title: "पतंग", topics: ["कहानी, रचन"], concepts: ["कहानियाँ मनोरंजन और शिक्षा देती हैं", "रचन स अभिव्यक्ति होती ह", "पतंग उड़ान की प्रतीक ह", "पठन स ज्ञान वृद्धि होती ह", "खेल और शिक्षा दोनों ज़रूरी हैं"] },
            { no: 6, title: "अंधापन", topics: ["कहानी, समसामयिकी"], concepts: ["कहानियाँ सामाजिक मुद्दों को उठाती हैं", "समसामयिकी स जगत जानकारी मिलती ह", "पठन स ज्ञान वृद्धि होती ह", "समझ स सार निकलता ह", "सामाजिक चेतना ज़रूरी ह"] }
        ],
        grammarTopics: ["संज्ञा", "सर्वनाम", "क्रिया", "विशेषण", "समसामयिकी", "लिंग", "वचन", "संधि", "समास", "अलंकार"]
    },

    // ==================== CLASS 11 ====================
    math11: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Mathematics (Class 11)",
        chapters: [
            { no: 1, title: "Sets", topics: ["Types of sets, operations on sets, Venn diagrams, Cartesian product"], concepts: ["A set is a collection of well-defined objects", "Types: empty, finite, infinite, singleton", "Operations: union, intersection, difference, complement", "Venn diagrams visualize set operations", "Cartesian product forms ordered pairs"] },
            { no: 2, title: "Relations and Functions", topics: ["Types of relations, functions, domain, range, algebra of functions"], concepts: ["A relation links elements of two sets", "A function assigns each input to one output", "Domain is the set of inputs", "Range is the set of outputs", "Functions can be combined algebraically"] },
            { no: 3, title: "Trigonometric Functions", topics: ["Angles, radians, trigonometric functions and identities, equations"], concepts: ["Angles are measured in degrees or radians", "Trigonometric ratios relate sides of a right triangle", "Identities: sin²x + cos²x = 1", "Trigonometric equations have multiple solutions", "Trigonometry has many applications"] },
            { no: 4, title: "Principle of Mathematical Induction", topics: ["Motivation, process of induction, applications"], concepts: ["Induction proves statements for all natural numbers", "Base case verifies the first statement", "Inductive step proves the next", "Induction is a powerful proof technique", "Applications include sums and divisibility"] },
            { no: 5, title: "Complex Numbers and Quadratic Equations", topics: ["Complex numbers, algebra, Argand plane, quadratic equations"], concepts: ["Complex numbers have real and imaginary parts", "i² = −1", "Argand plane represents complex numbers", "Quadratic equations may have complex roots", "Complex numbers extend the real number system"] },
            { no: 6, title: "Linear Inequalities", topics: ["Algebraic and graphical solutions, linear inequalities in two variables"], concepts: ["Inequalities compare expressions", "Algebraic solutions find ranges", "Graphical solutions show regions", "Linear inequalities in two variables form half-planes", "Inequalities model constraints"] },
            { no: 7, title: "Permutations and Combinations", topics: ["Fundamental principle of counting, permutations, combinations, applications"], concepts: ["Permutations arrange objects in order", "Combinations select objects without order", "Fundamental principle: multiply choices", "nPr and nCr formulas count arrangements", "Applications include probability and counting"] },
            { no: 8, title: "Binomial Theorem", topics: ["Binomial theorem for positive integral index, general and middle terms"], concepts: ["Binomial theorem expands (a+b)ⁿ", "Coefficients follow Pascal's triangle", "General term finds specific terms", "Middle term is the central term", "Applications include approximations"] },
            { no: 9, title: "Sequences and Series", topics: ["Arithmetic and geometric progressions, sum to n terms, special series"], concepts: ["Sequence is an ordered list", "AP has constant difference, GP has constant ratio", "Sum formulas calculate totals", "Special series: sum of squares, cubes", "Series appear in many contexts"] },
            { no: 10, title: "Straight Lines", topics: ["Slope, angle between lines, various forms of equations, distance"], concepts: ["Slope measures steepness", "Lines can be parallel or perpendicular", "Equations: point-slope, slope-intercept, general", "Distance formula finds distance from a point", "Lines are fundamental in geometry"] },
            { no: 11, title: "Conic Sections", topics: ["Circle, parabola, ellipse, hyperbola, standard equations"], concepts: ["Conic sections are formed by cutting a cone", "Circle: all points equidistant from center", "Parabola: set of points equidistant from focus and directrix", "Ellipse and hyperbola have two foci", "Standard equations define each conic"] },
            { no: 12, title: "Introduction to Three Dimensional Geometry", topics: ["Coordinates in space, distance formula, section formula"], concepts: ["3D space has x, y, z axes", "Coordinates locate points in space", "Distance formula extends to 3D", "Section formula divides line segments", "3D geometry models real objects"] },
            { no: 13, title: "Limits and Derivatives", topics: ["Limits of functions, derivatives, algebra of derivatives"], concepts: ["Limit is the value a function approaches", "Derivative is the rate of change", "Derivative is the slope of the tangent", "Algebra of derivatives simplifies calculation", "Calculus studies change"] },
            { no: 14, title: "Mathematical Reasoning", topics: ["Statements, logical connectives, validating statements"], concepts: ["A statement is a declarative sentence", "Connectives: and, or, if-then, if and only if", "Validating checks logical correctness", "Reasoning underpins mathematics", "Logic is essential for proofs"] },
            { no: 15, title: "Statistics", topics: ["Measures of dispersion, mean deviation, variance, standard deviation"], concepts: ["Statistics studies data", "Measures of dispersion show spread", "Mean deviation is average distance from mean", "Variance and standard deviation measure variability", "Statistics supports decision-making"] },
            { no: 16, title: "Probability", topics: ["Random experiments, events, axiomatic probability"], concepts: ["Probability measures likelihood", "Random experiments have uncertain outcomes", "Events are subsets of sample space", "Axiomatic approach defines probability", "Probability is used in many fields"] }
        ]
    },
    physics: {
        title: "Physics", icon: "🔬", board: "NCERT",
        textbook: "Physics Part I & II (Class 11)",
        chapters: [
            { no: 1, title: "Physical World", topics: ["Physics scope, excitement, physics, technology and society, fundamental forces"], concepts: ["Physics studies nature and its laws", "Physics drives technology", "Four fundamental forces: gravity, electromagnetism, strong, weak", "Physics explains the universe", "Physics connects to other sciences"] },
            { no: 2, title: "Units and Measurements", topics: ["SI units, measurement of length, mass, time, errors in measurement, significant figures"], concepts: ["Units standardize measurement", "SI is the international system", "Errors arise in measurement", "Significant figures indicate precision", "Accurate measurement is essential"] },
            { no: 3, title: "Motion in a Straight Line", topics: ["Position, path length, displacement, velocity, speed, acceleration, kinematic equations"], concepts: ["Motion is change in position", "Displacement is vector, distance is scalar", "Velocity is rate of change of position", "Acceleration is rate of change of velocity", "Kinematic equations describe motion"] },
            { no: 4, title: "Motion in a Plane", topics: ["Vectors, scalar quantities, projectile motion, uniform circular motion"], concepts: ["Vectors have magnitude and direction", "Scalars have only magnitude", "Projectile motion follows a parabolic path", "Uniform circular motion has constant speed", "Vector addition combines motions"] },
            { no: 5, title: "Laws of Motion", topics: ["Newton's laws, inertia, momentum, friction, circular motion"], concepts: ["Newton's first law: inertia", "Newton's second law: F = ma", "Newton's third law: action-reaction", "Momentum is conserved", "Friction opposes motion"] },
            { no: 6, title: "Work, Energy and Power", topics: ["Work-energy theorem, kinetic and potential energy, conservation of energy, power"], concepts: ["Work is done when force moves an object", "Energy is the capacity to do work", "Kinetic and potential energy interconvert", "Energy is conserved", "Power is the rate of doing work"] },
            { no: 7, title: "Systems of Particles and Rotational Motion", topics: ["Centre of mass, torque, angular momentum, moment of inertia, rotational dynamics"], concepts: ["Centre of mass is the average position", "Torque causes rotation", "Angular momentum is conserved", "Moment of inertia resists rotation", "Rotational motion parallels linear motion"] },
            { no: 8, title: "Gravitation", topics: ["Kepler's laws, universal law of gravitation, gravitational potential energy, escape speed"], concepts: ["Kepler's laws describe planetary motion", "Every mass attracts every other mass", "Gravitational potential energy depends on position", "Escape speed is the minimum to leave a planet", "Gravitation governs celestial motion"] },
            { no: 9, title: "Mechanical Properties of Solids", topics: ["Elastic behaviour, stress, strain, stress-strain curve, elastic moduli"], concepts: ["Solids deform under stress", "Stress is force per unit area", "Strain is the deformation", "Hooke's law: stress ∝ strain", "Elastic moduli measure stiffness"] },
            { no: 10, title: "Mechanical Properties of Fluids", topics: ["Pressure, streamline flow, Bernoulli's principle, viscosity, surface tension"], concepts: ["Fluids flow and take container shape", "Pressure is force per unit area", "Bernoulli's principle relates pressure and speed", "Viscosity resists flow", "Surface tension makes surfaces contract"] },
            { no: 11, title: "Thermal Properties of Matter", topics: ["Temperature, heat, thermal expansion, specific heat, calorimetry, heat transfer"], concepts: ["Temperature measures hotness", "Heat is energy transfer", "Thermal expansion changes size", "Specific heat is heat capacity per unit mass", "Heat transfers by conduction, convection, radiation"] },
            { no: 12, title: "Thermodynamics", topics: ["Thermodynamic variables, state equations, laws of thermodynamics, heat engines"], concepts: ["Thermodynamics studies heat and work", "State variables describe a system", "First law: energy is conserved", "Second law: entropy increases", "Heat engines convert heat to work"] },
            { no: 13, title: "Kinetic Theory", topics: ["Kinetic theory of gases, ideal gas equation, degrees of freedom, equipartition of energy"], concepts: ["Gases consist of moving particles", "Ideal gas: PV = nRT", "Degrees of freedom count independent motions", "Energy is equally distributed", "Kinetic theory explains gas behavior"] },
            { no: 14, title: "Oscillations", topics: ["Periodic motion, simple harmonic motion, energy in SHM, damped and forced oscillations"], concepts: ["Periodic motion repeats at intervals", "SHM is motion under restoring force", "Energy oscillates between kinetic and potential", "Damping reduces amplitude over time", "Forced oscillations occur under external force"] },
            { no: 15, title: "Waves", topics: ["Transverse and longitudinal waves, wave speed, superposition, standing waves, beats, Doppler effect"], concepts: ["Waves transfer energy without matter transfer", "Transverse waves oscillate perpendicular to motion", "Longitudinal waves oscillate parallel to motion", "Superposition combines waves", "Doppler effect changes frequency with motion"] }
        ]
    },
    chemistry: {
        title: "Chemistry", icon: "🧪", board: "NCERT",
        textbook: "Chemistry Part I & II (Class 11)",
        chapters: [
            { no: 1, title: "Some Basic Concepts of Chemistry", topics: ["Importance of chemistry, atomic and molecular masses, mole concept, stoichiometry"], concepts: ["Chemistry studies matter and its changes", "Atomic and molecular masses are relative", "Mole connects macro and micro scales", "Stoichiometry calculates amounts in reactions", "Chemistry underpins many fields"] },
            { no: 2, title: "Structure of Atom", topics: ["Subatomic particles, atomic models, quantum mechanical model, electronic configuration"], concepts: ["Atoms have protons, neutrons, and electrons", "Quantum model describes electron behavior", "Orbitals are regions of electron probability", "Electronic configuration determines properties", "Atomic structure explains the periodic table"] },
            { no: 3, title: "Classification of Elements and Periodicity", topics: ["Modern periodic law, periodic trends, electronic configuration and elements"], concepts: ["Elements are arranged by atomic number", "Periodic trends: atomic size, ionization energy, electronegativity", "Electronic configuration determines position", "Groups and periods organize elements", "Periodicity predicts properties"] },
            { no: 4, title: "Chemical Bonding and Molecular Structure", topics: ["Ionic and covalent bonds, VSEPR theory, hybridisation, molecular orbital theory"], concepts: ["Bonds hold atoms together", "Ionic bonds transfer electrons", "Covalent bonds share electrons", "VSEPR predicts molecular shape", "Hybridisation explains bonding geometry"] },
            { no: 5, title: "Thermodynamics", topics: ["Thermodynamic terms, first law, enthalpy, Hess's law, entropy, Gibbs energy"], concepts: ["Thermodynamics studies energy changes", "First law: energy is conserved", "Enthalpy is heat content", "Hess's law: total enthalpy is path-independent", "Gibbs energy predicts spontaneity"] },
            { no: 6, title: "Equilibrium", topics: ["Equilibrium in physical and chemical processes, ionic equilibrium, acids and bases, buffers"], concepts: ["Equilibrium is a dynamic balance", "Equilibrium constant quantifies balance", "Le Chatelier's principle predicts shifts", "Acids and bases ionize in water", "Buffers resist pH change"] },
            { no: 7, title: "Redox Reactions", topics: ["Oxidation and reduction, oxidation number, balancing redox reactions, electrochemical cells"], concepts: ["Oxidation is loss of electrons", "Reduction is gain of electrons", "Oxidation number tracks electron transfer", "Redox reactions power cells", "Balancing ensures conservation"] },
            { no: 8, title: "Organic Chemistry - Some Basic Principles", topics: ["IUPAC nomenclature, isomerism, mechanisms of organic reactions"], concepts: ["Organic chemistry studies carbon compounds", "IUPAC names follow rules", "Isomers have same formula, different structure", "Mechanisms show reaction steps", "Functional groups determine reactivity"] },
            { no: 9, title: "Hydrocarbons", topics: ["Alkanes, alkenes, alkynes, aromatic hydrocarbons, properties and reactions"], concepts: ["Hydrocarbons contain only carbon and hydrogen", "Alkanes are saturated, alkenes and alkynes are unsaturated", "Aromatic hydrocarbons have benzene rings", "Reactions depend on bond type", "Hydrocarbons are fuels and feedstocks"] },
            { no: 10, title: "Environmental Chemistry", topics: ["Atmospheric pollution, water pollution, green chemistry"], concepts: ["Pollution harms the environment", "Atmospheric pollution affects health and climate", "Water pollution harms ecosystems", "Green chemistry designs safer processes", "Sustainability is essential"] }
        ]
    },
    biology: {
        title: "Biology", icon: "🔬", board: "NCERT",
        textbook: "Biology (Class 11)",
        chapters: [
            { no: 1, title: "The Living World", topics: ["What is living, biodiversity, taxonomy, taxonomic categories"], concepts: ["Living things have specific characteristics", "Biodiversity is the variety of life", "Taxonomy classifies organisms", "Taxonomic categories: kingdom to species", "Classification aids study"] },
            { no: 2, title: "Biological Classification", topics: ["Five kingdom classification, Monera, Protista, Fungi, Plantae, Animalia"], concepts: ["Five kingdoms organize life", "Monera: bacteria and archaea", "Protista: single-celled eukaryotes", "Fungi: decomposers", "Plantae and Animalia: multicellular"] },
            { no: 3, title: "Plant Kingdom", topics: ["Classification of plants, algae, bryophytes, pteridophytes, gymnosperms, angiosperms"], concepts: ["Plants are classified by complexity", "Algae are simple plants", "Bryophytes are non-vascular", "Pteridophytes are vascular without seeds", "Gymnosperms and angiosperms have seeds"] },
            { no: 4, title: "Animal Kingdom", topics: ["Classification of animals, phyla, chordates and non-chordates"], concepts: ["Animals are classified by features", "Phyla group related animals", "Chordates have a notochord", "Non-chordates lack a notochord", "Classification reflects evolution"] },
            { no: 5, title: "Morphology of Flowering Plants", topics: ["Root, stem, leaf, inflorescence, flower, fruit and seed"], concepts: ["Flowering plants have specialized organs", "Root absorbs water and minerals", "Stem supports and transports", "Leaf is the site of photosynthesis", "Flower, fruit, and seed aid reproduction"] },
            { no: 6, title: "Anatomy of Flowering Plants", topics: ["Tissues, tissue systems, anatomy of root, stem, leaf"], concepts: ["Tissues are groups of similar cells", "Tissue systems: dermal, vascular, ground", "Root, stem, and leaf have specific anatomy", "Xylem and phloem transport", "Anatomy reveals function"] },
            { no: 7, title: "Structural Organisation in Animals", topics: ["Tissues, organ systems, cockroach, frog anatomy"], concepts: ["Animals have organized structures", "Tissues combine to form organs", "Organs form organ systems", "Cockroach and frog show animal anatomy", "Structure supports function"] },
            { no: 8, title: "Cell: The Unit of Life", topics: ["Cell theory, plant and animal cells, cell organelles, structures"], concepts: ["Cell is the basic unit of life", "Cell theory: all living things are made of cells", "Plant cells have cell walls and chloroplasts", "Animal cells lack cell walls", "Organelles perform specific functions"] },
            { no: 9, title: "Biomolecules", topics: ["Carbohydrates, proteins, lipids, nucleic acids, enzymes"], concepts: ["Biomolecules are the building blocks of life", "Carbohydrates provide energy", "Proteins perform many functions", "Lipids store energy and form membranes", "Nucleic acids store genetic information"] },
            { no: 10, title: "Cell Cycle and Cell Division", topics: ["Cell cycle, mitosis, meiosis"], concepts: ["Cell cycle is the life of a cell", "Mitosis produces identical cells", "Meiosis produces gametes", "Cell division enables growth and reproduction", "Division is regulated"] },
            { no: 11, title: "Transport in Plants", topics: ["Diffusion, osmosis, plasmolysis, long distance transport, transpiration"], concepts: ["Plants transport water and nutrients", "Diffusion and osmosis move substances", "Transpiration pulls water up", "Xylem and phloem transport", "Transport supports growth"] },
            { no: 12, title: "Mineral Nutrition", topics: ["Essential minerals, macro and micronutrients, nitrogen metabolism"], concepts: ["Minerals are essential for plant growth", "Macronutrients are needed in large amounts", "Micronutrients are needed in small amounts", "Nitrogen is crucial for proteins", "Deficiency causes disorders"] },
            { no: 13, title: "Photosynthesis in Higher Plants", topics: ["Photosynthetic pigments, light and dark reactions, C3 and C4 pathways, photorespiration"], concepts: ["Photosynthesis converts light to chemical energy", "Pigments capture light", "Light reactions produce ATP and NADPH", "Dark reactions fix CO2", "C3 and C4 plants differ in efficiency"] },
            { no: 14, title: "Respiration in Plants", topics: ["Glycolysis, fermentation, aerobic respiration, respiratory quotient"], concepts: ["Respiration releases energy from glucose", "Glycolysis breaks down glucose", "Aerobic respiration uses oxygen", "Fermentation occurs without oxygen", "RQ indicates fuel type"] },
            { no: 15, title: "Plant Growth and Development", topics: ["Plant growth regulators, photoperiodism, vernalisation"], concepts: ["Growth is irreversible increase in size", "Plant growth regulators control growth", "Photoperiodism responds to day length", "Vernalisation induces flowering", "Growth is regulated by hormones"] },
            { no: 16, title: "Digestion and Absorption", topics: ["Digestive system, digestion of food, absorption and assimilation"], concepts: ["Digestion breaks down food", "Enzymes catalyze digestion", "Absorption takes nutrients into blood", "Assimilation uses nutrients", "Digestive system is organized"] },
            { no: 17, title: "Breathing and Exchange of Gases", topics: ["Respiratory organs, mechanism of breathing, transport of gases"], concepts: ["Breathing exchanges gases", "Lungs are the respiratory organs", "Oxygen is transported to cells", "CO2 is removed from cells", "Breathing is regulated"] },
            { no: 18, title: "Body Fluids and Circulation", topics: ["Blood, lymph, circulatory systems, cardiac cycle, ECG"], concepts: ["Blood transports substances", "Lymph is part of the immune system", "Circulatory systems move blood", "Cardiac cycle pumps blood", "ECG records heart activity"] },
            { no: 19, title: "Excretory Products and their Elimination", topics: ["Excretory products, osmoregulation, human excretory system, urine formation"], concepts: ["Excretion removes waste", "Kidneys filter blood", "Urine formation involves filtration, reabsorption, secretion", "Osmoregulation maintains water balance", "Excretion maintains homeostasis"] },
            { no: 20, title: "Locomotion and Movement", topics: ["Types of movement, muscle contraction, skeletal system, joints"], concepts: ["Locomotion moves the body", "Muscles contract to produce movement", "Skeletal system supports the body", "Joints allow movement", "Movement is coordinated"] },
            { no: 21, title: "Neural Control and Coordination", topics: ["Neuron, nervous system, reflex action, sensory reception"], concepts: ["Neurons transmit signals", "Nervous system coordinates functions", "Reflex action is involuntary", "Sensory reception detects stimuli", "Coordination maintains homeostasis"] },
            { no: 22, title: "Chemical Coordination and Integration", topics: ["Endocrine glands, hormones, mechanism of hormone action"], concepts: ["Endocrine glands secrete hormones", "Hormones regulate body functions", "Hormones act on target organs", "Feedback regulates hormone levels", "Chemical coordination maintains balance"] }
        ]
    },
    business: {
        title: "Business Studies", icon: "💼", board: "NCERT",
        textbook: "Business Studies (Class 11)",
        chapters: [
            { no: 1, title: "Nature and Purpose of Business", topics: ["Business, profession, employment, economic and non-economic activities"], concepts: ["Business produces goods and services", "Profession requires specialized knowledge", "Employment provides income", "Economic activities generate value", "Business drives the economy"] },
            { no: 2, title: "Forms of Business Organisations", topics: ["Sole proprietorship, partnership, joint stock company, co-operative societies"], concepts: ["Sole proprietorship is owned by one", "Partnership has two or more owners", "Joint stock company has shareholders", "Co-operatives are member-owned", "Forms differ in liability and control"] },
            { no: 3, title: "Private, Public and Global Enterprises", topics: ["Public sector, private sector, multinational corporations"], concepts: ["Public sector is government-owned", "Private sector is privately owned", "MNCs operate in multiple countries", "Enterprise type affects operations", "Globalization connects economies"] },
            { no: 4, title: "Business Services", topics: ["Banking, insurance, transportation, communication"], concepts: ["Services support business", "Banking manages money", "Insurance protects against risk", "Transportation moves goods", "Communication shares information"] },
            { no: 5, title: "Emerging Modes of Business", topics: ["E-business, outsourcing, B2B, B2C"], concepts: ["E-business uses technology", "Outsourcing delegates tasks", "B2B is business-to-business", "B2C is business-to-consumer", "Technology transforms business"] },
            { no: 6, title: "Social Responsibility of Business", topics: ["Business and society, environmental responsibility, consumer protection"], concepts: ["Business has social responsibilities", "Environmental responsibility protects nature", "Consumer protection ensures fair treatment", "Ethics guide business conduct", "Sustainability is important"] },
            { no: 7, title: "Formation of a Company", topics: ["Promotion, incorporation, capital subscription"], concepts: ["Promotion initiates a company", "Incorporation makes it legal", "Capital subscription raises funds", "Documents are required", "Formation follows legal procedures"] },
            { no: 8, title: "Sources of Business Finance", topics: ["Owner's funds, borrowed funds, shares, debentures, loans"], concepts: ["Finance funds business", "Owner's funds: equity", "Borrowed funds: debt", "Shares represent ownership", "Debentures are debt instruments"] },
            { no: 9, title: "Small Business and Entrepreneurship", topics: ["Small scale industries, self-employment, entrepreneurial skills"], concepts: ["Small business drives employment", "Entrepreneurship creates ventures", "Self-employment provides independence", "Entrepreneurial skills are learnable", "Small business supports economy"] },
            { no: 10, title: "Retail Business", topics: ["Types of retail, online retail, franchise"], concepts: ["Retail sells to consumers", "Types: store and online", "Online retail grows rapidly", "Franchise licenses a brand", "Retail meets consumer needs"] }
        ]
    },
    accountancy: {
        title: "Accountancy", icon: "📊", board: "NCERT",
        textbook: "Accountancy (Class 11)",
        chapters: [
            { no: 1, title: "Theory Base of Accounting", topics: ["Accounting concepts, conventions, principles"], concepts: ["Accounting records financial transactions", "Concepts guide accounting practice", "Conventions ensure consistency", "Principles standardize reporting", "Accounting provides information"] },
            { no: 2, title: "Accounting Process", topics: ["Journal, ledger, posting, trial balance"], concepts: ["Journal records transactions", "Ledger classifies transactions", "Posting transfers to ledger", "Trial balance checks accuracy", "Process ensures accuracy"] },
            { no: 3, title: "Business Documents", topics: ["Source documents, vouchers, invoices"], concepts: ["Source documents evidence transactions", "Vouchers authorize transactions", "Invoices record sales", "Documents support records", "Documentation ensures accountability"] },
            { no: 4, title: "Depreciation", topics: ["Methods of depreciation, accounting for depreciation"], concepts: ["Depreciation allocates asset cost", "Methods: straight line, diminishing balance", "Depreciation reflects wear and tear", "Accounting records depreciation", "Depreciation affects profit"] },
            { no: 5, title: "Banks and Bank Reconciliation Statement", topics: ["Bank pass book, BRS preparation"], concepts: ["Bank pass book records transactions", "BRS reconciles bank and book balances", "Differences arise from timing", "BRS ensures accuracy", "Reconciliation prevents errors"] },
            { no: 6, title: "Rectification of Errors", topics: ["Types of errors, detection and rectification"], concepts: ["Errors affect accuracy", "Types: errors of principle, omission, commission", "Detection finds errors", "Rectification corrects errors", "Accuracy is essential"] },
            { no: 7, title: "Financial Statements of Sole Proprietorship", topics: ["Trading, P&L account, balance sheet"], concepts: ["Financial statements report performance", "Trading account calculates gross profit", "P&L account calculates net profit", "Balance sheet shows financial position", "Statements inform decisions"] }
        ]
    },

    // ==================== CLASS 12 ====================
    math12: {
        title: "Mathematics", icon: "🔢", board: "NCERT",
        textbook: "Mathematics (Class 12)",
        chapters: [
            { no: 1, title: "Relations and Functions", topics: ["Types of relations, functions, inverse trigonometric functions"], concepts: ["Relations link elements of sets", "Functions assign one output per input", "Inverse trigonometric functions reverse trig functions", "Domain and range define functions", "Functions model relationships"] },
            { no: 2, title: "Inverse Trigonometric Functions", topics: ["Definition, range, domain, properties"], concepts: ["Inverse trig functions reverse trig functions", "Domain and range are restricted", "Properties simplify calculations", "Inverse functions are used in calculus", "Graphs are reflections"] },
            { no: 3, title: "Matrices", topics: ["Types of matrices, operations, transpose, symmetric, skew-symmetric"], concepts: ["Matrices are rectangular arrays", "Operations: addition, multiplication, scalar", "Transpose swaps rows and columns", "Symmetric and skew-symmetric have special properties", "Matrices solve systems of equations"] },
            { no: 4, title: "Determinants", topics: ["Determinant of a matrix, properties, area of triangle, adjoint, inverse"], concepts: ["Determinant is a scalar value", "Properties simplify calculation", "Area of triangle uses determinant", "Adjoint and inverse are related", "Determinants solve systems"] },
            { no: 5, title: "Continuity and Differentiability", topics: ["Continuity, differentiability, chain rule, derivatives of inverse trigonometric functions"], concepts: ["Continuity means no breaks", "Differentiability means smooth", "Chain rule differentiates composite functions", "Derivatives of inverse trig functions exist", "Calculus studies change"] },
            { no: 6, title: "Application of Derivatives", topics: ["Rate of change, increasing/decreasing functions, tangents and normals, maxima and minima"], concepts: ["Derivatives measure rate of change", "Functions increase or decrease", "Tangents and normals are lines", "Maxima and minima are extrema", "Derivatives optimize"] },
            { no: 7, title: "Integrals", topics: ["Integration as inverse of differentiation, methods of integration, definite integrals"], concepts: ["Integration is the inverse of differentiation", "Methods: substitution, by parts, partial fractions", "Definite integrals calculate area", "Indefinite integrals find antiderivatives", "Calculus studies accumulation"] },
            { no: 8, title: "Application of Integrals", topics: ["Area under curves, area between curves"], concepts: ["Integrals calculate area", "Area under a curve is a definite integral", "Area between curves uses subtraction", "Integration solves geometric problems", "Applications are widespread"] },
            { no: 9, title: "Differential Equations", topics: ["Order and degree, general and particular solutions, methods of solving"], concepts: ["Differential equations involve derivatives", "Order is the highest derivative", "Degree is the power of the highest derivative", "General solution has constants", "Particular solution satisfies conditions"] },
            { no: 10, title: "Vector Algebra", topics: ["Types of vectors, operations, dot and cross product, scalar triple product"], concepts: ["Vectors have magnitude and direction", "Operations: addition, scalar multiplication", "Dot product is a scalar", "Cross product is a vector", "Scalar triple product finds volume"] },
            { no: 11, title: "Three Dimensional Geometry", topics: ["Direction cosines, equations of line and plane, angle between lines, planes, distance"], concepts: ["Direction cosines describe direction", "Lines and planes have equations", "Angles between lines and planes are calculated", "Distance formulas find distances", "3D geometry models space"] },
            { no: 12, title: "Linear Programming", topics: ["Introduction, optimization, graphical method"], concepts: ["Linear programming optimizes", "Objective function is maximized or minimized", "Constraints limit solutions", "Graphical method finds optimal solution", "Optimization is used in decision-making"] },
            { no: 13, title: "Probability", topics: ["Conditional probability, Bayes' theorem, random variables, probability distributions, binomial distribution"], concepts: ["Conditional probability depends on an event", "Bayes' theorem updates probabilities", "Random variables assign numbers to outcomes", "Distributions describe probabilities", "Binomial distribution models repeated trials"] }
        ]
    },
    physics12: {
        title: "Physics", icon: "🔬", board: "NCERT",
        textbook: "Physics Part I & II (Class 12)",
        chapters: [
            { no: 1, title: "Electric Charges and Fields", topics: ["Electric charge, Coulomb's law, electric field, field lines, flux, Gauss's law"], concepts: ["Charge is a fundamental property", "Coulomb's law describes force between charges", "Electric field is force per unit charge", "Field lines show field direction", "Gauss's law relates flux and charge"] },
            { no: 2, title: "Electrostatic Potential and Capacitance", topics: ["Electric potential, potential difference, capacitors, energy stored"], concepts: ["Potential is work per unit charge", "Potential difference drives current", "Capacitors store charge", "Energy is stored in capacitors", "Capacitance depends on geometry"] },
            { no: 3, title: "Current Electricity", topics: ["Electric current, Ohm's law, resistance, Kirchhoff's laws, Wheatstone bridge, potentiometer"], concepts: ["Current is flow of charge", "Ohm's law: V = IR", "Resistance opposes current", "Kirchhoff's laws analyze circuits", "Wheatstone bridge measures resistance"] },
            { no: 4, title: "Moving Charges and Magnetism", topics: ["Magnetic field, Biot-Savart law, Ampere's law, force on moving charge, current loop"], concepts: ["Moving charges create magnetic fields", "Biot-Savart law calculates field", "Ampere's law relates field and current", "Force acts on moving charges in fields", "Current loops create magnetic moments"] },
            { no: 5, title: "Magnetism and Matter", topics: ["Magnetic dipole, Earth's magnetism, magnetic properties of materials"], concepts: ["Magnetic dipoles have north and south poles", "Earth has a magnetic field", "Materials respond to magnetic fields", "Diamagnetic, paramagnetic, ferromagnetic", "Magnetism has many applications"] },
            { no: 6, title: "Electromagnetic Induction", topics: ["Faraday's law, Lenz's law, self and mutual induction, eddy currents"], concepts: ["Changing magnetic field induces emf", "Faraday's law quantifies induction", "Lenz's law opposes change", "Self and mutual induction exist", "Eddy currents are induced in bulk"] },
            { no: 7, title: "Alternating Current", topics: ["AC voltage, RMS value, reactance, LCR circuit, resonance, transformers"], concepts: ["AC varies with time", "RMS value is effective value", "Reactance opposes AC", "LCR circuits resonate at a frequency", "Transformers change voltage"] },
            { no: 8, title: "Electromagnetic Waves", topics: ["Displacement current, EM spectrum"], concepts: ["Changing electric and magnetic fields propagate", "EM waves travel at the speed of light", "Displacement current completes circuits", "EM spectrum ranges from radio to gamma", "EM waves carry energy"] },
            { no: 9, title: "Ray Optics and Optical Instruments", topics: ["Reflection, refraction, total internal reflection, lenses, optical instruments"], concepts: ["Light reflects and refracts", "Total internal reflection occurs at critical angle", "Lenses form images", "Optical instruments use lenses and mirrors", "Optics enables vision and imaging"] },
            { no: 10, title: "Wave Optics", topics: ["Huygens' principle, interference, diffraction, polarisation"], concepts: ["Light behaves as a wave", "Huygens' principle explains wave propagation", "Interference combines waves", "Diffraction bends waves around obstacles", "Polarisation filters wave orientation"] },
            { no: 11, title: "Dual Nature of Radiation and Matter", topics: ["Photoelectric effect, matter waves, de Broglie wavelength"], concepts: ["Radiation has wave and particle nature", "Photoelectric effect shows particle nature", "Matter has wave nature", "de Broglie wavelength relates to momentum", "Quantum mechanics unifies wave and particle"] },
            { no: 12, title: "Atoms", topics: ["Atomic models, Rutherford model, Bohr model, line spectra, hydrogen atom"], concepts: ["Atoms have a nucleus and electrons", "Rutherford model discovered the nucleus", "Bohr model quantized energy levels", "Line spectra are characteristic of elements", "Hydrogen atom is the simplest"] },
            { no: 13, title: "Nuclei", topics: ["Composition of nucleus, size, mass, nuclear energy, fission, fusion"], concepts: ["Nucleus contains protons and neutrons", "Nuclear size is tiny", "Nuclear energy is released in fission and fusion", "Fission splits nuclei", "Fusion combines nuclei"] },
            { no: 14, title: "Semiconductor Electronics", topics: ["Energy bands, semiconductors, diodes, transistors, logic gates"], concepts: ["Semiconductors have intermediate conductivity", "Energy bands determine conductivity", "Diodes allow current in one direction", "Transistors amplify and switch", "Logic gates form digital circuits"] },
            { no: 15, title: "Communication Systems", topics: ["Elements of communication system, bandwidth, modulation"], concepts: ["Communication transmits information", "Elements: transmitter, channel, receiver", "Bandwidth is the range of frequencies", "Modulation encodes information", "Communication connects the world"] }
        ]
    },
    chemistry12: {
        title: "Chemistry", icon: "🧪", board: "NCERT",
        textbook: "Chemistry Part I & II (Class 12)",
        chapters: [
            { no: 1, title: "The Solid State", topics: ["Classification of solids, crystal lattices, packing, defects, electrical and magnetic properties"], concepts: ["Solids have fixed shape and volume", "Crystalline solids have ordered arrangement", "Crystal lattices define structure", "Packing efficiency varies", "Defects affect properties"] },
            { no: 2, title: "Solutions", topics: ["Types of solutions, concentration, colligative properties, Raoult's law"], concepts: ["Solutions are homogeneous mixtures", "Concentration expresses amount of solute", "Colligative properties depend on number of particles", "Raoult's law relates vapor pressure and composition", "Solutions are important in chemistry"] },
            { no: 3, title: "Electrochemistry", topics: ["Electrochemical cells, Nernst equation, conductance, batteries, corrosion"], concepts: ["Electrochemical cells convert chemical to electrical energy", "Nernst equation relates potential and concentration", "Conductance measures ability to conduct", "Batteries store energy", "Corrosion degrades metals"] },
            { no: 4, title: "Chemical Kinetics", topics: ["Rate of reaction, order, molecularity, integrated rate equations, collision theory"], concepts: ["Rate is change in concentration per time", "Order is the sum of exponents", "Molecularity is the number of reacting species", "Integrated equations relate concentration and time", "Collision theory explains reaction rates"] },
            { no: 5, title: "Surface Chemistry", topics: ["Adsorption, catalysis, colloids, emulsions"], concepts: ["Adsorption accumulates substances on surfaces", "Catalysis speeds up reactions", "Colloids have intermediate particle size", "Emulsions are liquid-liquid colloids", "Surface chemistry has applications"] },
            { no: 6, title: "General Principles and Processes of Isolation of Elements", topics: ["Occurrence of metals, concentration, extraction, refining, thermodynamic and electrochemical principles"], concepts: ["Metals occur in ores", "Concentration removes impurities", "Extraction reduces ores", "Refining purifies metals", "Thermodynamics and electrochemistry guide extraction"] },
            { no: 7, title: "The p-Block Elements", topics: ["Group 15, 16, 17, 18 elements, properties and compounds"], concepts: ["p-block elements have valence electrons in p orbitals", "Group 15: nitrogen family", "Group 16: oxygen family", "Group 17: halogens", "Group 18: noble gases"] },
            { no: 8, title: "The d- and f-Block Elements", topics: ["Transition elements, lanthanoids, actinoids, properties and compounds"], concepts: ["d-block elements are transition metals", "f-block elements are inner transition metals", "Transition metals have variable oxidation states", "Lanthanoids and actinoids have f electrons", "Properties vary across blocks"] },
            { no: 9, title: "Coordination Compounds", topics: ["Werner's theory, nomenclature, isomerism, bonding in coordination compounds"], concepts: ["Coordination compounds have a central metal and ligands", "Werner's theory explains bonding", "Nomenclature follows IUPAC rules", "Isomerism occurs in coordination compounds", "Bonding involves d orbitals"] },
            { no: 10, title: "Haloalkanes and Haloarenes", topics: ["Preparation, properties, mechanisms, environmental effects"], concepts: ["Haloalkanes have halogen on aliphatic carbon", "Haloarenes have halogen on aromatic ring", "Preparation involves substitution", "Mechanisms: SN1 and SN2", "Environmental effects include ozone depletion"] },
            { no: 11, title: "Alcohols, Phenols and Ethers", topics: ["Preparation, properties, uses"], concepts: ["Alcohols have −OH group", "Phenols have −OH on aromatic ring", "Ethers have −O− between carbons", "Preparation involves various methods", "Properties depend on functional group"] },
            { no: 12, title: "Aldehydes, Ketones and Carboxylic Acids", topics: ["Preparation, properties, mechanisms"], concepts: ["Aldehydes have −CHO group", "Ketones have C=O between carbons", "Carboxylic acids have −COOH group", "Preparation involves oxidation", "Properties depend on functional group"] },
            { no: 13, title: "Amines", topics: ["Classification, preparation, properties"], concepts: ["Amines have −NH2, −NHR, or −NR2 groups", "Classification: primary, secondary, tertiary", "Preparation involves substitution", "Properties depend on structure", "Amines are basic"] },
            { no: 14, title: "Biomolecules", topics: ["Carbohydrates, proteins, vitamins, nucleic acids"], concepts: ["Biomolecules are essential for life", "Carbohydrates provide energy", "Proteins perform many functions", "Vitamins regulate metabolism", "Nucleic acids store genetic information"] },
            { no: 15, title: "Polymers", topics: ["Classification, polymerisation, important polymers"], concepts: ["Polymers are large molecules", "Classification: natural and synthetic", "Polymerisation builds polymers", "Important polymers: nylon, polyester, rubber", "Polymers have many applications"] },
            { no: 16, title: "Chemistry in Everyday Life", topics: ["Drugs, medicines, food additives, cleaning agents"], concepts: ["Chemistry improves life", "Drugs treat diseases", "Food additives preserve and enhance food", "Cleaning agents remove dirt", "Chemistry is everywhere"] }
        ]
    },
    biology12: {
        title: "Biology", icon: "🔬", board: "NCERT",
        textbook: "Biology (Class 12)",
        chapters: [
            { no: 1, title: "Reproduction in Organisms", topics: ["Asexual and sexual reproduction, life span, reproduction phases"], concepts: ["Reproduction ensures species survival", "Asexual reproduction involves one parent", "Sexual reproduction involves two parents", "Life span varies among organisms", "Reproduction phases: juvenile, reproductive, senescent"] },
            { no: 2, title: "Sexual Reproduction in Flowering Plants", topics: ["Flower structure, pollination, double fertilisation, seed and fruit development"], concepts: ["Flowers are reproductive organs", "Pollination transfers pollen", "Double fertilisation is unique to angiosperms", "Seeds and fruits develop after fertilisation", "Reproduction ensures propagation"] },
            { no: 3, title: "Human Reproduction", topics: ["Male and female reproductive systems, gametogenesis, menstrual cycle, fertilisation"], concepts: ["Reproductive systems produce gametes", "Gametogenesis forms sperm and eggs", "Menstrual cycle regulates reproduction", "Fertilisation forms a zygote", "Reproduction is regulated by hormones"] },
            { no: 4, title: "Reproductive Health", topics: ["Reproductive health problems, STDs, contraception, MTP, infertility"], concepts: ["Reproductive health is important", "STDs are transmitted sexually", "Contraception prevents pregnancy", "MTP is medical termination of pregnancy", "Infertility can be treated"] },
            { no: 5, title: "Principles of Inheritance and Variation", topics: ["Mendel's laws, deviations, sex determination, genetic disorders"], concepts: ["Mendel's laws explain inheritance", "Deviations: incomplete dominance, codominance", "Sex is determined by chromosomes", "Genetic disorders are inherited", "Variation drives evolution"] },
            { no: 6, title: "Molecular Basis of Inheritance", topics: ["DNA structure, replication, transcription, translation, genetic code"], concepts: ["DNA stores genetic information", "Replication copies DNA", "Transcription makes RNA", "Translation makes proteins", "Genetic code is universal"] },
            { no: 7, title: "Evolution", topics: ["Origin of life, evidence of evolution, mechanism of evolution, human evolution"], concepts: ["Evolution explains diversity", "Evidence: fossils, comparative anatomy, molecular", "Mechanism: natural selection, genetic drift", "Human evolution traces ancestry", "Evolution is ongoing"] },
            { no: 8, title: "Human Health and Disease", topics: ["Common diseases, immunity, AIDS, cancer, drugs and alcohol abuse"], concepts: ["Health is physical, mental, and social well-being", "Diseases are infectious or non-infectious", "Immunity defends against pathogens", "AIDS is caused by HIV", "Drugs and alcohol harm health"] },
            { no: 9, title: "Strategies for Enhancement in Food Production", topics: ["Animal husbandry, plant breeding, single cell protein"], concepts: ["Food production is enhanced by science", "Animal husbandry improves livestock", "Plant breeding enhances crops", "Single cell protein is a protein source", "Technology improves production"] },
            { no: 10, title: "Microbes in Human Welfare", topics: ["Microbes in household, industrial products, wastewater treatment, biogas"], concepts: ["Microbes are useful in many ways", "Household: curd, cheese, bread", "Industrial: antibiotics, enzymes", "Wastewater treatment uses microbes", "Biogas is produced by microbes"] },
            { no: 11, title: "Biotechnology: Principles and Processes", topics: ["Genetic engineering, restriction enzymes, cloning"], concepts: ["Biotechnology uses living systems", "Genetic engineering modifies DNA", "Restriction enzymes cut DNA", "Cloning produces identical copies", "Biotechnology has applications"] },
            { no: 12, title: "Biotechnology and its Applications", topics: ["Biotech in agriculture, medicine, ethics"], concepts: ["Biotechnology improves agriculture and medicine", "Bt crops are pest-resistant", "Insulin is produced by biotechnology", "Ethics guide biotechnology", "Applications are widespread"] },
            { no: 13, title: "Organisms and Populations", topics: ["Organism and environment, populations, interactions"], concepts: ["Organisms interact with environment", "Populations are groups of same species", "Interactions: competition, predation, symbiosis", "Adaptation helps survival", "Populations grow and decline"] },
            { no: 14, title: "Ecosystem", topics: ["Structure and function, productivity, decomposition, energy flow, ecological pyramids"], concepts: ["Ecosystems have structure and function", "Productivity is the rate of energy capture", "Decomposition recycles nutrients", "Energy flows through trophic levels", "Ecological pyramids show structure"] },
            { no: 15, title: "Biodiversity and Conservation", topics: ["Levels of biodiversity, importance, loss, conservation strategies"], concepts: ["Biodiversity is the variety of life", "Levels: genetic, species, ecosystem", "Biodiversity is important for ecosystem services", "Loss is due to human activity", "Conservation protects biodiversity"] }
        ]
    },
    business12: {
        title: "Business Studies", icon: "💼", board: "NCERT",
        textbook: "Business Studies (Class 12)",
        chapters: [
            { no: 1, title: "Nature and Significance of Management", topics: ["Management, functions, levels, skills"], concepts: ["Management coordinates activities", "Functions: planning, organizing, staffing, directing, controlling", "Levels: top, middle, lower", "Skills: technical, human, conceptual", "Management achieves goals"] },
            { no: 2, title: "Principles of Management", topics: ["Taylor's scientific management, Fayol's principles"], concepts: ["Principles guide management", "Taylor: scientific methods improve efficiency", "Fayol: 14 principles of management", "Principles are flexible", "Management is both art and science"] },
            { no: 3, title: "Business Environment", topics: ["Dimensions of business environment, importance"], concepts: ["Business environment affects operations", "Dimensions: economic, social, political, legal, technological", "Environment is dynamic", "Understanding environment aids decisions", "Adaptation is essential"] },
            { no: 4, title: "Planning", topics: ["Types of plans, planning steps, limitations"], concepts: ["Planning sets objectives and methods", "Types: strategic, tactical, operational", "Steps: define objectives, develop premises, select alternatives", "Planning has limitations", "Planning guides action"] },
            { no: 5, title: "Organising", topics: ["Organisation structure, departmentation, delegation"], concepts: ["Organising arranges resources", "Structure defines relationships", "Departmentation groups activities", "Delegation assigns authority", "Organising enables efficiency"] },
            { no: 6, title: "Staffing", topics: ["Human resource management, recruitment, selection, training"], concepts: ["Staffing provides personnel", "Recruitment attracts candidates", "Selection chooses the best", "Training develops skills", "HRM manages people"] },
            { no: 7, title: "Directing", topics: ["Motivation, leadership, communication"], concepts: ["Directing guides employees", "Motivation inspires action", "Leadership influences others", "Communication shares information", "Directing achieves goals"] },
            { no: 8, title: "Controlling", topics: ["Steps in controlling, techniques"], concepts: ["Controlling ensures goals are met", "Steps: set standards, measure performance, correct deviations", "Techniques: budgetary, ratio, audit", "Controlling improves performance", "Control is essential"] },
            { no: 9, title: "Financial Management", topics: ["Financial decisions, capital budgeting, working capital"], concepts: ["Financial management manages money", "Decisions: investment, financing, dividend", "Capital budgeting evaluates long-term investments", "Working capital manages short-term", "Finance supports operations"] },
            { no: 10, title: "Financial Markets", topics: ["Money market, capital market, stock exchange, SEBI"], concepts: ["Financial markets connect savers and investors", "Money market: short-term", "Capital market: long-term", "Stock exchange trades securities", "SEBI regulates markets"] },
            { no: 11, title: "Marketing Management", topics: ["Marketing mix, product, pricing, distribution, promotion"], concepts: ["Marketing satisfies customer needs", "Marketing mix: product, price, place, promotion", "Product meets needs", "Pricing determines value", "Promotion communicates"] },
            { no: 12, title: "Consumer Protection", topics: ["Consumer rights, REDRESSAL machinery, consumer awareness"], concepts: ["Consumers need protection", "Rights: safety, information, choice, redressal", "REDRESSAL machinery resolves disputes", "Awareness empowers consumers", "Protection ensures fairness"] }
        ]
    },
    accountancy12: {
        title: "Accountancy", icon: "📊", board: "NCERT",
        textbook: "Accountancy (Class 12)",
        chapters: [
            { no: 1, title: "Accounting for Partnership Firms - Fundamentals", topics: ["Partnership deed, profit sharing ratio, guarantees"], concepts: ["Partnership firms have multiple owners", "Partnership deed defines terms", "Profit is shared according to ratio", "Guarantees protect partners", "Accounting follows partnership rules"] },
            { no: 2, title: "Reconstitution of Partnership - Admission of Partner", topics: ["Goodwill, profit sharing ratio change, accounts"], concepts: ["Admission changes the partnership", "Goodwill represents reputation", "Profit sharing ratio changes", "Accounts are adjusted", "Reconstitution follows legal procedures"] },
            { no: 3, title: "Reconstitution of Partnership - Retirement/Death", topics: ["Settlement of account, gaining ratio"], concepts: ["Retirement or death reconstitutes the firm", "Settlement pays the outgoing partner", "Gaining ratio determines share", "Accounts are adjusted", "Reconstitution follows legal procedures"] },
            { no: 4, title: "Dissolution of Partnership Firm", topics: ["Realisation account, settlement of accounts"], concepts: ["Dissolution ends the firm", "Realisation account sells assets", "Settlement pays liabilities", "Accounts are closed", "Dissolution follows legal procedures"] },
            { no: 5, title: "Accounting for Share Capital", topics: ["Shares, issue, allotment, calls, forfeiture"], concepts: ["Shares represent ownership", "Issue offers shares to public", "Allotment allocates shares", "Calls demand payment", "Forfeiture cancels unpaid shares"] },
            { no: 6, title: "Issue and Redemption of Debentures", topics: ["Debentures, issue, redemption"], concepts: ["Debentures are debt instruments", "Issue offers debentures to public", "Redemption repays debentures", "Interest is paid periodically", "Debentures are secured"] },
            { no: 7, title: "Financial Statements of a Company", topics: ["Balance sheet, profit and loss account, notes"], concepts: ["Financial statements report performance", "Balance sheet shows financial position", "P&L account shows profit or loss", "Notes provide details", "Statements inform decisions"] },
            { no: 8, title: "Analysis of Financial Statements", topics: ["Ratio analysis, trend analysis"], concepts: ["Analysis interprets financial statements", "Ratio analysis compares relationships", "Trend analysis shows changes over time", "Analysis aids decision-making", "Interpretation reveals performance"] },
            { no: 9, title: "Cash Flow Statement", topics: ["Operating, investing, financing activities"], concepts: ["Cash flow tracks cash movements", "Operating activities are core business", "Investing activities involve assets", "Financing activities involve capital", "Cash flow assesses liquidity"] },
            { no: 10, title: "Accounting for Not-for-Profit Organisations", topics: ["Receipts and payments, income and expenditure account"], concepts: ["Not-for-profit organisations serve a cause", "Receipts and payments record cash", "Income and expenditure account shows surplus/deficit", "Balance sheet shows financial position", "Accounting follows specific rules"] }
        ]
    },
    geography: {
        title: "Geography", icon: "🌍", board: "NCERT",
        textbook: "Fundamentals of Physical Geography / India Physical Environment (Class 11)",
        chapters: [
            { no: 1, title: "Geography as a Discipline", topics: ["Scope of geography, branches"], concepts: ["Geography studies the Earth and its features", "Physical geography studies natural features", "Human geography studies human activities", "Geography integrates physical and human", "Geography has many branches"] },
            { no: 2, title: "Origin and Evolution of the Earth", topics: ["Big Bang theory, formation of earth"], concepts: ["The universe began with the Big Bang", "Earth formed from solar nebula", "Earth evolved over billions of years", "Geological processes shaped Earth", "Earth's history is recorded in rocks"] },
            { no: 3, title: "Interior of the Earth", topics: ["Earthquakes, volcanic activity, earth's layers"], concepts: ["Earth has crust, mantle, and core", "Earthquakes release energy", "Volcanic activity releases magma", "Layers are identified by seismic waves", "Interior is studied indirectly"] },
            { no: 4, title: "Minerals and Rocks", topics: ["Types of minerals, rocks, rock cycle"], concepts: ["Minerals are naturally occurring solids", "Rocks are aggregates of minerals", "Three types: igneous, sedimentary, metamorphic", "Rock cycle transforms rocks", "Minerals and rocks are resources"] },
            { no: 5, title: "Minerals and Human Life", topics: ["Distribution, uses, conservation"], concepts: ["Minerals are essential for industry", "Distribution varies by region", "Uses: construction, technology, agriculture", "Conservation ensures sustainability", "Minerals are non-renewable"] },
            { no: 6, title: "Geomorphological Processes", topics: ["Endogenic and exogenic forces, weathering, erosion"], concepts: ["Endogenic forces act inside Earth", "Exogenic forces act on the surface", "Weathering breaks down rocks", "Erosion transports material", "Processes shape the landscape"] },
            { no: 7, title: "Landforms and their Evolution", topics: ["River, wind, glacier landforms"], concepts: ["Landforms are shaped by agents", "Rivers create valleys and deltas", "Wind creates dunes and loess", "Glaciers create U-shaped valleys", "Landforms evolve over time"] },
            { no: 8, title: "Atmospheric Circulation", topics: ["Structure of atmosphere, temperature, pressure, winds"], concepts: ["Atmosphere has layers", "Temperature varies with altitude", "Pressure differences drive winds", "Circulation distributes heat", "Atmosphere protects Earth"] },
            { no: 9, title: "Water in the Atmosphere", topics: ["Humidity, clouds, precipitation"], concepts: ["Water exists in the atmosphere", "Humidity is water vapor content", "Clouds form by condensation", "Precipitation returns water to Earth", "Water cycle circulates water"] },
            { no: 10, title: "World Climate and Climate Change", topics: ["Climate classification, climate change"], concepts: ["Climate is long-term weather pattern", "Climate classification groups regions", "Climate change is occurring", "Human activity affects climate", "Mitigation and adaptation are needed"] },
            { no: 11, title: "Natural Vegetation and Soils", topics: ["Types of vegetation, soil types"], concepts: ["Vegetation varies by climate", "Types: tropical, temperate, tundra", "Soil types: alluvial, black, red, laterite", "Vegetation and soil are interconnected", "Conservation is essential"] },
            { no: 12, title: "Natural Hazards and Disasters", topics: ["Types of hazards, disaster management"], concepts: ["Hazards are potential threats", "Disasters cause damage", "Types: earthquakes, floods, droughts, cyclones", "Disaster management reduces impact", "Preparedness saves lives"] }
        ]
    },

    // ===================== OLYMPIAD SYLLABUS (CLASSES 1-12) =====================
    imoClass1: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 1)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Odd One Out", "Measuring Units", "Geometrical Shapes", "Spatial Understanding", "Grouping of Figures", "Analogy", "Ranking Test"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["Numerals", "Number Names", "Number Sense (2-digit numbers)", "Addition", "Subtraction", "Lengths", "Weights and Comparisons", "Time"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["Numerals", "Number Names", "Number Sense (2-digit numbers)", "Addition", "Subtraction", "Lengths", "Weights and Comparisons", "Time"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
        ]
    },
    imoClass2: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 2)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Odd One Out", "Measuring Units", "Geometrical Shapes", "Analogy", "Ranking Test", "Grouping of Figures", "Embedded Figures"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["Numerals", "Number Names", "Number Sense (3-digit numbers)", "Computation Operations", "Length", "Weight", "Capacity", "Time"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["Numerals", "Number Names", "Number Sense (3-digit numbers)", "Computation Operations", "Length", "Weight", "Capacity", "Time"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
        ]
    },
    imoClass3: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 3)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Analogy and Classification", "Alphabet Test", "Coding-Decoding", "Ranking Test", "Grouping of Figures and Figure Matrix", "Mirror Images", "Geometrical Shapes"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["Numerals", "Number Names", "Number Sense (4-digit numbers)", "Computation Operations", "Fractions", "Length", "Weight", "Capacity"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["Numerals", "Number Names", "Number Sense (4-digit numbers)", "Computation Operations", "Fractions", "Length", "Weight", "Capacity"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
        ]
    },
    imoClass4: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 4)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Alphabet Test", "Coding-Decoding", "Ranking Test", "Mirror Images", "Geometrical Shapes and Solids", "Embedded Figures", "Direction Sense Test"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["Numerals", "Number Names", "Number Sense (more than 4-digit numbers)", "Computation Operations", "Fractions", "Length", "Weight", "Capacity"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["Numerals", "Number Names", "Number Sense (more than 4-digit numbers)", "Computation Operations", "Fractions", "Length", "Weight", "Capacity"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
        ]
    },
    imoClass5: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 5)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Analogy", "Classification", "Geometrical Shapes", "Mirror and Water Images", "Direction Sense Test", "Ranking Test", "Alphabet Test"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["Numerals", "Number Names", "Number Sense (7 and 8 digit numbers)", "Computation Operations", "Fractions and Decimals", "Measurement of Length, Weight, Capacity, Time, Temperature and Money", "Conversions", "Angles"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["Numerals", "Number Names", "Number Sense (7 and 8 digit numbers)", "Computation Operations", "Fractions and Decimals", "Measurement of Length, Weight, Capacity, Time, Temperature and Money", "Conversions", "Angles"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
        ]
    },
    imoClass6: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 6)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["Patterns in Mathematics", "Lines and Angles", "Number Play", "Data Handling and Presentation", "Prime Time", "Perimeter and Area", "Fractions", "Playing with Constructions"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["Patterns in Mathematics", "Lines and Angles", "Number Play", "Data Handling and Presentation", "Prime Time", "Perimeter and Area", "Fractions", "Playing with Constructions"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
        ]
    },
    imoClass7: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 7)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["Large Numbers Around Us", "Arithmetic Expressions", "Expressions using Letter-Numbers", "Lines and Angles", "Number Play", "Triangular Numbers", "Congruence of Triangles", "Fractions"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["Large Numbers Around Us", "Arithmetic Expressions", "Expressions using Letter-Numbers", "Lines and Angles", "Number Play", "Triangular Numbers", "Congruence of Triangles", "Fractions"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
        ]
    },
    imoClass8: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 8)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["A Square and A Cube", "Exponents and Powers", "A Story of Numbers", "Quadrilaterals", "Number Play", "We Distribute, Yet Things Multiply", "Proportional Reasoning", "Fractions in Disguise"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["A Square and A Cube", "Exponents and Powers", "A Story of Numbers", "Quadrilaterals", "Number Play", "We Distribute, Yet Things Multiply", "Proportional Reasoning", "Fractions in Disguise"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
        ]
    },
    imoClass9: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 9)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["Number Systems", "Polynomials", "Algebraic Identities", "Coordinate Geometry", "Linear Equations in Two Variables", "Introduction to Euclid's Geometry", "Lines and Angles", "Sequences and Progressions"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["Number Systems", "Polynomials", "Algebraic Identities", "Coordinate Geometry", "Linear Equations in Two Variables", "Introduction to Euclid's Geometry", "Lines and Angles", "Sequences and Progressions"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
        ]
    },
    imoClass10: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 10)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["Real Numbers", "Polynomials", "Pair of Linear Equations in Two Variables", "Quadratic Equations", "Arithmetic Progressions", "Triangles", "Coordinate Geometry", "Introduction to Trigonometry"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["Real Numbers", "Polynomials", "Pair of Linear Equations in Two Variables", "Quadratic Equations", "Arithmetic Progressions", "Triangles", "Coordinate Geometry", "Introduction to Trigonometry"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
        ]
    },
    imoClass11: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 11)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["Sets", "Relations and Functions", "Logarithms", "Complex Numbers", "Linear Inequalities", "Sequences and Series", "Trigonometry", "Straight Lines"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["Sets", "Relations and Functions", "Logarithms", "Complex Numbers", "Linear Inequalities", "Sequences and Series", "Trigonometry", "Straight Lines"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
        ]
    },
    imoClass12: {
        title: "IMO", icon: "🔢", board: "SOF",
        textbook: "International Mathematics Olympiad (Class 12)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Mathematical Reasoning", topics: ["Relations and Functions", "Inverse Trigonometric Functions", "Matrices and Determinants", "Continuity and Differentiability", "Application of Derivatives", "Integrals", "Application of Integrals", "Differential Equations"], concepts: ["Mathematical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Everyday Mathematics", topics: ["Relations and Functions", "Inverse Trigonometric Functions", "Matrices and Determinants", "Continuity and Differentiability", "Application of Derivatives", "Integrals", "Application of Integrals", "Differential Equations"], concepts: ["Everyday Maths applies concepts", "Real-world problem solving", "Practical mathematics", "Application of theory"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Challenge problems", "Olympiad-level questions", "Multi-concept integration", "Time management strategies"], concepts: ["HOTS tests deep understanding", "Challenge builds mastery", "Integration combines topics", "Strategy matters as much as knowledge"] },
        ]
    },
    isoClass1: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 1)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Odd One Out", "Measuring Units", "Geometrical Shapes", "Spatial Understanding", "Grouping of Figures", "Analogy", "Ranking Test"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Living and Non-living Things", "Plants", "Animals", "Human Beings and Their Needs", "Good Habits and Safety Rules", "Air and Water", "Weather and The Sky"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
        ]
    },
    isoClass2: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 2)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Odd One Out", "Measuring Units", "Geometrical Shapes", "Analogy", "Ranking Test", "Grouping of Figures", "Embedded Figures"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Plants", "Animals", "Human Body", "Food", "Housing and Clothing", "Family and Festivals", "Good Habits and Safety Rules", "Transport and Communication"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
        ]
    },
    isoClass3: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 3)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Analogy and Classification", "Alphabet Test", "Coding-Decoding", "Ranking Test", "Grouping of Figures and Figure Matrix", "Mirror Images", "Geometrical Shapes"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Plants and Animals", "Birds", "Food", "Housing, Clothing and Occupation", "Transport, Communication and Safety Rules", "Human Body", "Earth and Universe", "Matter and Materials"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
        ]
    },
    isoClass4: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 4)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Alphabet Test", "Coding-Decoding", "Ranking Test", "Mirror Images", "Geometrical Shapes and Solids", "Embedded Figures", "Direction Sense Test"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Plants", "Animals", "Food and Digestion", "Human Needs", "Matter and Materials", "Force, Work and Energy", "Our Environment", "Earth and Universe"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
        ]
    },
    isoClass5: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 5)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Analogy and Classification", "Geometrical Shapes", "Mirror and Water Images", "Direction Sense Test", "Ranking Test", "Alphabet Test", "Logical Sequence of Words"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Animals", "Human Body and Health", "Plants", "Natural Resources and Indian Heritage", "Pollution and Calamities", "Earth and Universe", "Matter and Materials", "Force and Energy"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
        ]
    },
    isoClass6: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 6)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Food and its Components", "Materials Around Us", "States of Water", "Methods of Separation", "The World of Living", "Parts of Plants", "Grouping of Plants and Animals", "Adaptations in Plants and Animals"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
        ]
    },
    isoClass7: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 7)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Heat", "Motion and Time", "Electric Current and its Effects", "Light", "Acids, Bases and Salts", "Physical and Chemical Changes", "Nutrition in Plants and Animals", "Respiration in Organisms"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
        ]
    },
    isoClass8: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 8)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Crop Production and Management", "Microorganisms", "Coal and Petroleum", "Combustion and Flame", "Conservation of Plants and Animals", "Reproduction and Endocrine System", "Force and Pressure", "Friction"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
        ]
    },
    isoClass9: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 9)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Motion", "Force and Laws of Motion", "Gravitation", "Work and Energy", "Sound", "Matter in Our Surroundings", "Is Matter Around Us Pure", "Atoms and Molecules"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
        ]
    },
    isoClass10: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 10)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Chemical Reactions and Equations", "Acids, Bases and Salts", "Metals and Non-metals", "Carbon and Its Compounds", "Life Processes", "Control and Coordination", "Reproduction in Organisms", "Heredity"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
        ]
    },
    isoClass11: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 11)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Physics Reasoning", "Chemistry Reasoning"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Units and Measurements", "Mechanics", "Properties of Matter", "Heat and Thermodynamics", "Oscillations", "Waves", "Some Basic Concepts of Chemistry", "Structure of Atom"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
        ]
    },
    isoClass12: {
        title: "ISO", icon: "🔬", board: "SOF",
        textbook: "International Science Olympiad (Class 12)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Physics Reasoning", "Chemistry Reasoning"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Science", topics: ["Electricity and Magnetism", "Electromagnetic Induction", "Alternating Current", "Electromagnetic Waves", "Optics", "Modern Physics", "Semiconductor Electronics", "Solutions"], concepts: ["Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Experimental design", "Data analysis", "Application-based problems", "Olympiad-level challenges"], concepts: ["HOTS tests deep understanding", "Experiments validate theories", "Analysis reveals insights", "Challenge builds mastery"] },
        ]
    },
    ieoClass1: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 1)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Opposites", "Rhyming Words", "Naming Words", "Word Association", "Picture Vocabulary", "Animals and Their Young", "Fruits and Vegetables", "Colours and Shapes"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Nouns", "Pronouns", "Verbs", "Adjectives", "Articles", "Prepositions", "Sentence Formation", "Punctuation"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Picture Reading", "Rhymes and Poems", "Short Passages", "Comprehension", "Sequencing"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Letter Formation", "Word Building", "Sentence Building", "Creative Writing"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    ieoClass2: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 2)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Opposites", "Rhyming Words", "Synonyms", "Animals", "Fruits and Vegetables", "Professions", "Places", "Emotions"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Nouns", "Pronouns", "Verbs", "Adjectives", "Articles", "Prepositions", "Tenses (Basic)", "Conjunctions"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Short Passages", "Poems", "Comprehension", "Sequencing", "Picture-based Reading"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Sentence Building", "Paragraph Writing", "Creative Writing", "Letter Writing (Basic)"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    ieoClass3: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 3)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Synonyms", "Antonyms", "Homophones", "Compound Words", "Word Formation", "Animals", "Professions", "Places"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Nouns", "Pronouns", "Verbs", "Adjectives", "Adverbs", "Articles", "Prepositions", "Tenses"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Unseen Passages", "Poems", "Comprehension", "Sequencing", "Main Idea"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Paragraph Writing", "Letter Writing", "Story Writing", "Creative Writing"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    ieoClass4: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 4)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Synonyms", "Antonyms", "Homophones", "One Word Substitution", "Idioms", "Compound Words", "Word Formation", "Prefixes and Suffixes"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Nouns", "Pronouns", "Verbs", "Adjectives", "Adverbs", "Articles", "Prepositions", "Tenses"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Unseen Passages", "Poems", "Comprehension", "Inference", "Vocabulary in Context"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Paragraph Writing", "Letter Writing", "Story Writing", "Creative Writing", "Notice Writing"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    ieoClass5: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 5)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Synonyms", "Antonyms", "Homophones", "Homonyms", "One Word Substitution", "Idioms and Phrases", "Prefixes and Suffixes", "Word Formation"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Nouns", "Pronouns", "Verbs", "Adjectives", "Adverbs", "Articles", "Prepositions", "Tenses"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Unseen Passages", "Poems", "Comprehension", "Inference", "Main Idea", "Vocabulary in Context"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Paragraph Writing", "Letter Writing", "Story Writing", "Creative Writing", "Notice Writing", "Poster Making"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    ieoClass6: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 6)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Synonyms", "Antonyms", "Homophones", "Homonyms", "One Word Substitution", "Idioms and Phrases", "Prefixes and Suffixes", "Word Formation"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Tenses", "Subject-Verb Agreement", "Articles", "Prepositions", "Conjunctions", "Voice", "Narration", "Clauses"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Unseen Passages", "Poems", "Comprehension", "Inference", "Main Idea", "Summary", "Vocabulary in Context"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Paragraph Writing", "Letter Writing", "Story Writing", "Creative Writing", "Notice Writing", "Announcements"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    ieoClass7: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 7)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Synonyms", "Antonyms", "Homophones", "Homonyms", "One Word Substitution", "Idioms and Phrases", "Prefixes and Suffixes", "Word Formation"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Tenses", "Subject-Verb Agreement", "Articles", "Prepositions", "Conjunctions", "Voice", "Narration", "Clauses"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Unseen Passages", "Poems", "Comprehension", "Inference", "Critical Reading", "Summary", "Vocabulary in Context"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Paragraph Writing", "Letter Writing", "Story Writing", "Creative Writing", "Notice Writing", "Report Writing"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    ieoClass8: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 8)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Synonyms", "Antonyms", "Homophones", "Homonyms", "One Word Substitution", "Idioms and Phrases", "Prefixes and Suffixes", "Word Formation"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Tenses", "Subject-Verb Agreement", "Articles", "Prepositions", "Conjunctions", "Voice", "Narration", "Clauses"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Unseen Passages", "Poems", "Comprehension", "Inference", "Critical Reading", "Summary", "Vocabulary in Context", "Tone and Attitude"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Paragraph Writing", "Letter Writing", "Story Writing", "Creative Writing", "Notice Writing", "Report Writing", "Article Writing"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    ieoClass9: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 9)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Synonyms", "Antonyms", "Homophones", "Homonyms", "One Word Substitution", "Idioms and Phrases", "Prefixes and Suffixes", "Word Formation"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Tenses", "Subject-Verb Agreement", "Articles", "Prepositions", "Conjunctions", "Voice", "Narration", "Clauses"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Factual Passages", "Discursive Passages", "Literary Passages", "Comprehension", "Inference", "Critical Reading", "Summary", "Note-making"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Paragraph Writing", "Letter Writing", "Essay Writing", "Story Writing", "Report Writing", "Article Writing", "Speech Writing"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    ieoClass10: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 10)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Synonyms", "Antonyms", "Homophones", "Homonyms", "One Word Substitution", "Idioms and Phrases", "Prefixes and Suffixes", "Word Formation"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Tenses", "Subject-Verb Agreement", "Articles", "Prepositions", "Conjunctions", "Voice", "Narration", "Clauses"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Factual Passages", "Discursive Passages", "Literary Passages", "Comprehension", "Inference", "Critical Reading", "Summary", "Note-making"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Paragraph Writing", "Letter Writing", "Essay Writing", "Story Writing", "Report Writing", "Article Writing", "Speech Writing", "Debate"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    ieoClass11: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 11)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Advanced Synonyms", "Advanced Antonyms", "One Word Substitution", "Idioms and Phrases", "Word Formation", "Spelling", "Phrasal Verbs", "Collocations"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Advanced Tenses", "Subject-Verb Agreement", "Articles", "Prepositions", "Conjunctions", "Voice", "Narration", "Clauses"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Factual Passages", "Discursive Passages", "Literary Passages", "Comprehension", "Inference", "Critical Reading", "Summary", "Note-making"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Essay Writing", "Letter Writing", "Article Writing", "Report Writing", "Speech Writing", "Debate", "Creative Writing", "Formal Writing"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    ieoClass12: {
        title: "IEO", icon: "🔤", board: "SOF",
        textbook: "International English Olympiad (Class 12)",
        chapters: [
            { no: 1, title: "Vocabulary", topics: ["Advanced Synonyms", "Advanced Antonyms", "One Word Substitution", "Idioms and Phrases", "Word Formation", "Spelling", "Phrasal Verbs", "Collocations"], concepts: ["Vocabulary is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Grammar", topics: ["Advanced Tenses", "Subject-Verb Agreement", "Articles", "Prepositions", "Conjunctions", "Voice", "Narration", "Clauses"], concepts: ["Grammar is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Reading Comprehension", topics: ["Factual Passages", "Discursive Passages", "Literary Passages", "Comprehension", "Inference", "Critical Reading", "Summary", "Note-making"], concepts: ["Reading Comprehension is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Writing Skills", topics: ["Essay Writing", "Letter Writing", "Article Writing", "Report Writing", "Speech Writing", "Debate", "Creative Writing", "Formal Writing"], concepts: ["Writing Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 5, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    igkoClass1: {
        title: "IGKO", icon: "🌍", board: "SOF",
        textbook: "International General Knowledge Olympiad (Class 1)",
        chapters: [
            { no: 1, title: "General Awareness", topics: ["India - Capital, National Symbols", "World Countries", "Continents and Oceans", "Animals and Their Habitats", "Plants and Trees", "Famous Places", "Landmarks", "Sports"], concepts: ["General Awareness is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Current Affairs", topics: ["Important Events", "Sports Achievements", "Awards", "Festivals and Celebrations"], concepts: ["Current Affairs is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Life Skills", topics: ["Myself and My Family", "Good Manners", "Safety Rules", "Healthy Habits", "Community Helpers"], concepts: ["Life Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    igkoClass2: {
        title: "IGKO", icon: "🌍", board: "SOF",
        textbook: "International General Knowledge Olympiad (Class 2)",
        chapters: [
            { no: 1, title: "General Awareness", topics: ["India - Capital, National Symbols", "World Countries", "Continents and Oceans", "Animals and Their Habitats", "Plants and Trees", "Famous Places", "Landmarks", "Sports"], concepts: ["General Awareness is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Current Affairs", topics: ["Important Events", "Sports Achievements", "Awards", "Festivals and Celebrations"], concepts: ["Current Affairs is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Life Skills", topics: ["Myself and My Family", "Good Manners", "Safety Rules", "Healthy Habits", "Community Helpers", "Environmental Awareness"], concepts: ["Life Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    igkoClass3: {
        title: "IGKO", icon: "🌍", board: "SOF",
        textbook: "International General Knowledge Olympiad (Class 3)",
        chapters: [
            { no: 1, title: "General Awareness", topics: ["India - States and Capitals", "World Countries", "Continents and Oceans", "Animals", "Plants", "Famous Places", "Landmarks", "Sports"], concepts: ["General Awareness is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Current Affairs", topics: ["Important Events", "Sports Achievements", "Awards", "Festivals"], concepts: ["Current Affairs is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Life Skills", topics: ["Myself and My Family", "Good Manners", "Safety Rules", "Healthy Habits", "Community Helpers", "Environmental Awareness", "Financial Literacy (Basic)"], concepts: ["Life Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    igkoClass4: {
        title: "IGKO", icon: "🌍", board: "SOF",
        textbook: "International General Knowledge Olympiad (Class 4)",
        chapters: [
            { no: 1, title: "General Awareness", topics: ["India - States and Capitals", "World Countries", "Continents and Oceans", "Animals", "Plants", "Famous Places", "Landmarks", "Sports"], concepts: ["General Awareness is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Current Affairs", topics: ["Important Events", "Sports Achievements", "Awards", "Festivals"], concepts: ["Current Affairs is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Life Skills", topics: ["Myself and My Family", "Good Manners", "Safety Rules", "Healthy Habits", "Community Helpers", "Environmental Awareness", "Financial Literacy", "Digital Safety"], concepts: ["Life Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    igkoClass5: {
        title: "IGKO", icon: "🌍", board: "SOF",
        textbook: "International General Knowledge Olympiad (Class 5)",
        chapters: [
            { no: 1, title: "General Awareness", topics: ["India - States and Capitals", "World Countries", "Continents and Oceans", "Animals", "Plants", "Famous Places", "Landmarks", "Sports"], concepts: ["General Awareness is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Current Affairs", topics: ["Important Events", "Sports Achievements", "Awards", "Festivals"], concepts: ["Current Affairs is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Life Skills", topics: ["Myself and My Family", "Good Manners", "Safety Rules", "Healthy Habits", "Community Helpers", "Environmental Awareness", "Financial Literacy", "Digital Safety"], concepts: ["Life Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    igkoClass6: {
        title: "IGKO", icon: "🌍", board: "SOF",
        textbook: "International General Knowledge Olympiad (Class 6)",
        chapters: [
            { no: 1, title: "General Awareness", topics: ["India - Polity and Geography", "World Countries", "Continents and Oceans", "Historical Places", "Famous Personalities", "Sports", "Festivals", "Science and Technology"], concepts: ["General Awareness is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Current Affairs", topics: ["National and International Events", "Sports", "Awards", "Science Developments"], concepts: ["Current Affairs is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Life Skills", topics: ["Life Skills", "Communication", "Decision Making", "Critical Thinking", "Empathy", "Environmental Awareness"], concepts: ["Life Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    igkoClass7: {
        title: "IGKO", icon: "🌍", board: "SOF",
        textbook: "International General Knowledge Olympiad (Class 7)",
        chapters: [
            { no: 1, title: "General Awareness", topics: ["India - Polity and Geography", "World Countries", "Continents and Oceans", "History", "Famous Personalities", "Sports", "Festivals", "Science and Technology"], concepts: ["General Awareness is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Current Affairs", topics: ["National and International Events", "Sports", "Awards", "Science Developments"], concepts: ["Current Affairs is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Life Skills", topics: ["Life Skills", "Communication", "Decision Making", "Critical Thinking", "Empathy", "Environmental Awareness", "Leadership"], concepts: ["Life Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    igkoClass8: {
        title: "IGKO", icon: "🌍", board: "SOF",
        textbook: "International General Knowledge Olympiad (Class 8)",
        chapters: [
            { no: 1, title: "General Awareness", topics: ["India - Polity and Geography", "World Countries", "Continents and Oceans", "History", "Famous Personalities", "Sports", "Festivals", "Science and Technology"], concepts: ["General Awareness is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Current Affairs", topics: ["National and International Events", "Sports", "Awards", "Science Developments", "Environment"], concepts: ["Current Affairs is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Life Skills", topics: ["Life Skills", "Communication", "Decision Making", "Critical Thinking", "Empathy", "Environmental Awareness", "Leadership", "Teamwork"], concepts: ["Life Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    igkoClass9: {
        title: "IGKO", icon: "🌍", board: "SOF",
        textbook: "International General Knowledge Olympiad (Class 9)",
        chapters: [
            { no: 1, title: "General Awareness", topics: ["India - Polity and Geography", "World Countries", "History", "Famous Personalities", "Sports", "Science and Technology", "Art and Culture", "Economy"], concepts: ["General Awareness is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Current Affairs", topics: ["National and International Events", "Politics", "Economy", "Science and Tech", "Sports"], concepts: ["Current Affairs is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Life Skills", topics: ["Life Skills", "Communication", "Decision Making", "Critical Thinking", "Empathy", "Environmental Awareness", "Leadership", "Social Responsibility"], concepts: ["Life Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    igkoClass10: {
        title: "IGKO", icon: "🌍", board: "SOF",
        textbook: "International General Knowledge Olympiad (Class 10)",
        chapters: [
            { no: 1, title: "General Awareness", topics: ["India - Polity and Geography", "World Countries", "History", "Famous Personalities", "Sports", "Science and Technology", "Art and Culture", "Economy"], concepts: ["General Awareness is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Current Affairs", topics: ["National and International Events", "Politics", "Economy", "Science and Tech", "Sports", "Environment"], concepts: ["Current Affairs is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Life Skills", topics: ["Life Skills", "Communication", "Decision Making", "Critical Thinking", "Empathy", "Environmental Awareness", "Leadership", "Social Responsibility"], concepts: ["Life Skills is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    icoClass1: {
        title: "ICO", icon: "🤖", board: "SOF",
        textbook: "International Computer Science Olympiad (Class 1)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Odd One Out", "Measuring Units", "Geometrical Shapes", "Spatial Understanding", "Grouping of Figures", "Analogy", "Ranking Test"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Computer Science", topics: ["Introduction to Computers", "Parts of a Computer", "Input and Output Devices", "Computer Uses", "Computer Safety"], concepts: ["Computer Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Information Technology", topics: ["Keyboard and Mouse", "Drawing and Painting", "Typing Basics", "Digital Citizenship (Basic)"], concepts: ["Information Technology is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    icoClass2: {
        title: "ICO", icon: "🤖", board: "SOF",
        textbook: "International Computer Science Olympiad (Class 2)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Odd One Out", "Geometrical Shapes", "Analogy", "Ranking Test", "Grouping of Figures", "Embedded Figures", "Coding-Decoding"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Computer Science", topics: ["Introduction to Computers", "Parts of a Computer", "Input and Output Devices", "Storage Devices", "Computer Software", "Operating System"], concepts: ["Computer Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Information Technology", topics: ["Keyboard and Mouse", "Drawing and Painting", "Typing", "Word Processing (Basic)", "Digital Citizenship"], concepts: ["Information Technology is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    icoClass3: {
        title: "ICO", icon: "🤖", board: "SOF",
        textbook: "International Computer Science Olympiad (Class 3)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Alphabet Test", "Coding-Decoding", "Ranking Test", "Mirror Images", "Geometrical Shapes", "Embedded Figures", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Computer Science", topics: ["Computer Hardware", "Computer Software", "Operating System", "File Management", "Number Systems (Basic)", "Data and Information"], concepts: ["Computer Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Information Technology", topics: ["Word Processing", "Drawing and Painting", "Internet Basics", "Email (Basic)", "Digital Citizenship", "Cyber Safety"], concepts: ["Information Technology is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    icoClass4: {
        title: "ICO", icon: "🤖", board: "SOF",
        textbook: "International Computer Science Olympiad (Class 4)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Alphabet Test", "Coding-Decoding", "Ranking Test", "Mirror Images", "Geometrical Shapes", "Embedded Figures", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Computer Science", topics: ["Computer Hardware", "Computer Software", "Operating System", "File Management", "Number Systems", "Data Representation", "Logic Gates (Basic)"], concepts: ["Computer Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Information Technology", topics: ["Word Processing", "Spreadsheet (Basic)", "Internet and Web", "Email", "Digital Citizenship", "Cyber Safety", "Presentation Software"], concepts: ["Information Technology is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    icoClass5: {
        title: "ICO", icon: "🤖", board: "SOF",
        textbook: "International Computer Science Olympiad (Class 5)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Patterns", "Analogy", "Classification", "Geometrical Shapes", "Mirror and Water Images", "Direction Sense", "Ranking Test", "Alphabet Test"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Computer Science", topics: ["Computer Fundamentals", "Hardware and Software", "Operating Systems", "Number Systems", "Data Representation", "Logic Gates", "Programming Basics"], concepts: ["Computer Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Information Technology", topics: ["Word Processing", "Spreadsheet", "Internet and Web", "Email", "Digital Citizenship", "Cyber Safety", "Presentation Software", "Database (Basic)"], concepts: ["Information Technology is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    icoClass6: {
        title: "ICO", icon: "🤖", board: "SOF",
        textbook: "International Computer Science Olympiad (Class 6)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Computer Science", topics: ["Computer Fundamentals", "Number Systems", "Data Representation", "Boolean Algebra", "Logic Gates", "Computer Networks (Basic)", "Programming Concepts"], concepts: ["Computer Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Information Technology", topics: ["Word Processing (Advanced)", "Spreadsheet", "Internet and Web", "Email", "Digital Citizenship", "Cyber Safety", "Presentation Software", "Database"], concepts: ["Information Technology is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    icoClass7: {
        title: "ICO", icon: "🤖", board: "SOF",
        textbook: "International Computer Science Olympiad (Class 7)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Computer Science", topics: ["Computer Fundamentals", "Number Systems", "Data Representation", "Boolean Algebra", "Logic Gates", "Computer Networks", "Programming Concepts", "Algorithms"], concepts: ["Computer Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Information Technology", topics: ["Word Processing", "Spreadsheet", "Internet and Web", "Email", "Digital Citizenship", "Cyber Safety", "Presentation Software", "Database"], concepts: ["Information Technology is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    icoClass8: {
        title: "ICO", icon: "🤖", board: "SOF",
        textbook: "International Computer Science Olympiad (Class 8)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Computer Science", topics: ["Computer Fundamentals", "Number Systems", "Data Representation", "Boolean Algebra", "Logic Gates", "Computer Networks", "Programming", "Algorithms"], concepts: ["Computer Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Information Technology", topics: ["Word Processing", "Spreadsheet", "Internet and Web", "Email", "Digital Citizenship", "Cyber Safety", "Presentation Software", "Database"], concepts: ["Information Technology is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    icoClass9: {
        title: "ICO", icon: "🤖", board: "SOF",
        textbook: "International Computer Science Olympiad (Class 9)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Computer Science", topics: ["Data Representation", "Boolean Algebra and Logic Gates", "Computer Architecture", "Computer Networks", "Programming", "Algorithms", "Data Structures", "Database Systems"], concepts: ["Computer Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Information Technology", topics: ["Word Processing", "Spreadsheet", "Internet and Web", "Email", "Digital Citizenship", "Cyber Security", "Presentation Software", "Database"], concepts: ["Information Technology is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },
    icoClass10: {
        title: "ICO", icon: "🤖", board: "SOF",
        textbook: "International Computer Science Olympiad (Class 10)",
        chapters: [
            { no: 1, title: "Logical Reasoning", topics: ["Verbal Reasoning", "Non-Verbal Reasoning", "Series Completion", "Analogy", "Classification", "Coding-Decoding", "Blood Relations", "Direction Sense"], concepts: ["Logical Reasoning is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 2, title: "Computer Science", topics: ["Data Representation", "Boolean Algebra", "Computer Architecture", "Computer Networks", "Programming", "Algorithms", "Data Structures", "Database Systems"], concepts: ["Computer Science is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 3, title: "Information Technology", topics: ["Word Processing", "Spreadsheet", "Internet and Web", "Email", "Cyber Security", "Presentation Software", "Database", "Web Development"], concepts: ["Information Technology is a key area", "Master the fundamentals", "Practice regularly for proficiency", "Apply concepts to solve problems"] },
            { no: 4, title: "Achievers Section (HOTS)", topics: ["Higher Order Thinking Skills", "Application-based questions", "Challenge problems", "Olympiad-level questions", "Multi-concept integration"], concepts: ["HOTS tests deep understanding", "Application demonstrates mastery", "Challenge builds excellence", "Integration combines topics"] },
        ]
    },

    // ===================== IB CURRICULUM (PYP, MYP, DP) =====================
    pyplanguageClass1: {
        title: "Language", icon: "📖", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 1)",
        chapters: [
            { no: 1, title: "Oral Language (Speaking & Listening)", topics: ["Listening skills", "Speaking skills", "Conversation", "Presentation", "Group discussion"], concepts: ["Oral language is foundational", "Listening and speaking develop together", "Communication builds understanding", "Practice improves fluency"] },
            { no: 2, title: "Visual Language", topics: ["Reading images", "Creating visual texts", "Media literacy", "Visual communication", "Interpreting graphics"], concepts: ["Visual language conveys meaning", "Images communicate ideas", "Media literacy is essential", "Visual texts require interpretation"] },
            { no: 3, title: "Reading", topics: ["Phonics and decoding", "Fluency", "Comprehension", "Vocabulary development", "Reading strategies", "Literature appreciation"], concepts: ["Reading is a complex process", "Comprehension is the goal", "Strategies aid understanding", "Reading builds knowledge"] },
            { no: 4, title: "Writing", topics: ["Writing process", "Genres", "Grammar and mechanics", "Creative writing", "Informational writing", "Editing and publishing"], concepts: ["Writing is a process", "Genres have different purposes", "Mechanics support clarity", "Editing improves quality"] },
            { no: 5, title: "Viewing and Presenting", topics: ["Interpreting visual texts", "Creating presentations", "Using technology", "Audience awareness", "Media production"], concepts: ["Viewing is an active process", "Presentations communicate ideas", "Technology enhances learning", "Audience shapes presentation"] },
        ]
    },
    pypmathematicsClass1: {
        title: "Mathematics", icon: "🔢", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 1)",
        chapters: [
            { no: 1, title: "Number", topics: ["Counting", "Number sense", "Place value", "Operations", "Patterns and relationships"], concepts: ["Numbers represent quantities", "Place value organizes numbers", "Operations manipulate numbers", "Patterns reveal relationships"] },
            { no: 2, title: "Measurement", topics: ["Length, weight, capacity", "Time", "Money", "Units and conversions", "Estimation"], concepts: ["Measurement quantifies attributes", "Units standardize measurement", "Conversions link systems", "Estimation aids approximation"] },
            { no: 3, title: "Shape and Space", topics: ["2D and 3D shapes", "Properties of shapes", "Spatial reasoning", "Transformations", "Position and direction"], concepts: ["Shapes have properties", "Spatial reasoning is important", "Transformations change position", "Direction describes location"] },
            { no: 4, title: "Data Handling", topics: ["Collecting data", "Sorting and classifying", "Graphs and charts", "Interpreting data", "Probability basics"], concepts: ["Data informs decisions", "Graphs visualize data", "Interpretation draws meaning", "Probability measures likelihood"] },
            { no: 5, title: "Patterns and Relationships", topics: ["Number patterns", "Shape patterns", "Rules and relationships", "Algebraic thinking", "Functions basics"], concepts: ["Patterns repeat systematically", "Rules describe patterns", "Algebraic thinking generalizes", "Functions model relationships"] },
        ]
    },
    pypscienceClass1: {
        title: "Science", icon: "🔬", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 1)",
        chapters: [
            { no: 1, title: "Living Things", topics: ["Characteristics of living things", "Plants", "Animals", "Human body", "Ecosystems", "Life cycles"], concepts: ["Living things share characteristics", "Plants and animals differ", "Body systems work together", "Ecosystems are interconnected"] },
            { no: 2, title: "Materials and Matter", topics: ["States of matter", "Properties of materials", "Changes in matter", "Mixtures", "Recycling"], concepts: ["Matter exists in states", "Materials have properties", "Changes can be reversed", "Mixtures combine substances"] },
            { no: 3, title: "Forces and Energy", topics: ["Types of forces", "Motion", "Energy forms", "Energy transfer", "Simple machines"], concepts: ["Forces cause motion", "Energy has many forms", "Energy transfers and transforms", "Machines make work easier"] },
            { no: 4, title: "Earth and Space", topics: ["The Earth", "Solar system", "Weather and climate", "Natural resources", "Environmental change"], concepts: ["Earth is part of the solar system", "Weather varies daily", "Resources are finite", "Environment changes over time"] },
            { no: 5, title: "Scientific Inquiry", topics: ["Observation", "Hypothesis", "Experimentation", "Data collection", "Conclusion"], concepts: ["Inquiry drives science", "Observation gathers data", "Experiments test ideas", "Conclusions follow evidence"] },
        ]
    },
    pypsocialStudiesClass1: {
        title: "Social Studies", icon: "🌍", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 1)",
        chapters: [
            { no: 1, title: "Human Systems and Economic Activities", topics: ["Production", "Distribution", "Consumption", "Trade", "Economic systems"], concepts: ["Economics studies choices", "Production creates goods", "Distribution moves goods", "Consumption uses goods"] },
            { no: 2, title: "Social Relationships and Organization", topics: ["Family", "Community", "Culture", "Social groups", "Governance"], concepts: ["People form relationships", "Communities have structures", "Culture shapes identity", "Governance organizes society"] },
            { no: 3, title: "Patterns of Life", topics: ["Continuity and change", "Migration", "Settlement", "Development", "Historical patterns"], concepts: ["Life shows patterns", "Change is constant", "Migration shapes populations", "Development transforms societies"] },
            { no: 4, title: "Human Use of the Earth", topics: ["Resources", "Environment", "Sustainability", "Land use", "Conservation"], concepts: ["Humans use Earth's resources", "Environment needs care", "Sustainability ensures future", "Conservation protects nature"] },
            { no: 5, title: "Rights and Responsibilities", topics: ["Human rights", "Citizenship", "Rules and laws", "Justice", "Democracy"], concepts: ["Rights protect individuals", "Citizenship involves participation", "Rules maintain order", "Justice ensures fairness"] },
        ]
    },
    pypartsClass1: {
        title: "Arts", icon: "🎨", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 1)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Drawing", "Painting", "Sculpture", "Printmaking", "Art appreciation"], concepts: ["Visual arts express ideas", "Techniques create effects", "Art reflects culture", "Appreciation develops understanding"] },
            { no: 2, title: "Music", topics: ["Singing", "Playing instruments", "Rhythm", "Melody", "Music appreciation"], concepts: ["Music is organized sound", "Rhythm provides structure", "Melody creates expression", "Appreciation deepens experience"] },
            { no: 3, title: "Dance", topics: ["Movement", "Choreography", "Cultural dance", "Expression through dance", "Dance appreciation"], concepts: ["Dance uses body movement", "Choreography creates structure", "Culture influences dance", "Expression is central"] },
            { no: 4, title: "Drama", topics: ["Role play", "Storytelling", "Performance", "Theatre", "Drama appreciation"], concepts: ["Drama tells stories", "Role play explores ideas", "Performance engages audiences", "Theatre is collaborative"] },
        ]
    },
    pyppersonalSocialPhysicalClass1: {
        title: "Personal, Social & Physical Education", icon: "💪", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 1)",
        chapters: [
            { no: 1, title: "Personal Health", topics: ["Physical health", "Mental health", "Emotional well-being", "Healthy habits", "Self-care"], concepts: ["Health is holistic", "Body and mind connect", "Habits affect health", "Self-care maintains well-being"] },
            { no: 2, title: "Physical Education", topics: ["Movement skills", "Sports", "Fitness", "Cooperation", "Healthy lifestyle"], concepts: ["Movement develops skills", "Sports build teamwork", "Fitness maintains health", "Cooperation enhances play"] },
            { no: 3, title: "Social Skills", topics: ["Communication", "Cooperation", "Conflict resolution", "Empathy", "Relationships"], concepts: ["Social skills enable interaction", "Communication builds understanding", "Cooperation achieves goals", "Empathy fosters connection"] },
        ]
    },
    pyptechnologyClass1: {
        title: "Technology", icon: "💻", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 1)",
        chapters: [
            { no: 1, title: "Digital Literacy", topics: ["Computer basics", "Software", "Internet safety", "Digital citizenship", "Technology tools"], concepts: ["Technology is everywhere", "Digital literacy is essential", "Safety protects users", "Tools enhance learning"] },
            { no: 2, title: "Design and Innovation", topics: ["Design process", "Problem solving", "Creativity", "Prototyping", "Innovation"], concepts: ["Design solves problems", "Process guides creation", "Creativity drives innovation", "Prototyping tests ideas"] },
        ]
    },
    pyplanguageClass2: {
        title: "Language", icon: "📖", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 2)",
        chapters: [
            { no: 1, title: "Oral Language (Speaking & Listening)", topics: ["Listening skills", "Speaking skills", "Conversation", "Presentation", "Group discussion"], concepts: ["Oral language is foundational", "Listening and speaking develop together", "Communication builds understanding", "Practice improves fluency"] },
            { no: 2, title: "Visual Language", topics: ["Reading images", "Creating visual texts", "Media literacy", "Visual communication", "Interpreting graphics"], concepts: ["Visual language conveys meaning", "Images communicate ideas", "Media literacy is essential", "Visual texts require interpretation"] },
            { no: 3, title: "Reading", topics: ["Phonics and decoding", "Fluency", "Comprehension", "Vocabulary development", "Reading strategies", "Literature appreciation"], concepts: ["Reading is a complex process", "Comprehension is the goal", "Strategies aid understanding", "Reading builds knowledge"] },
            { no: 4, title: "Writing", topics: ["Writing process", "Genres", "Grammar and mechanics", "Creative writing", "Informational writing", "Editing and publishing"], concepts: ["Writing is a process", "Genres have different purposes", "Mechanics support clarity", "Editing improves quality"] },
            { no: 5, title: "Viewing and Presenting", topics: ["Interpreting visual texts", "Creating presentations", "Using technology", "Audience awareness", "Media production"], concepts: ["Viewing is an active process", "Presentations communicate ideas", "Technology enhances learning", "Audience shapes presentation"] },
        ]
    },
    pypmathematicsClass2: {
        title: "Mathematics", icon: "🔢", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 2)",
        chapters: [
            { no: 1, title: "Number", topics: ["Counting", "Number sense", "Place value", "Operations", "Patterns and relationships"], concepts: ["Numbers represent quantities", "Place value organizes numbers", "Operations manipulate numbers", "Patterns reveal relationships"] },
            { no: 2, title: "Measurement", topics: ["Length, weight, capacity", "Time", "Money", "Units and conversions", "Estimation"], concepts: ["Measurement quantifies attributes", "Units standardize measurement", "Conversions link systems", "Estimation aids approximation"] },
            { no: 3, title: "Shape and Space", topics: ["2D and 3D shapes", "Properties of shapes", "Spatial reasoning", "Transformations", "Position and direction"], concepts: ["Shapes have properties", "Spatial reasoning is important", "Transformations change position", "Direction describes location"] },
            { no: 4, title: "Data Handling", topics: ["Collecting data", "Sorting and classifying", "Graphs and charts", "Interpreting data", "Probability basics"], concepts: ["Data informs decisions", "Graphs visualize data", "Interpretation draws meaning", "Probability measures likelihood"] },
            { no: 5, title: "Patterns and Relationships", topics: ["Number patterns", "Shape patterns", "Rules and relationships", "Algebraic thinking", "Functions basics"], concepts: ["Patterns repeat systematically", "Rules describe patterns", "Algebraic thinking generalizes", "Functions model relationships"] },
        ]
    },
    pypscienceClass2: {
        title: "Science", icon: "🔬", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 2)",
        chapters: [
            { no: 1, title: "Living Things", topics: ["Characteristics of living things", "Plants", "Animals", "Human body", "Ecosystems", "Life cycles"], concepts: ["Living things share characteristics", "Plants and animals differ", "Body systems work together", "Ecosystems are interconnected"] },
            { no: 2, title: "Materials and Matter", topics: ["States of matter", "Properties of materials", "Changes in matter", "Mixtures", "Recycling"], concepts: ["Matter exists in states", "Materials have properties", "Changes can be reversed", "Mixtures combine substances"] },
            { no: 3, title: "Forces and Energy", topics: ["Types of forces", "Motion", "Energy forms", "Energy transfer", "Simple machines"], concepts: ["Forces cause motion", "Energy has many forms", "Energy transfers and transforms", "Machines make work easier"] },
            { no: 4, title: "Earth and Space", topics: ["The Earth", "Solar system", "Weather and climate", "Natural resources", "Environmental change"], concepts: ["Earth is part of the solar system", "Weather varies daily", "Resources are finite", "Environment changes over time"] },
            { no: 5, title: "Scientific Inquiry", topics: ["Observation", "Hypothesis", "Experimentation", "Data collection", "Conclusion"], concepts: ["Inquiry drives science", "Observation gathers data", "Experiments test ideas", "Conclusions follow evidence"] },
        ]
    },
    pypsocialStudiesClass2: {
        title: "Social Studies", icon: "🌍", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 2)",
        chapters: [
            { no: 1, title: "Human Systems and Economic Activities", topics: ["Production", "Distribution", "Consumption", "Trade", "Economic systems"], concepts: ["Economics studies choices", "Production creates goods", "Distribution moves goods", "Consumption uses goods"] },
            { no: 2, title: "Social Relationships and Organization", topics: ["Family", "Community", "Culture", "Social groups", "Governance"], concepts: ["People form relationships", "Communities have structures", "Culture shapes identity", "Governance organizes society"] },
            { no: 3, title: "Patterns of Life", topics: ["Continuity and change", "Migration", "Settlement", "Development", "Historical patterns"], concepts: ["Life shows patterns", "Change is constant", "Migration shapes populations", "Development transforms societies"] },
            { no: 4, title: "Human Use of the Earth", topics: ["Resources", "Environment", "Sustainability", "Land use", "Conservation"], concepts: ["Humans use Earth's resources", "Environment needs care", "Sustainability ensures future", "Conservation protects nature"] },
            { no: 5, title: "Rights and Responsibilities", topics: ["Human rights", "Citizenship", "Rules and laws", "Justice", "Democracy"], concepts: ["Rights protect individuals", "Citizenship involves participation", "Rules maintain order", "Justice ensures fairness"] },
        ]
    },
    pypartsClass2: {
        title: "Arts", icon: "🎨", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 2)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Drawing", "Painting", "Sculpture", "Printmaking", "Art appreciation"], concepts: ["Visual arts express ideas", "Techniques create effects", "Art reflects culture", "Appreciation develops understanding"] },
            { no: 2, title: "Music", topics: ["Singing", "Playing instruments", "Rhythm", "Melody", "Music appreciation"], concepts: ["Music is organized sound", "Rhythm provides structure", "Melody creates expression", "Appreciation deepens experience"] },
            { no: 3, title: "Dance", topics: ["Movement", "Choreography", "Cultural dance", "Expression through dance", "Dance appreciation"], concepts: ["Dance uses body movement", "Choreography creates structure", "Culture influences dance", "Expression is central"] },
            { no: 4, title: "Drama", topics: ["Role play", "Storytelling", "Performance", "Theatre", "Drama appreciation"], concepts: ["Drama tells stories", "Role play explores ideas", "Performance engages audiences", "Theatre is collaborative"] },
        ]
    },
    pyppersonalSocialPhysicalClass2: {
        title: "Personal, Social & Physical Education", icon: "💪", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 2)",
        chapters: [
            { no: 1, title: "Personal Health", topics: ["Physical health", "Mental health", "Emotional well-being", "Healthy habits", "Self-care"], concepts: ["Health is holistic", "Body and mind connect", "Habits affect health", "Self-care maintains well-being"] },
            { no: 2, title: "Physical Education", topics: ["Movement skills", "Sports", "Fitness", "Cooperation", "Healthy lifestyle"], concepts: ["Movement develops skills", "Sports build teamwork", "Fitness maintains health", "Cooperation enhances play"] },
            { no: 3, title: "Social Skills", topics: ["Communication", "Cooperation", "Conflict resolution", "Empathy", "Relationships"], concepts: ["Social skills enable interaction", "Communication builds understanding", "Cooperation achieves goals", "Empathy fosters connection"] },
        ]
    },
    pyptechnologyClass2: {
        title: "Technology", icon: "💻", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 2)",
        chapters: [
            { no: 1, title: "Digital Literacy", topics: ["Computer basics", "Software", "Internet safety", "Digital citizenship", "Technology tools"], concepts: ["Technology is everywhere", "Digital literacy is essential", "Safety protects users", "Tools enhance learning"] },
            { no: 2, title: "Design and Innovation", topics: ["Design process", "Problem solving", "Creativity", "Prototyping", "Innovation"], concepts: ["Design solves problems", "Process guides creation", "Creativity drives innovation", "Prototyping tests ideas"] },
        ]
    },
    pyplanguageClass3: {
        title: "Language", icon: "📖", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 3)",
        chapters: [
            { no: 1, title: "Oral Language (Speaking & Listening)", topics: ["Listening skills", "Speaking skills", "Conversation", "Presentation", "Group discussion"], concepts: ["Oral language is foundational", "Listening and speaking develop together", "Communication builds understanding", "Practice improves fluency"] },
            { no: 2, title: "Visual Language", topics: ["Reading images", "Creating visual texts", "Media literacy", "Visual communication", "Interpreting graphics"], concepts: ["Visual language conveys meaning", "Images communicate ideas", "Media literacy is essential", "Visual texts require interpretation"] },
            { no: 3, title: "Reading", topics: ["Phonics and decoding", "Fluency", "Comprehension", "Vocabulary development", "Reading strategies", "Literature appreciation"], concepts: ["Reading is a complex process", "Comprehension is the goal", "Strategies aid understanding", "Reading builds knowledge"] },
            { no: 4, title: "Writing", topics: ["Writing process", "Genres", "Grammar and mechanics", "Creative writing", "Informational writing", "Editing and publishing"], concepts: ["Writing is a process", "Genres have different purposes", "Mechanics support clarity", "Editing improves quality"] },
            { no: 5, title: "Viewing and Presenting", topics: ["Interpreting visual texts", "Creating presentations", "Using technology", "Audience awareness", "Media production"], concepts: ["Viewing is an active process", "Presentations communicate ideas", "Technology enhances learning", "Audience shapes presentation"] },
        ]
    },
    pypmathematicsClass3: {
        title: "Mathematics", icon: "🔢", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 3)",
        chapters: [
            { no: 1, title: "Number", topics: ["Counting", "Number sense", "Place value", "Operations", "Patterns and relationships"], concepts: ["Numbers represent quantities", "Place value organizes numbers", "Operations manipulate numbers", "Patterns reveal relationships"] },
            { no: 2, title: "Measurement", topics: ["Length, weight, capacity", "Time", "Money", "Units and conversions", "Estimation"], concepts: ["Measurement quantifies attributes", "Units standardize measurement", "Conversions link systems", "Estimation aids approximation"] },
            { no: 3, title: "Shape and Space", topics: ["2D and 3D shapes", "Properties of shapes", "Spatial reasoning", "Transformations", "Position and direction"], concepts: ["Shapes have properties", "Spatial reasoning is important", "Transformations change position", "Direction describes location"] },
            { no: 4, title: "Data Handling", topics: ["Collecting data", "Sorting and classifying", "Graphs and charts", "Interpreting data", "Probability basics"], concepts: ["Data informs decisions", "Graphs visualize data", "Interpretation draws meaning", "Probability measures likelihood"] },
            { no: 5, title: "Patterns and Relationships", topics: ["Number patterns", "Shape patterns", "Rules and relationships", "Algebraic thinking", "Functions basics"], concepts: ["Patterns repeat systematically", "Rules describe patterns", "Algebraic thinking generalizes", "Functions model relationships"] },
        ]
    },
    pypscienceClass3: {
        title: "Science", icon: "🔬", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 3)",
        chapters: [
            { no: 1, title: "Living Things", topics: ["Characteristics of living things", "Plants", "Animals", "Human body", "Ecosystems", "Life cycles"], concepts: ["Living things share characteristics", "Plants and animals differ", "Body systems work together", "Ecosystems are interconnected"] },
            { no: 2, title: "Materials and Matter", topics: ["States of matter", "Properties of materials", "Changes in matter", "Mixtures", "Recycling"], concepts: ["Matter exists in states", "Materials have properties", "Changes can be reversed", "Mixtures combine substances"] },
            { no: 3, title: "Forces and Energy", topics: ["Types of forces", "Motion", "Energy forms", "Energy transfer", "Simple machines"], concepts: ["Forces cause motion", "Energy has many forms", "Energy transfers and transforms", "Machines make work easier"] },
            { no: 4, title: "Earth and Space", topics: ["The Earth", "Solar system", "Weather and climate", "Natural resources", "Environmental change"], concepts: ["Earth is part of the solar system", "Weather varies daily", "Resources are finite", "Environment changes over time"] },
            { no: 5, title: "Scientific Inquiry", topics: ["Observation", "Hypothesis", "Experimentation", "Data collection", "Conclusion"], concepts: ["Inquiry drives science", "Observation gathers data", "Experiments test ideas", "Conclusions follow evidence"] },
        ]
    },
    pypsocialStudiesClass3: {
        title: "Social Studies", icon: "🌍", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 3)",
        chapters: [
            { no: 1, title: "Human Systems and Economic Activities", topics: ["Production", "Distribution", "Consumption", "Trade", "Economic systems"], concepts: ["Economics studies choices", "Production creates goods", "Distribution moves goods", "Consumption uses goods"] },
            { no: 2, title: "Social Relationships and Organization", topics: ["Family", "Community", "Culture", "Social groups", "Governance"], concepts: ["People form relationships", "Communities have structures", "Culture shapes identity", "Governance organizes society"] },
            { no: 3, title: "Patterns of Life", topics: ["Continuity and change", "Migration", "Settlement", "Development", "Historical patterns"], concepts: ["Life shows patterns", "Change is constant", "Migration shapes populations", "Development transforms societies"] },
            { no: 4, title: "Human Use of the Earth", topics: ["Resources", "Environment", "Sustainability", "Land use", "Conservation"], concepts: ["Humans use Earth's resources", "Environment needs care", "Sustainability ensures future", "Conservation protects nature"] },
            { no: 5, title: "Rights and Responsibilities", topics: ["Human rights", "Citizenship", "Rules and laws", "Justice", "Democracy"], concepts: ["Rights protect individuals", "Citizenship involves participation", "Rules maintain order", "Justice ensures fairness"] },
        ]
    },
    pypartsClass3: {
        title: "Arts", icon: "🎨", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 3)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Drawing", "Painting", "Sculpture", "Printmaking", "Art appreciation"], concepts: ["Visual arts express ideas", "Techniques create effects", "Art reflects culture", "Appreciation develops understanding"] },
            { no: 2, title: "Music", topics: ["Singing", "Playing instruments", "Rhythm", "Melody", "Music appreciation"], concepts: ["Music is organized sound", "Rhythm provides structure", "Melody creates expression", "Appreciation deepens experience"] },
            { no: 3, title: "Dance", topics: ["Movement", "Choreography", "Cultural dance", "Expression through dance", "Dance appreciation"], concepts: ["Dance uses body movement", "Choreography creates structure", "Culture influences dance", "Expression is central"] },
            { no: 4, title: "Drama", topics: ["Role play", "Storytelling", "Performance", "Theatre", "Drama appreciation"], concepts: ["Drama tells stories", "Role play explores ideas", "Performance engages audiences", "Theatre is collaborative"] },
        ]
    },
    pyppersonalSocialPhysicalClass3: {
        title: "Personal, Social & Physical Education", icon: "💪", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 3)",
        chapters: [
            { no: 1, title: "Personal Health", topics: ["Physical health", "Mental health", "Emotional well-being", "Healthy habits", "Self-care"], concepts: ["Health is holistic", "Body and mind connect", "Habits affect health", "Self-care maintains well-being"] },
            { no: 2, title: "Physical Education", topics: ["Movement skills", "Sports", "Fitness", "Cooperation", "Healthy lifestyle"], concepts: ["Movement develops skills", "Sports build teamwork", "Fitness maintains health", "Cooperation enhances play"] },
            { no: 3, title: "Social Skills", topics: ["Communication", "Cooperation", "Conflict resolution", "Empathy", "Relationships"], concepts: ["Social skills enable interaction", "Communication builds understanding", "Cooperation achieves goals", "Empathy fosters connection"] },
        ]
    },
    pyptechnologyClass3: {
        title: "Technology", icon: "💻", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 3)",
        chapters: [
            { no: 1, title: "Digital Literacy", topics: ["Computer basics", "Software", "Internet safety", "Digital citizenship", "Technology tools"], concepts: ["Technology is everywhere", "Digital literacy is essential", "Safety protects users", "Tools enhance learning"] },
            { no: 2, title: "Design and Innovation", topics: ["Design process", "Problem solving", "Creativity", "Prototyping", "Innovation"], concepts: ["Design solves problems", "Process guides creation", "Creativity drives innovation", "Prototyping tests ideas"] },
        ]
    },
    pyplanguageClass4: {
        title: "Language", icon: "📖", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 4)",
        chapters: [
            { no: 1, title: "Oral Language (Speaking & Listening)", topics: ["Listening skills", "Speaking skills", "Conversation", "Presentation", "Group discussion"], concepts: ["Oral language is foundational", "Listening and speaking develop together", "Communication builds understanding", "Practice improves fluency"] },
            { no: 2, title: "Visual Language", topics: ["Reading images", "Creating visual texts", "Media literacy", "Visual communication", "Interpreting graphics"], concepts: ["Visual language conveys meaning", "Images communicate ideas", "Media literacy is essential", "Visual texts require interpretation"] },
            { no: 3, title: "Reading", topics: ["Phonics and decoding", "Fluency", "Comprehension", "Vocabulary development", "Reading strategies", "Literature appreciation"], concepts: ["Reading is a complex process", "Comprehension is the goal", "Strategies aid understanding", "Reading builds knowledge"] },
            { no: 4, title: "Writing", topics: ["Writing process", "Genres", "Grammar and mechanics", "Creative writing", "Informational writing", "Editing and publishing"], concepts: ["Writing is a process", "Genres have different purposes", "Mechanics support clarity", "Editing improves quality"] },
            { no: 5, title: "Viewing and Presenting", topics: ["Interpreting visual texts", "Creating presentations", "Using technology", "Audience awareness", "Media production"], concepts: ["Viewing is an active process", "Presentations communicate ideas", "Technology enhances learning", "Audience shapes presentation"] },
        ]
    },
    pypmathematicsClass4: {
        title: "Mathematics", icon: "🔢", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 4)",
        chapters: [
            { no: 1, title: "Number", topics: ["Counting", "Number sense", "Place value", "Operations", "Patterns and relationships"], concepts: ["Numbers represent quantities", "Place value organizes numbers", "Operations manipulate numbers", "Patterns reveal relationships"] },
            { no: 2, title: "Measurement", topics: ["Length, weight, capacity", "Time", "Money", "Units and conversions", "Estimation"], concepts: ["Measurement quantifies attributes", "Units standardize measurement", "Conversions link systems", "Estimation aids approximation"] },
            { no: 3, title: "Shape and Space", topics: ["2D and 3D shapes", "Properties of shapes", "Spatial reasoning", "Transformations", "Position and direction"], concepts: ["Shapes have properties", "Spatial reasoning is important", "Transformations change position", "Direction describes location"] },
            { no: 4, title: "Data Handling", topics: ["Collecting data", "Sorting and classifying", "Graphs and charts", "Interpreting data", "Probability basics"], concepts: ["Data informs decisions", "Graphs visualize data", "Interpretation draws meaning", "Probability measures likelihood"] },
            { no: 5, title: "Patterns and Relationships", topics: ["Number patterns", "Shape patterns", "Rules and relationships", "Algebraic thinking", "Functions basics"], concepts: ["Patterns repeat systematically", "Rules describe patterns", "Algebraic thinking generalizes", "Functions model relationships"] },
        ]
    },
    pypscienceClass4: {
        title: "Science", icon: "🔬", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 4)",
        chapters: [
            { no: 1, title: "Living Things", topics: ["Characteristics of living things", "Plants", "Animals", "Human body", "Ecosystems", "Life cycles"], concepts: ["Living things share characteristics", "Plants and animals differ", "Body systems work together", "Ecosystems are interconnected"] },
            { no: 2, title: "Materials and Matter", topics: ["States of matter", "Properties of materials", "Changes in matter", "Mixtures", "Recycling"], concepts: ["Matter exists in states", "Materials have properties", "Changes can be reversed", "Mixtures combine substances"] },
            { no: 3, title: "Forces and Energy", topics: ["Types of forces", "Motion", "Energy forms", "Energy transfer", "Simple machines"], concepts: ["Forces cause motion", "Energy has many forms", "Energy transfers and transforms", "Machines make work easier"] },
            { no: 4, title: "Earth and Space", topics: ["The Earth", "Solar system", "Weather and climate", "Natural resources", "Environmental change"], concepts: ["Earth is part of the solar system", "Weather varies daily", "Resources are finite", "Environment changes over time"] },
            { no: 5, title: "Scientific Inquiry", topics: ["Observation", "Hypothesis", "Experimentation", "Data collection", "Conclusion"], concepts: ["Inquiry drives science", "Observation gathers data", "Experiments test ideas", "Conclusions follow evidence"] },
        ]
    },
    pypsocialStudiesClass4: {
        title: "Social Studies", icon: "🌍", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 4)",
        chapters: [
            { no: 1, title: "Human Systems and Economic Activities", topics: ["Production", "Distribution", "Consumption", "Trade", "Economic systems"], concepts: ["Economics studies choices", "Production creates goods", "Distribution moves goods", "Consumption uses goods"] },
            { no: 2, title: "Social Relationships and Organization", topics: ["Family", "Community", "Culture", "Social groups", "Governance"], concepts: ["People form relationships", "Communities have structures", "Culture shapes identity", "Governance organizes society"] },
            { no: 3, title: "Patterns of Life", topics: ["Continuity and change", "Migration", "Settlement", "Development", "Historical patterns"], concepts: ["Life shows patterns", "Change is constant", "Migration shapes populations", "Development transforms societies"] },
            { no: 4, title: "Human Use of the Earth", topics: ["Resources", "Environment", "Sustainability", "Land use", "Conservation"], concepts: ["Humans use Earth's resources", "Environment needs care", "Sustainability ensures future", "Conservation protects nature"] },
            { no: 5, title: "Rights and Responsibilities", topics: ["Human rights", "Citizenship", "Rules and laws", "Justice", "Democracy"], concepts: ["Rights protect individuals", "Citizenship involves participation", "Rules maintain order", "Justice ensures fairness"] },
        ]
    },
    pypartsClass4: {
        title: "Arts", icon: "🎨", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 4)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Drawing", "Painting", "Sculpture", "Printmaking", "Art appreciation"], concepts: ["Visual arts express ideas", "Techniques create effects", "Art reflects culture", "Appreciation develops understanding"] },
            { no: 2, title: "Music", topics: ["Singing", "Playing instruments", "Rhythm", "Melody", "Music appreciation"], concepts: ["Music is organized sound", "Rhythm provides structure", "Melody creates expression", "Appreciation deepens experience"] },
            { no: 3, title: "Dance", topics: ["Movement", "Choreography", "Cultural dance", "Expression through dance", "Dance appreciation"], concepts: ["Dance uses body movement", "Choreography creates structure", "Culture influences dance", "Expression is central"] },
            { no: 4, title: "Drama", topics: ["Role play", "Storytelling", "Performance", "Theatre", "Drama appreciation"], concepts: ["Drama tells stories", "Role play explores ideas", "Performance engages audiences", "Theatre is collaborative"] },
        ]
    },
    pyppersonalSocialPhysicalClass4: {
        title: "Personal, Social & Physical Education", icon: "💪", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 4)",
        chapters: [
            { no: 1, title: "Personal Health", topics: ["Physical health", "Mental health", "Emotional well-being", "Healthy habits", "Self-care"], concepts: ["Health is holistic", "Body and mind connect", "Habits affect health", "Self-care maintains well-being"] },
            { no: 2, title: "Physical Education", topics: ["Movement skills", "Sports", "Fitness", "Cooperation", "Healthy lifestyle"], concepts: ["Movement develops skills", "Sports build teamwork", "Fitness maintains health", "Cooperation enhances play"] },
            { no: 3, title: "Social Skills", topics: ["Communication", "Cooperation", "Conflict resolution", "Empathy", "Relationships"], concepts: ["Social skills enable interaction", "Communication builds understanding", "Cooperation achieves goals", "Empathy fosters connection"] },
        ]
    },
    pyptechnologyClass4: {
        title: "Technology", icon: "💻", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 4)",
        chapters: [
            { no: 1, title: "Digital Literacy", topics: ["Computer basics", "Software", "Internet safety", "Digital citizenship", "Technology tools"], concepts: ["Technology is everywhere", "Digital literacy is essential", "Safety protects users", "Tools enhance learning"] },
            { no: 2, title: "Design and Innovation", topics: ["Design process", "Problem solving", "Creativity", "Prototyping", "Innovation"], concepts: ["Design solves problems", "Process guides creation", "Creativity drives innovation", "Prototyping tests ideas"] },
        ]
    },
    pyplanguageClass5: {
        title: "Language", icon: "📖", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 5)",
        chapters: [
            { no: 1, title: "Oral Language (Speaking & Listening)", topics: ["Listening skills", "Speaking skills", "Conversation", "Presentation", "Group discussion"], concepts: ["Oral language is foundational", "Listening and speaking develop together", "Communication builds understanding", "Practice improves fluency"] },
            { no: 2, title: "Visual Language", topics: ["Reading images", "Creating visual texts", "Media literacy", "Visual communication", "Interpreting graphics"], concepts: ["Visual language conveys meaning", "Images communicate ideas", "Media literacy is essential", "Visual texts require interpretation"] },
            { no: 3, title: "Reading", topics: ["Phonics and decoding", "Fluency", "Comprehension", "Vocabulary development", "Reading strategies", "Literature appreciation"], concepts: ["Reading is a complex process", "Comprehension is the goal", "Strategies aid understanding", "Reading builds knowledge"] },
            { no: 4, title: "Writing", topics: ["Writing process", "Genres", "Grammar and mechanics", "Creative writing", "Informational writing", "Editing and publishing"], concepts: ["Writing is a process", "Genres have different purposes", "Mechanics support clarity", "Editing improves quality"] },
            { no: 5, title: "Viewing and Presenting", topics: ["Interpreting visual texts", "Creating presentations", "Using technology", "Audience awareness", "Media production"], concepts: ["Viewing is an active process", "Presentations communicate ideas", "Technology enhances learning", "Audience shapes presentation"] },
        ]
    },
    pypmathematicsClass5: {
        title: "Mathematics", icon: "🔢", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 5)",
        chapters: [
            { no: 1, title: "Number", topics: ["Counting", "Number sense", "Place value", "Operations", "Patterns and relationships"], concepts: ["Numbers represent quantities", "Place value organizes numbers", "Operations manipulate numbers", "Patterns reveal relationships"] },
            { no: 2, title: "Measurement", topics: ["Length, weight, capacity", "Time", "Money", "Units and conversions", "Estimation"], concepts: ["Measurement quantifies attributes", "Units standardize measurement", "Conversions link systems", "Estimation aids approximation"] },
            { no: 3, title: "Shape and Space", topics: ["2D and 3D shapes", "Properties of shapes", "Spatial reasoning", "Transformations", "Position and direction"], concepts: ["Shapes have properties", "Spatial reasoning is important", "Transformations change position", "Direction describes location"] },
            { no: 4, title: "Data Handling", topics: ["Collecting data", "Sorting and classifying", "Graphs and charts", "Interpreting data", "Probability basics"], concepts: ["Data informs decisions", "Graphs visualize data", "Interpretation draws meaning", "Probability measures likelihood"] },
            { no: 5, title: "Patterns and Relationships", topics: ["Number patterns", "Shape patterns", "Rules and relationships", "Algebraic thinking", "Functions basics"], concepts: ["Patterns repeat systematically", "Rules describe patterns", "Algebraic thinking generalizes", "Functions model relationships"] },
        ]
    },
    pypscienceClass5: {
        title: "Science", icon: "🔬", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 5)",
        chapters: [
            { no: 1, title: "Living Things", topics: ["Characteristics of living things", "Plants", "Animals", "Human body", "Ecosystems", "Life cycles"], concepts: ["Living things share characteristics", "Plants and animals differ", "Body systems work together", "Ecosystems are interconnected"] },
            { no: 2, title: "Materials and Matter", topics: ["States of matter", "Properties of materials", "Changes in matter", "Mixtures", "Recycling"], concepts: ["Matter exists in states", "Materials have properties", "Changes can be reversed", "Mixtures combine substances"] },
            { no: 3, title: "Forces and Energy", topics: ["Types of forces", "Motion", "Energy forms", "Energy transfer", "Simple machines"], concepts: ["Forces cause motion", "Energy has many forms", "Energy transfers and transforms", "Machines make work easier"] },
            { no: 4, title: "Earth and Space", topics: ["The Earth", "Solar system", "Weather and climate", "Natural resources", "Environmental change"], concepts: ["Earth is part of the solar system", "Weather varies daily", "Resources are finite", "Environment changes over time"] },
            { no: 5, title: "Scientific Inquiry", topics: ["Observation", "Hypothesis", "Experimentation", "Data collection", "Conclusion"], concepts: ["Inquiry drives science", "Observation gathers data", "Experiments test ideas", "Conclusions follow evidence"] },
        ]
    },
    pypsocialStudiesClass5: {
        title: "Social Studies", icon: "🌍", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 5)",
        chapters: [
            { no: 1, title: "Human Systems and Economic Activities", topics: ["Production", "Distribution", "Consumption", "Trade", "Economic systems"], concepts: ["Economics studies choices", "Production creates goods", "Distribution moves goods", "Consumption uses goods"] },
            { no: 2, title: "Social Relationships and Organization", topics: ["Family", "Community", "Culture", "Social groups", "Governance"], concepts: ["People form relationships", "Communities have structures", "Culture shapes identity", "Governance organizes society"] },
            { no: 3, title: "Patterns of Life", topics: ["Continuity and change", "Migration", "Settlement", "Development", "Historical patterns"], concepts: ["Life shows patterns", "Change is constant", "Migration shapes populations", "Development transforms societies"] },
            { no: 4, title: "Human Use of the Earth", topics: ["Resources", "Environment", "Sustainability", "Land use", "Conservation"], concepts: ["Humans use Earth's resources", "Environment needs care", "Sustainability ensures future", "Conservation protects nature"] },
            { no: 5, title: "Rights and Responsibilities", topics: ["Human rights", "Citizenship", "Rules and laws", "Justice", "Democracy"], concepts: ["Rights protect individuals", "Citizenship involves participation", "Rules maintain order", "Justice ensures fairness"] },
        ]
    },
    pypartsClass5: {
        title: "Arts", icon: "🎨", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 5)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Drawing", "Painting", "Sculpture", "Printmaking", "Art appreciation"], concepts: ["Visual arts express ideas", "Techniques create effects", "Art reflects culture", "Appreciation develops understanding"] },
            { no: 2, title: "Music", topics: ["Singing", "Playing instruments", "Rhythm", "Melody", "Music appreciation"], concepts: ["Music is organized sound", "Rhythm provides structure", "Melody creates expression", "Appreciation deepens experience"] },
            { no: 3, title: "Dance", topics: ["Movement", "Choreography", "Cultural dance", "Expression through dance", "Dance appreciation"], concepts: ["Dance uses body movement", "Choreography creates structure", "Culture influences dance", "Expression is central"] },
            { no: 4, title: "Drama", topics: ["Role play", "Storytelling", "Performance", "Theatre", "Drama appreciation"], concepts: ["Drama tells stories", "Role play explores ideas", "Performance engages audiences", "Theatre is collaborative"] },
        ]
    },
    pyppersonalSocialPhysicalClass5: {
        title: "Personal, Social & Physical Education", icon: "💪", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 5)",
        chapters: [
            { no: 1, title: "Personal Health", topics: ["Physical health", "Mental health", "Emotional well-being", "Healthy habits", "Self-care"], concepts: ["Health is holistic", "Body and mind connect", "Habits affect health", "Self-care maintains well-being"] },
            { no: 2, title: "Physical Education", topics: ["Movement skills", "Sports", "Fitness", "Cooperation", "Healthy lifestyle"], concepts: ["Movement develops skills", "Sports build teamwork", "Fitness maintains health", "Cooperation enhances play"] },
            { no: 3, title: "Social Skills", topics: ["Communication", "Cooperation", "Conflict resolution", "Empathy", "Relationships"], concepts: ["Social skills enable interaction", "Communication builds understanding", "Cooperation achieves goals", "Empathy fosters connection"] },
        ]
    },
    pyptechnologyClass5: {
        title: "Technology", icon: "💻", board: "IB PYP",
        textbook: "IB Primary Years Programme (Class 5)",
        chapters: [
            { no: 1, title: "Digital Literacy", topics: ["Computer basics", "Software", "Internet safety", "Digital citizenship", "Technology tools"], concepts: ["Technology is everywhere", "Digital literacy is essential", "Safety protects users", "Tools enhance learning"] },
            { no: 2, title: "Design and Innovation", topics: ["Design process", "Problem solving", "Creativity", "Prototyping", "Innovation"], concepts: ["Design solves problems", "Process guides creation", "Creativity drives innovation", "Prototyping tests ideas"] },
        ]
    },
    myplanguageLiteratureClass6: {
        title: "Language & Literature", icon: "📚", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 6)",
        chapters: [
            { no: 1, title: "Analyzing Texts", topics: ["Literary analysis", "Non-literary texts", "Text features", "Author's purpose", "Point of view"], concepts: ["Texts convey meaning", "Analysis reveals layers", "Features serve purpose", "Author's intent shapes text"] },
            { no: 2, title: "Producing Text", topics: ["Writing process", "Genres", "Audience", "Style", "Editing"], concepts: ["Writing is purposeful", "Genres have conventions", "Audience shapes writing", "Style expresses voice"] },
            { no: 3, title: "Using Language", topics: ["Grammar", "Vocabulary", "Spelling", "Punctuation", "Language conventions"], concepts: ["Language has rules", "Vocabulary expands expression", "Conventions aid clarity", "Accuracy matters"] },
            { no: 4, title: "Reading and Viewing", topics: ["Comprehension", "Inference", "Critical reading", "Multiple texts", "Media literacy"], concepts: ["Reading is active", "Inference goes beyond text", "Critical reading evaluates", "Multiple perspectives enrich"] },
            { no: 5, title: "Oral Communication", topics: ["Speaking", "Listening", "Presentation", "Discussion", "Debate"], concepts: ["Oral communication is key", "Listening is active", "Presentation engages", "Discussion builds understanding"] },
        ]
    },
    myplanguageAcquisitionClass6: {
        title: "Language Acquisition", icon: "🗣️", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 6)",
        chapters: [
            { no: 1, title: "Listening", topics: ["Comprehension", "Note-taking", "Identifying main ideas", "Inference", "Cultural context"], concepts: ["Listening builds understanding", "Notes capture information", "Main ideas guide comprehension", "Context aids interpretation"] },
            { no: 2, title: "Reading", topics: ["Text comprehension", "Vocabulary in context", "Cultural texts", "Critical reading", "Language structures"], concepts: ["Reading develops language", "Vocabulary is key", "Culture shapes language", "Structure organizes meaning"] },
            { no: 3, title: "Speaking", topics: ["Pronunciation", "Fluency", "Conversation", "Presentation", "Interaction"], concepts: ["Speaking communicates", "Pronunciation aids clarity", "Fluency develops with practice", "Interaction builds language"] },
            { no: 4, title: "Writing", topics: ["Grammar", "Composition", "Genres", "Editing", "Cultural expression"], concepts: ["Writing expresses ideas", "Grammar provides structure", "Genres guide format", "Culture influences expression"] },
        ]
    },
    mypindividualsSocietiesClass6: {
        title: "Individuals & Societies", icon: "🏛️", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 6)",
        chapters: [
            { no: 1, title: "History", topics: ["Chronology", "Causes and effects", "Historical sources", "Change over time", "Significant events"], concepts: ["History studies the past", "Causes lead to effects", "Sources provide evidence", "Change is constant"] },
            { no: 2, title: "Geography", topics: ["Physical geography", "Human geography", "Maps", "Environment", "Global issues"], concepts: ["Geography studies places", "Physical and human interact", "Maps represent Earth", "Issues are global"] },
            { no: 3, title: "Economics", topics: ["Resources", "Production", "Markets", "Trade", "Economic systems"], concepts: ["Economics studies choices", "Resources are limited", "Markets allocate goods", "Systems differ"] },
            { no: 4, title: "Civics and Government", topics: ["Political systems", "Citizenship", "Rights and duties", "Democracy", "Global governance"], concepts: ["Government organizes society", "Citizenship involves participation", "Rights and duties balance", "Democracy empowers people"] },
            { no: 5, title: "Sociology and Anthropology", topics: ["Social structures", "Culture", "Identity", "Social change", "Diversity"], concepts: ["Society has structures", "Culture shapes behavior", "Identity is complex", "Change transforms societies"] },
        ]
    },
    mypsciencesClass6: {
        title: "Sciences", icon: "🧪", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 6)",
        chapters: [
            { no: 1, title: "Biology", topics: ["Cells", "Organisms", "Ecosystems", "Genetics", "Human body systems"], concepts: ["Cells are basic units", "Organisms interact", "Ecosystems are balanced", "Genetics determines traits"] },
            { no: 2, title: "Chemistry", topics: ["Atoms and elements", "Compounds", "Reactions", "Periodic table", "Acids and bases"], concepts: ["Atoms build matter", "Compounds combine elements", "Reactions transform substances", "Table organizes elements"] },
            { no: 3, title: "Physics", topics: ["Forces and motion", "Energy", "Waves", "Electricity", "Magnetism"], concepts: ["Forces cause motion", "Energy transforms", "Waves transfer energy", "Electricity powers technology"] },
            { no: 4, title: "Scientific Method", topics: ["Hypothesis", "Experimentation", "Data analysis", "Conclusion", "Evaluation"], concepts: ["Method guides inquiry", "Hypothesis predicts", "Data supports claims", "Evaluation improves science"] },
        ]
    },
    mypmathematicsClass6: {
        title: "Mathematics", icon: "📐", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 6)",
        chapters: [
            { no: 1, title: "Number", topics: ["Number systems", "Operations", "Fractions and decimals", "Percentages", "Ratio and proportion"], concepts: ["Numbers represent quantities", "Operations manipulate numbers", "Fractions show parts", "Ratio compares quantities"] },
            { no: 2, title: "Algebra", topics: ["Variables", "Expressions", "Equations", "Inequalities", "Functions"], concepts: ["Algebra generalizes arithmetic", "Variables represent unknowns", "Equations balance", "Functions model relationships"] },
            { no: 3, title: "Geometry and Trigonometry", topics: ["Shapes", "Angles", "Pythagoras", "Trigonometry", "Transformations"], concepts: ["Geometry studies space", "Angles measure rotation", "Pythagoras relates sides", "Trigonometry solves triangles"] },
            { no: 4, title: "Statistics and Probability", topics: ["Data collection", "Graphs", "Mean, median, mode", "Probability", "Interpretation"], concepts: ["Statistics summarizes data", "Graphs visualize", "Measures describe center", "Probability predicts"] },
            { no: 5, title: "Discrete Mathematics", topics: ["Sequences", "Series", "Matrices", "Graphs", "Logic"], concepts: ["Discrete math studies countable", "Sequences follow patterns", "Matrices organize data", "Logic reasons systematically"] },
        ]
    },
    mypartsClass6: {
        title: "Arts", icon: "🎭", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 6)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Elements of art", "Principles of design", "Techniques", "Art history", "Critique"], concepts: ["Elements build art", "Principles organize", "Techniques create effects", "History informs practice"] },
            { no: 2, title: "Music", topics: ["Elements of music", "Composition", "Performance", "Music history", "Appreciation"], concepts: ["Music has elements", "Composition creates", "Performance expresses", "History contextualizes"] },
            { no: 3, title: "Drama and Theatre", topics: ["Performance", "Script analysis", "Staging", "Character development", "Theatre history"], concepts: ["Drama tells stories", "Scripts guide performance", "Staging creates meaning", "Character drives narrative"] },
            { no: 4, title: "Dance", topics: ["Movement vocabulary", "Choreography", "Performance", "Dance styles", "Appreciation"], concepts: ["Dance uses movement", "Choreography structures", "Performance communicates", "Styles vary culturally"] },
        ]
    },
    mypphysicalHealthClass6: {
        title: "Physical & Health Education", icon: "🏃", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 6)",
        chapters: [
            { no: 1, title: "Physical Activity", topics: ["Fitness components", "Sports skills", "Teamwork", "Strategy", "Performance"], concepts: ["Activity maintains health", "Skills develop with practice", "Teamwork achieves goals", "Strategy enhances performance"] },
            { no: 2, title: "Health Education", topics: ["Nutrition", "Mental health", "Substance abuse", "Relationships", "Safety"], concepts: ["Nutrition fuels body", "Mental health matters", "Substances harm", "Relationships need care"] },
            { no: 3, title: "Well-being", topics: ["Lifestyle", "Stress management", "Goal setting", "Self-awareness", "Resilience"], concepts: ["Well-being is holistic", "Stress affects health", "Goals guide action", "Resilience overcomes challenges"] },
        ]
    },
    mypdesignClass6: {
        title: "Design", icon: "🔧", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 6)",
        chapters: [
            { no: 1, title: "Inquiry and Analysis", topics: ["Design brief", "Research", "Analysis", "Specification", "Problem identification"], concepts: ["Inquiry identifies needs", "Research informs design", "Analysis evaluates", "Specification guides creation"] },
            { no: 2, title: "Developing Ideas", topics: ["Design thinking", "Sketching", "Prototyping", "Feasibility", "Iteration"], concepts: ["Design thinking solves", "Sketching visualizes", "Prototyping tests", "Iteration improves"] },
            { no: 3, title: "Creating the Solution", topics: ["Planning", "Techniques", "Skills", "Quality", "Evaluation"], concepts: ["Planning organizes work", "Techniques create", "Skills enable quality", "Evaluation ensures success"] },
            { no: 4, title: "Evaluating", topics: ["Testing", "Feedback", "Improvement", "Impact", "Reflection"], concepts: ["Testing validates", "Feedback guides", "Improvement enhances", "Reflection deepens learning"] },
        ]
    },
    myplanguageLiteratureClass7: {
        title: "Language & Literature", icon: "📚", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 7)",
        chapters: [
            { no: 1, title: "Analyzing Texts", topics: ["Literary analysis", "Non-literary texts", "Text features", "Author's purpose", "Point of view"], concepts: ["Texts convey meaning", "Analysis reveals layers", "Features serve purpose", "Author's intent shapes text"] },
            { no: 2, title: "Producing Text", topics: ["Writing process", "Genres", "Audience", "Style", "Editing"], concepts: ["Writing is purposeful", "Genres have conventions", "Audience shapes writing", "Style expresses voice"] },
            { no: 3, title: "Using Language", topics: ["Grammar", "Vocabulary", "Spelling", "Punctuation", "Language conventions"], concepts: ["Language has rules", "Vocabulary expands expression", "Conventions aid clarity", "Accuracy matters"] },
            { no: 4, title: "Reading and Viewing", topics: ["Comprehension", "Inference", "Critical reading", "Multiple texts", "Media literacy"], concepts: ["Reading is active", "Inference goes beyond text", "Critical reading evaluates", "Multiple perspectives enrich"] },
            { no: 5, title: "Oral Communication", topics: ["Speaking", "Listening", "Presentation", "Discussion", "Debate"], concepts: ["Oral communication is key", "Listening is active", "Presentation engages", "Discussion builds understanding"] },
        ]
    },
    myplanguageAcquisitionClass7: {
        title: "Language Acquisition", icon: "🗣️", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 7)",
        chapters: [
            { no: 1, title: "Listening", topics: ["Comprehension", "Note-taking", "Identifying main ideas", "Inference", "Cultural context"], concepts: ["Listening builds understanding", "Notes capture information", "Main ideas guide comprehension", "Context aids interpretation"] },
            { no: 2, title: "Reading", topics: ["Text comprehension", "Vocabulary in context", "Cultural texts", "Critical reading", "Language structures"], concepts: ["Reading develops language", "Vocabulary is key", "Culture shapes language", "Structure organizes meaning"] },
            { no: 3, title: "Speaking", topics: ["Pronunciation", "Fluency", "Conversation", "Presentation", "Interaction"], concepts: ["Speaking communicates", "Pronunciation aids clarity", "Fluency develops with practice", "Interaction builds language"] },
            { no: 4, title: "Writing", topics: ["Grammar", "Composition", "Genres", "Editing", "Cultural expression"], concepts: ["Writing expresses ideas", "Grammar provides structure", "Genres guide format", "Culture influences expression"] },
        ]
    },
    mypindividualsSocietiesClass7: {
        title: "Individuals & Societies", icon: "🏛️", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 7)",
        chapters: [
            { no: 1, title: "History", topics: ["Chronology", "Causes and effects", "Historical sources", "Change over time", "Significant events"], concepts: ["History studies the past", "Causes lead to effects", "Sources provide evidence", "Change is constant"] },
            { no: 2, title: "Geography", topics: ["Physical geography", "Human geography", "Maps", "Environment", "Global issues"], concepts: ["Geography studies places", "Physical and human interact", "Maps represent Earth", "Issues are global"] },
            { no: 3, title: "Economics", topics: ["Resources", "Production", "Markets", "Trade", "Economic systems"], concepts: ["Economics studies choices", "Resources are limited", "Markets allocate goods", "Systems differ"] },
            { no: 4, title: "Civics and Government", topics: ["Political systems", "Citizenship", "Rights and duties", "Democracy", "Global governance"], concepts: ["Government organizes society", "Citizenship involves participation", "Rights and duties balance", "Democracy empowers people"] },
            { no: 5, title: "Sociology and Anthropology", topics: ["Social structures", "Culture", "Identity", "Social change", "Diversity"], concepts: ["Society has structures", "Culture shapes behavior", "Identity is complex", "Change transforms societies"] },
        ]
    },
    mypsciencesClass7: {
        title: "Sciences", icon: "🧪", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 7)",
        chapters: [
            { no: 1, title: "Biology", topics: ["Cells", "Organisms", "Ecosystems", "Genetics", "Human body systems"], concepts: ["Cells are basic units", "Organisms interact", "Ecosystems are balanced", "Genetics determines traits"] },
            { no: 2, title: "Chemistry", topics: ["Atoms and elements", "Compounds", "Reactions", "Periodic table", "Acids and bases"], concepts: ["Atoms build matter", "Compounds combine elements", "Reactions transform substances", "Table organizes elements"] },
            { no: 3, title: "Physics", topics: ["Forces and motion", "Energy", "Waves", "Electricity", "Magnetism"], concepts: ["Forces cause motion", "Energy transforms", "Waves transfer energy", "Electricity powers technology"] },
            { no: 4, title: "Scientific Method", topics: ["Hypothesis", "Experimentation", "Data analysis", "Conclusion", "Evaluation"], concepts: ["Method guides inquiry", "Hypothesis predicts", "Data supports claims", "Evaluation improves science"] },
        ]
    },
    mypmathematicsClass7: {
        title: "Mathematics", icon: "📐", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 7)",
        chapters: [
            { no: 1, title: "Number", topics: ["Number systems", "Operations", "Fractions and decimals", "Percentages", "Ratio and proportion"], concepts: ["Numbers represent quantities", "Operations manipulate numbers", "Fractions show parts", "Ratio compares quantities"] },
            { no: 2, title: "Algebra", topics: ["Variables", "Expressions", "Equations", "Inequalities", "Functions"], concepts: ["Algebra generalizes arithmetic", "Variables represent unknowns", "Equations balance", "Functions model relationships"] },
            { no: 3, title: "Geometry and Trigonometry", topics: ["Shapes", "Angles", "Pythagoras", "Trigonometry", "Transformations"], concepts: ["Geometry studies space", "Angles measure rotation", "Pythagoras relates sides", "Trigonometry solves triangles"] },
            { no: 4, title: "Statistics and Probability", topics: ["Data collection", "Graphs", "Mean, median, mode", "Probability", "Interpretation"], concepts: ["Statistics summarizes data", "Graphs visualize", "Measures describe center", "Probability predicts"] },
            { no: 5, title: "Discrete Mathematics", topics: ["Sequences", "Series", "Matrices", "Graphs", "Logic"], concepts: ["Discrete math studies countable", "Sequences follow patterns", "Matrices organize data", "Logic reasons systematically"] },
        ]
    },
    mypartsClass7: {
        title: "Arts", icon: "🎭", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 7)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Elements of art", "Principles of design", "Techniques", "Art history", "Critique"], concepts: ["Elements build art", "Principles organize", "Techniques create effects", "History informs practice"] },
            { no: 2, title: "Music", topics: ["Elements of music", "Composition", "Performance", "Music history", "Appreciation"], concepts: ["Music has elements", "Composition creates", "Performance expresses", "History contextualizes"] },
            { no: 3, title: "Drama and Theatre", topics: ["Performance", "Script analysis", "Staging", "Character development", "Theatre history"], concepts: ["Drama tells stories", "Scripts guide performance", "Staging creates meaning", "Character drives narrative"] },
            { no: 4, title: "Dance", topics: ["Movement vocabulary", "Choreography", "Performance", "Dance styles", "Appreciation"], concepts: ["Dance uses movement", "Choreography structures", "Performance communicates", "Styles vary culturally"] },
        ]
    },
    mypphysicalHealthClass7: {
        title: "Physical & Health Education", icon: "🏃", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 7)",
        chapters: [
            { no: 1, title: "Physical Activity", topics: ["Fitness components", "Sports skills", "Teamwork", "Strategy", "Performance"], concepts: ["Activity maintains health", "Skills develop with practice", "Teamwork achieves goals", "Strategy enhances performance"] },
            { no: 2, title: "Health Education", topics: ["Nutrition", "Mental health", "Substance abuse", "Relationships", "Safety"], concepts: ["Nutrition fuels body", "Mental health matters", "Substances harm", "Relationships need care"] },
            { no: 3, title: "Well-being", topics: ["Lifestyle", "Stress management", "Goal setting", "Self-awareness", "Resilience"], concepts: ["Well-being is holistic", "Stress affects health", "Goals guide action", "Resilience overcomes challenges"] },
        ]
    },
    mypdesignClass7: {
        title: "Design", icon: "🔧", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 7)",
        chapters: [
            { no: 1, title: "Inquiry and Analysis", topics: ["Design brief", "Research", "Analysis", "Specification", "Problem identification"], concepts: ["Inquiry identifies needs", "Research informs design", "Analysis evaluates", "Specification guides creation"] },
            { no: 2, title: "Developing Ideas", topics: ["Design thinking", "Sketching", "Prototyping", "Feasibility", "Iteration"], concepts: ["Design thinking solves", "Sketching visualizes", "Prototyping tests", "Iteration improves"] },
            { no: 3, title: "Creating the Solution", topics: ["Planning", "Techniques", "Skills", "Quality", "Evaluation"], concepts: ["Planning organizes work", "Techniques create", "Skills enable quality", "Evaluation ensures success"] },
            { no: 4, title: "Evaluating", topics: ["Testing", "Feedback", "Improvement", "Impact", "Reflection"], concepts: ["Testing validates", "Feedback guides", "Improvement enhances", "Reflection deepens learning"] },
        ]
    },
    myplanguageLiteratureClass8: {
        title: "Language & Literature", icon: "📚", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 8)",
        chapters: [
            { no: 1, title: "Analyzing Texts", topics: ["Literary analysis", "Non-literary texts", "Text features", "Author's purpose", "Point of view"], concepts: ["Texts convey meaning", "Analysis reveals layers", "Features serve purpose", "Author's intent shapes text"] },
            { no: 2, title: "Producing Text", topics: ["Writing process", "Genres", "Audience", "Style", "Editing"], concepts: ["Writing is purposeful", "Genres have conventions", "Audience shapes writing", "Style expresses voice"] },
            { no: 3, title: "Using Language", topics: ["Grammar", "Vocabulary", "Spelling", "Punctuation", "Language conventions"], concepts: ["Language has rules", "Vocabulary expands expression", "Conventions aid clarity", "Accuracy matters"] },
            { no: 4, title: "Reading and Viewing", topics: ["Comprehension", "Inference", "Critical reading", "Multiple texts", "Media literacy"], concepts: ["Reading is active", "Inference goes beyond text", "Critical reading evaluates", "Multiple perspectives enrich"] },
            { no: 5, title: "Oral Communication", topics: ["Speaking", "Listening", "Presentation", "Discussion", "Debate"], concepts: ["Oral communication is key", "Listening is active", "Presentation engages", "Discussion builds understanding"] },
        ]
    },
    myplanguageAcquisitionClass8: {
        title: "Language Acquisition", icon: "🗣️", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 8)",
        chapters: [
            { no: 1, title: "Listening", topics: ["Comprehension", "Note-taking", "Identifying main ideas", "Inference", "Cultural context"], concepts: ["Listening builds understanding", "Notes capture information", "Main ideas guide comprehension", "Context aids interpretation"] },
            { no: 2, title: "Reading", topics: ["Text comprehension", "Vocabulary in context", "Cultural texts", "Critical reading", "Language structures"], concepts: ["Reading develops language", "Vocabulary is key", "Culture shapes language", "Structure organizes meaning"] },
            { no: 3, title: "Speaking", topics: ["Pronunciation", "Fluency", "Conversation", "Presentation", "Interaction"], concepts: ["Speaking communicates", "Pronunciation aids clarity", "Fluency develops with practice", "Interaction builds language"] },
            { no: 4, title: "Writing", topics: ["Grammar", "Composition", "Genres", "Editing", "Cultural expression"], concepts: ["Writing expresses ideas", "Grammar provides structure", "Genres guide format", "Culture influences expression"] },
        ]
    },
    mypindividualsSocietiesClass8: {
        title: "Individuals & Societies", icon: "🏛️", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 8)",
        chapters: [
            { no: 1, title: "History", topics: ["Chronology", "Causes and effects", "Historical sources", "Change over time", "Significant events"], concepts: ["History studies the past", "Causes lead to effects", "Sources provide evidence", "Change is constant"] },
            { no: 2, title: "Geography", topics: ["Physical geography", "Human geography", "Maps", "Environment", "Global issues"], concepts: ["Geography studies places", "Physical and human interact", "Maps represent Earth", "Issues are global"] },
            { no: 3, title: "Economics", topics: ["Resources", "Production", "Markets", "Trade", "Economic systems"], concepts: ["Economics studies choices", "Resources are limited", "Markets allocate goods", "Systems differ"] },
            { no: 4, title: "Civics and Government", topics: ["Political systems", "Citizenship", "Rights and duties", "Democracy", "Global governance"], concepts: ["Government organizes society", "Citizenship involves participation", "Rights and duties balance", "Democracy empowers people"] },
            { no: 5, title: "Sociology and Anthropology", topics: ["Social structures", "Culture", "Identity", "Social change", "Diversity"], concepts: ["Society has structures", "Culture shapes behavior", "Identity is complex", "Change transforms societies"] },
        ]
    },
    mypsciencesClass8: {
        title: "Sciences", icon: "🧪", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 8)",
        chapters: [
            { no: 1, title: "Biology", topics: ["Cells", "Organisms", "Ecosystems", "Genetics", "Human body systems"], concepts: ["Cells are basic units", "Organisms interact", "Ecosystems are balanced", "Genetics determines traits"] },
            { no: 2, title: "Chemistry", topics: ["Atoms and elements", "Compounds", "Reactions", "Periodic table", "Acids and bases"], concepts: ["Atoms build matter", "Compounds combine elements", "Reactions transform substances", "Table organizes elements"] },
            { no: 3, title: "Physics", topics: ["Forces and motion", "Energy", "Waves", "Electricity", "Magnetism"], concepts: ["Forces cause motion", "Energy transforms", "Waves transfer energy", "Electricity powers technology"] },
            { no: 4, title: "Scientific Method", topics: ["Hypothesis", "Experimentation", "Data analysis", "Conclusion", "Evaluation"], concepts: ["Method guides inquiry", "Hypothesis predicts", "Data supports claims", "Evaluation improves science"] },
        ]
    },
    mypmathematicsClass8: {
        title: "Mathematics", icon: "📐", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 8)",
        chapters: [
            { no: 1, title: "Number", topics: ["Number systems", "Operations", "Fractions and decimals", "Percentages", "Ratio and proportion"], concepts: ["Numbers represent quantities", "Operations manipulate numbers", "Fractions show parts", "Ratio compares quantities"] },
            { no: 2, title: "Algebra", topics: ["Variables", "Expressions", "Equations", "Inequalities", "Functions"], concepts: ["Algebra generalizes arithmetic", "Variables represent unknowns", "Equations balance", "Functions model relationships"] },
            { no: 3, title: "Geometry and Trigonometry", topics: ["Shapes", "Angles", "Pythagoras", "Trigonometry", "Transformations"], concepts: ["Geometry studies space", "Angles measure rotation", "Pythagoras relates sides", "Trigonometry solves triangles"] },
            { no: 4, title: "Statistics and Probability", topics: ["Data collection", "Graphs", "Mean, median, mode", "Probability", "Interpretation"], concepts: ["Statistics summarizes data", "Graphs visualize", "Measures describe center", "Probability predicts"] },
            { no: 5, title: "Discrete Mathematics", topics: ["Sequences", "Series", "Matrices", "Graphs", "Logic"], concepts: ["Discrete math studies countable", "Sequences follow patterns", "Matrices organize data", "Logic reasons systematically"] },
        ]
    },
    mypartsClass8: {
        title: "Arts", icon: "🎭", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 8)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Elements of art", "Principles of design", "Techniques", "Art history", "Critique"], concepts: ["Elements build art", "Principles organize", "Techniques create effects", "History informs practice"] },
            { no: 2, title: "Music", topics: ["Elements of music", "Composition", "Performance", "Music history", "Appreciation"], concepts: ["Music has elements", "Composition creates", "Performance expresses", "History contextualizes"] },
            { no: 3, title: "Drama and Theatre", topics: ["Performance", "Script analysis", "Staging", "Character development", "Theatre history"], concepts: ["Drama tells stories", "Scripts guide performance", "Staging creates meaning", "Character drives narrative"] },
            { no: 4, title: "Dance", topics: ["Movement vocabulary", "Choreography", "Performance", "Dance styles", "Appreciation"], concepts: ["Dance uses movement", "Choreography structures", "Performance communicates", "Styles vary culturally"] },
        ]
    },
    mypphysicalHealthClass8: {
        title: "Physical & Health Education", icon: "🏃", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 8)",
        chapters: [
            { no: 1, title: "Physical Activity", topics: ["Fitness components", "Sports skills", "Teamwork", "Strategy", "Performance"], concepts: ["Activity maintains health", "Skills develop with practice", "Teamwork achieves goals", "Strategy enhances performance"] },
            { no: 2, title: "Health Education", topics: ["Nutrition", "Mental health", "Substance abuse", "Relationships", "Safety"], concepts: ["Nutrition fuels body", "Mental health matters", "Substances harm", "Relationships need care"] },
            { no: 3, title: "Well-being", topics: ["Lifestyle", "Stress management", "Goal setting", "Self-awareness", "Resilience"], concepts: ["Well-being is holistic", "Stress affects health", "Goals guide action", "Resilience overcomes challenges"] },
        ]
    },
    mypdesignClass8: {
        title: "Design", icon: "🔧", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 8)",
        chapters: [
            { no: 1, title: "Inquiry and Analysis", topics: ["Design brief", "Research", "Analysis", "Specification", "Problem identification"], concepts: ["Inquiry identifies needs", "Research informs design", "Analysis evaluates", "Specification guides creation"] },
            { no: 2, title: "Developing Ideas", topics: ["Design thinking", "Sketching", "Prototyping", "Feasibility", "Iteration"], concepts: ["Design thinking solves", "Sketching visualizes", "Prototyping tests", "Iteration improves"] },
            { no: 3, title: "Creating the Solution", topics: ["Planning", "Techniques", "Skills", "Quality", "Evaluation"], concepts: ["Planning organizes work", "Techniques create", "Skills enable quality", "Evaluation ensures success"] },
            { no: 4, title: "Evaluating", topics: ["Testing", "Feedback", "Improvement", "Impact", "Reflection"], concepts: ["Testing validates", "Feedback guides", "Improvement enhances", "Reflection deepens learning"] },
        ]
    },
    myplanguageLiteratureClass9: {
        title: "Language & Literature", icon: "📚", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 9)",
        chapters: [
            { no: 1, title: "Analyzing Texts", topics: ["Literary analysis", "Non-literary texts", "Text features", "Author's purpose", "Point of view"], concepts: ["Texts convey meaning", "Analysis reveals layers", "Features serve purpose", "Author's intent shapes text"] },
            { no: 2, title: "Producing Text", topics: ["Writing process", "Genres", "Audience", "Style", "Editing"], concepts: ["Writing is purposeful", "Genres have conventions", "Audience shapes writing", "Style expresses voice"] },
            { no: 3, title: "Using Language", topics: ["Grammar", "Vocabulary", "Spelling", "Punctuation", "Language conventions"], concepts: ["Language has rules", "Vocabulary expands expression", "Conventions aid clarity", "Accuracy matters"] },
            { no: 4, title: "Reading and Viewing", topics: ["Comprehension", "Inference", "Critical reading", "Multiple texts", "Media literacy"], concepts: ["Reading is active", "Inference goes beyond text", "Critical reading evaluates", "Multiple perspectives enrich"] },
            { no: 5, title: "Oral Communication", topics: ["Speaking", "Listening", "Presentation", "Discussion", "Debate"], concepts: ["Oral communication is key", "Listening is active", "Presentation engages", "Discussion builds understanding"] },
        ]
    },
    myplanguageAcquisitionClass9: {
        title: "Language Acquisition", icon: "🗣️", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 9)",
        chapters: [
            { no: 1, title: "Listening", topics: ["Comprehension", "Note-taking", "Identifying main ideas", "Inference", "Cultural context"], concepts: ["Listening builds understanding", "Notes capture information", "Main ideas guide comprehension", "Context aids interpretation"] },
            { no: 2, title: "Reading", topics: ["Text comprehension", "Vocabulary in context", "Cultural texts", "Critical reading", "Language structures"], concepts: ["Reading develops language", "Vocabulary is key", "Culture shapes language", "Structure organizes meaning"] },
            { no: 3, title: "Speaking", topics: ["Pronunciation", "Fluency", "Conversation", "Presentation", "Interaction"], concepts: ["Speaking communicates", "Pronunciation aids clarity", "Fluency develops with practice", "Interaction builds language"] },
            { no: 4, title: "Writing", topics: ["Grammar", "Composition", "Genres", "Editing", "Cultural expression"], concepts: ["Writing expresses ideas", "Grammar provides structure", "Genres guide format", "Culture influences expression"] },
        ]
    },
    mypindividualsSocietiesClass9: {
        title: "Individuals & Societies", icon: "🏛️", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 9)",
        chapters: [
            { no: 1, title: "History", topics: ["Chronology", "Causes and effects", "Historical sources", "Change over time", "Significant events"], concepts: ["History studies the past", "Causes lead to effects", "Sources provide evidence", "Change is constant"] },
            { no: 2, title: "Geography", topics: ["Physical geography", "Human geography", "Maps", "Environment", "Global issues"], concepts: ["Geography studies places", "Physical and human interact", "Maps represent Earth", "Issues are global"] },
            { no: 3, title: "Economics", topics: ["Resources", "Production", "Markets", "Trade", "Economic systems"], concepts: ["Economics studies choices", "Resources are limited", "Markets allocate goods", "Systems differ"] },
            { no: 4, title: "Civics and Government", topics: ["Political systems", "Citizenship", "Rights and duties", "Democracy", "Global governance"], concepts: ["Government organizes society", "Citizenship involves participation", "Rights and duties balance", "Democracy empowers people"] },
            { no: 5, title: "Sociology and Anthropology", topics: ["Social structures", "Culture", "Identity", "Social change", "Diversity"], concepts: ["Society has structures", "Culture shapes behavior", "Identity is complex", "Change transforms societies"] },
        ]
    },
    mypsciencesClass9: {
        title: "Sciences", icon: "🧪", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 9)",
        chapters: [
            { no: 1, title: "Biology", topics: ["Cells", "Organisms", "Ecosystems", "Genetics", "Human body systems"], concepts: ["Cells are basic units", "Organisms interact", "Ecosystems are balanced", "Genetics determines traits"] },
            { no: 2, title: "Chemistry", topics: ["Atoms and elements", "Compounds", "Reactions", "Periodic table", "Acids and bases"], concepts: ["Atoms build matter", "Compounds combine elements", "Reactions transform substances", "Table organizes elements"] },
            { no: 3, title: "Physics", topics: ["Forces and motion", "Energy", "Waves", "Electricity", "Magnetism"], concepts: ["Forces cause motion", "Energy transforms", "Waves transfer energy", "Electricity powers technology"] },
            { no: 4, title: "Scientific Method", topics: ["Hypothesis", "Experimentation", "Data analysis", "Conclusion", "Evaluation"], concepts: ["Method guides inquiry", "Hypothesis predicts", "Data supports claims", "Evaluation improves science"] },
        ]
    },
    mypmathematicsClass9: {
        title: "Mathematics", icon: "📐", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 9)",
        chapters: [
            { no: 1, title: "Number", topics: ["Number systems", "Operations", "Fractions and decimals", "Percentages", "Ratio and proportion"], concepts: ["Numbers represent quantities", "Operations manipulate numbers", "Fractions show parts", "Ratio compares quantities"] },
            { no: 2, title: "Algebra", topics: ["Variables", "Expressions", "Equations", "Inequalities", "Functions"], concepts: ["Algebra generalizes arithmetic", "Variables represent unknowns", "Equations balance", "Functions model relationships"] },
            { no: 3, title: "Geometry and Trigonometry", topics: ["Shapes", "Angles", "Pythagoras", "Trigonometry", "Transformations"], concepts: ["Geometry studies space", "Angles measure rotation", "Pythagoras relates sides", "Trigonometry solves triangles"] },
            { no: 4, title: "Statistics and Probability", topics: ["Data collection", "Graphs", "Mean, median, mode", "Probability", "Interpretation"], concepts: ["Statistics summarizes data", "Graphs visualize", "Measures describe center", "Probability predicts"] },
            { no: 5, title: "Discrete Mathematics", topics: ["Sequences", "Series", "Matrices", "Graphs", "Logic"], concepts: ["Discrete math studies countable", "Sequences follow patterns", "Matrices organize data", "Logic reasons systematically"] },
        ]
    },
    mypartsClass9: {
        title: "Arts", icon: "🎭", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 9)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Elements of art", "Principles of design", "Techniques", "Art history", "Critique"], concepts: ["Elements build art", "Principles organize", "Techniques create effects", "History informs practice"] },
            { no: 2, title: "Music", topics: ["Elements of music", "Composition", "Performance", "Music history", "Appreciation"], concepts: ["Music has elements", "Composition creates", "Performance expresses", "History contextualizes"] },
            { no: 3, title: "Drama and Theatre", topics: ["Performance", "Script analysis", "Staging", "Character development", "Theatre history"], concepts: ["Drama tells stories", "Scripts guide performance", "Staging creates meaning", "Character drives narrative"] },
            { no: 4, title: "Dance", topics: ["Movement vocabulary", "Choreography", "Performance", "Dance styles", "Appreciation"], concepts: ["Dance uses movement", "Choreography structures", "Performance communicates", "Styles vary culturally"] },
        ]
    },
    mypphysicalHealthClass9: {
        title: "Physical & Health Education", icon: "🏃", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 9)",
        chapters: [
            { no: 1, title: "Physical Activity", topics: ["Fitness components", "Sports skills", "Teamwork", "Strategy", "Performance"], concepts: ["Activity maintains health", "Skills develop with practice", "Teamwork achieves goals", "Strategy enhances performance"] },
            { no: 2, title: "Health Education", topics: ["Nutrition", "Mental health", "Substance abuse", "Relationships", "Safety"], concepts: ["Nutrition fuels body", "Mental health matters", "Substances harm", "Relationships need care"] },
            { no: 3, title: "Well-being", topics: ["Lifestyle", "Stress management", "Goal setting", "Self-awareness", "Resilience"], concepts: ["Well-being is holistic", "Stress affects health", "Goals guide action", "Resilience overcomes challenges"] },
        ]
    },
    mypdesignClass9: {
        title: "Design", icon: "🔧", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 9)",
        chapters: [
            { no: 1, title: "Inquiry and Analysis", topics: ["Design brief", "Research", "Analysis", "Specification", "Problem identification"], concepts: ["Inquiry identifies needs", "Research informs design", "Analysis evaluates", "Specification guides creation"] },
            { no: 2, title: "Developing Ideas", topics: ["Design thinking", "Sketching", "Prototyping", "Feasibility", "Iteration"], concepts: ["Design thinking solves", "Sketching visualizes", "Prototyping tests", "Iteration improves"] },
            { no: 3, title: "Creating the Solution", topics: ["Planning", "Techniques", "Skills", "Quality", "Evaluation"], concepts: ["Planning organizes work", "Techniques create", "Skills enable quality", "Evaluation ensures success"] },
            { no: 4, title: "Evaluating", topics: ["Testing", "Feedback", "Improvement", "Impact", "Reflection"], concepts: ["Testing validates", "Feedback guides", "Improvement enhances", "Reflection deepens learning"] },
        ]
    },
    myplanguageLiteratureClass10: {
        title: "Language & Literature", icon: "📚", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 10)",
        chapters: [
            { no: 1, title: "Analyzing Texts", topics: ["Literary analysis", "Non-literary texts", "Text features", "Author's purpose", "Point of view"], concepts: ["Texts convey meaning", "Analysis reveals layers", "Features serve purpose", "Author's intent shapes text"] },
            { no: 2, title: "Producing Text", topics: ["Writing process", "Genres", "Audience", "Style", "Editing"], concepts: ["Writing is purposeful", "Genres have conventions", "Audience shapes writing", "Style expresses voice"] },
            { no: 3, title: "Using Language", topics: ["Grammar", "Vocabulary", "Spelling", "Punctuation", "Language conventions"], concepts: ["Language has rules", "Vocabulary expands expression", "Conventions aid clarity", "Accuracy matters"] },
            { no: 4, title: "Reading and Viewing", topics: ["Comprehension", "Inference", "Critical reading", "Multiple texts", "Media literacy"], concepts: ["Reading is active", "Inference goes beyond text", "Critical reading evaluates", "Multiple perspectives enrich"] },
            { no: 5, title: "Oral Communication", topics: ["Speaking", "Listening", "Presentation", "Discussion", "Debate"], concepts: ["Oral communication is key", "Listening is active", "Presentation engages", "Discussion builds understanding"] },
        ]
    },
    myplanguageAcquisitionClass10: {
        title: "Language Acquisition", icon: "🗣️", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 10)",
        chapters: [
            { no: 1, title: "Listening", topics: ["Comprehension", "Note-taking", "Identifying main ideas", "Inference", "Cultural context"], concepts: ["Listening builds understanding", "Notes capture information", "Main ideas guide comprehension", "Context aids interpretation"] },
            { no: 2, title: "Reading", topics: ["Text comprehension", "Vocabulary in context", "Cultural texts", "Critical reading", "Language structures"], concepts: ["Reading develops language", "Vocabulary is key", "Culture shapes language", "Structure organizes meaning"] },
            { no: 3, title: "Speaking", topics: ["Pronunciation", "Fluency", "Conversation", "Presentation", "Interaction"], concepts: ["Speaking communicates", "Pronunciation aids clarity", "Fluency develops with practice", "Interaction builds language"] },
            { no: 4, title: "Writing", topics: ["Grammar", "Composition", "Genres", "Editing", "Cultural expression"], concepts: ["Writing expresses ideas", "Grammar provides structure", "Genres guide format", "Culture influences expression"] },
        ]
    },
    mypindividualsSocietiesClass10: {
        title: "Individuals & Societies", icon: "🏛️", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 10)",
        chapters: [
            { no: 1, title: "History", topics: ["Chronology", "Causes and effects", "Historical sources", "Change over time", "Significant events"], concepts: ["History studies the past", "Causes lead to effects", "Sources provide evidence", "Change is constant"] },
            { no: 2, title: "Geography", topics: ["Physical geography", "Human geography", "Maps", "Environment", "Global issues"], concepts: ["Geography studies places", "Physical and human interact", "Maps represent Earth", "Issues are global"] },
            { no: 3, title: "Economics", topics: ["Resources", "Production", "Markets", "Trade", "Economic systems"], concepts: ["Economics studies choices", "Resources are limited", "Markets allocate goods", "Systems differ"] },
            { no: 4, title: "Civics and Government", topics: ["Political systems", "Citizenship", "Rights and duties", "Democracy", "Global governance"], concepts: ["Government organizes society", "Citizenship involves participation", "Rights and duties balance", "Democracy empowers people"] },
            { no: 5, title: "Sociology and Anthropology", topics: ["Social structures", "Culture", "Identity", "Social change", "Diversity"], concepts: ["Society has structures", "Culture shapes behavior", "Identity is complex", "Change transforms societies"] },
        ]
    },
    mypsciencesClass10: {
        title: "Sciences", icon: "🧪", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 10)",
        chapters: [
            { no: 1, title: "Biology", topics: ["Cells", "Organisms", "Ecosystems", "Genetics", "Human body systems"], concepts: ["Cells are basic units", "Organisms interact", "Ecosystems are balanced", "Genetics determines traits"] },
            { no: 2, title: "Chemistry", topics: ["Atoms and elements", "Compounds", "Reactions", "Periodic table", "Acids and bases"], concepts: ["Atoms build matter", "Compounds combine elements", "Reactions transform substances", "Table organizes elements"] },
            { no: 3, title: "Physics", topics: ["Forces and motion", "Energy", "Waves", "Electricity", "Magnetism"], concepts: ["Forces cause motion", "Energy transforms", "Waves transfer energy", "Electricity powers technology"] },
            { no: 4, title: "Scientific Method", topics: ["Hypothesis", "Experimentation", "Data analysis", "Conclusion", "Evaluation"], concepts: ["Method guides inquiry", "Hypothesis predicts", "Data supports claims", "Evaluation improves science"] },
        ]
    },
    mypmathematicsClass10: {
        title: "Mathematics", icon: "📐", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 10)",
        chapters: [
            { no: 1, title: "Number", topics: ["Number systems", "Operations", "Fractions and decimals", "Percentages", "Ratio and proportion"], concepts: ["Numbers represent quantities", "Operations manipulate numbers", "Fractions show parts", "Ratio compares quantities"] },
            { no: 2, title: "Algebra", topics: ["Variables", "Expressions", "Equations", "Inequalities", "Functions"], concepts: ["Algebra generalizes arithmetic", "Variables represent unknowns", "Equations balance", "Functions model relationships"] },
            { no: 3, title: "Geometry and Trigonometry", topics: ["Shapes", "Angles", "Pythagoras", "Trigonometry", "Transformations"], concepts: ["Geometry studies space", "Angles measure rotation", "Pythagoras relates sides", "Trigonometry solves triangles"] },
            { no: 4, title: "Statistics and Probability", topics: ["Data collection", "Graphs", "Mean, median, mode", "Probability", "Interpretation"], concepts: ["Statistics summarizes data", "Graphs visualize", "Measures describe center", "Probability predicts"] },
            { no: 5, title: "Discrete Mathematics", topics: ["Sequences", "Series", "Matrices", "Graphs", "Logic"], concepts: ["Discrete math studies countable", "Sequences follow patterns", "Matrices organize data", "Logic reasons systematically"] },
        ]
    },
    mypartsClass10: {
        title: "Arts", icon: "🎭", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 10)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Elements of art", "Principles of design", "Techniques", "Art history", "Critique"], concepts: ["Elements build art", "Principles organize", "Techniques create effects", "History informs practice"] },
            { no: 2, title: "Music", topics: ["Elements of music", "Composition", "Performance", "Music history", "Appreciation"], concepts: ["Music has elements", "Composition creates", "Performance expresses", "History contextualizes"] },
            { no: 3, title: "Drama and Theatre", topics: ["Performance", "Script analysis", "Staging", "Character development", "Theatre history"], concepts: ["Drama tells stories", "Scripts guide performance", "Staging creates meaning", "Character drives narrative"] },
            { no: 4, title: "Dance", topics: ["Movement vocabulary", "Choreography", "Performance", "Dance styles", "Appreciation"], concepts: ["Dance uses movement", "Choreography structures", "Performance communicates", "Styles vary culturally"] },
        ]
    },
    mypphysicalHealthClass10: {
        title: "Physical & Health Education", icon: "🏃", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 10)",
        chapters: [
            { no: 1, title: "Physical Activity", topics: ["Fitness components", "Sports skills", "Teamwork", "Strategy", "Performance"], concepts: ["Activity maintains health", "Skills develop with practice", "Teamwork achieves goals", "Strategy enhances performance"] },
            { no: 2, title: "Health Education", topics: ["Nutrition", "Mental health", "Substance abuse", "Relationships", "Safety"], concepts: ["Nutrition fuels body", "Mental health matters", "Substances harm", "Relationships need care"] },
            { no: 3, title: "Well-being", topics: ["Lifestyle", "Stress management", "Goal setting", "Self-awareness", "Resilience"], concepts: ["Well-being is holistic", "Stress affects health", "Goals guide action", "Resilience overcomes challenges"] },
        ]
    },
    mypdesignClass10: {
        title: "Design", icon: "🔧", board: "IB MYP",
        textbook: "IB Middle Years Programme (Class 10)",
        chapters: [
            { no: 1, title: "Inquiry and Analysis", topics: ["Design brief", "Research", "Analysis", "Specification", "Problem identification"], concepts: ["Inquiry identifies needs", "Research informs design", "Analysis evaluates", "Specification guides creation"] },
            { no: 2, title: "Developing Ideas", topics: ["Design thinking", "Sketching", "Prototyping", "Feasibility", "Iteration"], concepts: ["Design thinking solves", "Sketching visualizes", "Prototyping tests", "Iteration improves"] },
            { no: 3, title: "Creating the Solution", topics: ["Planning", "Techniques", "Skills", "Quality", "Evaluation"], concepts: ["Planning organizes work", "Techniques create", "Skills enable quality", "Evaluation ensures success"] },
            { no: 4, title: "Evaluating", topics: ["Testing", "Feedback", "Improvement", "Impact", "Reflection"], concepts: ["Testing validates", "Feedback guides", "Improvement enhances", "Reflection deepens learning"] },
        ]
    },
    dpLangLitClass11: {
        title: "Language A: Literature", icon: "📖", board: "IB DP",
        textbook: "IB Diploma Programme - Group 1 (Class 11)",
        chapters: [
            { no: 1, title: "Texts and Contexts", topics: ["Historical context", "Cultural context", "Author's background", "Literary movements", "Intertextuality"], concepts: ["Context shapes meaning", "Culture influences texts", "Background informs writing", "Movements connect works"] },
            { no: 2, title: "Literary Analysis", topics: ["Themes", "Characters", "Plot", "Symbolism", "Literary devices"], concepts: ["Themes convey messages", "Characters drive narrative", "Symbolism adds depth", "Devices enhance meaning"] },
            { no: 3, title: "Genre Studies", topics: ["Poetry", "Prose", "Drama", "Narrative techniques", "Genre conventions"], concepts: ["Genres have conventions", "Techniques vary", "Poetry uses language", "Drama performs"] },
            { no: 4, title: "Critical Perspectives", topics: ["Feminism", "Marxism", "Post-colonialism", "Formalism", "Reader-response"], concepts: ["Perspectives shape interpretation", "Theory informs reading", "Multiple views exist", "Criticism deepens understanding"] },
            { no: 5, title: "Written Task", topics: ["Essay writing", "Analysis", "Argument", "Evidence", "Academic writing"], concepts: ["Writing communicates analysis", "Argument needs evidence", "Structure organizes thought", "Academic rigor matters"] },
        ]
    },
    dpLangBClass11: {
        title: "Language B", icon: "🌐", board: "IB DP",
        textbook: "IB Diploma Programme - Group 2 (Class 11)",
        chapters: [
            { no: 1, title: "Identities", topics: ["Language and identity", "Varieties of language", "Language change", "Communication", "Culture"], concepts: ["Language shapes identity", "Varieties reflect context", "Language evolves", "Communication connects"] },
            { no: 2, title: "Experiences", topics: ["Daily life", "Leisure", "Travel", "Customs", "Narratives"], concepts: ["Experiences shape language", "Culture influences expression", "Travel broadens perspective", "Narratives tell stories"] },
            { no: 3, title: "Human Ingenuity", topics: ["Technology", "Arts", "Innovation", "Media", "Creativity"], concepts: ["Ingenuity drives progress", "Technology transforms", "Arts express creativity", "Media communicates"] },
            { no: 4, title: "Social Organization", topics: ["Social structures", "Education", "Work", "Relationships", "Community"], concepts: ["Society has structures", "Education empowers", "Work defines roles", "Community connects"] },
            { no: 5, title: "Sharing the Planet", topics: ["Environment", "Human rights", "Global issues", "Sustainability", "Citizenship"], concepts: ["Planet is shared", "Rights protect", "Issues are global", "Sustainability ensures future"] },
        ]
    },
    dpIndSocClass11: {
        title: "Individuals & Societies", icon: "🏛️", board: "IB DP",
        textbook: "IB Diploma Programme - Group 3 (Class 11)",
        chapters: [
            { no: 1, title: "History", topics: ["Historical sources", "Interpretation", "Causation", "Significance", "Perspectives"], concepts: ["History interprets past", "Sources provide evidence", "Causation explains change", "Perspectives differ"] },
            { no: 2, title: "Geography", topics: ["Systems", "Change", "Interaction", "Patterns", "Sustainability"], concepts: ["Geography studies systems", "Change transforms places", "Interaction connects", "Sustainability matters"] },
            { no: 3, title: "Economics", topics: ["Microeconomics", "Macroeconomics", "International economics", "Development", "Policy"], concepts: ["Economics studies choices", "Micro focuses on individuals", "Macro on economies", "Policy influences outcomes"] },
            { no: 4, title: "Psychology", topics: ["Biological approach", "Cognitive approach", "Sociocultural approach", "Research methods", "Applications"], concepts: ["Psychology studies behavior", "Approaches explain", "Research validates", "Applications help"] },
            { no: 5, title: "Global Politics", topics: ["Power", "Sovereignty", "Legitimacy", "Globalization", "Human rights"], concepts: ["Power shapes politics", "Sovereignty defines states", "Legitimacy justifies authority", "Globalization connects"] },
        ]
    },
    dpSciClass11: {
        title: "Sciences", icon: "🔬", board: "IB DP",
        textbook: "IB Diploma Programme - Group 4 (Class 11)",
        chapters: [
            { no: 1, title: "Biology", topics: ["Cell biology", "Molecular biology", "Genetics", "Evolution", "Ecology", "Human physiology"], concepts: ["Cells are fundamental", "Molecules drive life", "Genetics determines traits", "Evolution explains diversity"] },
            { no: 2, title: "Chemistry", topics: ["Atomic structure", "Bonding", "Kinetics", "Equilibrium", "Organic chemistry", "Energetics"], concepts: ["Atoms build matter", "Bonding creates compounds", "Kinetics studies rates", "Equilibrium balances"] },
            { no: 3, title: "Physics", topics: ["Kinematics", "Dynamics", "Energy", "Waves", "Electricity", "Magnetism", "Modern physics"], concepts: ["Physics explains nature", "Forces cause motion", "Energy transforms", "Waves transfer"] },
            { no: 4, title: "Computer Science", topics: ["Systems", "Abstraction", "Data", "Algorithms", "Programming", "Impact of computing"], concepts: ["Computing solves problems", "Abstraction simplifies", "Data informs", "Algorithms guide"] },
            { no: 5, title: "Environmental Systems", topics: ["Ecosystems", "Biodiversity", "Pollution", "Climate change", "Conservation"], concepts: ["Ecosystems interact", "Biodiversity is valuable", "Pollution harms", "Conservation protects"] },
        ]
    },
    dpMathClass11: {
        title: "Mathematics", icon: "📊", board: "IB DP",
        textbook: "IB Diploma Programme - Group 5 (Class 11)",
        chapters: [
            { no: 1, title: "Number and Algebra", topics: ["Number patterns", "Functions", "Sequences", "Series", "Logarithms", "Complex numbers"], concepts: ["Patterns reveal structure", "Functions model", "Sequences follow rules", "Series sum patterns"] },
            { no: 2, title: "Functions", topics: ["Linear", "Quadratic", "Exponential", "Logarithmic", "Trigonometric", "Transformations"], concepts: ["Functions relate variables", "Types have characteristics", "Transformations modify", "Graphs visualize"] },
            { no: 3, title: "Geometry and Trigonometry", topics: ["Vectors", "Lines", "Circles", "Trigonometric identities", "Solving triangles", "3D geometry"], concepts: ["Geometry studies space", "Vectors represent direction", "Trigonometry solves triangles", "Identities simplify"] },
            { no: 4, title: "Calculus", topics: ["Limits", "Differentiation", "Integration", "Applications", "Differential equations"], concepts: ["Calculus studies change", "Differentiation finds rates", "Integration finds areas", "Equations model"] },
            { no: 5, title: "Statistics and Probability", topics: ["Data", "Distributions", "Hypothesis testing", "Correlation", "Probability", "Inference"], concepts: ["Statistics analyzes data", "Distributions describe", "Testing validates", "Probability predicts"] },
        ]
    },
    dpArtsClass11: {
        title: "The Arts", icon: "🎨", board: "IB DP",
        textbook: "IB Diploma Programme - Group 6 (Class 11)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Elements and principles", "Techniques", "Art history", "Criticism", "Creative process"], concepts: ["Elements build art", "Techniques create", "History informs", "Process drives creation"] },
            { no: 2, title: "Music", topics: ["Elements of music", "Composition", "Performance", "Analysis", "Context"], concepts: ["Music has elements", "Composition creates", "Performance expresses", "Context informs"] },
            { no: 3, title: "Theatre", topics: ["Performance", "Dramatic text", "Theatre traditions", "Directing", "Design"], concepts: ["Theatre performs", "Texts guide", "Traditions vary", "Design creates"] },
            { no: 4, title: "Film", topics: ["Film language", "Narrative", "Genre", "Technique", "Context"], concepts: ["Film uses language", "Narrative tells stories", "Genre classifies", "Technique creates"] },
            { no: 5, title: "Dance", topics: ["Movement", "Choreography", "Performance", "Context", "Appreciation"], concepts: ["Dance moves", "Choreography structures", "Performance communicates", "Context informs"] },
        ]
    },
    dpCoreClass11: {
        title: "DP Core", icon: "⭐", board: "IB DP",
        textbook: "IB Diploma Programme - Core (Class 11)",
        chapters: [
            { no: 1, title: "Theory of Knowledge (TOK)", topics: ["Knowledge questions", "Ways of knowing", "Areas of knowledge", "Bias", "Justification"], concepts: ["TOK questions knowledge", "Ways of knowing differ", "Areas organize", "Bias affects"] },
            { no: 2, title: "Extended Essay (EE)", topics: ["Research question", "Methodology", "Analysis", "Conclusion", "Academic honesty"], concepts: ["EE develops research", "Question guides", "Methodology validates", "Academic honesty matters"] },
            { no: 3, title: "Creativity, Activity, Service (CAS)", topics: ["Creativity", "Activity", "Service", "Reflection", "Learning outcomes"], concepts: ["CAS develops whole person", "Creativity expresses", "Activity builds health", "Service contributes"] },
        ]
    },
    dpLangLitClass12: {
        title: "Language A: Literature", icon: "📖", board: "IB DP",
        textbook: "IB Diploma Programme - Group 1 (Class 12)",
        chapters: [
            { no: 1, title: "Texts and Contexts", topics: ["Historical context", "Cultural context", "Author's background", "Literary movements", "Intertextuality"], concepts: ["Context shapes meaning", "Culture influences texts", "Background informs writing", "Movements connect works"] },
            { no: 2, title: "Literary Analysis", topics: ["Themes", "Characters", "Plot", "Symbolism", "Literary devices"], concepts: ["Themes convey messages", "Characters drive narrative", "Symbolism adds depth", "Devices enhance meaning"] },
            { no: 3, title: "Genre Studies", topics: ["Poetry", "Prose", "Drama", "Narrative techniques", "Genre conventions"], concepts: ["Genres have conventions", "Techniques vary", "Poetry uses language", "Drama performs"] },
            { no: 4, title: "Critical Perspectives", topics: ["Feminism", "Marxism", "Post-colonialism", "Formalism", "Reader-response"], concepts: ["Perspectives shape interpretation", "Theory informs reading", "Multiple views exist", "Criticism deepens understanding"] },
            { no: 5, title: "Written Task", topics: ["Essay writing", "Analysis", "Argument", "Evidence", "Academic writing"], concepts: ["Writing communicates analysis", "Argument needs evidence", "Structure organizes thought", "Academic rigor matters"] },
        ]
    },
    dpLangBClass12: {
        title: "Language B", icon: "🌐", board: "IB DP",
        textbook: "IB Diploma Programme - Group 2 (Class 12)",
        chapters: [
            { no: 1, title: "Identities", topics: ["Language and identity", "Varieties of language", "Language change", "Communication", "Culture"], concepts: ["Language shapes identity", "Varieties reflect context", "Language evolves", "Communication connects"] },
            { no: 2, title: "Experiences", topics: ["Daily life", "Leisure", "Travel", "Customs", "Narratives"], concepts: ["Experiences shape language", "Culture influences expression", "Travel broadens perspective", "Narratives tell stories"] },
            { no: 3, title: "Human Ingenuity", topics: ["Technology", "Arts", "Innovation", "Media", "Creativity"], concepts: ["Ingenuity drives progress", "Technology transforms", "Arts express creativity", "Media communicates"] },
            { no: 4, title: "Social Organization", topics: ["Social structures", "Education", "Work", "Relationships", "Community"], concepts: ["Society has structures", "Education empowers", "Work defines roles", "Community connects"] },
            { no: 5, title: "Sharing the Planet", topics: ["Environment", "Human rights", "Global issues", "Sustainability", "Citizenship"], concepts: ["Planet is shared", "Rights protect", "Issues are global", "Sustainability ensures future"] },
        ]
    },
    dpIndSocClass12: {
        title: "Individuals & Societies", icon: "🏛️", board: "IB DP",
        textbook: "IB Diploma Programme - Group 3 (Class 12)",
        chapters: [
            { no: 1, title: "History", topics: ["Historical sources", "Interpretation", "Causation", "Significance", "Perspectives"], concepts: ["History interprets past", "Sources provide evidence", "Causation explains change", "Perspectives differ"] },
            { no: 2, title: "Geography", topics: ["Systems", "Change", "Interaction", "Patterns", "Sustainability"], concepts: ["Geography studies systems", "Change transforms places", "Interaction connects", "Sustainability matters"] },
            { no: 3, title: "Economics", topics: ["Microeconomics", "Macroeconomics", "International economics", "Development", "Policy"], concepts: ["Economics studies choices", "Micro focuses on individuals", "Macro on economies", "Policy influences outcomes"] },
            { no: 4, title: "Psychology", topics: ["Biological approach", "Cognitive approach", "Sociocultural approach", "Research methods", "Applications"], concepts: ["Psychology studies behavior", "Approaches explain", "Research validates", "Applications help"] },
            { no: 5, title: "Global Politics", topics: ["Power", "Sovereignty", "Legitimacy", "Globalization", "Human rights"], concepts: ["Power shapes politics", "Sovereignty defines states", "Legitimacy justifies authority", "Globalization connects"] },
        ]
    },
    dpSciClass12: {
        title: "Sciences", icon: "🔬", board: "IB DP",
        textbook: "IB Diploma Programme - Group 4 (Class 12)",
        chapters: [
            { no: 1, title: "Biology", topics: ["Cell biology", "Molecular biology", "Genetics", "Evolution", "Ecology", "Human physiology"], concepts: ["Cells are fundamental", "Molecules drive life", "Genetics determines traits", "Evolution explains diversity"] },
            { no: 2, title: "Chemistry", topics: ["Atomic structure", "Bonding", "Kinetics", "Equilibrium", "Organic chemistry", "Energetics"], concepts: ["Atoms build matter", "Bonding creates compounds", "Kinetics studies rates", "Equilibrium balances"] },
            { no: 3, title: "Physics", topics: ["Kinematics", "Dynamics", "Energy", "Waves", "Electricity", "Magnetism", "Modern physics"], concepts: ["Physics explains nature", "Forces cause motion", "Energy transforms", "Waves transfer"] },
            { no: 4, title: "Computer Science", topics: ["Systems", "Abstraction", "Data", "Algorithms", "Programming", "Impact of computing"], concepts: ["Computing solves problems", "Abstraction simplifies", "Data informs", "Algorithms guide"] },
            { no: 5, title: "Environmental Systems", topics: ["Ecosystems", "Biodiversity", "Pollution", "Climate change", "Conservation"], concepts: ["Ecosystems interact", "Biodiversity is valuable", "Pollution harms", "Conservation protects"] },
        ]
    },
    dpMathClass12: {
        title: "Mathematics", icon: "📊", board: "IB DP",
        textbook: "IB Diploma Programme - Group 5 (Class 12)",
        chapters: [
            { no: 1, title: "Number and Algebra", topics: ["Number patterns", "Functions", "Sequences", "Series", "Logarithms", "Complex numbers"], concepts: ["Patterns reveal structure", "Functions model", "Sequences follow rules", "Series sum patterns"] },
            { no: 2, title: "Functions", topics: ["Linear", "Quadratic", "Exponential", "Logarithmic", "Trigonometric", "Transformations"], concepts: ["Functions relate variables", "Types have characteristics", "Transformations modify", "Graphs visualize"] },
            { no: 3, title: "Geometry and Trigonometry", topics: ["Vectors", "Lines", "Circles", "Trigonometric identities", "Solving triangles", "3D geometry"], concepts: ["Geometry studies space", "Vectors represent direction", "Trigonometry solves triangles", "Identities simplify"] },
            { no: 4, title: "Calculus", topics: ["Limits", "Differentiation", "Integration", "Applications", "Differential equations"], concepts: ["Calculus studies change", "Differentiation finds rates", "Integration finds areas", "Equations model"] },
            { no: 5, title: "Statistics and Probability", topics: ["Data", "Distributions", "Hypothesis testing", "Correlation", "Probability", "Inference"], concepts: ["Statistics analyzes data", "Distributions describe", "Testing validates", "Probability predicts"] },
        ]
    },
    dpArtsClass12: {
        title: "The Arts", icon: "🎨", board: "IB DP",
        textbook: "IB Diploma Programme - Group 6 (Class 12)",
        chapters: [
            { no: 1, title: "Visual Arts", topics: ["Elements and principles", "Techniques", "Art history", "Criticism", "Creative process"], concepts: ["Elements build art", "Techniques create", "History informs", "Process drives creation"] },
            { no: 2, title: "Music", topics: ["Elements of music", "Composition", "Performance", "Analysis", "Context"], concepts: ["Music has elements", "Composition creates", "Performance expresses", "Context informs"] },
            { no: 3, title: "Theatre", topics: ["Performance", "Dramatic text", "Theatre traditions", "Directing", "Design"], concepts: ["Theatre performs", "Texts guide", "Traditions vary", "Design creates"] },
            { no: 4, title: "Film", topics: ["Film language", "Narrative", "Genre", "Technique", "Context"], concepts: ["Film uses language", "Narrative tells stories", "Genre classifies", "Technique creates"] },
            { no: 5, title: "Dance", topics: ["Movement", "Choreography", "Performance", "Context", "Appreciation"], concepts: ["Dance moves", "Choreography structures", "Performance communicates", "Context informs"] },
        ]
    },
    dpCoreClass12: {
        title: "DP Core", icon: "⭐", board: "IB DP",
        textbook: "IB Diploma Programme - Core (Class 12)",
        chapters: [
            { no: 1, title: "Theory of Knowledge (TOK)", topics: ["Knowledge questions", "Ways of knowing", "Areas of knowledge", "Bias", "Justification"], concepts: ["TOK questions knowledge", "Ways of knowing differ", "Areas organize", "Bias affects"] },
            { no: 2, title: "Extended Essay (EE)", topics: ["Research question", "Methodology", "Analysis", "Conclusion", "Academic honesty"], concepts: ["EE develops research", "Question guides", "Methodology validates", "Academic honesty matters"] },
            { no: 3, title: "Creativity, Activity, Service (CAS)", topics: ["Creativity", "Activity", "Service", "Reflection", "Learning outcomes"], concepts: ["CAS develops whole person", "Creativity expresses", "Activity builds health", "Service contributes"] },
        ]
    },
    // End of syllabus database
};
