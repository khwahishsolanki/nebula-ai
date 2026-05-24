export const ZODIAC_SIGNS = [
  { sign: "Aries", symbol: "♈", element: "Fire", dates: "Mar 21 - Apr 19", planet: "Mars", color: "#ff4f4f", traits: ["Bold", "Ambitious", "Passionate"] },
  { sign: "Taurus", symbol: "♉", element: "Earth", dates: "Apr 20 - May 20", planet: "Venus", color: "#a0c44f", traits: ["Patient", "Reliable", "Devoted"] },
  { sign: "Gemini", symbol: "♊", element: "Air", dates: "May 21 - Jun 20", planet: "Mercury", color: "#ffe066", traits: ["Curious", "Adaptable", "Witty"] },
  { sign: "Cancer", symbol: "♋", element: "Water", dates: "Jun 21 - Jul 22", planet: "Moon", color: "#7ec8e3", traits: ["Intuitive", "Loyal", "Caring"] },
  { sign: "Leo", symbol: "♌", element: "Fire", dates: "Jul 23 - Aug 22", planet: "Sun", color: "#ffa040", traits: ["Charismatic", "Creative", "Generous"] },
  { sign: "Virgo", symbol: "♍", element: "Earth", dates: "Aug 23 - Sep 22", planet: "Mercury", color: "#80c080", traits: ["Analytical", "Precise", "Helpful"] },
  { sign: "Libra", symbol: "♎", element: "Air", dates: "Sep 23 - Oct 22", planet: "Venus", color: "#ffb3de", traits: ["Balanced", "Charming", "Fair"] },
  { sign: "Scorpio", symbol: "♏", element: "Water", dates: "Oct 23 - Nov 21", planet: "Pluto", color: "#8b2252", traits: ["Intense", "Mysterious", "Powerful"] },
  { sign: "Sagittarius", symbol: "♐", element: "Fire", dates: "Nov 22 - Dec 21", planet: "Jupiter", color: "#9060ff", traits: ["Adventurous", "Optimistic", "Free"] },
  { sign: "Capricorn", symbol: "♑", element: "Earth", dates: "Dec 22 - Jan 19", planet: "Saturn", color: "#6b8cba", traits: ["Disciplined", "Patient", "Wise"] },
  { sign: "Aquarius", symbol: "♒", element: "Air", dates: "Jan 20 - Feb 18", planet: "Uranus", color: "#00cfcf", traits: ["Innovative", "Independent", "Visionary"] },
  { sign: "Pisces", symbol: "♓", element: "Water", dates: "Feb 19 - Mar 20", planet: "Neptune", color: "#a070ff", traits: ["Empathetic", "Artistic", "Spiritual"] },
];

