const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ── BOLLYWOOD SONG DATABASE ────────────────────────────────────────────────
const SONG_DB = {
  happy: [
    { title: "Badtameez Dil",         artist: "Pritam, Benny Dayal",        movie: "Yeh Jawaani Hai Deewani", genre: "Pop/Dance",  bpm: "128 BPM", icon: "🎉" },
    { title: "London Thumakda",        artist: "Labh Janjua, Sonu Kakkar",   movie: "Queen",                   genre: "Folk/Dance", bpm: "130 BPM", icon: "💃" },
    { title: "Gallan Goodiyaan",       artist: "Shilpa Rao, Yashita Sharma", movie: "Dil Dhadakne Do",         genre: "Pop/Dance",  bpm: "120 BPM", icon: "🥳" },
    { title: "Kar Gayi Chull",         artist: "Badshah, Neha Kakkar",       movie: "Kapoor & Sons",           genre: "Dance/Pop",  bpm: "126 BPM", icon: "🕺" },
    { title: "Balam Pichkari",         artist: "Vishal Dadlani, Shalmali",   movie: "Yeh Jawaani Hai Deewani", genre: "Folk/Pop",   bpm: "119 BPM", icon: "🌈" },
    { title: "Nagada Sang Dhol",       artist: "Shreya Ghoshal, Osman Mir",  movie: "Ram-Leela",               genre: "Folk/Dance", bpm: "132 BPM", icon: "🥁" },
    { title: "Tune Maari Entriyaan",   artist: "Vishal Dadlani, KK",         movie: "Gunday",                  genre: "Pop",        bpm: "118 BPM", icon: "😄" },
    { title: "Dhoom Machale",          artist: "Sunidhi Chauhan",            movie: "Dhoom",                   genre: "Dance",      bpm: "135 BPM", icon: "☀️" },
  ],
  sad: [
    { title: "Channa Mereya",          artist: "Arijit Singh",               movie: "Ae Dil Hai Mushkil",      genre: "Acoustic",   bpm: "74 BPM",  icon: "💔" },
    { title: "Tum Hi Ho",              artist: "Arijit Singh",               movie: "Aashiqui 2",              genre: "Ballad",     bpm: "68 BPM",  icon: "🌧️" },
    { title: "Kabhi Jo Baadal Barse",  artist: "Arijit Singh",               movie: "Jackpot",                 genre: "Acoustic",   bpm: "65 BPM",  icon: "🌧️" },
    { title: "Galliyan",               artist: "Ankit Tiwari",               movie: "Ek Villain",              genre: "Ballad",     bpm: "72 BPM",  icon: "🖤" },
    { title: "Phir Le Aaya Dil",       artist: "Arijit Singh",               movie: "Barfi!",                  genre: "Lo-fi",      bpm: "63 BPM",  icon: "😢" },
    { title: "Ae Dil Hai Mushkil",     artist: "Arijit Singh",               movie: "Ae Dil Hai Mushkil",      genre: "Ballad",     bpm: "70 BPM",  icon: "💧" },
    { title: "Jeena Jeena",            artist: "Atif Aslam",                 movie: "Badlapur",                genre: "Acoustic",   bpm: "75 BPM",  icon: "🍂" },
    { title: "Tera Yaar Hoon Main",    artist: "Arijit Singh",               movie: "Sonu Ke Titu Ki Sweety",  genre: "Soft Rock",  bpm: "78 BPM",  icon: "🕊️" },
  ],
  calm: [
    { title: "Kun Faya Kun",           artist: "AR Rahman, Javed Ali",       movie: "Rockstar",                genre: "Sufi",       bpm: "58 BPM",  icon: "🕌" },
    { title: "Aaoge Jab Tum",          artist: "Ustad Rashid Khan",          movie: "Jab We Met",              genre: "Classical",  bpm: "55 BPM",  icon: "🌸" },
    { title: "Tere Bina",              artist: "AR Rahman, Chinmayi",        movie: "Guru",                    genre: "Sufi/Chill", bpm: "72 BPM",  icon: "🌅" },
    { title: "Roke Na Ruke Naina",     artist: "Arijit Singh",               movie: "Wazir",                   genre: "Soft Pop",   bpm: "68 BPM",  icon: "🌙" },
    { title: "Noor E Khuda",           artist: "Adnan Sami, Shreya Ghoshal", movie: "My Name Is Khan",         genre: "Devotional", bpm: "62 BPM",  icon: "✨" },
    { title: "Tujhe Bhula Diya",       artist: "Mohit Chauhan",              movie: "Anjaana Anjaani",         genre: "Soft",       bpm: "75 BPM",  icon: "☁️" },
    { title: "Ik Vaari Aa",            artist: "Arijit Singh",               movie: "Raabta",                  genre: "Chill",      bpm: "80 BPM",  icon: "🌿" },
    { title: "O Re Piya",              artist: "Rahat Fateh Ali Khan",        movie: "Aaja Nachle",             genre: "Sufi",       bpm: "58 BPM",  icon: "🌊" },
  ],
  stressed: [
    { title: "Kal Ho Na Ho",           artist: "Sonu Nigam",                 movie: "Kal Ho Na Ho",            genre: "Soft",       bpm: "60 BPM",  icon: "🌤️" },
    { title: "Dil Se Re",              artist: "AR Rahman",                  movie: "Dil Se",                  genre: "Instrumental",bpm:"52 BPM",  icon: "💆" },
    { title: "Yeh Jo Des Hai Tera",    artist: "AR Rahman",                  movie: "Swades",                  genre: "Instrumental",bpm:"50 BPM",  icon: "🌿" },
    { title: "Alvida",                 artist: "KK",                         movie: "Life in a Metro",         genre: "Soft Rock",  bpm: "70 BPM",  icon: "🍃" },
    { title: "Teri Meri",              artist: "Rahat Fateh Ali Khan",        movie: "Bodyguard",               genre: "Sufi Soft",  bpm: "60 BPM",  icon: "🌾" },
    { title: "Jab Tak Hai Jaan",       artist: "AR Rahman",                  movie: "Jab Tak Hai Jaan",        genre: "Soft",       bpm: "65 BPM",  icon: "🕯️" },
    { title: "Mann Ko Dheer De",       artist: "Shreya Ghoshal",             movie: "Kal Ho Na Ho",            genre: "Soothing",   bpm: "55 BPM",  icon: "🧘" },
    { title: "Sooraj Ki Baahon Mein",  artist: "Shreya Ghoshal, Mohit",      movie: "Ek Main Aur Ekk Tu",      genre: "Soft Pop",   bpm: "63 BPM",  icon: "☀️" },
  ],
  excited: [
    { title: "Malhari",                artist: "Vishal Dadlani",             movie: "Bajirao Mastani",         genre: "EDM/Folk",   bpm: "135 BPM", icon: "⚡" },
    { title: "Zinda",                  artist: "Siddharth Mahadevan",        movie: "Bhaag Milkha Bhaag",      genre: "Rock",       bpm: "130 BPM", icon: "🔥" },
    { title: "Tattad Tattad",          artist: "Aditya Narayan",             movie: "Ram-Leela",               genre: "EDM",        bpm: "128 BPM", icon: "💥" },
    { title: "Swag Se Swagat",         artist: "Vishal-Shekhar",             movie: "Tiger Zinda Hai",         genre: "Dance/EDM",  bpm: "125 BPM", icon: "🦁" },
    { title: "Dhan Te Nan",            artist: "Sukhwinder Singh",           movie: "Kaminey",                 genre: "Rock/Fusion",bpm: "132 BPM", icon: "🎸" },
    { title: "Sadda Haq",              artist: "Mohit Chauhan",              movie: "Rockstar",                genre: "Rock",       bpm: "120 BPM", icon: "🤘" },
    { title: "Jumme Ki Raat",          artist: "Mika Singh",                 movie: "Kick",                    genre: "Dance",      bpm: "126 BPM", icon: "🕺" },
    { title: "Bhaag DK Bose",          artist: "Ram Sampath",                movie: "Delhi Belly",             genre: "Rock/Punk",  bpm: "140 BPM", icon: "💨" },
  ],
  romantic: [
    { title: "Tujh Mein Rab Dikhta Hai",artist:"Roop Kumar Rathod",         movie: "Rab Ne Bana Di Jodi",     genre: "Romantic",   bpm: "65 BPM",  icon: "💕" },
    { title: "Teri Ore",               artist: "Rahat Fateh Ali Khan",       movie: "Singh Is Kinng",          genre: "Romantic",   bpm: "70 BPM",  icon: "🌹" },
    { title: "Tumse Hi",               artist: "Mohit Chauhan",              movie: "Jab We Met",              genre: "Romantic",   bpm: "73 BPM",  icon: "💑" },
    { title: "Pehla Nasha",            artist: "Udit Narayan, Sadhana Sargam",movie:"Jo Jeeta Wohi Sikandar", genre: "Classic",    bpm: "68 BPM",  icon: "🌸" },
    { title: "Raabta",                 artist: "Arijit Singh",               movie: "Agent Vinod",             genre: "Romantic",   bpm: "78 BPM",  icon: "🎶" },
    { title: "Hasi Ban Gaye",          artist: "Ami Mishra",                 movie: "Hamari Adhuri Kahani",    genre: "Acoustic",   bpm: "75 BPM",  icon: "😍" },
    { title: "Jab Se Tere Naina",      artist: "Udit Narayan",               movie: "Saawariya",               genre: "Soft",       bpm: "63 BPM",  icon: "🌙" },
    { title: "Tera Hone Laga Hoon",    artist: "Atif Aslam",                 movie: "Ajab Prem Ki Ghazab Kahani",genre:"Romantic", bpm: "72 BPM",  icon: "💞" },
  ],
  angry: [
    { title: "Dhaakad",                artist: "Pritam",                     movie: "Dangal",                  genre: "Power",      bpm: "112 BPM", icon: "💪" },
    { title: "Sultan Theme",           artist: "Vishal-Shekhar",             movie: "Sultan",                  genre: "Power/Rock", bpm: "108 BPM", icon: "👊" },
    { title: "War Anthem",             artist: "Vishal-Shekhar",             movie: "War",                     genre: "Action",     bpm: "122 BPM", icon: "⚡" },
    { title: "Ghungroo",               artist: "Arijit Singh, Shilpa Rao",   movie: "War",                     genre: "Intense",    bpm: "120 BPM", icon: "💢" },
    { title: "Singham Returns",        artist: "Sukhwinder Singh",           movie: "Singham Returns",         genre: "Power",      bpm: "116 BPM", icon: "😠" },
    { title: "Ziddi Dil",              artist: "Vishal Dadlani",             movie: "Mary Kom",                genre: "Rock",       bpm: "118 BPM", icon: "🔥" },
    { title: "Toofan",                 artist: "Shankar Mahadevan",          movie: "Toofan",                  genre: "Power",      bpm: "114 BPM", icon: "🌪️" },
    { title: "Ek Do Teen (Remix)",     artist: "Alka Yagnik",                movie: "Baaghi 2",                genre: "High Energy",bpm: "118 BPM", icon: "😤" },
  ],
  neutral: [
    { title: "Zoobi Doobi",            artist: "Shaan, Shreya Ghoshal",      movie: "3 Idiots",                genre: "Light Pop",  bpm: "112 BPM", icon: "🎵" },
    { title: "Jai Ho",                 artist: "AR Rahman",                  movie: "Slumdog Millionaire",     genre: "World",      bpm: "120 BPM", icon: "🌍" },
    { title: "Bulleya",                artist: "Amit Mishra",                movie: "Sultan",                  genre: "Sufi Pop",   bpm: "95 BPM",  icon: "🌤️" },
    { title: "Ude Dil Befikre",        artist: "Vishal-Shekhar",             movie: "Befikre",                 genre: "Pop",        bpm: "102 BPM", icon: "🕊️" },
    { title: "Aankh Marey",            artist: "Mika Singh, Neha Kakkar",    movie: "Simmba",                  genre: "Retro Pop",  bpm: "110 BPM", icon: "😎" },
    { title: "Dilbaro",                artist: "Shankar-Ehsaan-Loy",         movie: "Raazi",                   genre: "Folk Soft",  bpm: "80 BPM",  icon: "🌾" },
    { title: "Baar Baar Dekho",        artist: "Bilal Saeed",                movie: "Baar Baar Dekho",         genre: "Pop",        bpm: "108 BPM", icon: "👀" },
    { title: "Khwaja Mere Khwaja",     artist: "AR Rahman",                  movie: "Jodhaa Akbar",            genre: "Sufi",       bpm: "85 BPM",  icon: "🎶" },
  ],
};

