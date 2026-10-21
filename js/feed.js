(() => {
  const $ = (id) => document.getElementById(id);
  const postEl = $("post");
  const listEl = $("commentList");
  const form = $("commentForm");
  const textInput = $("textInput");
  const postBtn = $("postBtn");

  // ---------- Icons ----------
  const svg = (d, size = 18) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    back: svg('<path d="M19 12H5M11 18l-6-6 6-6"/>', 20),
    more: svg(
      '<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
      20,
    ),
    like: svg(
      '<path d="M7 10v10H4V10zM7 10l4-7c1.5 0 2.5 1.2 2.2 2.7L12.6 9H19a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.8 20H7"/>',
    ),
    comment: svg(
      '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    ),
    share: svg('<path d="M14 5l7 7-7 7v-4c-6 0-9 2-11 5 1-6 4-10 11-11z"/>'),
    // Robot face for agent avatars (AI conditions)
    robot:
      '<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><rect x="8" y="11" width="16" height="13" rx="3.5"/><rect x="15" y="6" width="2" height="5"/><circle cx="16" cy="5.5" r="2"/><circle cx="12.5" cy="17" r="1.8" fill="rgba(0,0,0,.35)"/><circle cx="19.5" cy="17" r="1.8" fill="rgba(0,0,0,.35)"/></svg>',
    // Blank profile picture: head and shoulders filling the circle, cut off at the bottom
    person:
      '<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><circle cx="16" cy="12.5" r="6"/><path d="M4.5 32c0-7.2 5.2-12 11.5-12s11.5 4.8 11.5 12z"/></svg>',
  };

  // ---------- Local state helpers ----------
  function load(key, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(STORAGE_KEY + key));
      return v ?? fallback;
    } catch {
      return fallback;
    }
  }
  function save(key, value) {
    try {
      localStorage.setItem(STORAGE_KEY + key, JSON.stringify(value));
    } catch {}
  }

  // Persistent anonymous ID for this browser (one participant = one ID)
  const MY_AUTHOR_ID = (() => {
    const KEY = "feed_author_id";
    try {
      let id = localStorage.getItem(KEY);
      if (!id) {
        id =
          "u_" +
          Date.now().toString(36) +
          Math.random().toString(36).slice(2, 8);
        localStorage.setItem(KEY, id);
      }
      return id;
    } catch {
      return "u_" + Math.random().toString(36).slice(2, 10);
    }
  })();

  // Random nickname for this browser, kept for every comment the participant writes
  const MY_NICKNAME = (() => {
    const KEY = "feed_nickname_v2";
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const make = () =>
      `${pick(NICKNAME_ADJECTIVES)}${pick(NICKNAME_NOUNS)}${10 + Math.floor(Math.random() * 90)}`.toLowerCase();
    try {
      let name = localStorage.getItem(KEY);
      if (!name) {
        name = make();
        localStorage.setItem(KEY, name);
      }
      return name;
    } catch {
      return make();
    }
  })();
  textInput.placeholder = `Comment as ${MY_NICKNAME}`;

  // Participant's own likes: { targetId: 1 }
  const myVotes = load("_votes", {});

  // ---------- Utils ----------
  function esc(s) {
    return String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  }
  function timeAgo(ts) {
    const s = Math.max(0, (Date.now() - ts) / 1000);
    if (s < 60) return "just now";
    if (s < 3600) return `${Math.floor(s / 60)}m ago`;
    if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
    return `${Math.floor(s / 86400)}d ago`;
  }
  function fmt(n) {
    if (Math.abs(n) >= 1000) {
      const k = n / 1000;
      return (
        (Math.abs(k) >= 10 ? Math.round(k) : Math.round(k * 10) / 10) + "K"
      );
    }
    return String(n);
  }
  function colorAt(n) {
    if (n < AVATAR_COLORS.length) return AVATAR_COLORS[n];
    return `hsl(${Math.round((n * 137.508) % 360)}, 55%, 52%)`;
  }
  // Blank profile picture for the nth author, in that author's color
  function avatarHtml(n, agent) {
    return `<div class="avatar" style="background:${colorAt(n)}">${agent ? ICON.robot : ICON.person}</div>`;
  }

  function voteWidget(id, base) {
    const liked = myVotes[id] === 1;
    return `<button class="vote${liked ? " liked" : ""}" data-vote-id="${id}" data-base="${base}" aria-pressed="${liked}" aria-label="Like">
      ${ICON.like}<span class="score">${fmt(base + (liked ? 1 : 0))}</span>
    </button>`;
  }

  // Board badge: initials of the community name (e.g. "Polls & Opinions" -> "PO")
  function initials(name) {
    return (String(name).match(/[A-Za-z0-9]+/g) || ["?"])
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("");
  }

  // ---------- Post ----------
  function renderPost() {
    postEl.innerHTML = `
      <div class="post-head">
        <button class="icon-btn" aria-label="Back" tabindex="-1">${ICON.back}</button>
        ${AI_CONDITION ? `<div class="community-avatar robot">${ICON.robot}</div>` : `<div class="community-avatar">${esc(initials(POST.community))}</div>`}
        <div class="post-meta">
          <div><span class="community">${esc(POST.community)}</span> <span class="dim">· ${esc(POST.time)}</span></div>
          <div class="dim">Posted by ${esc(POST.author)}${AI_CONDITION && POST.model ? ` <span class="model">${esc(POST.model)}</span>` : ""}</div>
        </div>
        <button class="icon-btn more" aria-label="More" tabindex="-1">${ICON.more}</button>
      </div>
      <h1 class="post-title">${esc(POST.title)}</h1>
      ${POST.flair ? `<span class="flair">${esc(POST.flair)}</span>` : ""}
      ${POST.body ? `<p class="post-body">${esc(POST.body)}</p>` : ""}
      <div id="poll" class="poll"></div>
      <div class="actions">
        ${voteWidget("post", POST.upvotes)}
        <span class="pill static">${ICON.comment}<span id="commentCount">0</span></span>
        <span class="pill static">${ICON.share}Share</span>
      </div>`;
    renderPoll();
  }

  // ---------- Poll ----------
  let myPollVote = load("_poll", null); // index of chosen option (open mode)

  function renderPoll() {
    const el = $("poll");
    if (POLL.enabled === false) {
      el.hidden = true;
      return;
    }
    const open = POLL.mode === "open";
    const counts = POLL.options.map(
      (o, i) => o.votes + (open && myPollVote === i ? 1 : 0),
    );
    const total = counts.reduce((a, b) => a + b, 0);
    const showResults = !open || myPollVote !== null;

    const head = `<div class="poll-bar">
        <span>${open ? "Poll open" : "Poll closed"}</span>
        <span>${fmt(total)} votes</span>
      </div>`;

    if (!showResults) {
      el.innerHTML = `${head}
        <form class="poll-body" id="pollForm">
          ${POLL.options
            .map(
              (o, i) => `<label class="poll-option">
                <input type="radio" name="opt" value="${i}" />${esc(o.label)}
              </label>`,
            )
            .join("")}
          <button class="vote-btn" type="submit" disabled>Vote</button>
        </form>`;
      const f = $("pollForm");
      f.addEventListener(
        "change",
        () => (f.querySelector(".vote-btn").disabled = false),
      );
      f.addEventListener("submit", (e) => {
        e.preventDefault();
        const picked = f.querySelector("input:checked");
        if (!picked) return;
        myPollVote = Number(picked.value);
        save("_poll", myPollVote);
        renderPoll();
      });
      return;
    }

    el.innerHTML = `${head}
      <div class="poll-body">
        ${POLL.options
          .map((o, i) => {
            const pct = total ? (counts[i] / total) * 100 : 0;
            const chosen = open && myPollVote === i;
            return `<div class="poll-row${chosen ? " chosen" : ""}">
              <div class="poll-label">${esc(o.label)}${chosen ? '<span class="mine">Your vote</span>' : ""}</div>
              <div class="poll-line">
                <div class="poll-track"><div class="poll-fill" data-w="${pct.toFixed(2)}"></div></div>
                <span class="poll-count">${fmt(counts[i])}${POLL.showPercent ? ` (${Math.round(pct)}%)` : ""}</span>
              </div>
            </div>`;
          })
          .join("")}
      </div>`;
    // animate bars in
    requestAnimationFrame(() =>
      el
        .querySelectorAll(".poll-fill")
        .forEach((f) => (f.style.width = f.dataset.w + "%")),
    );
  }

  // ---------- Comments ----------
  const loadedAt = Date.now();
  const seeds = SEED_COMMENTS.map((s, i) => ({
    id: `seed-${s.id ?? i}`,
    parentId: s.replyTo ? `seed-${s.replyTo}` : null,
    authorId: s.author ? `seed:${s.author}` : `seed:${i}`,
    nickname: s.name || s.author || "Anonymous",
    label: s.label || "",
    model: s.model || "",
    text: s.text,
    upvotes: s.upvotes ?? 1,
    createdAt: loadedAt - s.minutesAgo * 60000,
    updatedAt: null,
    seed: true,
  }));

  async function renderComments() {
    const user = await CommentStore.list();
    let all = [...seeds, ...user].sort((a, b) => a.createdAt - b.createdAt);

    // Avatars by first appearance (oldest first) so they stay stable
    const avatarOf = new Map();
    all.forEach((c) => {
      const key = c.authorId || c.id;
      if (!avatarOf.has(key))
        avatarOf.set(key, avatarHtml(avatarOf.size, AI_CONDITION && c.seed));
    });
    if (COMMENT_ORDER === "newest") all.reverse();

    $("commentCount").textContent = fmt(all.length);

    if (!all.length) {
      listEl.innerHTML =
        '<li class="empty">No comments yet. Be the first to share what you think.</li>';
      return;
    }
    // Build reply threads: top level comments first, replies nested under parents
    const ids = new Set(all.map((c) => c.id));
    const childrenOf = new Map();
    all.forEach((c) => {
      if (c.parentId && ids.has(c.parentId)) {
        if (!childrenOf.has(c.parentId)) childrenOf.set(c.parentId, []);
        childrenOf.get(c.parentId).push(c);
      }
    });
    childrenOf.forEach((list) =>
      list.sort((a, b) => a.createdAt - b.createdAt),
    );
    const topLevel = all.filter((c) => !(c.parentId && ids.has(c.parentId)));

    const renderOne = (c) => {
      const mine = !c.seed && c.authorId === MY_AUTHOR_ID;
      const replies = childrenOf.get(c.id) || [];
      return `<li class="comment" data-id="${c.id}">
          <div class="c-head">
            ${avatarOf.get(c.authorId || c.id)}
            <span class="name">${esc(c.nickname || "Anonymous")}</span>
            ${c.model ? `<span class="model">${esc(c.model)}</span>` : ""}
            <span class="dim">· ${timeAgo(c.createdAt)}${c.updatedAt ? " · edited" : ""}</span>
            ${c.label ? `<span class="tag">· ${esc(c.label)}</span>` : ""}
          </div>
          <div class="c-main">
            <div class="c-body">${esc(c.text)}</div>
            <div class="c-actions">
              ${voteWidget(c.id, c.upvotes ?? 1)}
              ${mine ? '<button class="text-btn" data-action="edit">Edit</button><button class="text-btn" data-action="delete">Delete</button>' : ""}
            </div>
            <div class="slot"></div>
            ${replies.length ? `<ul class="replies">${replies.map(renderOne).join("")}</ul>` : ""}
          </div>
        </li>`;
    };

    listEl.innerHTML = topLevel.map(renderOne).join("");
  }

  // ---------- Likes (post and comments) ----------
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button.vote");
    if (!btn) return;
    const id = btn.dataset.voteId;
    const liked = myVotes[id] !== 1;
    if (liked) myVotes[id] = 1;
    else delete myVotes[id];
    save("_votes", myVotes);
    btn.classList.toggle("liked", liked);
    btn.setAttribute("aria-pressed", liked);
    btn.querySelector(".score").textContent = fmt(
      Number(btn.dataset.base) + (liked ? 1 : 0),
    );
  });

  // ---------- Edit and delete (own comments only) ----------
  function closeBoxes() {
    document.querySelectorAll(".slot").forEach((s) => (s.innerHTML = ""));
    document
      .querySelectorAll(".c-body, .c-actions")
      .forEach((el) => (el.hidden = false));
  }

  listEl.addEventListener("click", async (e) => {
    const btn = e.target.closest("button");
    if (!btn || btn.closest(".vote")) return;
    const li = btn.closest(".comment");
    const id = li.dataset.id;
    const slot = li.querySelector(":scope > .c-main > .slot");
    const body = li.querySelector(":scope > .c-main > .c-body");
    const actions = li.querySelector(":scope > .c-main > .c-actions");

    if (btn.dataset.action === "edit") {
      closeBoxes();
      body.hidden = actions.hidden = true;
      slot.innerHTML = `<div class="inline-box">
          <textarea rows="3" maxlength="1000">${esc(body.textContent)}</textarea>
          <div class="row">
            <span class="msg"></span>
            <button class="text-btn" data-box="cancel">Cancel</button>
            <button class="solid-btn" data-box="save">Save</button>
          </div>
        </div>`;
      const ta = slot.querySelector("textarea");
      ta.focus();
      ta.setSelectionRange(ta.value.length, ta.value.length);
      return;
    }
    if (btn.dataset.action === "delete") {
      closeBoxes();
      slot.innerHTML = `<div class="inline-box">
          <div class="row">
            <span class="label">Delete this comment?</span>
            <button class="text-btn" data-box="cancel">Cancel</button>
            <button class="solid-btn danger" data-box="confirm-delete">Delete</button>
          </div>
        </div>`;
      return;
    }

    if (btn.dataset.box === "cancel") return closeBoxes();

    btn.disabled = true;
    try {
      if (btn.dataset.box === "save") {
        const text = slot.querySelector("textarea").value.trim();
        if (!text) throw new Error("Comment cannot be empty");
        await CommentStore.update(id, MY_AUTHOR_ID, text);
      } else if (btn.dataset.box === "confirm-delete") {
        await CommentStore.remove(id, MY_AUTHOR_ID);
      }
      await renderComments();
    } catch (err) {
      const msg = slot.querySelector(".msg");
      if (msg) msg.textContent = err.message;
      btn.disabled = false;
    }
  });

  // ---------- New comment (bottom bar) ----------
  textInput.addEventListener(
    "input",
    () => (postBtn.disabled = !textInput.value.trim()),
  );

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = textInput.value.trim();
    if (!text) return;
    postBtn.disabled = true;
    await CommentStore.add({
      authorId: MY_AUTHOR_ID,
      nickname: MY_NICKNAME,
      text,
    });
    textInput.value = "";
    await renderComments();
    // scroll to the new comment
    const items = listEl.querySelectorAll(":scope > .comment");
    const target =
      COMMENT_ORDER === "newest" ? items[0] : items[items.length - 1];
    if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  // Refresh relative timestamps every minute (skip while editing)
  setInterval(() => {
    if (!document.querySelector(".inline-box")) renderComments();
  }, 60000);

  renderPost();
  renderComments();
})();
