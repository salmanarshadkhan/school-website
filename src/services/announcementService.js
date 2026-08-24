import { mockRequest } from "./api";
import { announcementsSeed } from "../data/announcements";
import { readStore, writeStore } from "../utils/storage";

const STORE_KEY = "announcement_reads";
const EXTRA_KEY = "announcements_extra";

function loadReadIds() {
  return readStore(STORE_KEY, announcementsSeed.filter((a) => a.read).map((a) => a.id));
}

function saveReadIds(ids) {
  writeStore(STORE_KEY, ids);
}

function loadAllAnnouncements() {
  const extra = readStore(EXTRA_KEY, []);
  return [...extra, ...announcementsSeed];
}

export const announcementService = {
  async list(filters = {}) {
    return mockRequest(() => {
      const readIds = new Set(loadReadIds());
      let items = loadAllAnnouncements()
        .map((a) => ({ ...a, read: readIds.has(a.id) }))
        .sort((a, b) => new Date(b.date) - new Date(a.date));
      if (filters.category && filters.category !== "All") {
        items = items.filter((a) => a.category === filters.category);
      }
      return items;
    }, { delay: 450 });
  },

  async create({ title, category, description, author }) {
    return mockRequest(() => {
      const extra = readStore(EXTRA_KEY, []);
      const record = {
        id: `ann-x-${Date.now()}`,
        title,
        category,
        description,
        author,
        date: new Date().toISOString().slice(0, 10),
        read: true,
      };
      writeStore(EXTRA_KEY, [record, ...extra]);
      return record;
    }, { delay: 600 });
  },

  async markRead(id) {
    return mockRequest(() => {
      const ids = new Set(loadReadIds());
      ids.add(id);
      saveReadIds([...ids]);
      return true;
    }, { delay: 200 });
  },

  async unreadCount() {
    return mockRequest(() => {
      const readIds = new Set(loadReadIds());
      return loadAllAnnouncements().filter((a) => !readIds.has(a.id)).length;
    }, { delay: 200 });
  },
};
