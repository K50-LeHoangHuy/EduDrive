import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";

import { useDocuments } from "../../src/hooks/useDocuments";

function setup() {
  const { result } = renderHook(() => useDocuments());

  function createFolder(name, parentId = null, space = "documents") {
    act(() => {
      result.current.createFolder({ name, parentId, space });
    });

    return result.current.items.find(
      (item) =>
        item.name === name &&
        item.parentId === parentId &&
        item.space === space &&
        !item.deletedAt,
    );
  }

  function uploadFile(name, parentId = null, space = "documents") {
    const file = new File(["Noi dung kiem thu"], name, { type: "text/plain" });

    act(() => {
      result.current.uploadFiles({ files: [file], parentId, space });
    });

    return result.current.items.find(
      (item) =>
        item.name === name &&
        item.parentId === parentId &&
        item.space === space &&
        !item.deletedAt,
    );
  }

  function getItem(id) {
    return result.current.items.find((item) => item.id === id);
  }

  function trash(id) {
    act(() => result.current.moveToTrash(id));
  }

  function restore(id) {
    act(() => result.current.restoreItem(id));
  }

  function permanentDelete(id) {
    act(() => result.current.permanentlyDeleteItem(id));
  }

  return {
    result,
    createFolder,
    uploadFile,
    getItem,
    trash,
    restore,
    permanentDelete,
  };
}

describe("Quản lý thư mục", () => {
  it("Khởi tạo thư viện rỗng", () => {
    const { result } = setup();

    expect(result.current.items).toEqual([]);
  });

  it("Tạo thư mục thành công", () => {
    const { createFolder } = setup();

    const folder = createFolder("Giáo trình");

    expect(folder.type).toBe("folder");
    expect(folder.parentId).toBeNull();
    expect(folder.deletedAt).toBeNull();
  });

  it("Tạo thư mục con", () => {
    const { createFolder } = setup();

    const parent = createFolder("Giáo trình");
    const child = createFolder("Chương 1", parent.id);

    expect(child.parentId).toBe(parent.id);
  });

  it("Không cho tạo thư mục trùng tên", () => {
    const { createFolder } = setup();

    createFolder("Giáo trình");

    expect(() => {
      createFolder("Giáo trình");
    }).toThrow();
  });

  it("Không phân biệt hoa thường khi kiểm tra trùng tên", () => {
    const { createFolder } = setup();

    createFolder("Documents");

    expect(() => {
      createFolder("documents");
    }).toThrow();
  });

  it.each([
    ["", "Vui lòng nhập tên."],
    ["   ", "Vui lòng nhập tên."],
    ["Thu/muc", "Tên chứa ký tự không hợp lệ."],
    ["Thu:muc", "Tên chứa ký tự không hợp lệ."],
    [".", "Tên không hợp lệ."],
    ["..", "Tên không hợp lệ."],
    ["a".repeat(101), "Tên thư mục tối đa 100 ký tự."],
  ])("Từ chối tên thư mục không hợp lệ: %s", (name, expectedError) => {
    const { createFolder, result } = setup();

    expect(() => createFolder(name)).toThrow(expectedError);
    expect(result.current.items).toHaveLength(0);
  });

  it("Cho phép cùng tên ở hai thư viện khác nhau", () => {
    const { createFolder, result } = setup();

    createFolder("Giáo trình", null, "documents");
    createFolder("Giáo trình", null, "shared");

    expect(result.current.items).toHaveLength(2);
  });

  it("Cho phép cùng tên ở hai thư mục khác nhau", () => {
    const { createFolder } = setup();

    const parent1 = createFolder("Môn 1");
    const parent2 = createFolder("Môn 2");

    const child1 = createFolder("Bài giảng", parent1.id);
    const child2 = createFolder("Bài giảng", parent2.id);

    expect(child1.id).not.toBe(child2.id);
  });
});

