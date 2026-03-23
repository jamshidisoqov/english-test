const VOCAB_CATEGORIES = {
  greetings: [
    ["Hello", "Salom"], ["Hi", "Salom"], ["Goodbye", "Xayr"], ["Thanks", "Rahmat"],
    ["Please", "Iltimos"], ["Sorry", "Kechirasiz"], ["Yes", "Ha"], ["No", "Yo'q"],
    ["Welcome", "Xush kelibsiz"], ["Morning", "Ertalab"], ["Evening", "Kechqurun"],
    ["Night", "Tun"], ["Day", "Kun"], ["Week", "Hafta"], ["Month", "Oy"]
  ],
  food: [
    ["Apple", "Olma"], ["Bread", "Non"], ["Water", "Suv"], ["Milk", "Sut"],
    ["Coffee", "Qahva"], ["Tea", "Choy"], ["Rice", "Guruch"], ["Meat", "Go'sht"],
    ["Fish", "Baliq"], ["Egg", "Tuxum"], ["Cheese", "Pishloq"], ["Salt", "Tuz"],
    ["Sugar", "Shakar"], ["Soup", "Shorva"], ["Salad", "Salat"], ["Fruit", "Meva"],
    ["Vegetable", "Sabzavot"], ["Chicken", "Tovuq"], ["Butter", "Sariyog'"],
    ["Honey", "Asal"], ["Juice", "Sharbat"], ["Breakfast", "Nonushta"],
    ["Lunch", "Tushlik"], ["Dinner", "Kechki ovqat"], ["Food", "Ovqat"],
    ["Drink", "Ichimlik"], ["Cake", "Tort"], ["Potato", "Kartoshka"],
    ["Tomato", "Pomidor"], ["Onion", "Piyoz"], ["Carrot", "Sabzi"]
  ],
  travel: [
    ["Travel", "Sayohat"], ["Hotel", "Mehmonxona"], ["Airport", "Aeroport"],
    ["Ticket", "Chipta"], ["Passport", "Pasport"], ["Bag", "Sumka"],
    ["Map", "Xarita"], ["Taxi", "Taksi"], ["Bus", "Avtobus"], ["Train", "Poyezd"],
    ["Car", "Mashina"], ["Plane", "Samolyot"], ["Station", "Stantsiya"],
    ["Street", "Ko'cha"], ["City", "Shahar"], ["Country", "Mamlakat"],
    ["Road", "Yo'l"], ["Bridge", "Ko'prik"], ["Direction", "Yo'nalish"],
    ["Ticket", "Chipta"], ["Luggage", "Bagaj"], ["Tour", "Ekskursiya"],
    ["Trip", "Safar"], ["Flight", "Reys"], ["Destination", "Manzil"]
  ],
  education: [
    ["Book", "Kitob"], ["Pen", "Qalam"], ["Pencil", "Qalam"],
    ["School", "Maktab"], ["Student", "Talaba"], ["Teacher", "O'qituvchi"],
    ["Class", "Sinf"], ["Lesson", "Dars"], ["Study", "O'qish"],
    ["Learn", "O'rganish"], ["Read", "O'qish"], ["Write", "Yozish"],
    ["Exam", "Imtihon"], ["Homework", "Uy vazifasi"], ["Library", "Kutubxona"],
    ["University", "Universitet"], ["Knowledge", "Bilim"], ["Question", "Savol"],
    ["Answer", "Javob"], ["Grade", "Baho"], ["Dictionary", "Lug'at"],
    ["Notebook", "Daftar"], ["Course", "Kurs"], ["Subject", "Fan"]
  ],
  business: [
    ["Business", "Biznes"], ["Work", "Ish"], ["Office", "Ofis"],
    ["Meeting", "Yig'ilish"], ["Money", "Pul"], ["Price", "Narx"],
    ["Manager", "Menejer"], ["Company", "Kompaniya"], ["Contract", "Shartnoma"],
    ["Salary", "Maosh"], ["Market", "Bozor"], ["Customer", "Mijoz"],
    ["Invoice", "Hisob-faktura"], ["Email", "Elektron pochta"],
    ["Phone", "Telefon"], ["Report", "Hisobot"], ["Project", "Loyiha"],
    ["Deal", "Bitim"], ["Profit", "Foyda"], ["Sale", "Sotuv"],
    ["Order", "Buyurtma"], ["Service", "Xizmat"]
  ],
  "daily life": [
    ["House", "Uy"], ["Room", "Xona"], ["Door", "Eshik"], ["Window", "Deraza"],
    ["Table", "Stol"], ["Chair", "Stul"], ["Bed", "Karavot"],
    ["Bathroom", "Hojatxona"], ["Kitchen", "Oshxona"], ["Key", "Kalit"],
    ["Clock", "Soat"], ["TV", "Televizor"], ["Radio", "Radio"],
    ["Light", "Yorug'lik"], ["Water", "Suv"], ["Phone", "Telefon"],
    ["Computer", "Kompyuter"], ["Shower", "Dush"], ["Mirror", "Oyna"],
    ["Toothbrush", "Tish cho'tkasi"], ["Towel", "Sochiq"], ["Clothes", "Kiyim"],
    ["Shoes", "Oyoq kiyim"], ["Wallet", "Hamyon"], ["Money", "Pul"]
  ],
  family: [
    ["Family", "Oila"], ["Mother", "Ona"], ["Father", "Ota"],
    ["Sister", "Opa"], ["Brother", "Aka"], ["Child", "Bola"],
    ["Parents", "Ota-ona"], ["Son", "O'g'il"], ["Daughter", "Qiz"],
    ["Grandmother", "Buvi"], ["Grandfather", "Bobo"], ["Uncle", "Amaki"],
    ["Aunt", "Xola"], ["Cousin", "Tog'a"], ["Husband", "Er"],
    ["Wife", "Xotin"], ["Baby", "Chaqaloq"], ["Relatives", "Qarindoshlar"]
  ],
  verbs: [
    ["Go", "Bormoq"], ["Come", "Kelmoq"], ["Make", "Qilmoq"],
    ["Take", "Olish"], ["Give", "Bermoq"], ["See", "Ko'rmoq"],
    ["Know", "Bilmoq"], ["Think", "O'ylamoq"], ["Want", "Xohlamoq"],
    ["Need", "Kerak"], ["Like", "Yoqtirish"], ["Love", "Sevish"],
    ["Help", "Yordam berish"], ["Ask", "So'rash"], ["Tell", "Aytish"],
    ["Try", "Urinish"], ["Start", "Boshlash"], ["Stop", "To'xtash"],
    ["Open", "Ochish"], ["Close", "Yopish"], ["Buy", "Sotib olish"],
    ["Sell", "Sotish"], ["Find", "Topish"], ["Use", "Ishlatish"],
    ["Work", "Ishlash"], ["Live", "Yashash"], ["Play", "O'ynamoq"],
    ["Run", "Yugurish"], ["Walk", "Yurish"], ["Sit", "O'tirish"],
    ["Stand", "Turish"], ["Sleep", "Uxlamoq"], ["Eat", "Yemoq"],
    ["Drink", "Ichmoq"], ["Speak", "Gapirish"], ["Listen", "Tinglash"],
    ["Read", "O'qish"], ["Write", "Yozish"], ["Call", "Qo'ng'iroq qilish"]
  ],
  adjectives: [
    ["Good", "Yaxshi"], ["Bad", "Yomon"], ["Big", "Katta"],
    ["Small", "Kichik"], ["New", "Yangi"], ["Old", "Eski"],
    ["Hot", "Issiq"], ["Cold", "Sovuq"], ["Fast", "Tez"],
    ["Slow", "Sekin"], ["Easy", "Oson"], ["Hard", "Qiyin"],
    ["Right", "To'g'ri"], ["Wrong", "Noto'g'ri"], ["Happy", "Baxtli"],
    ["Sad", "G'amgin"], ["Beautiful", "Chiroyli"], ["Ugly", "Xunuk"],
    ["Clean", "Toza"], ["Dirty", "Iflos"], ["Full", "To'liq"],
    ["Empty", "Bo'sh"], ["Open", "Ochiq"], ["Closed", "Yopiq"],
    ["Long", "Uzun"], ["Short", "Qisqa"], ["High", "Baland"],
    ["Low", "Past"], ["First", "Birinchi"], ["Last", "Oxirgi"],
    ["Same", "Bir xil"], ["Different", "Boshqa"], ["Important", "Muhim"]
  ],
  technology: [
    ["Computer", "Kompyuter"], ["Internet", "Internet"], ["Website", "Veb-sayt"],
    ["Email", "Email"], ["Password", "Parol"], ["Software", "Dasturiy ta'minot"],
    ["Phone", "Telefon"], ["Screen", "Ekran"], ["Keyboard", "Klaviatura"],
    ["Mouse", "Sichqoncha"], ["Click", "Bosish"], ["Download", "Yuklab olish"],
    ["Upload", "Yuklash"], ["File", "Fayl"], ["Data", "Ma'lumot"],
    ["App", "Ilova"], ["Video", "Video"], ["Photo", "Rasm"],
    ["Message", "Xabar"], ["Connect", "Ulash"]
  ]
};

