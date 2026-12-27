import { getFileCategory } from "./fileUtils";

export function normalizeText(value = "") {
  return String(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .trim();
}

export function matchesSearch(name, search) {
  return normalizeText(name).includes(normalizeText(search));
}

export function matchesFilter(item, filter) {
  if (filter === "all") return true;

  if (filter === "folder") {
    return item.type === "folder";
  }

  if (item.type === "folder") return false;

  return getFileCategory(item.name) === filter;
}

export function sortDocuments(items, sortBy) {
  return [...items].sort((a, b) => {
    // Luôn ưu tiên thư mục trước file.
    if (a.type !== b.type) {
      return a.type === "folder" ? -1 : 1;
    }

    const compareName = a.name.localeCompare(b.name, "vi", {
      sensitivity: "base",
      numeric: true,
    });

    switch (sortBy) {
      case "name-desc":
        return -compareName;

      case "date-desc":
        return (
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime() ||
          compareName
        );

      case "date-asc":
        return (
          new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime() ||
          compareName
        );

      case "size-desc":
        return b.size - a.size || compareName;

      case "size-asc":
        return a.size - b.size || compareName;

      case "name-asc":
      default:
        return compareName;
    }
  });
}

export function getDocumentStats(items, allItems = items) {
  const countedIds = new Set();

  const stats = {
    folders: 0,
    files: 0,
    totalSize: 0,
  };

  function countItem(item, includeChildren) {
    if (countedIds.has(item.id)) return;

    countedIds.add(item.id);

    if (item.type === "folder") {
      stats.folders += 1;

      if (includeChildren) {
        allItems
          .filter((entry) => entry.parentId === item.id && entry.deletedAt)
          .forEach((entry) => countItem(entry, true));
      }
    } else {
      stats.files += 1;
      stats.totalSize += item.size || 0;
    }
  }

  items.forEach((item) => {
    countItem(item, Boolean(item.deletedAt));
  });

  return stats;
}