describe("Tải tài liệu", () => {
  it("Tải file thành công", () => {
    const { uploadFile } = setup();

    const file = uploadFile("tailieu.txt");

    expect(file.type).toBe("file");
    expect(file.size).toBeGreaterThan(0);
    expect(file.file).toBeInstanceOf(File);
  });

  it("Tải file vào thư mục", () => {
    const { createFolder, uploadFile } = setup();

    const folder = createFolder("Giáo trình");
    const file = uploadFile("tailieu.txt", folder.id);

    expect(file.parentId).toBe(folder.id);
  });

  it("Không tải file trùng tên", () => {
    const { uploadFile } = setup();

    uploadFile("tailieu.txt");

    expect(() => {
      uploadFile("tailieu.txt");
    }).toThrow();
  });

  it("Tải nhiều file cùng lúc", () => {
    const { result } = setup();

    const files = [new File(["A"], "a.txt"), new File(["B"], "b.txt")];

    act(() => {
      result.current.uploadFiles({
        files: files,
        parentId: null,
        space: "documents",
      });
    });

    expect(result.current.items).toHaveLength(2);

    expect(result.current.items.map((item) => item.name)).toEqual([
      "a.txt",
      "b.txt",
    ]);

    expect(result.current.items.every((item) => item.type === "file")).toBe(
      true,
    );
  });
});

describe("Đổi tên, di chuyển và yêu thích", () => {
  it("Đổi tên thư mục", () => {
    const { result, createFolder, getItem } = setup();

    const folder = createFolder("Tên cũ");

    act(() => {
      result.current.renameItem(folder.id, "Tên mới");
    });

    expect(getItem(folder.id).name).toBe("Tên mới");
  });

  it("Không đổi tên thành tên đã tồn tại", () => {
    const { result, createFolder } = setup();

    const folder = createFolder("Môn 1");

    createFolder("Môn 2");

    expect(() => {
      act(() => {
        result.current.renameItem(folder.id, "Môn 2");
      });
    }).toThrow();
  });

  it("Di chuyển file vào thư mục", () => {
    const { result, createFolder, uploadFile, getItem } = setup();

    const folder = createFolder("Giáo trình");
    const file = uploadFile("tailieu.txt");

    act(() => {
      result.current.moveItem(file.id, folder.id);
    });

    expect(getItem(file.id).parentId).toBe(folder.id);
  });

  it("Không di chuyển thư mục vào chính nó", () => {
    const { result, createFolder } = setup();

    const folder = createFolder("Giáo trình");

    expect(() => {
      act(() => {
        result.current.moveItem(folder.id, folder.id);
      });
    }).toThrow();
  });

  it("Không di chuyển thư mục vào thư mục con", () => {
    const { result, createFolder } = setup();

    const parent = createFolder("Cha");
    const child = createFolder("Con", parent.id);

    expect(() => {
      act(() => {
        result.current.moveItem(parent.id, child.id);
      });
    }).toThrow();
  });

  it("Thêm tài liệu vào yêu thích", () => {
    const { result, uploadFile, getItem } = setup();

    const file = uploadFile("tailieu.txt");

    act(() => {
      result.current.toggleFavorite(file.id);
    });

    expect(getItem(file.id).favorite).toBe(true);
  });

  it("Bỏ yêu thích tài liệu", () => {
    const { result, uploadFile, getItem } = setup();

    const file = uploadFile("tailieu.txt");

    act(() => result.current.toggleFavorite(file.id));
    act(() => result.current.toggleFavorite(file.id));

    expect(getItem(file.id).favorite).toBe(false);
  });

  it("Ghi nhận thời gian truy cập", () => {
    const { result, uploadFile, getItem } = setup();

    const file = uploadFile("tailieu.txt");

    act(() => {
      result.current.markAccessed(file.id);
    });

    expect(getItem(file.id).accessedAt).toBeTruthy();
  });
});

