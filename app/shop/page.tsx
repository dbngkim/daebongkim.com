import Link from 'next/link'
import { prints } from '@/lib/data'

export const metadata = { title: 'Shop — Daebong Kim' }

export default function ShopPage() {
  return (
    <div className="bg-base text-ink min-h-screen">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <p className="text-xs tracking-widest text-muted mb-2 uppercase">Fine Art Prints</p>
        <p className="text-sm text-muted mb-10 max-w-lg leading-relaxed">
          고품질 무광 아트지 인화. Printful을 통해 자동 배송됩니다.
        </p>

        <div className="grid grid-cols-3 gap-8">
          {prints.map((print) => (
            <div key={print.id} className="group">
              <div
                className="w-full aspect-square mb-4"
                style={{ backgroundColor: print.color }}
              />
              <p className="text-xs text-dim tracking-widest mb-1 uppercase">{print.size}</p>
              <h3 className="font-display text-lg font-light mb-0.5">{print.name}</h3>
              <p className="text-xs text-muted mb-4">{print.material}</p>
              <div className="flex items-center justify-between">
                <span className="font-display text-xl font-light">₩{print.price.toLocaleString()}</span>
                <button className="text-xs tracking-widest border border-muted px-5 py-2 text-muted hover:border-ink hover:text-ink transition-colors uppercase">
                  장바구니
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 p-6 border border-border text-sm text-muted leading-relaxed">
          <span className="text-xs tracking-widest text-dim block mb-2 uppercase">Printful 자동 배송</span>
          주문 즉시 인화·포장·배송. 재고 관리 없이 사진에만 집중하세요. 국내 배송 5~7일 소요.
        </div>
      </div>
    </div>
  )
}
