import { FileWarning, LoaderCircle } from 'lucide-react'

export default function PreviewMessage({ loading = false, title, children }) {
  const Icon = loading ? LoaderCircle : FileWarning

  return (
    <div
      role={loading ? 'status' : 'alert'}
      className="mx-auto flex max-w-md flex-col items-center justify-center gap-3 px-5 py-10 text-center"
    >
      <Icon
        size={36}
        strokeWidth={1.6}
        className={loading ? 'animate-spin text-[var(--text-secondary)]' : 'text-[var(--text-secondary)]'}
      />
      <h3 className="text-lg font-medium">{title}</h3>
      {children && <p className="text-sm text-[var(--text-secondary)]">{children}</p>}
    </div>
  )
}