describe("Thùng rác - Xóa mềm", () => {
  it("Chuyển file vào thùng rác", () => {
    const { uploadFile, trash, getItem } = setup();

    const file = uploadFile("tailieu.txt");

    trash(file.id);

    expect(getItem(file.id).deletedAt).toBeTruthy();
    expect(getItem(file.id).trashRootId).toBe(file.id);
  });

  it("Xóa thư mục và toàn bộ thư mục con", () => {
    const { createFolder, uploadFile, trash, getItem } = setup();

    const parent = createFolder("Cha");
    const child = createFolder("Con", parent.id);
    const file = uploadFile("tailieu.txt", child.id);

    trash(parent.id);

    for (const id of [parent.id, child.id, file.id]) {
      expect(getItem(id).deletedAt).toBeTruthy();
      expect(getItem(id).trashRootId).toBe(parent.id);
    }
  });

  it("Xóa mềm không làm mất nội dung file", () => {
    const { uploadFile, trash, getItem } = setup();

    const file = uploadFile("tailieu.txt");

    trash(file.id);

    expect(getItem(file.id).file).toBe(file.file);
  });

  it("Không ảnh hưởng đến file khác khi xóa", () => {
    const { uploadFile, trash, getItem } = setup();

    const file1 = uploadFile("a.txt");
    const file2 = uploadFile("b.txt");

    trash(file1.id);

    expect(getItem(file2.id).deletedAt).toBeNull();
  });

  it("Cho phép tạo lại tên của tài liệu đã xóa", () => {
    const { createFolder, trash } = setup();

    const oldFolder = createFolder("Giáo trình");

    trash(oldFolder.id);

    const newFolder = createFolder("Giáo trình");

    expect(newFolder.id).not.toBe(oldFolder.id);
  });
});

describe("Thùng rác - Khôi phục", () => {
  it("Khôi phục file thành công", () => {
    const { uploadFile, trash, restore, getItem } = setup();

    const file = uploadFile("tailieu.txt");

    trash(file.id);
    restore(file.id);

    expect(getItem(file.id).deletedAt).toBeNull();
    expect(getItem(file.id).trashRootId).toBeNull();
  });

  it("Khôi phục toàn bộ cấu trúc thư mục", () => {
    const { createFolder, uploadFile, trash, restore, getItem } = setup();

    const parent = createFolder("Cha");
    const child = createFolder("Con", parent.id);
    const file = uploadFile("tailieu.txt", child.id);

    trash(parent.id);
    restore(parent.id);

    expect(getItem(parent.id).deletedAt).toBeNull();
    expect(getItem(child.id).deletedAt).toBeNull();
    expect(getItem(file.id).deletedAt).toBeNull();

    expect(getItem(child.id).parentId).toBe(parent.id);
    expect(getItem(file.id).parentId).toBe(child.id);
  });

  it("Khôi phục về thư mục ban đầu", () => {
    const { createFolder, uploadFile, trash, restore, getItem } = setup();

    const folder = createFolder("Giáo trình");
    const file = uploadFile("tailieu.txt", folder.id);

    trash(file.id);
    restore(file.id);

    expect(getItem(file.id).parentId).toBe(folder.id);
  });

  it("Khôi phục về gốc nếu thư mục cha đã bị xóa", () => {
    const { createFolder, uploadFile, trash, restore, getItem } = setup();

    const folder = createFolder("Giáo trình");
    const file = uploadFile("tailieu.txt", folder.id);

    trash(file.id);
    trash(folder.id);
    restore(file.id);

    expect(getItem(file.id).parentId).toBeNull();
    expect(getItem(file.id).deletedAt).toBeNull();
  });

  it("Không khôi phục khi bị trùng tên", () => {
    const { uploadFile, trash, restore, getItem } = setup();

    const file = uploadFile("tailieu.txt");

    trash(file.id);
    uploadFile("tailieu.txt");

    expect(() => restore(file.id)).toThrow();
    expect(getItem(file.id).deletedAt).toBeTruthy();
  });

  it("Giữ nguyên nội dung file khi khôi phục", () => {
    const { uploadFile, trash, restore, getItem } = setup();

    const file = uploadFile("tailieu.txt");

    trash(file.id);
    restore(file.id);

    expect(getItem(file.id).file).toBe(file.file);
  });

  it("Giữ nguyên trạng thái yêu thích", () => {
    const { result, uploadFile, trash, restore, getItem } = setup();

    const file = uploadFile("tailieu.txt");

    act(() => result.current.toggleFavorite(file.id));

    trash(file.id);
    restore(file.id);

    expect(getItem(file.id).favorite).toBe(true);
  });

  it("Không khôi phục file đã xóa trước thư mục cha", () => {
    const { createFolder, uploadFile, trash, restore, getItem } = setup();

    const folder = createFolder("Giáo trình");
    const file = uploadFile("tailieu.txt", folder.id);

    trash(file.id);
    trash(folder.id);
    restore(folder.id);

    expect(getItem(folder.id).deletedAt).toBeNull();
    expect(getItem(file.id).deletedAt).toBeTruthy();
  });

  it("Khôi phục đúng thư viện chung", () => {
    const { uploadFile, trash, restore, getItem } = setup();

    const file = uploadFile("tailieu.txt", null, "shared");

    trash(file.id);
    restore(file.id);

    expect(getItem(file.id).space).toBe("shared");
  });

  it("Không khôi phục riêng file bị xóa cùng thư mục cha", () => {
    const { createFolder, uploadFile, trash, restore } = setup();

    const folder = createFolder("Giáo trình");
    const file = uploadFile("tailieu.txt", folder.id);

    trash(folder.id);

    expect(() => restore(file.id)).toThrow();
  });
});

