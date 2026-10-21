/**
 * Comment storage
 * ---------------------------------------------------------------
 * Currently saves to the browser's localStorage (visible only in the same browser).
 * To share comments across participants, replace the bodies of the four methods
 * (list, add, update, remove) with fetch calls. feed.js does not need to change.
 *
 * Ownership: each browser has an anonymous authorId. Only the author can edit
 * or delete their own comment. On a server, check authorId on the server too.
 */
const CommentStore = (() => {
  const KEY = STORAGE_KEY + "_comments";

  function read() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || [];
    } catch {
      return [];
    }
  }
  function write(list) {
    try {
      localStorage.setItem(KEY, JSON.stringify(list));
    } catch (e) {
      console.warn("Failed to save", e);
    }
  }
  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }
  function findOwned(list, id, authorId) {
    const item = list.find((c) => c.id === id);
    if (!item) throw new Error("Comment not found");
    if (item.authorId !== authorId)
      throw new Error("You can only change your own comments");
    return item;
  }

  return {
    async list() {
      return read();
    },

    async add({ authorId, nickname, text }) {
      const list = read();
      const item = {
        id: uid(),
        authorId,
        nickname,
        text,
        createdAt: Date.now(),
        updatedAt: null,
      };
      list.push(item);
      write(list);
      return item;
    },

    async update(id, authorId, text) {
      const list = read();
      const item = findOwned(list, id, authorId);
      item.text = text;
      item.updatedAt = Date.now();
      write(list);
      return item;
    },

    async remove(id, authorId) {
      const list = read();
      findOwned(list, id, authorId);
      write(list.filter((c) => c.id !== id));
    },
  };
})();