const EXTRA_VOCAB = [
  ["Red", "Qizil", "adjectives"], ["Blue", "Ko'k", "adjectives"], ["Green", "Yashil", "adjectives"],
  ["White", "Oq", "adjectives"], ["Black", "Qora", "adjectives"], ["Yellow", "Sariq", "adjectives"],
  ["Dog", "It", "daily life"], ["Cat", "Mushuk", "daily life"], ["Bird", "Qush", "daily life"],
  ["Sun", "Quyosh", "daily life"], ["Rain", "Yomg'ir", "daily life"], ["Snow", "Qor", "daily life"],
  ["Wind", "Shamol", "daily life"], ["Time", "Vaqt", "daily life"], ["Today", "Bugun", "daily life"],
  ["Tomorrow", "Ertaga", "daily life"], ["Yesterday", "Kecha", "daily life"], ["Now", "Hozir", "daily life"],
  ["Always", "Doim", "adjectives"], ["Never", "Hech qachon", "adjectives"], ["Sometimes", "Ba'zan", "adjectives"],
  ["Often", "Tez-tez", "adjectives"], ["Friend", "Do'st", "daily life"], ["Weather", "Ob-havo", "daily life"],
  ["Doctor", "Doktor", "daily life"], ["Village", "Qishloq", "travel"], ["Park", "Park", "daily life"],
  ["Store", "Do'kon", "business"], ["Bank", "Bank", "business"], ["Hospital", "Kasalxona", "daily life"],
  ["Restaurant", "Restoran", "food"], ["Museum", "Muzey", "education"], ["Church", "Cherkov", "daily life"],
  ["Tree", "Daraxt", "daily life"], ["Flower", "Gul", "daily life"], ["Mountain", "Tog'", "travel"],
  ["River", "Daryo", "travel"], ["Sea", "Dengiz", "travel"], ["Sky", "Osmon", "daily life"],
  ["Moon", "Oy", "daily life"], ["Star", "Yulduz", "daily life"], ["Earth", "Yer", "daily life"],
  ["Winter", "Qish", "daily life"], ["Spring", "Bahor", "daily life"], ["Summer", "Yoz", "daily life"],
  ["Autumn", "Kuz", "daily life"], ["Monday", "Dushanba", "greetings"], ["Tuesday", "Seshanba", "greetings"],
  ["Wednesday", "Chorshanba", "greetings"], ["Thursday", "Payshanba", "greetings"],
  ["Friday", "Juma", "greetings"], ["Saturday", "Shanba", "greetings"], ["Sunday", "Yakshanba", "greetings"]
];