describe("Thùng rác - Xóa vĩnh viễn", () => {
  it("Xóa vĩnh viễn file", () => {
    const { uploadFile, trash, permanentDelete, getItem } = setup();

    const file = uploadFile("tailieu.txt");

    trash(file.id);
    permanentDelete(file.id);

    expect(getItem(file.id)).toBeUndefined();
  });

  it("Xóa vĩnh viễn thư mục và nội dung bên trong", () => {
    const { createFolder, uploadFile, trash, permanentDelete, getItem } =
      setup();

    const parent = createFolder("Cha");
    const child = createFolder("Con", parent.id);
    const file = uploadFile("tailieu.txt", child.id);

    trash(parent.id);
    permanentDelete(parent.id);

    expect(getItem(parent.id)).toBeUndefined();
    expect(getItem(child.id)).toBeUndefined();
    expect(getItem(file.id)).toBeUndefined();
  });

  it("Không xóa vĩnh viễn file chưa vào thùng rác", () => {
    const { uploadFile, permanentDelete } = setup();

    const file = uploadFile("tailieu.txt");

    expect(() => permanentDelete(file.id)).toThrow();
  });

  it("Không thể khôi phục file đã xóa vĩnh viễn", () => {
    const { uploadFile, trash, restore, permanentDelete } = setup();

    const file = uploadFile("tailieu.txt");

    trash(file.id);
    permanentDelete(file.id);

    expect(() => restore(file.id)).toThrow();
  });

  it("Làm trống thùng rác", () => {
    const { result, uploadFile, trash } = setup();

    const file1 = uploadFile("a.txt");
    const file2 = uploadFile("b.txt");

    trash(file1.id);
    trash(file2.id);

    act(() => result.current.emptyTrash());

    expect(result.current.items).toHaveLength(0);
  });

  it("Làm trống thùng rác không ảnh hưởng file đang sử dụng", () => {
    const { result, uploadFile, trash, getItem } = setup();

    const file1 = uploadFile("a.txt");
    const file2 = uploadFile("b.txt");

    trash(file1.id);

    act(() => result.current.emptyTrash());

    expect(getItem(file1.id)).toBeUndefined();
    expect(getItem(file2.id)).toBeDefined();
  });

  it("Làm trống thùng rác đang rỗng", () => {
    const { result } = setup();

    act(() => result.current.emptyTrash());

    expect(result.current.items).toEqual([]);
  });
});
