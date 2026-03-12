export function ReportsPage() {
  return (
    <section className="px-5 pb-12 pt-4 md:px-8">
      <div className="grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="rounded-[2rem] bg-white p-6 shadow-[0_28px_60px_-40px_rgba(35,58,90,0.55)]">
          <span className="inline-flex rounded-full bg-cassy-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cassy-primary">
            Reports
          </span>
          <h1 className="mt-4 text-[2rem] font-semibold tracking-[-0.05em] text-cassy-ink">
            Spending overview
          </h1>
          <p className="mt-2 text-sm leading-6 text-cassy-muted">
            Ringkasan ini disiapkan untuk screen report mobile berikutnya. Saat ini saya buat visual placeholder yang masih satu gaya dengan referensi.
          </p>
        </div>

        <div className="grid gap-4">
          {[
            ['Budget health', '86%', 'Semua kategori masih aman minggu ini.'],
            ['Biggest spending', 'Food', 'Naik 14% dibanding minggu lalu.'],
            ['Savings target', '62%', 'Masih on track menuju target bulan ini.'],
          ].map(([label, value, note]) => (
            <div
              key={label}
              className="rounded-[1.8rem] border border-cassy-line bg-white/90 p-5 shadow-[0_20px_40px_-32px_rgba(35,58,90,0.45)]"
            >
              <p className="text-sm text-cassy-muted">{label}</p>
              <p className="mt-2 text-3xl font-semibold tracking-[-0.05em] text-cassy-ink">{value}</p>
              <p className="mt-3 text-sm leading-6 text-cassy-muted">{note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
