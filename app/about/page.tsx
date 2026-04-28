export const metadata = {
  title: 'About — Daebong Kim',
}

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="grid grid-cols-[1fr_1fr] gap-16 items-start">
        <div
          className="w-full aspect-[3/4] rounded-sm bg-gray-100"
        />
        <div>
          <h1 className="text-xl font-medium tracking-wide mb-6">DAEBONG KIM</h1>
          <p className="text-sm text-gray-600 leading-7 mb-4">
            Editorial and commercial photographer based in Seoul, South Korea.
            Specializing in sports, culture, and lifestyle photography.
          </p>
          <p className="text-sm text-gray-600 leading-7 mb-8">
            서울에서 활동하는 에디토리얼 & 커머셜 포토그래퍼입니다.
            스포츠, 문화, 라이프스타일 촬영을 전문으로 합니다.
          </p>

          <div className="border-t border-gray-100 pt-6 space-y-2">
            {[
              ['Email', 'hello@daebongkim.com'],
              ['Instagram', '@daebongkim'],
              ['Based in', 'Seoul, South Korea'],
            ].map(([label, value]) => (
              <div key={label} className="flex gap-8 text-sm">
                <span className="text-xs tracking-widest text-gray-400 w-20 pt-0.5">{label}</span>
                <span className="text-gray-700">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