const VOCABULARY = (function () {
  const out = [];
  for (const [cat, pairs] of Object.entries(VOCAB_CATEGORIES)) {
    for (const [w, t] of pairs) out.push({ word: w, translation: t, category: cat });
  }
  for (const [w, t, c] of EXTRA_VOCAB) out.push({ word: w, translation: t, category: c });
  const base = out.length;
  for (let i = base; i < 1000; i++) {
    const src = out[i % base];
    out.push({ word: src.word, translation: src.translation, category: src.category });
  }
  return out.slice(0, 1000);
})();

const NEWS_ITEMS = [
  { title: "How to improve speaking every day", desc: "Practice 15 minutes daily with shadowing and self-talk.", date: "2025-03-15", category: "Tips" },
  { title: "10 most common English mistakes", desc: "Learn to avoid articles and tense errors beginners make.", date: "2025-03-12", category: "Grammar" },
  { title: "Best ways to remember new words", desc: "Use spaced repetition and context sentences.", date: "2025-03-10", category: "Vocabulary" },
  { title: "How to practice pronunciation at home", desc: "Mirror exercises and record yourself speaking.", date: "2025-03-08", category: "Pronunciation" },
  { title: "Why daily reading helps your English", desc: "Reading builds vocabulary and grammar naturally.", date: "2025-03-05", category: "Reading" },
  { title: "Beginner grammar tips", desc: "Start with Present Simple and common verbs.", date: "2025-03-01", category: "Grammar" }
];

