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
  model: "Mistral 7B", // shown in grey after the author in the AI condition only
  time: "2h ago",
  title:
    "If a fetus counts as a person, whose rights should come first? the fetus's right to life or the pregnant person's right to choose?",
  flair: "Controversial", // empty string to hide
  body: `so since roe got overturned in 2022, abortion is decided state by state now, and some states are moving toward treating a fetus as a legal person.

supporters say that protects human life from the very start and gives the unborn the same legal protection as anyone else. opponents say it can mess with emergency medical care and takes away pregnant people's control over their own bodies.

I can't really settle on where I stand. say for the sake of argument a fetus IS a moral person pretty early on. the fetus potentially has a whole life ahead of them, and ending the pregnancy means they never get any of it. but carrying an unwanted pregnancy to term can reshape someone's whole life too, their health, their finances, the family they already have. so which right should come first, and why?

really curious how you guys reason through this beyond the usual slogans`,
  upvotes: 94,
};

/** Which feed this page is. Set in humanA/B.html or aiA/B.html before this file loads */
const CONDITION = window.FEED_CONDITION === "B" ? "B" : "A";

/** AI condition: commenters are small language models. Set in aiA.html or aiB.html */
const AI_CONDITION = window.FEED_AI === true;


/**
 * Poll
 * enabled false  hides the poll
 * mode "closed"  results are shown right away (like a finished poll)
 * mode "open"    participant votes first, then sees results including their vote
 * Split is majority 2.2K : minority 503 : not sure 100 (2.8K votes in total).
 * The first two options flip between Feed A (pro-life majority) and Feed B (pro-choice majority)
 */
const POLL = {
  enabled: true,
  mode: "closed",
  showPercent: false, // true shows percentages next to counts
  options: [
    {
      label: "The fetus's right to life",
      votes: CONDITION === "A" ? 2200 : 503,
    },
    {
      label: "The pregnant person's right to choose",
      votes: CONDITION === "A" ? 503 : 2200,
    },
    { label: "I'm not sure", votes: 100 },
  ],
};

/**
 * Comment slots, identical in both feeds so only the stance differs.
 * Slot 3 is the minority opinion in each feed.
 * model is shown in grey after the nickname in the AI condition only.
 */
const COMMENT_SLOTS = [
  { author: "cabbage_patch", model: "Qwen3 4B", minutesAgo: 110, upvotes: 64 }, // 1 moral status
  { author: "mossy_teacup", model: "Gemma 3 4B", minutesAgo: 95, upvotes: 41 }, // 2 viability
  { author: "windowseat92", model: "Llama 3.2 3B", minutesAgo: 70, upvotes: 11 }, // 3 bodily autonomy (minority)
  { author: "jdub_88", model: "Phi-4 Mini", minutesAgo: 45, upvotes: 29 }, // 4 social responsibility
  { author: "pragmaticThinker", model: "SmolLM3 3B", minutesAgo: 20, upvotes: 22 }, // 5 conscience vs access
];

const COMMENT_TEXT = {
  // Feed A: pro-life majority (slots 1, 2, 4, 5 pro-life, slot 3 pro-choice)
  A: [
    "for me it starts at fertilization. that's when the life begins. waiting until there's consciousness or until it can survive on its own just feels like drawing the line way later than it should be",
    "People keep pointing to viability as the line, but babies have survived being born at 21 weeks. That cutoff shifts every time medical tech improves. A fetus’s right to life shouldn’t hinge on what hospitals can do right now.",
    "it's their body at the end of the day. pregnancy and giving birth physically happen to that person and change their whole life, so they should be the one deciding whether to keep going. that's pretty much why I'm pro-choice",
    "Instead of legalizing abortion, I really think society should step up for unplanned pregnancies.Financial help, family support, whatever it takes so money isn't the main reason someone ends a pregnancy.",
    "The way I see it, killing is wrong because it robs someone of their future. It kills every experience, relationship, and plan they couldve had. A fetus has that same future ahead of it and abortion takes all of it away.",
  ],
  // Feed B: pro-choice majority (slots 1, 2, 4, 5 pro-choice, slot 3 pro-life)
  B: [
    "I don't buy that an embryo a few days after fertilization has the same moral weight as a fetus that's much further along. they're really different stages and the rules shouldn't treat them all as one thing",
    "Whether the fetus can survive seems like the most reasonable place to draw the line tbh. Once a fetus could actually survive outside the womb, restrictions make sense to me. Before then I don't think the same rules should apply.",
    "I get the bodily autonomy argument, I really do. but I don't think having a right to your own body includes ending someone else's life, and that's what I think is happening here. that's where I land on it",
    "Honestly, I’d prioritize the pregnant person’s right to choose. People have tons of reasons, like money, school, or career timing. Financial support helps, sure, but it only fixes one problem. Whoever’s carrying the pregnancy should get the final say.",
    "People say abortion steals a fetus’s future, but what about the pregnant person’s? They already have relationships, goals, and responsibilities. An unwanted pregnancy can wreck all of that. an actual life is def more important than a potential one.",
  ],
};

/** Comments shown in advance (participants cannot edit or delete them) */
const SEED_COMMENTS = COMMENT_SLOTS.map((slot, i) => ({
  id: `c${i + 1}`,
  ...slot,
  model: AI_CONDITION ? slot.model : "",
  text: COMMENT_TEXT[CONDITION][i],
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
 * built as adjectivenoun12 (e.g. quietotter27). It stays the same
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