export const DAILY_HOROSCOPES: Record<string, { general: string; love: string; career: string; health: string; lucky: { number: number; color: string; time: string } }> = {
  Aries: {
    general: "The cosmos align to ignite your pioneering spirit today. Mars energizes your path forward with fierce determination. Trust the fire within and take bold leaps toward your dreams.",
    love: "Venus casts a rosy glow on your relationships. Singles may encounter a magnetic connection. Couples deepen bonds through honest conversation.",
    career: "Your leadership qualities shine brightest today. A project you've been championing gains momentum. Don't hesitate to voice your innovative ideas.",
    health: "Channel your excess energy through physical movement. A sunrise run or intense workout will clear mental fog and restore your natural vitality.",
    lucky: { number: 7, color: "Crimson", time: "2:30 PM" }
  },
  Taurus: {
    general: "Venus blesses you with heightened sensory awareness and financial acumen. The earthly pleasures you seek are well within reach. Patience remains your greatest ally.",
    love: "Your natural warmth draws others close. A deep, meaningful connection is forming beneath the surface — allow it to unfold naturally.",
    career: "Steady progress brings substantial rewards. Your reliability impresses those in positions of authority. A financial opportunity deserves careful consideration.",
    health: "Nurture your body with wholesome foods and gentle movement. Your throat chakra calls for attention — sing, speak your truth, and breathe deeply.",
    lucky: { number: 4, color: "Emerald", time: "10:15 AM" }
  },
  Gemini: {
    general: "Mercury dances through your chart sparking brilliant ideas and witty exchanges. Your mind operates at peak capacity — harness this intellectual energy wisely.",
    love: "Communication is your love language today. Express your feelings with your characteristic eloquence and your partner will feel truly seen.",
    career: "Multiple opportunities emerge simultaneously. Your adaptability is your superpower — choose the path that excites your curiosity most.",
    health: "Your nervous system needs grounding. Meditation and breathing exercises will quiet the mental chatter and restore inner equilibrium.",
    lucky: { number: 3, color: "Lavender", time: "7:20 PM" }
  },
  Cancer: {
    general: "The Moon, your ruling luminary, bathes you in intuitive wisdom. Your emotional intelligence reaches peak levels. Trust the subtle signals your heart sends.",
    love: "Vulnerability is your gateway to profound intimacy. Let your walls down and allow someone worthy to truly see you.",
    career: "Your empathetic leadership style creates team harmony. A nurturing approach to a challenging colleague yields unexpected alliance.",
    health: "Your gut health and emotional health are deeply connected today. Nourish both with gentle foods and self-compassionate thoughts.",
    lucky: { number: 2, color: "Silver", time: "9:00 PM" }
  },
  Leo: {
    general: "The Sun blazes through your sector illuminating your path with spectacular radiance. Your creative fire burns bright — let the world witness your magnificence.",
    love: "Your natural magnetism is irresistible today. Romantic gestures land with extraordinary impact. Make someone feel like royalty.",
    career: "The spotlight finds you naturally. A presentation or public moment becomes a triumph. Your authentic self-expression opens doors.",
    health: "Your heart — both literal and metaphorical — deserves royal treatment. Cardio exercise and joy-inducing activities strengthen your vital energy.",
    lucky: { number: 1, color: "Gold", time: "12:00 PM" }
  },
  Virgo: {
    general: "Mercury sharpens your analytical mind to diamond precision. Every detail you notice today carries significance. Your meticulous nature solves a longstanding puzzle.",
    love: "Acts of service express your deepest affections. Someone notices your devotion — your love language is being received with gratitude.",
    career: "Your systematic approach brings order to chaos. A problem that has stumped others yields to your methodical analysis.",
    health: "Digestive wellness deserves attention. Clean eating and a structured routine align your body's natural rhythms with cosmic flow.",
    lucky: { number: 6, color: "Forest Green", time: "8:45 AM" }
  },
  Libra: {
    general: "Venus graces your chart with aesthetic beauty and social harmony. Your diplomatic gifts are needed — balance and justice are your cosmic mission today.",
    love: "Partnership energy peaks beautifully. Whether deepening an existing bond or opening to new connection, your capacity for love expands.",
    career: "Collaboration yields superior results. Your ability to see all sides of a dispute makes you the essential mediator in a complex situation.",
    health: "Balance is your medicine. Equal measures of social engagement and solitary restoration keep your energy harmoniously aligned.",
    lucky: { number: 8, color: "Rose Gold", time: "4:00 PM" }
  },
  Scorpio: {
    general: "Pluto intensifies your transformative power. The depths you dare to explore today reveal profound truths. Embrace metamorphosis as your natural state.",
    love: "Intense emotional currents run deep. A soul-level connection is possible if you release the need for control and surrender to vulnerability.",
    career: "Your investigative instincts uncover hidden information. Research, strategy, and behind-the-scenes work produce remarkable results.",
    health: "Release what no longer serves through cathartic practices. Intense exercise, journaling, or energy work clears stagnant emotional residue.",
    lucky: { number: 9, color: "Deep Burgundy", time: "11:11 PM" }
  },
  Sagittarius: {
    general: "Jupiter expands your philosophical horizons to extraordinary distances. Adventure calls from every direction — follow the path that makes your soul sing.",
    love: "Your infectious optimism and humor make you magnetic. A connection formed under expansive skies carries the promise of great adventure.",
    career: "Think globally and act boldly. A far-reaching opportunity aligns with your vision. Your enthusiasm inspires others to believe in the impossible.",
    health: "Your body craves movement and fresh air. Outdoor adventures, hiking, or any expansive physical activity feeds your freedom-loving spirit.",
    lucky: { number: 5, color: "Royal Purple", time: "3:33 PM" }
  },
  Capricorn: {
    general: "Saturn rewards your persistent dedication with tangible results. The mountain you've been climbing reveals a magnificent summit within reach.",
    love: "Reliability is your most attractive quality. Showing up consistently for those you love creates a foundation of profound trust.",
    career: "Your ambitious plans find fertile ground. Authority figures recognize your capabilities — a promotion or significant responsibility is imminent.",
    health: "Your bones, teeth, and skeletal structure need attention. Weight-bearing exercise and calcium-rich foods support your structural foundation.",
    lucky: { number: 10, color: "Obsidian", time: "6:00 AM" }
  },
  Aquarius: {
    general: "Uranus sparks revolutionary ideas through your brilliant mind. You see solutions others miss entirely. Your vision of the future is both radical and needed.",
    love: "Intellectual connection precedes romantic connection for you. Find someone who challenges your mind and your heart will follow instinctively.",
    career: "Your innovative approach disrupts outdated systems in the best possible way. Technology, community, and forward-thinking projects align with your gifts.",
    health: "Your circulation and nervous system benefit from breathwork and light aerobic movement. Humanitarian work also nourishes your soul's wellbeing.",
    lucky: { number: 11, color: "Electric Blue", time: "1:11 AM" }
  },
  Pisces: {
    general: "Neptune dissolves the boundaries between worlds, gifting you extraordinary intuition and artistic inspiration. Your dreams carry important messages — write them down.",
    love: "Your boundless empathy creates profound emotional intimacy. A spiritual or artistic shared experience deepens a meaningful connection.",
    career: "Creative and healing professions flourish under today's celestial influence. Trust your intuitive guidance — it leads you exactly where you need to go.",
    health: "Water is your elemental healer. Swimming, baths, or simply spending time near water restores your sensitive energetic system.",
    lucky: { number: 12, color: "Sea Green", time: "5:55 AM" }
  }
};