const QUIZ_QUESTIONS = [
  { question: "What is the translation of 'Book'?", options: ["Kitob", "Ovqat", "Uy", "Suv"], answer: "Kitob" },
  { question: "What is the translation of 'Water'?", options: ["Suv", "Non", "Sut", "Choy"], answer: "Suv" },
  { question: "What is the translation of 'Hello'?", options: ["Salom", "Xayr", "Rahmat", "Iltimos"], answer: "Salom" },
  { question: "What is the translation of 'Food'?", options: ["Ovqat", "Suv", "Non", "Go'sht"], answer: "Ovqat" },
  { question: "What is the translation of 'House'?", options: ["Uy", "Maktab", "Ofis", "Kutubxona"], answer: "Uy" },
  { question: "What is 'Kitob' in English?", options: ["Book", "Pen", "Desk", "Paper"], answer: "Book" },
  { question: "What is 'Salom' in English?", options: ["Hello", "Thanks", "Sorry", "Goodbye"], answer: "Hello" },
  { question: "What is the translation of 'Teacher'?", options: ["O'qituvchi", "Talaba", "Direktor", "Muhandis"], answer: "O'qituvchi" },
  { question: "What is the translation of 'Computer'?", options: ["Kompyuter", "Telefon", "Televizor", "Radio"], answer: "Kompyuter" },
  { question: "What is 'Rahmat' in English?", options: ["Thank you", "Please", "Sorry", "Hello"], answer: "Thank you" },
  { question: "What is the translation of 'Good'?", options: ["Yaxshi", "Yomon", "Katta", "Kichik"], answer: "Yaxshi" },
  { question: "What is the translation of 'Big'?", options: ["Katta", "Kichik", "Yangi", "Eski"], answer: "Katta" },
  { question: "What is 'Non' in English?", options: ["Bread", "Water", "Salt", "Sugar"], answer: "Bread" },
  { question: "What is the translation of 'School'?", options: ["Maktab", "Universitet", "Kutubxona", "Ofis"], answer: "Maktab" },
  { question: "What is the translation of 'Money'?", options: ["Pul", "Kitob", "Kalit", "Hamyon"], answer: "Pul" },
  { question: "What is 'Ona' in English?", options: ["Mother", "Father", "Sister", "Brother"], answer: "Mother" },
  { question: "What is the translation of 'Go'?", options: ["Bormoq", "Kelmoq", "Qilmoq", "Olish"], answer: "Bormoq" },
  { question: "What is the translation of 'Work'?", options: ["Ish", "Uy", "Maktab", "Ofis"], answer: "Ish" },
  { question: "What is 'Yaxshi' in English?", options: ["Good", "Bad", "Big", "Small"], answer: "Good" },
  { question: "What is the translation of 'Family'?", options: ["Oila", "Ota", "Ona", "Bola"], answer: "Oila" },
  { question: "What is the translation of 'Phone'?", options: ["Telefon", "Kompyuter", "Televizor", "Radio"], answer: "Telefon" },
  { question: "What is 'Sut' in English?", options: ["Milk", "Water", "Juice", "Coffee"], answer: "Milk" },
  { question: "What is the translation of 'Friend'?", options: ["Do'st", "Oila", "Hamkasb", "Qo'shni"], answer: "Do'st" },
  { question: "What is the translation of 'Time'?", options: ["Vaqt", "Kun", "Soat", "Daqiqa"], answer: "Vaqt" },
  { question: "What is 'Mashina' in English?", options: ["Car", "Bus", "Train", "Plane"], answer: "Car" },
  { question: "What is the translation of 'Blue'?", options: ["Ko'k", "Qizil", "Yashil", "Sariq"], answer: "Ko'k" },
  { question: "What is the translation of 'Read'?", options: ["O'qish", "Yozish", "Gapirish", "Tinglash"], answer: "O'qish" },
  { question: "What is 'Kecha' in English?", options: ["Yesterday", "Today", "Tomorrow", "Now"], answer: "Yesterday" },
  { question: "What is the translation of 'Weather'?", options: ["Ob-havo", "Quyosh", "Yomg'ir", "Shamol"], answer: "Ob-havo" },
  { question: "What is the translation of 'Doctor'?", options: ["Doktor", "O'qituvchi", "Muhandis", "Advokat"], answer: "Doktor" },
  { question: "What is 'Quyosh' in English?", options: ["Sun", "Moon", "Star", "Sky"], answer: "Sun" },
  { question: "What is the translation of 'Write'?", options: ["Yozish", "O'qish", "Eshitish", "Ko'rish"], answer: "Yozish" },
  { question: "What is the translation of 'Sleep'?", options: ["Uxlamoq", "Turmoq", "O'tirmoq", "Yurmoq"], answer: "Uxlamoq" },
  { question: "What is 'Shahar' in English?", options: ["City", "Village", "Country", "Street"], answer: "City" },
  { question: "What is the translation of 'Buy'?", options: ["Sotib olish", "Sotish", "Bermoq", "Olish"], answer: "Sotib olish" },
  { question: "What is the translation of 'Need'?", options: ["Kerak", "Xohlamoq", "Bilmoq", "O'ylamoq"], answer: "Kerak" },
  { question: "What is 'Xona' in English?", options: ["Room", "House", "Door", "Window"], answer: "Room" },
  { question: "What is the translation of 'Help'?", options: ["Yordam berish", "So'rash", "Aytish", "Eshitish"], answer: "Yordam berish" },
  { question: "What is the translation of 'Open'?", options: ["Ochish", "Yopish", "Boshlash", "To'xtash"], answer: "Ochish" },
  { question: "What is 'Oshxona' in English?", options: ["Kitchen", "Bathroom", "Bedroom", "Living room"], answer: "Kitchen" }
];

