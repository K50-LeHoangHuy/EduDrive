import TrashConfirmDialog from "../components/documents/TrashConfirmDialog";
import { useState } from "react";

import {
  useOutletContext,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import {
  FolderOpen,
  Upload,
  Users,
  Clock3,
  Star,
  Trash2,
  Settings,
  ChevronRight,
  SearchX,
} from "lucide-react";

import CreateFolderDialog from "../components/folders/CreateFolderDialog";

import UploadDialog from "../components/documents/UploadDialog";
import DocumentToolbar from "../components/documents/DocumentToolbar";
import DocumentListHeader from "../components/documents/DocumentListHeader";

import ItemCard from "../components/documents/ItemCard";
import ItemMenu from "../components/documents/ItemMenu";
import ItemActionsDialog from "../components/documents/ItemActionsDialog";
import DocumentPreview from "../components/preview/DocumentPreview";

import { useViewPreferences } from "../hooks/useViewPreferences";

import {
  matchesSearch,
  matchesFilter,
  sortDocuments,
  getDocumentStats,
} from "../utils/documentUtils";

const pageConfig = {
  documents: {
    title: "Tài liệu của tôi",
    description: "Quản lý tài liệu và thư mục cá nhân.",
    icon: FolderOpen,
    empty: "Chưa có tài liệu",
  },
  shared: {
    title: "Thư viện chung",
    description: "Không gian lưu trữ tài liệu dùng chung.",
    icon: Users,
    empty: "Chưa có tài liệu được chia sẻ",
  },
  recent: {
    title: "Gần đây",
    description: "Các tài liệu đã truy cập gần đây.",
    icon: Clock3,
    empty: "Chưa có hoạt động",
  },
  favorites: {
    title: "Yêu thích",
    description: "Truy cập nhanh tài liệu quan trọng.",
    icon: Star,
    empty: "Chưa có tài liệu yêu thích",
  },
  trash: {
    title: "Thùng rác",
    description: "Quản lý các tài liệu đã xóa.",
    icon: Trash2,
    empty: "Thùng rác đang trống",
  },
  settings: {
    title: "Cài đặt",
    description: "Tùy chỉnh trải nghiệm EduDrive.",
    icon: Settings,
    empty: "Cài đặt hệ thống",
  },
};

export default function DocumentsPage({ type = "documents" }) {
  const {
    items,
    search,
    setSearch,
    createFolder,
    uploadFiles,
    uploadRequest,
    setUploadRequest,
    renameItem,
    toggleFavorite,
    moveItem,
    markAccessed,
    downloadItem,
    getDescendantIds,
    moveToTrash,
    restoreItem,
    permanentlyDeleteItem,
    emptyTrash,
  } = useOutletContext();

  const navigate = useNavigate();

  const [searchParams, setSearchParams] = useSearchParams();

  const { viewMode, setViewMode, sortBy, setSortBy } = useViewPreferences();

  const [filter, setFilter] = useState("all");

  const [showCreateFolder, setShowCreateFolder] = useState(false);

  const [menu, setMenu] = useState(null);

  const [actionDialog, setActionDialog] = useState(null);

  const [actionError, setActionError] = useState("");

  const [trashDialog, setTrashDialog] = useState(null);

  const [notice, setNotice] = useState("");

  const [previewId, setPreviewId] = useState(null);
  const previewItem = items.find(
    (item) => item.id === previewId && item.type === "file" && !item.deletedAt,
  );

  function openPreview(item) {
    if (item.type !== "file" || item.deletedAt) return;
    setActionError("");
    setPreviewId(item.id);
  }

  const config = pageConfig[type];

  const canManage = type === "documents" || type === "shared";

  const requestedFolderId = searchParams.get("folder");

  const currentFolder = canManage
    ? items.find(
        (item) =>
          item.id === requestedFolderId &&
          item.type === "folder" &&
          item.space === type &&
          !item.deletedAt,
      )
    : null;

  const currentFolderId = currentFolder?.id ?? null;

  const breadcrumbs = [];
  const visited = new Set();

  let parent = currentFolder;

  while (parent && !visited.has(parent.id)) {
    visited.add(parent.id);
    breadcrumbs.unshift(parent);

    parent = items.find((item) => item.id === parent.parentId);
  }

  const pageItems = items.filter((item) => {
    if (type === "trash") {
      return (
        Boolean(item.deletedAt) &&
        (!item.trashRootId || item.trashRootId === item.id)
      );
    }

    if (item.deletedAt) return false;

    if (type === "favorites") {
      return item.favorite;
    }

    if (type === "recent") {
      return Boolean(item.accessedAt);
    }

    if (!canManage) return false;

    if (item.space !== type) return false;

    if (search.trim()) return true;

    return item.parentId === currentFolderId;
  });

  const trashCount = items.filter(
    (item) =>
      item.deletedAt && (!item.trashRootId || item.trashRootId === item.id),
  ).length;

  const filteredItems = pageItems.filter(
    (item) => matchesSearch(item.name, search) && matchesFilter(item, filter),
  );

  const visibleItems = sortDocuments(filteredItems, sortBy);

  const stats = getDocumentStats(visibleItems, items);

  const hasFilter = filter !== "all" || Boolean(search.trim());

  const EmptyIcon = hasFilter ? SearchX : config.icon;

  function openFolder(id) {
    setSearch("");
    setFilter("all");

    if (id === null) {
      setSearchParams({});
      return;
    }

    const folder = items.find(
      (item) => item.id === id && item.type === "folder" && !item.deletedAt,
    );

    if (!folder) return;

    markAccessed(id);

    const path = folder.space === "shared" ? "/shared" : "/";

    navigate(`${path}?folder=${encodeURIComponent(id)}`);
  }

  function handleCreateFolder(name) {
    createFolder({
      name,
      parentId: currentFolderId,
      space: type,
    });

    setSearch("");
    setFilter("all");
  }

  function openUpload() {
    setUploadRequest((previous) => previous + 1);
  }

  function closeUpload() {
    setUploadRequest(0);
  }

  function handleUpload(files) {
    uploadFiles({
      files,
      parentId: currentFolderId,
      space: type,
    });

    setSearch("");
    setFilter("all");
  }

  function clearFilters() {
    setSearch("");
    setFilter("all");
  }

  function handleMenu(item, position) {
    setActionError("");
    setNotice("");

    setMenu({
      item,
      position,
    });
  }

  function handleAction(action, item) {
    try {
      setActionError("");
      setNotice("");

      switch (action) {
        case "open":
          openFolder(item.id);
          break;

        case "preview":
          openPreview(item);
          break;

        case "favorite":
          toggleFavorite(item.id);
          break;

        case "download":
          downloadItem(item.id);
          break;

        case "rename":
        case "move":
        case "info":
          setActionDialog({
            action,
            item,
          });
          break;

        case "trash":
        case "restore":
        case "permanent-delete":
          setTrashDialog({
            action,
            item,
          });
          break;

        default:
          break;
      }
    } catch (err) {
      setActionError(err.message);
    }
  }

  function handleTrashConfirm() {
    if (!trashDialog) return;

    const { action, item } = trashDialog;

    switch (action) {
      case "trash":
        moveToTrash(item.id);
        setNotice(`Đã chuyển "${item.name}" vào thùng rác.`);
        break;

      case "restore":
        restoreItem(item.id);
        setNotice(`Đã khôi phục "${item.name}".`);
        break;

      case "permanent-delete":
        permanentlyDeleteItem(item.id);
        setNotice(`Đã xóa vĩnh viễn "${item.name}".`);
        break;

      case "empty-trash":
        emptyTrash();
        setNotice("Đã làm trống thùng rác.");
        break;

      default:
        break;
    }
  }

  function getOriginalPath(item) {
    const names = [];
    const visited = new Set();

    let parent = items.find((entry) => entry.id === item.parentId);

    while (parent && !visited.has(parent.id)) {
      visited.add(parent.id);
      names.unshift(parent.name);

      parent = items.find((entry) => entry.id === parent.parentId);
    }

    const library =
      item.space === "shared" ? "Thư viện chung" : "Tài liệu của tôi";

    return [library, ...names].join(" / ");
  }

  const destination = [
    config.title,
    ...breadcrumbs.map((folder) => folder.name),
  ].join(" / ");

  return (
    <section
      className="
      w-full px-4 py-6
      sm:px-6 lg:px-8
    "
    >
      <div
        className="
        flex flex-wrap items-center
        justify-between gap-4
      "
      >
        <div>
          <h1
            className="
            text-[28px] font-semibold tracking-tight
          "
          >
            {config.title}
          </h1>

          <p
            className="
            mt-1 text-[15px]
            text-[var(--text-secondary)]
          "
          >
            {config.description}
          </p>
        </div>

        {canManage && (
          <button
            type="button"
            onClick={openUpload}
            className="btn btn-primary"
          >
            <Upload size={20} />
            Tải lên
          </button>
        )}

        {type === "trash" && trashCount > 0 && (
          <button
            type="button"
            onClick={() => {
              setNotice("");
              setTrashDialog({
                action: "empty-trash",
                item: null,
              });
            }}
            className="
      btn btn-secondary
      !text-[var(--danger)]
    "
          >
            <Trash2 size={19} />
            Làm trống thùng rác
          </button>
        )}
      </div>

      {canManage && (
        <nav
          aria-label="Đường dẫn thư mục"
          className="
            mt-5 flex flex-wrap items-center
            gap-2 text-[15px]
          "
        >
          <button
            type="button"
            onClick={() => openFolder(null)}
            className="font-medium hover:underline"
          >
            {config.title}
          </button>

          {breadcrumbs.map((folder) => (
            <div key={folder.id} className="flex items-center gap-2">
              <ChevronRight
                size={16}
                className="text-[var(--text-secondary)]"
              />

              <button
                type="button"
                onClick={() => openFolder(folder.id)}
                className="hover:underline"
              >
                {folder.name}
              </button>
            </div>
          ))}
        </nav>
      )}

      {type !== "settings" && (
        <DocumentToolbar
          canManage={canManage}
          onCreateFolder={() => setShowCreateFolder(true)}
          filter={filter}
          onFilterChange={setFilter}
          sortBy={sortBy}
          onSortChange={setSortBy}
          viewMode={viewMode}
          onViewChange={setViewMode}
          stats={stats}
        />
      )}

      {actionError && (
        <div
          role="alert"
          className="
            mt-4 flex items-center justify-between
            gap-3 rounded-lg
            border border-[var(--danger)]
            p-3 text-sm text-[var(--danger)]
          "
        >
          <span>{actionError}</span>

          <button
            type="button"
            onClick={() => setActionError("")}
            className="underline"
          >
            Đóng
          </button>
        </div>
      )}

      {type === "trash" && (
        <div
          className="
    mt-4 rounded-lg
    border border-[var(--border)]
    bg-[var(--surface)]
    px-4 py-3 text-sm
    text-[var(--text-secondary)]
  "
        >
          Tài liệu trong thùng rác vẫn chiếm dung lượng lưu trữ cho đến khi được
          xóa vĩnh viễn.
        </div>
      )}

      {notice && (
        <div
          role="status"
          className="
      mt-4 flex items-center
      justify-between gap-3
      rounded-lg border border-[var(--border)]
      bg-[var(--surface)]
      p-3 text-sm text-[var(--success)]
    "
        >
          <span>{notice}</span>

          <button
            type="button"
            onClick={() => setNotice("")}
            className="underline"
          >
            Đóng
          </button>
        </div>
      )}

      {search.trim() && (
        <div
          className="
          mt-4 flex flex-wrap items-center
          justify-between gap-2
          text-sm text-[var(--text-secondary)]
        "
        >
          <span>
            {visibleItems.length} kết quả cho &quot;{search}&quot;
          </span>

          <button
            type="button"
            onClick={clearFilters}
            className="font-medium underline"
          >
            Xóa tìm kiếm và bộ lọc
          </button>
        </div>
      )}

      {visibleItems.length > 0 ? (
        <div
          className={
            viewMode === "grid"
              ? `
              mt-5 grid grid-cols-1 gap-4
              sm:grid-cols-2 md:grid-cols-3
              xl:grid-cols-4 2xl:grid-cols-5
            `
              : `
              mt-5 overflow-hidden rounded-lg
              border border-[var(--border)]
              bg-[var(--surface)]
            `
          }
        >
          {viewMode === "list" && (
            <div className="pr-10">
              <DocumentListHeader sortBy={sortBy} onSortChange={setSortBy} />
            </div>
          )}

          {visibleItems.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              viewMode={viewMode}
              onOpen={openFolder}
              onPreview={openPreview}
              onMenu={handleMenu}
              originalPath={item.deletedAt ? getOriginalPath(item) : undefined}
            />
          ))}
        </div>
      ) : (
        <div
          className="
          mt-5 flex min-h-[280px]
          flex-col items-center justify-center
          rounded-xl border border-[var(--border)]
          bg-[var(--surface)]
          px-6 py-10 text-center
        "
        >
          <div
            className="
            flex h-16 w-16 items-center
            justify-center rounded-xl
            bg-[var(--surface-hover)]
          "
          >
            <EmptyIcon
              size={34}
              strokeWidth={1.5}
              className="text-[var(--text-secondary)]"
            />
          </div>

          <h2 className="mt-4 text-xl font-semibold">
            {hasFilter ? "Không tìm thấy tài liệu" : config.empty}
          </h2>

          <p
            className="
            mt-2 text-[15px]
            text-[var(--text-secondary)]
          "
          >
            {hasFilter
              ? "Thử thay đổi từ khóa hoặc bộ lọc."
              : canManage
                ? "Tải tài liệu lên hoặc tạo thư mục để bắt đầu."
                : config.description}
          </p>

          {hasFilter && (
            <button
              type="button"
              onClick={clearFilters}
              className="btn btn-secondary mt-5"
            >
              Xóa tìm kiếm và bộ lọc
            </button>
          )}
        </div>
      )}

      {showCreateFolder && (
        <CreateFolderDialog
          onClose={() => setShowCreateFolder(false)}
          onCreate={handleCreateFolder}
        />
      )}

      {canManage && uploadRequest > 0 && (
        <UploadDialog
          onClose={closeUpload}
          onUpload={handleUpload}
          destination={destination}
        />
      )}

      {menu && (
        <ItemMenu
          item={menu.item}
          position={menu.position}
          onAction={handleAction}
          onClose={() => setMenu(null)}
        />
      )}

      {actionDialog && (
        <ItemActionsDialog
          key={`${actionDialog.action}-${actionDialog.item.id}`}
          action={actionDialog.action}
          item={actionDialog.item}
          items={items}
          descendantIds={getDescendantIds(actionDialog.item.id)}
          onRename={renameItem}
          onMove={moveItem}
          onClose={() => setActionDialog(null)}
        />
      )}

      {previewItem && (
        <DocumentPreview
          key={previewItem.id}
          item={previewItem}
          onClose={() => setPreviewId(null)}
          onReady={() => markAccessed(previewItem.id)}
          onDownload={() => downloadItem(previewItem.id)}
        />
      )}

      {trashDialog && (
        <TrashConfirmDialog
          key={`${trashDialog.action}-${trashDialog.item?.id || "all"}`}
          action={trashDialog.action}
          item={trashDialog.item}
          trashCount={trashCount}
          onConfirm={handleTrashConfirm}
          onClose={() => setTrashDialog(null)}
        />
      )}
    </section>
  );
}
