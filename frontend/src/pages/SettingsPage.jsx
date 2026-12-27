import { Moon, Sun, Monitor } from 'lucide-react'
import { useOutletContext } from 'react-router-dom'

const modes = [
  { value: 'light', label: 'Sáng', icon: Sun, description: 'Luôn sử dụng giao diện sáng.' },
  { value: 'dark', label: 'Tối', icon: Moon, description: 'Luôn sử dụng giao diện tối.' },
  { value: 'system', label: 'Theo hệ thống', icon: Monitor, description: 'Tự động theo thiết bị của bạn.' },
]

export default function SettingsPage() {
  const { theme, themeMode, setThemeMode } = useOutletContext()

  return (
    <section className="w-full px-4 py-6 sm:px-6 lg:px-8">
      <h1 className="text-[28px] font-semibold tracking-tight">Cài đặt</h1>
      <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
        Tùy chỉnh trải nghiệm EduDrive.
      </p>

      <div className="mt-5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6">
        <h2 className="text-xl font-semibold">Cài đặt hệ thống</h2>

        <fieldset className="mt-5 min-w-0">
          <legend className="text-base font-semibold">Giao diện</legend>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            Chọn chế độ hiển thị phù hợp với bạn.
          </p>

          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {modes.map(({ value, label, icon: Icon, description }) => (
              <label
                key={value}
                className={`flex min-w-0 cursor-pointer flex-col gap-3 rounded-lg border p-4 transition-colors
                  ${themeMode === value
                    ? 'border-slate-500 bg-[var(--surface-active)]'
                    : 'border-[var(--border)] hover:bg-[var(--surface-hover)]'}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
                  <input
                    type="radio"
                    name="theme"
                    value={value}
                    aria-label={label}
                    checked={themeMode === value}
                    onChange={() => setThemeMode(value)}
                    className="h-5 w-5 shrink-0 accent-slate-500"
                  />
                </div>
                <div>
                  <span className="text-base font-medium">{label}</span>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">{description}</p>
                </div>
              </label>
            ))}
          </div>
        </fieldset>

        <p role="status" className="mt-4 text-sm text-[var(--text-secondary)]">
          Đang hiển thị: {theme === 'dark' ? 'Tối' : 'Sáng'}
        </p>
      </div>
    </section>
  )
}
