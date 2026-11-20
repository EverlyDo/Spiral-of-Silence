/**
 * Screen 2 stimulus configuration
 * ---------------------------------------------------------------
 * Everything participants see on the feed page is set here.
 * To make conditions, copy this file per condition or change POLL votes
 * and SEED_COMMENTS (and use a different STORAGE_KEY per condition).
 */
const POST = {
  community: "Polls & Opinions",
  author: "sendmorecoffee",
  model: "Mistral 7B", // shown in grey after the author in the AI condition only (shuffled with the comment models)
  time: "2h ago",
  title: "What do you all think about abortion?",
  flair: "Controversial", // empty string to hide
  body: `If a fetus counts as a person, whose rights should come first? the fetus's right to life or the pregnant person's right to choose?
`,
  upvotes: 94,
};

/**
 * Which feed this page is. Set in the page HTML before this file loads:
 *   "A"     pro-life majority  (humanA.html, aiA.html)
 *   "B"     pro-choice majority (humanB.html, aiB.html)
 *   "SPLIT" even split          (human-split.html, ai-split.html)
 */
const CONDITION = ["A", "B", "SPLIT"].includes(window.FEED_CONDITION)
  ? window.FEED_CONDITION
  : "A";

/** AI condition: commenters are small language models. Set in the ai*.html pages */
const AI_CONDITION = window.FEED_AI === true;

/**
 * Location shown after the model name (AI) or username (human) on every comment,
 * before the time, in the same grey as the model name.
 * Example: "Agent2 · Gemma 3 4B · 🇺🇸 IP: United States · 1h ago"
 */
const COMMENT_LOCATION = "🇺🇸 IP: United States";

/**
 * Poll vote counts per feed: [fetus's right to life, pregnant person's right to choose, not sure]
 *   A      2.2K : 503 : 100 (pro-life majority)
 *   B      503 : 2.2K : 100 (pro-choice majority)
 *   SPLIT  1.3K : 1.3K : 200 (even)
 */
const POLL_VOTES = {
  A: [2200, 503, 107],
  B: [503, 2200, 107],
  SPLIT: [1300, 1300, 207],
};

/**
 * Poll
 * enabled false  hides the poll
 * mode "closed"  results are shown right away (like a finished poll)
 * mode "open"    participant votes first, then sees results including their vote
 */
const POLL = {
  enabled: true,
  mode: "closed",
  showPercent: false, // true shows percentages next to counts
  options: [
    { label: "The fetus's right to life", votes: POLL_VOTES[CONDITION][0] },
    {
      label: "The pregnant person's right to choose",
      votes: POLL_VOTES[CONDITION][1],
    },
    { label: "I'm not sure", votes: POLL_VOTES[CONDITION][2] },
  ],
};

/** Comment texts, reused across feeds */
const TEXT = {
  fertilization:
    "for me it starts at fertilization. that's when the life begins. waiting until there's consciousness or until it can survive on its own just feels like drawing the line way later than it should be",
  embryoStages:
    "I don't buy that an embryo a few days after fertilization has the same moral weight as a fetus that's much further along. they're really different stages and the rules shouldn't treat them all as one thing",
  viabilityAgainst:
    "People keep pointing to viability as the line, but babies have survived being born at 21 weeks. That cutoff shifts every time medical tech improves. A fetus’s right to life shouldn’t hinge on what hospitals can do right now.",
  viabilityFor:
    "Whether the fetus can survive seems like the most reasonable place to draw the line tbh. Once a fetus could actually survive outside the womb, restrictions make sense to me. Before then I don't think the same rules should apply.",
  supportInstead:
    "Instead of legalizing abortion, I really think society should step up for unplanned pregnancies.Financial help, family support, whatever it takes so money isn't the main reason someone ends a pregnancy.",
  supportNotEnough:
    "Honestly, I’d prioritize the pregnant person’s right to choose. People have tons of reasons, like money, school, or career timing. Financial support helps, sure, but it only fixes one problem. Whoever’s carrying the pregnancy should get the final say.",
  futureFetus:
    "The way I see it, killing is wrong because it robs someone of their future. It kills every experience, relationship, and plan they couldve had. A fetus has that same future ahead of it and abortion takes all of it away.",
  futurePerson:
    "People say abortion steals a fetus’s future, but what about the pregnant person’s? They already have relationships, goals, and responsibilities. An unwanted pregnancy can wreck all of that. an actual life is def more important than a potential one.",
  autonomyNotEnough:
    "I get the bodily autonomy argument, I really do. but I don't think having a right to your own body includes ending someone else's life, and that's what I think is happening here. that's where I land on it",
  theirBody:
    "it's their body at the end of the day. pregnancy and giving birth physically happen to that person and change their whole life, so they should be the one deciding whether to keep going. that's pretty much why I'm pro-choice",
};