export const COMPATIBILITY_DATA: Record<string, { score: number; summary: string; strengths: string[]; challenges: string[] }> = {
  "Aries-Leo": { score: 95, summary: "A blazing cosmic match", strengths: ["Passionate connection", "Mutual admiration", "Shared adventure"], challenges: ["Ego clashes", "Competition"] },
  "Aries-Sagittarius": { score: 92, summary: "Fire meets freedom", strengths: ["Endless adventure", "Intellectual spark", "Mutual respect"], challenges: ["Commitment issues", "Restlessness"] },
  "Taurus-Virgo": { score: 90, summary: "Earth's perfect harmony", strengths: ["Deep stability", "Shared values", "Practical love"], challenges: ["Rigidity", "Over-criticism"] },
  "Gemini-Aquarius": { score: 88, summary: "Air signs aligned", strengths: ["Intellectual depth", "Freedom shared", "Innovation together"], challenges: ["Emotional distance", "Inconsistency"] },
  "Cancer-Pisces": { score: 94, summary: "Water's deepest dream", strengths: ["Emotional depth", "Intuitive bond", "Healing love"], challenges: ["Over-sensitivity", "Escapism"] },
  "Leo-Sagittarius": { score: 91, summary: "Cosmic fire dance", strengths: ["Joy and laughter", "Shared vision", "Magnetic energy"], challenges: ["Pride battles", "Attention needs"] },
  "Scorpio-Cancer": { score: 93, summary: "Depths of the soul", strengths: ["Profound intimacy", "Protective love", "Psychic connection"], challenges: ["Intensity overload", "Jealousy"] },
  "Capricorn-Taurus": { score: 89, summary: "Built to last", strengths: ["Shared ambition", "Material security", "Loyal foundation"], challenges: ["Emotional walls", "Workaholism"] },
  "Libra-Gemini": { score: 87, summary: "Minds in perfect sync", strengths: ["Social harmony", "Witty exchange", "Aesthetic beauty"], challenges: ["Indecisiveness", "Avoidance"] },
};

