
import { useState } from 'react'
import { MAX_FILE_SIZE } from '../utils/fileUtils'

export function useDocuments() {
  const [items, setItems] = useState([])

  function validateName(name, parentId, space, excludeId) {
    const cleanName = name.trim()

    if (!cleanName) {
      throw new Error('Vui lòng nhập tên.')
    }

    if (cleanName.length > 255) {
      throw new Error('Tên tối đa 255 ký tự.')
    }

    if (/[\\/:*?"<>|]/.test(cleanName)) {
      throw new Error('Tên chứa ký tự không hợp lệ.')
    }

    if (cleanName === '.' || cleanName === '..') {
      throw new Error('Tên không hợp lệ.')
    }

    const exists = items.some(
      (item) =>
        item.id !== excludeId &&
        item.parentId === parentId &&
        item.space === space &&
        !item.deletedAt &&
        item.name.toLowerCase() === cleanName.toLowerCase()
    )

    if (exists) {
      throw new Error('Tên này đã tồn tại trong thư mục.')
    }

    return cleanName
  }

  function getItem(id) {
    const item = items.find(
      (item) => item.id === id && !item.deletedAt
    )

    if (!item) {
      throw new Error('Không tìm thấy tài liệu.')
    }

    return item
  }

  function createFolder({
    name,
    parentId = null,
    space = 'documents',
  }) {
    const cleanName = validateName(
      name,
      parentId,
      space
    )

    if (cleanName.length > 100) {
      throw new Error('Tên thư mục tối đa 100 ký tự.')
    }

    const now = new Date().toISOString()

    const folder = {
      id: crypto.randomUUID(),
      name: cleanName,
      type: 'folder',
      parentId,
      space,
      size: 0,
      favorite: false,
      createdAt: now,
      updatedAt: now,
      accessedAt: null,
      deletedAt: null,
    }

    setItems((previous) => [...previous, folder])

    return folder
  }

  function uploadFiles({
    files,
    parentId = null,
    space = 'documents',
  }) {
    const names = new Set(
      items
        .filter(
          (item) =>
            item.parentId === parentId &&
            item.space === space &&
            !item.deletedAt
        )
        .map((item) => item.name.toLowerCase())
    )

    const now = new Date().toISOString()

    const newFiles = Array.from(files).map((file) => {
      if (file.size > MAX_FILE_SIZE) {
        throw new Error(
          `${file.name} vượt quá giới hạn 100 MB.`
        )
      }

      const name = file.name.toLowerCase()

      if (names.has(name)) {
        throw new Error(
          `Tên "${file.name}" đã tồn tại trong thư mục.`
        )
      }

      names.add(name)

      return {
        id: crypto.randomUUID(),
        name: file.name,
        type: 'file',
        mimeType: file.type,
        size: file.size,
        parentId,
        space,
        favorite: false,
        createdAt: now,
        updatedAt: now,
        accessedAt: null,
        deletedAt: null,
        file,
      }
    })

    setItems((previous) => [
      ...previous,
      ...newFiles,
    ])

    return newFiles
  }

  function renameItem(id, name) {
    const item = getItem(id)

    const cleanName = validateName(
      name,
      item.parentId,
      item.space,
      id
    )

    if (
      item.type === 'folder' &&
      cleanName.length > 100
    ) {
      throw new Error('Tên thư mục tối đa 100 ký tự.')
    }

    const now = new Date().toISOString()

    setItems((previous) =>
      previous.map((entry) =>
        entry.id === id
          ? {
              ...entry,
              name: cleanName,
              updatedAt: now,
            }
          : entry
      )
    )
  }

  function toggleFavorite(id) {
    getItem(id)

    setItems((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              favorite: !item.favorite,
            }
          : item
      )
    )
  }

  function getDescendantIds(id) {
    const result = new Set()
    const pending = [id]

    while (pending.length > 0) {
      const parentId = pending.pop()

      for (const item of items) {
        if (
          item.parentId === parentId &&
          !result.has(item.id) &&
          item.id !== id
        ) {
          result.add(item.id)
          pending.push(item.id)
        }
      }
    }

    return result
  }

  function moveItem(id, targetParentId = null) {
    const item = getItem(id)

    if (id === targetParentId) {
      throw new Error(
        'Không thể di chuyển thư mục vào chính nó.'
      )
    }

    if (targetParentId !== null) {
      const target = getItem(targetParentId)

      if (target.type !== 'folder') {
        throw new Error('Vị trí đích không hợp lệ.')
      }

      if (target.space !== item.space) {
        throw new Error(
          'Chưa hỗ trợ di chuyển giữa hai thư viện.'
        )
      }
    }

    if (
      item.type === 'folder' &&
      getDescendantIds(id).has(targetParentId)
    ) {
      throw new Error(
        'Không thể di chuyển vào thư mục con của chính nó.'
      )
    }

    if (item.parentId === targetParentId) {
      return
    }

    validateName(
      item.name,
      targetParentId,
      item.space,
      id
    )

    const now = new Date().toISOString()

    setItems((previous) =>
      previous.map((entry) =>
        entry.id === id
          ? {
              ...entry,
              parentId: targetParentId,
              updatedAt: now,
            }
          : entry
      )
    )
  }

  function markAccessed(id) {
    getItem(id)

    const now = new Date().toISOString()

    setItems((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              accessedAt: now,
            }
          : item
      )
    )
  }

  function downloadItem(id) {
    const item = getItem(id)

    if (item.type !== 'file' || !item.file) {
      throw new Error('Không thể tải tài liệu này.')
    }

    const url = URL.createObjectURL(item.file)
    const link = document.createElement('a')

    link.href = url
    link.download = item.name

    document.body.appendChild(link)
    link.click()
    link.remove()

    setTimeout(() => {
      URL.revokeObjectURL(url)
    }, 1000)

    markAccessed(id)
  }

  return {
    items,
    createFolder,
    uploadFiles,
    renameItem,
    toggleFavorite,
    moveItem,
    markAccessed,
    downloadItem,
    getDescendantIds,
  }
}
