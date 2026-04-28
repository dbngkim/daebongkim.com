import Link from 'next/link'
import { prints } from '@/lib/data'

export const metadata = {
  title: 'Shop — Daebong Kim',
}

export default function ShopPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex items-baseline justify-between mb-3">
        <span className="text-xs tracking-widest text-gray-400">FINE ART PRINTS</span>
      </div>
      <p className="text-sm text-gray-500 mb-10 max-w-lg leading-relaxed">
        모든 프린트는 고품질 무광 아트지에 인화됩니다. Printful을 통해 주문 즉시 자동 인화·배송됩니다.
        <br />
        <span className="text-gray-400 text-xs">All prints are produced on high-quality matte art paper and shipped via Printful.</span>
      </p>

      <div className="grid grid-cols-3 gap-8">
        {prints.map((print) => (
          <div key={print.id} className="group">
            <div
              className="w-full aspect-square mb-4 rounded-sm"
              style={{ backgroundColor: print.color }}
            />
            <p className="text-xs tracking-widest text-gray-400 mb-1">{print.size}</p>
            <h3 className="text-sm font-medium mb-0.5">{print.name}</h3>
            <p className="text-xs text-gray-400 mb-3">{print.material}</p>
            <div className="flex items-center justify-between">
              <span className="text-base font-medium">₩{print.price.toLocaleString()}</span>
              <button className="text-xs tracking-widest border border-black px-4 py-1.5 hover:bg-black hover:text-white transition-colors">
                장바구니
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-14 p-5 bg-gray-50 rounded text-sm text-gray-500 leading-relaxed">
        <span className="text-xs tracking-widest text-gray-400 block mb-2">PRINTFUL 자동 배송</span>
        주문이 들어오면 Printful이 자동으로 인화·포장·배송합니다. 재고 걱정 없이 사진 촬영에만 집중하세요.
        국내 배송은 약 5~7일 소요됩니다.
      </div>
    </div>
  )
}