// ── EMOTION CONFIG ─────────────────────────────────────────────────────────
const EMOTION_META = {
  happy:    { icon: "😊", name: "Happy",    desc: "Energetic Bollywood beats for your joyful mood!",   genre: "Pop / Dance",       color: "#f59e0b" },
  sad:      { icon: "😢", name: "Sad",      desc: "Soulful melodies to comfort your heart",            genre: "Acoustic / Ballad", color: "#3b82f6" },
  calm:     { icon: "😌", name: "Calm",     desc: "Sufi & soft tunes for your peaceful state",         genre: "Sufi / Chill",      color: "#10b981" },
  stressed: { icon: "😤", name: "Stressed", desc: "Soothing Bollywood sounds to ease your mind",       genre: "Instrumental / Soft",color: "#8b5cf6" },
  excited:  { icon: "🤩", name: "Excited",  desc: "High energy tracks to fuel your fire!",             genre: "EDM / Rock",        color: "#f97316" },
  romantic: { icon: "💕", name: "Romantic", desc: "Dreamy Bollywood melodies for your heart",          genre: "Romantic / R&B",    color: "#ec4899" },
  angry:    { icon: "😠", name: "Angry",    desc: "Powerful tracks to channel your intensity",         genre: "Power / Action",    color: "#dc2626" },
  neutral:  { icon: "😐", name: "Neutral",  desc: "A balanced Bollywood mix for your everyday mood",  genre: "Mixed / Pop",       color: "#6b7280" },
};

