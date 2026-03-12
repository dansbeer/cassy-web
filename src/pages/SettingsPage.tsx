type SettingsPageProps = {
  onSignOut: () => void
}

const settingItems = [
  'Account & profile',
  'Notification reminders',
  'Biometric login',
  'Connected devices',
]

export function SettingsPage({ onSignOut }: SettingsPageProps) {
  return (
    <section className="px-5 pb-12 pt-4 md:px-8">
      <div className="grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="rounded-[2rem] bg-gradient-to-br from-cassy-primary-dark via-cassy-primary to-cassy-accent p-6 text-white shadow-[0_30px_80px_-42px_rgba(10,116,108,0.7)]">
          <p className="text-sm font-medium text-white/70">Settings</p>
          <h1 className="mt-3 text-[2rem] font-semibold tracking-[-0.05em]">Personalize Cassy</h1>
          <p className="mt-3 max-w-[15rem] text-sm leading-6 text-white/75">
            Atur preferensi akun, notifikasi, dan sinkronisasi session dari satu screen mobile.
          </p>
        </div>

        <div className="space-y-4">
          {settingItems.map((item) => (
            <button
              key={item}
              type="button"
              className="flex w-full items-center justify-between rounded-[1.6rem] border border-cassy-line bg-white px-5 py-4 text-left shadow-[0_18px_38px_-30px_rgba(35,58,90,0.35)]"
            >
              <span className="font-medium text-cassy-ink">{item}</span>
              <span className="text-lg text-cassy-muted">{'>'}</span>
            </button>
          ))}

          <button
            type="button"
            onClick={onSignOut}
            className="mt-4 flex h-14 w-full items-center justify-center rounded-2xl bg-[#fbe8e8] text-sm font-semibold text-[#b14444]"
          >
            Sign out
          </button>
        </div>
      </div>
    </section>
  )
}
