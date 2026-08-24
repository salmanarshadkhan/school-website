import { mockRequest } from "./api";
import { notificationsSeed } from "../data/notifications";
import { readStore, writeStore } from "../utils/storage";

const STORE_KEY = "notifications";

function load() {
  return readStore(STORE_KEY, notificationsSeed);
}

function save(items) {
  writeStore(STORE_KEY, items);
}

export const notificationService = {
  async list() {
    return mockRequest(
      () => [...load()].sort((a, b) => new Date(b.date) - new Date(a.date)),
      { delay: 400 }
    );
  },

  async unreadCount() {
    return mockRequest(() => load().filter((n) => !n.read).length, { delay: 150 });
  },

  async markRead(id) {
    return mockRequest(() => {
      const items = load().map((n) => (n.id === id ? { ...n, read: true } : n));
      save(items);
      return items;
    }, { delay: 200 });
  },

  async markAllRead() {
    return mockRequest(() => {
      const items = load().map((n) => ({ ...n, read: true }));
      save(items);
      return items;
    }, { delay: 300 });
  },
};
