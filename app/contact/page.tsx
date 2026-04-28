export const metadata = {
  title: 'Contact — Daebong Kim',
}

export default function ContactPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="max-w-md">
        <span className="text-xs tracking-widest text-gray-400 block mb-8">CONTACT</span>

        <p className="text-sm text-gray-600 leading-7 mb-8">
          촬영 의뢰, 협업 문의는 아래 이메일로 연락주세요.
          <br />
          <span className="text-gray-400">For commissions and collaborations, please reach out via email.</span>
        </p>

        <a
          href="mailto:hello@daebongkim.com"
          className="text-base font-medium underline underline-offset-4 decoration-1 hover:text-gray-500 transition-colors"
        >
          hello@daebongkim.com
        </a>

        <div className="mt-10 pt-8 border-t border-gray-100">
          <p className="text-xs tracking-widest text-gray-400 mb-4">SOCIAL</p>
          <div className="space-y-2 text-sm text-gray-600">
            <div>Instagram — <a href="https://instagram.com/daebongkim" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">@daebongkim</a></div>
          </div>
        </div>
      </div>
    </div>
  )
}