// ── KEYWORD SENTIMENT ENGINE ───────────────────────────────────────────────
const KEYWORDS = {
  happy:    ["happy","joy","joyful","great","wonderful","amazing","fantastic","good","love","cheerful","delighted","pleased","glad","elated","thrilled","bliss","blessed","grateful","awesome","fun","laugh","smile","bright","positive","ecstatic","mast","khush","anand","mazaa","khushi"],
  sad:      ["sad","unhappy","depressed","cry","tears","heartbreak","lonely","alone","miss","lost","hurt","pain","grief","sorrow","upset","miserable","empty","broken","hopeless","gloomy","melancholy","blue","down","devastated","dukh","rona","tanha","udaas","bura"],
  calm:     ["calm","peaceful","relax","relaxed","serene","quiet","still","tranquil","gentle","soft","easy","chill","soothe","mellow","zen","breathe","meditate","rest","slow","comfortable","shanti","sukoon","chain","aram","peaceful"],
  stressed: ["stress","stressed","anxious","anxiety","worried","worry","pressure","overwhelmed","nervous","tense","panic","fear","scared","burden","rush","deadline","exhausted","tired","burnout","restless","uneasy","tension","pareshaan","ghabrahat","thak"],
  excited:  ["excited","pumped","thrilled","energetic","hyped","electric","fired","unstoppable","wild","charged","motivated","inspired","enthusiastic","ready","josh","jazba","taiyaar","energy","awesome","incredible","fantastic","woah"],
  angry:    ["angry","anger","mad","furious","rage","irritated","annoyed","frustrated","hate","disgusted","outraged","bitter","hostile","infuriated","livid","pissed","gussa","naraaz","krodh","chidchida"],
  romantic: ["love","romantic","romance","crush","partner","heart","affection","dreamy","adore","kiss","together","relationship","in love","miss you","darling","sweet","tender","pyaar","ishq","mohabbat","dil","beloved","passionate"],
};

