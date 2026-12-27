import { describe, it, expect } from "vitest";

import {
  normalizeText,
  matchesSearch,
  matchesFilter,
  sortDocuments,
  getDocumentStats,
} from "../../src/utils/documentUtils";

const items = [
  {
    id: "1",
    name: "Giáo trình",
    type: "folder",
    size: 0,
    updatedAt: "2026-12-25T00:00:00Z",
  },
  {
    id: "2",
    name: "Bài giảng.pdf",
    type: "file",
    size: 2048,
    updatedAt: "2026-12-26T00:00:00Z",
  },
  {
    id: "3",
    name: "Đề thi.docx",
    type: "file",
    size: 1024,
    updatedAt: "2026-12-27T00:00:00Z",
  },
];

describe("Chuẩn hóa văn bản", () => {
  it.each([
    ["GIÁO TRÌNH", "giao trinh"],
    ["Đề thi", "de thi"],
    ["  Tài liệu  ", "tai lieu"],
    ["Bài Giảng", "bai giang"],
    ["", ""],
  ])("Chuẩn hóa %s", (input, expected) => {
    expect(normalizeText(input)).toBe(expected);
  });
});

describe("Tìm kiếm tài liệu", () => {
  it.each([
    ["Giáo trình", "giao trinh", true],
    ["Đề thi.docx", "de thi", true],
    ["Bài giảng.pdf", "PDF", true],
    ["Bài giảng.pdf", "GIANG", true],
    ["Bài giảng.pdf", "excel", false],
    ["Bài giảng.pdf", "", true],
  ])("Tìm kiếm %s với từ khóa %s", (name, search, expected) => {
    expect(matchesSearch(name, search)).toBe(expected);
  });
});

describe("Lọc tài liệu", () => {
  it("Lọc tất cả tài liệu", () => {
    expect(items.filter((item) => matchesFilter(item, "all"))).toHaveLength(3);
  });

  it("Lọc thư mục", () => {
    expect(items.filter((item) => matchesFilter(item, "folder"))).toHaveLength(
      1,
    );
  });

  it("Lọc file PDF", () => {
    expect(items.filter((item) => matchesFilter(item, "pdf"))).toEqual([
      items[1],
    ]);
  });

  it("Lọc file Word", () => {
    expect(items.filter((item) => matchesFilter(item, "word"))).toEqual([
      items[2],
    ]);
  });

  it("Không tìm thấy định dạng Excel", () => {
    expect(items.filter((item) => matchesFilter(item, "excel"))).toHaveLength(
      0,
    );
  });
});

describe("Sắp xếp tài liệu", () => {
  it.each([
    ["name-asc", ["1", "2", "3"]],
    ["name-desc", ["1", "3", "2"]],
    ["date-asc", ["1", "2", "3"]],
    ["date-desc", ["1", "3", "2"]],
    ["size-asc", ["1", "3", "2"]],
    ["size-desc", ["1", "2", "3"]],
  ])("Sắp xếp theo %s", (sortBy, expected) => {
    expect(sortDocuments(items, sortBy).map((item) => item.id)).toEqual(
      expected,
    );
  });

  it("Không thay đổi mảng dữ liệu ban đầu", () => {
    sortDocuments(items, "name-desc");

    expect(items.map((item) => item.id)).toEqual(["1", "2", "3"]);
  });
});

describe("Thống kê tài liệu", () => {
  it("Đếm đúng thư mục, file và dung lượng", () => {
    expect(getDocumentStats(items)).toEqual({
      folders: 1,
      files: 2,
      totalSize: 3072,
    });
  });

  it("Thống kê danh sách rỗng", () => {
    expect(getDocumentStats([])).toEqual({
      folders: 0,
      files: 0,
      totalSize: 0,
    });
  });

  it("Tính dung lượng file trong thư mục đã xóa", () => {
    const folder = {
      ...items[0],
      deletedAt: "2026-12-27",
    };

    const file = {
      ...items[1],
      parentId: folder.id,
      deletedAt: "2026-12-27",
    };

    expect(getDocumentStats([folder], [folder, file])).toEqual({
      folders: 1,
      files: 1,
      totalSize: 2048,
    });
  });

  it("Không tính trùng file trong thùng rác", () => {
    const folder = {
      ...items[0],
      deletedAt: "2026-12-27",
    };

    const file = {
      ...items[1],
      parentId: folder.id,
      deletedAt: "2026-12-27",
    };

    expect(getDocumentStats([folder, file], [folder, file])).toEqual({
      folders: 1,
      files: 1,
      totalSize: 2048,
    });
  });
});