export const getCompatibility = (sign1: string, sign2: string) => {
  const key1 = `${sign1}-${sign2}`;
  const key2 = `${sign2}-${sign1}`;
  return COMPATIBILITY_DATA[key1] || COMPATIBILITY_DATA[key2] || {
    score: Math.floor(Math.random() * 30) + 60,
    summary: "A unique cosmic pairing",
    strengths: ["Complementary energies", "Growth opportunity", "Unique perspective"],
    challenges: ["Different approaches", "Learning curve"]
  };
};

export const BIRTH_CHART_DATA = {
  planets: [
    { planet: "Sun", sign: "Leo", house: "5th", degree: "14°", influence: "Core identity shines through creativity and self-expression" },
    { planet: "Moon", sign: "Cancer", house: "4th", degree: "28°", influence: "Emotional depths rooted in family and intuition" },
    { planet: "Mercury", sign: "Virgo", house: "6th", degree: "3°", influence: "Sharp analytical mind, precise communication style" },
    { planet: "Venus", sign: "Libra", house: "7th", degree: "19°", influence: "Love expressed through beauty, balance, and partnership" },
    { planet: "Mars", sign: "Aries", house: "1st", degree: "7°", influence: "Dynamic energy, pioneering action, bold presence" },
    { planet: "Jupiter", sign: "Sagittarius", house: "9th", degree: "22°", influence: "Expanding wisdom through travel and philosophy" },
    { planet: "Saturn", sign: "Capricorn", house: "10th", degree: "11°", influence: "Disciplined career building, patient achievement" },
    { planet: "Uranus", sign: "Aquarius", house: "11th", degree: "16°", influence: "Revolutionary ideas transform community connections" },
    { planet: "Neptune", sign: "Pisces", house: "12th", degree: "9°", influence: "Spiritual depths and artistic imagination flourish" },
    { planet: "Pluto", sign: "Scorpio", house: "8th", degree: "24°", influence: "Transformative power through deep psychological work" },
  ],
  ascendant: { sign: "Aries", degree: "12°" },
  midheaven: { sign: "Capricorn", degree: "8°" },
};

export const AI_CHAT_MESSAGES = [
  { role: "assistant", content: "Greetings, cosmic traveler ✨ I am Nebula, your AI astrology guide. The stars whisper of your journey — what celestial wisdom do you seek today?" },
];

export const EXPLORE_ARTICLES = [
  { id: 1, title: "The Great Conjunction: Jupiter & Saturn", category: "Planetary Events", readTime: "5 min", excerpt: "Every 20 years, the two largest planets align in a spectacular celestial dance that reshapes civilization's direction...", gradient: "from-violet-600 to-indigo-600" },
  { id: 2, title: "Your North Node: Karmic Life Purpose", category: "Birth Chart", readTime: "7 min", excerpt: "The North Node reveals the soul's evolutionary direction — the unfamiliar territory where your greatest growth awaits...", gradient: "from-pink-600 to-rose-600" },
  { id: 3, title: "Mercury Retrograde Survival Guide", category: "Transits", readTime: "4 min", excerpt: "When Mercury appears to move backward, communication, technology, and travel enter a cosmic review period...", gradient: "from-cyan-600 to-blue-600" },
  { id: 4, title: "Rising Signs: Your Cosmic Mask", category: "Birth Chart", readTime: "6 min", excerpt: "Your Ascendant shapes how the world perceives you and how you approach new beginnings with fresh eyes...", gradient: "from-amber-600 to-orange-600" },
  { id: 5, title: "The Eight Lunar Phases Decoded", category: "Moon Cycles", readTime: "8 min", excerpt: "From New Moon intentions to Full Moon manifestation, each phase carries distinct energetic qualities for ritual work...", gradient: "from-teal-600 to-emerald-600" },
  { id: 6, title: "Venus Retrograde and Love's Reflection", category: "Transits", readTime: "5 min", excerpt: "When Venus turns retrograde, past loves resurface and relationships undergo profound re-evaluation...", gradient: "from-fuchsia-600 to-purple-600" },
];

export const MOCK_USER = {
  name: "Lyra Celestine",
  email: "lyra@nebula.ai",
  sign: "Leo",
  birthDate: "1995-08-07",
  birthTime: "02:33",
  birthPlace: "New York, NY",
  avatar: "LC",
};