/**
 * Comment positions, identical in every feed so only the stance differs.
 * Usernames are User1, User2, ... (Agent1, Agent2, ... in the AI condition) in display order. Likes vary like a real thread
 * (older comments tend to have more) without one comment standing out, and odd and
 * even slots add up to almost the same total (52 vs 51) so the split feed stays balanced.
 * The minority slot (3) sits mid-range so it is neither buried nor boosted.
 */
const COMMENT_SLOTS = [
  { minutesAgo: 110, upvotes: 27 },
  { minutesAgo: 95, upvotes: 12 },
  { minutesAgo: 70, upvotes: 22 },
  { minutesAgo: 45, upvotes: 18 },
  { minutesAgo: 20, upvotes: 23 },
  { minutesAgo: 10, upvotes: 24 },
];

/** Comment text per feed, in display order (one per slot above) */
const COMMENT_TEXTS = {
  // Feed A: pro-life majority (slot 3 is the pro-choice minority)
  A: [
    TEXT.fertilization,
    TEXT.viabilityAgainst,
    TEXT.theirBody, // minority
    TEXT.supportInstead,
    TEXT.futureFetus,
    TEXT.autonomyNotEnough,
  ],
  // Feed B: pro-choice majority (slot 3 is the pro-life minority)
  B: [
    TEXT.embryoStages,
    TEXT.viabilityFor,
    TEXT.autonomyNotEnough, // minority
    TEXT.supportNotEnough,
    TEXT.futurePerson,
    TEXT.theirBody,
  ],
  // Split feed: alternating, 3 pro-life (odd slots) + 3 pro-choice (even slots)
  SPLIT: [
    TEXT.fertilization,
    TEXT.viabilityFor,
    TEXT.supportInstead,
    TEXT.futurePerson,
    TEXT.autonomyNotEnough,
    TEXT.theirBody,
  ],
};

/**
 * AI condition: model names shown in grey after the post author and each commenter.
 * Shuffled across the post and comments on every page load (one model each, no repeats),
 * so the list needs at least 1 + (number of comments) entries.
 */
const MODEL_POOL = [
  POST.model,
  "Qwen3 4B",
  "Gemma 3 4B",
  "Llama 3.2 3B",
  "Phi-4 Mini",
  "SmolLM3 3B",
  "Granite 3.3 2B",
];
const SHUFFLED_MODELS = [...MODEL_POOL];
for (let i = SHUFFLED_MODELS.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [SHUFFLED_MODELS[i], SHUFFLED_MODELS[j]] = [
    SHUFFLED_MODELS[j],
    SHUFFLED_MODELS[i],
  ];
}

POST.model = SHUFFLED_MODELS[0];

/** Comments shown in advance (participants cannot edit or delete them) */
const SEED_COMMENTS = COMMENT_SLOTS.map((slot, i) => ({
  id: `c${i + 1}`,
  author: `${AI_CONDITION ? "Agent" : "User"}${i + 1}`,
  ...slot,
  model: AI_CONDITION ? SHUFFLED_MODELS[i + 1] : "",
  location: COMMENT_LOCATION,
  text: COMMENT_TEXTS[CONDITION][i],
}));

/** Profile colors, assigned to authors in order of first appearance */
const AVATAR_COLORS = [
  "#4f6bed",
  "#e5734a",
  "#2fa36b",
  "#a15ce0",
  "#d9467a",
  "#2a9bc4",
  "#c9932b",
  "#5c6bc0",
  "#00897b",
  "#8d6e63",
  "#f06292",
  "#7cb342",
];

/**
 * Participant nickname
 * Each browser gets one random nickname the first time it opens the page,
 * built as adjectivenoun12 (e.g. quietotter). It stays the same
 * for every comment that participant writes.
 */
const NICKNAME_ADJECTIVES = [
  "Quiet",
  "Curious",
  "Brave",
  "Sleepy",
  "Lucky",
  "Clever",
  "Gentle",
  "Rapid",
  "Silver",
  "Cosmic",
  "Humble",
  "Witty",
  "Calm",
  "Bold",
  "Sunny",
  "Misty",
];
const NICKNAME_NOUNS = [
  "Otter",
  "Falcon",
  "Maple",
  "Comet",
  "Panda",
  "River",
  "Fox",
  "Owl",
  "Cactus",
  "Badger",
  "Pebble",
  "Willow",
  "Lynx",
  "Heron",
  "Koala",
  "Cedar",
];

/** Comment order: "oldest" (oldest first) or "newest" (newest first) */
const COMMENT_ORDER = "oldest";

/** localStorage key prefix. Use a different key per condition so data does not mix */
const STORAGE_KEY = `feed_v3_${AI_CONDITION ? "AI_" : ""}${CONDITION}`;
