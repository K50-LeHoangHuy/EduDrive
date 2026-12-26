
export const MAX_FILE_SIZE = 100 * 1024 * 1024

export function formatFileSize(bytes) {
  if (bytes === 0) return '0 B'

  const units = ['B', 'KB', 'MB', 'GB']
  const index = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1
  )

  const size = bytes / Math.pow(1024, index)

  return `${Number(size.toFixed(2))} ${units[index]}`
}

export function getFileExtension(name) {
  const index = name.lastIndexOf('.')

  return index > 0
    ? name.slice(index + 1).toLowerCase()
    : ''
}

export function getFileCategory(name) {
  const extension = getFileExtension(name)

  if (extension === 'pdf') return 'pdf'

  if (['doc', 'docx'].includes(extension)) {
    return 'word'
  }

  if (['xls', 'xlsx', 'csv'].includes(extension)) {
    return 'excel'
  }

  if (['ppt', 'pptx'].includes(extension)) {
    return 'powerpoint'
  }

  if (
    ['jpg', 'jpeg', 'png', 'webp', 'gif', 'bmp']
      .includes(extension)
  ) {
    return 'image'
  }

  if (['zip', 'rar', '7z'].includes(extension)) {
    return 'archive'
  }

  if (['txt', 'md'].includes(extension)) {
    return 'text'
  }

  return 'other'
}
