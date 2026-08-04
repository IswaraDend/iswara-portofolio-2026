import { profile } from '../content'

export default function Footer() {
  return (
    <footer className="px-6 py-8 border-t border-line">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="barcode w-28" aria-hidden />
            <span className="text-xs text-ink/50">6.2088°S · 106.8456°E</span>
          </div>
          <span className="text-xs text-ink/50">© {new Date().getFullYear()} {profile.name}</span>
          <span className="text-xs text-ink/50">built with react · typescript · tailwindcss</span>
        </div>
      </div>
    </footer>
  )
}