function detectEmotion(text) {
  const lower = text.toLowerCase();
  const scores = {};
  for (const [emotion, words] of Object.entries(KEYWORDS)) {
    scores[emotion] = words.filter((w) => lower.includes(w)).length;
  }
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  return sorted[0][1] > 0 ? sorted[0][0] : "neutral";
}

// ── API ROUTES ─────────────────────────────────────────────────────────────
app.post("/api/analyze", (req, res) => {
  const { text } = req.body;
  if (!text || !text.trim()) {
    return res.status(400).json({ error: "No text provided" });
  }

  const mood = detectEmotion(text.trim());
  const songs = [...(SONG_DB[mood] || SONG_DB.neutral)].sort(() => Math.random() - 0.5);

  res.json({
    mood,
    emotion: EMOTION_META[mood],
    songs,
    totalSongs: songs.length,
    inputText: text.trim(),
  });
});

app.get("/api/moods", (req, res) => {
  res.json({ moods: Object.keys(EMOTION_META), meta: EMOTION_META });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Mood to Music API running!", timestamp: new Date() });
});

// ── START ──────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🎵 Mood to Music API running on http://localhost:${PORT}`);
  console.log(`📡 POST /api/analyze  — detect mood & get songs`);
  console.log(`🎭 GET  /api/moods    — list all moods`);
  console.log(`💚 GET  /api/health   — server health check\n`);
});