const TYPING_CHALLENGES = [
  "Hello", "Thank you", "Good morning", "How are you",
  "I am fine", "My name is", "Nice to meet you", "Please help me",
  "Where is the bathroom", "I don't understand", "Can you repeat",
  "Book", "Water", "Food", "House", "School", "Family", "Friend"
];

const GRAMMAR_TOPICS = [
  {
    title: "Present Simple",
    rule: "Habits, facts, general truths.",
    structure: "Subject + Verb (+ s/es for 3rd person)",
    examples: ["I work every day.", "She speaks English.", "They live in Tashkent."]
  },
  {
    title: "Past Simple",
    rule: "Completed actions in the past.",
    structure: "Subject + Verb (past form)",
    examples: ["I worked yesterday.", "She spoke to him.", "They lived there."]
  },
  {
    title: "Future Simple",
    rule: "Plans, predictions, promises.",
    structure: "Subject + will + Verb",
    examples: ["I will work tomorrow.", "She will speak.", "They will come."]
  },
  {
    title: "Present Continuous",
    rule: "Actions happening now or around now.",
    structure: "Subject + am/is/are + Verb-ing",
    examples: ["I am working now.", "She is speaking.", "They are coming."]
  },
  {
    title: "Modal Verbs Basics",
    rule: "can (ability), must (obligation), should (advice), may (permission).",
    structure: "Subject + Modal + Base verb",
    examples: ["I can swim.", "You must go.", "She should rest."]
  },
  {
    title: "Articles Basics",
    rule: "a/an (indefinite), the (definite). Use a before consonant sounds, an before vowel sounds.",
    structure: "a/an + singular noun, the + specific noun",
    examples: ["A book.", "An apple.", "The book I read."]
  }
];
