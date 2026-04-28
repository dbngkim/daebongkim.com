export default function Footer() {
  return (
    <footer className="border-t border-gray-200 px-6 py-8 mt-20">
      <div className="max-w-6xl mx-auto flex items-center justify-between text-xs text-gray-400 tracking-widest">
        <span>© {new Date().getFullYear()} DAEBONG KIM</span>
        <span>Editorial Photographer</span>
      </div>
    </footer>
  )
}
