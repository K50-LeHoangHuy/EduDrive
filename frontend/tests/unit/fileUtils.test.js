import { describe, it, expect } from "vitest";

import {
  MAX_FILE_SIZE,
  formatFileSize,
  getFileExtension,
  getFileCategory,
} from "../../src/utils/fileUtils";

describe("Giới hạn dung lượng", () => {
  it("Dung lượng tối đa là 100 MB", () => {
    expect(MAX_FILE_SIZE).toBe(104857600);
  });
});

describe("Định dạng dung lượng", () => {
  it.each([
    [0, "0 B"],
    [512, "512 B"],
    [1024, "1 KB"],
    [1536, "1.5 KB"],
    [1048576, "1 MB"],
    [104857600, "100 MB"],
    [1073741824, "1 GB"],
  ])("Định dạng %s byte thành %s", (bytes, expected) => {
    expect(formatFileSize(bytes)).toBe(expected);
  });
});

describe("Lấy phần mở rộng của file", () => {
  it.each([
    ["tailieu.pdf", "pdf"],
    ["tailieu.PDF", "pdf"],
    ["bai-giang.pptx", "pptx"],
    ["bao.cao.docx", "docx"],
    ["README", ""],
    [".gitignore", ""],
    ["file.", ""],
  ])("Lấy phần mở rộng của %s", (name, expected) => {
    expect(getFileExtension(name)).toBe(expected);
  });
});

describe("Phân loại tài liệu", () => {
  it.each([
    ["tailieu.pdf", "pdf"],
    ["tailieu.PDF", "pdf"],
    ["baocao.doc", "word"],
    ["baocao.docx", "word"],
    ["diem.xls", "excel"],
    ["diem.xlsx", "excel"],
    ["diem.csv", "excel"],
    ["slide.ppt", "powerpoint"],
    ["slide.pptx", "powerpoint"],
    ["anh.jpg", "image"],
    ["anh.jpeg", "image"],
    ["anh.png", "image"],
    ["anh.webp", "image"],
    ["anh.gif", "image"],
    ["anh.bmp", "image"],
    ["tailieu.zip", "archive"],
    ["tailieu.rar", "archive"],
    ["tailieu.7z", "archive"],
    ["ghichu.txt", "text"],
    ["README.md", "text"],
    ["file.exe", "other"],
    ["README", "other"],
  ])("Phân loại %s thành %s", (name, expected) => {
    expect(getFileCategory(name)).toBe(expected);
  });
});
