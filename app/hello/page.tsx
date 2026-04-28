import Image from 'next/image'

export const metadata = {
  title: 'Hello — Daebong Kim',
}

const experience = [
  {
    role: 'Commercial & Sports Photographer',
    roleKo: '커머셜 & 스포츠 포토그래퍼',
    company: 'Freelance',
    companyKo: '프리랜서',
    period: '2014 — Present',
    desc: 'Extensive collaboration with clients across diverse industries for branding, PR, and marketing across social, print, and video. Sports photography spanning cycling, golf, baseball, and skiing across 15+ countries.',
    descKo: '브랜딩, PR, 마케팅 목적의 소셜·인쇄·영상 콘텐츠 제작. 사이클링, 골프, 야구, 스키 등 15개국 이상에서의 스포츠 현장 취재.',
    clients: [
      'Nike, Under Armour, Oakley, Volvik, Specialized, Giant Bike',
      'CJ Cup (PGA) — Official Photographer',
      'WeMix Championship (KLPGA) — Official Photographer',
      'RedBull — Original Content Creator & Event Photographer',
      'Contributing Photographer, EUROSPORTS',
      'Registered Journalist, AIJC',
      'Chief Media Staff, Tour de Korea (KSPO)',
      'Glad Hotel, Antenna Music, WWF, Alpha Camera',
      'Leica Korea — Ambassador',
      'Airbnb — Plus Photographer',
    ],
  },
  {
    role: 'Magazine Director',
    roleKo: '매거진 디렉터',
    company: 'VELO PAPER',
    companyKo: '벨로페이퍼',
    period: 'Oct. 2014 — Jun. 2018',
    desc: 'Founding member and director of VELO PAPER, a professional cycling magazine. Oversaw 40+ issues, content planning, creative production, team management, and advertising account acquisition.',
    descKo: '프로 사이클링 매거진 벨로페이퍼의 창간 멤버 및 디렉터. 40여 호 발행, 콘텐츠 기획·제작·팀 관리·광고 영업 총괄.',
    clients: [],
  },
  {
    role: 'Magazine Photographer',
    roleKo: '매거진 포토그래퍼',
    company: 'BAQUI, Outdoor Magazine',
    companyKo: '바퀴, 아웃도어 매거진',
    period: 'Mar. 2014 — Aug. 2014',
    desc: 'Editorial photography covering outdoor lifestyle — surfing, climbing, running, skateboarding. Print supervision and social media management.',
    descKo: '서핑, 클라이밍, 러닝, 스케이트보딩 등 아웃도어 라이프스타일 에디토리얼 촬영. 인쇄 감수 및 SNS 채널 관리.',
    clients: [],
  },
  {
    role: 'Marketer',
    roleKo: '마케터',
    company: 'CELLO (Samchuly Bicycle)',
    companyKo: '첼로 (삼천리 자전거)',
    period: 'Dec. 2011 — Feb. 2014',
    desc: 'Strategy development, ad campaign planning, media planning, promotional event execution, sponsorship management, and brand asset management for imported cycle brands.',
    descKo: '수입 자전거 브랜드의 전략 수립, 광고 캠페인 기획, 미디어 플래닝, 프로모션 이벤트 실행, 스폰서십 관리 및 브랜드 에셋 관리.',
    clients: [],
  },
  {
    role: 'Marketing & Sales Assistant',
    roleKo: '마케팅 & 영업 어시스턴트',
    company: 'EXO Bicycle',
    companyKo: 'EXO 바이시클',
    period: 'Jul. 2010 — Oct. 2011',
    desc: 'Product promotional photography and website maintenance.',
    descKo: '제품 홍보 촬영 및 홈페이지 유지 관리.',
    clients: [],
  },
  {
    role: 'Assistant Director',
    roleKo: '조감독',
    company: 'MILIGRAM Films',
    companyKo: '밀리그램 필름',
    period: 'Nov. 2008 — Nov. 2009',
    desc: 'TV commercial and advertising video production. Concept planning, location scouting, staffing, and production team management.',
    descKo: 'TV 광고 및 영상 제작. 컨셉 기획, 로케이션 헌팅, 스태핑, 제작팀 관리.',
    clients: [
      'Hyundai Motors — Santafe TV CF',
      'Hyundai Card, Hyundai Capital — Series of TV CF',
      'Samsung Fn, Maxim KANU, Kumho Tire, Kiwoom Finance',
    ],
  },
]

const skills = [
  { label: 'Photography', ko: '사진' },
  { label: 'Content Marketing', ko: '콘텐츠 마케팅' },
  { label: 'Social Media', ko: '소셜 미디어' },
  { label: 'Lightroom / Capture One', ko: '라이트룸 / 캡처원' },
  { label: 'Photoshop', ko: '포토샵' },
  { label: 'Premiere / DaVinci Resolve', ko: '프리미어 / 다빈치 리졸브' },
  { label: 'Keynote / PowerPoint', ko: '키노트 / 파워포인트' },
]

export default function HelloPage() {
  return (
    <div className="bg-base text-ink min-h-screen">

      {/* Hero Photo — full width 16:9 */}
      <div className="relative w-full aspect-video overflow-hidden">
        <Image
          src="/image/about-hero.jpg"
          alt="Daebong Kim"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute bottom-10 left-10">
          <p className="text-xs tracking-widest text-ink/60 mb-3 uppercase">Hello</p>
          <h1 className="font-display text-6xl font-bold text-ink leading-none">
            Daebong Kim
          </h1>
          <p className="text-sm text-ink/60 mt-3 tracking-widest uppercase">
            Editorial &amp; Commercial Photographer
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-8 py-14">

        {/* Intro */}
        <div className="border-b border-border pb-12 mb-12">
          <div className="grid grid-cols-2 gap-10">
            <p className="text-sm text-muted leading-8">
              A strong visual communicator with 10+ years of experience in photography and film making.
              A creative marketer always on the lookout for efficient and effective ways to engage with consumers.
              A project manager thriving in fast-paced environments — and, of course, a die-hard sports fan
              passionate about capturing the human stories in action.
            </p>
            <p className="text-sm text-muted leading-8">
              사진과 영상 분야에서 10년 이상의 경험을 가진 비주얼 커뮤니케이터.
              소비자와 효율적이고 효과적으로 소통하는 방법을 끊임없이 탐구하는 크리에이티브 마케터.
              빠르게 변화하는 환경에서 팀을 이끄는 프로젝트 매니저이자,
              현장의 인간적인 이야기를 담는 스포츠 팬.
            </p>
          </div>

          <div className="flex gap-6 mt-8 text-xs text-muted">
            <span>daebong@me.com</span>
            <span>@workdayblack</span>
            <span>Seoul, South Korea</span>
          </div>
        </div>

        {/* Experience */}
        <section className="mb-14">
          <p className="text-xs tracking-widest text-muted mb-8 uppercase">Work Experience / 경력</p>
          <div className="space-y-10">
            {experience.map((exp, i) => (
              <div key={i} className="grid grid-cols-[200px_1fr] gap-8 pb-10 border-b border-border last:border-0">
                <div>
                  <p className="text-xs text-dim tracking-widest mb-1">{exp.period}</p>
                  <p className="text-sm font-semibold text-ink mb-0.5">{exp.company}</p>
                  <p className="text-xs text-muted">{exp.companyKo}</p>
                </div>
                <div>
                  <p className="font-display text-lg font-semibold mb-0.5">{exp.role}</p>
                  <p className="text-xs text-muted mb-4">{exp.roleKo}</p>
                  <p className="text-sm text-muted leading-7 mb-2">{exp.desc}</p>
                  <p className="text-sm text-dim leading-7 mb-4">{exp.descKo}</p>
                  {exp.clients.length > 0 && (
                    <ul className="space-y-1">
                      {exp.clients.map((c) => (
                        <li key={c} className="text-xs text-dim flex gap-2">
                          <span className="text-border">—</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mb-14 pb-14 border-b border-border">
          <p className="text-xs tracking-widest text-muted mb-8 uppercase">Education / 학력</p>
          <div className="grid grid-cols-[200px_1fr] gap-8">
            <div>
              <p className="text-xs text-dim tracking-widest">2004 — 2008</p>
            </div>
            <div>
              <p className="font-display text-lg font-semibold mb-1">Film &amp; Video, Hongik University</p>
              <p className="text-xs text-muted mb-1">영상학과, 홍익대학교</p>
              <p className="text-xs text-dim">Bachelor's Degree in Arts</p>
            </div>
          </div>
        </section>

        {/* Endorsements */}
        <section className="mb-14 pb-14 border-b border-border">
          <p className="text-xs tracking-widest text-muted mb-8 uppercase">Endorsements / 파트너십</p>
          <div className="grid grid-cols-2 gap-3">
            {[
              ['Leica Korea', 'Ambassador / 앰배서더'],
              ['Airbnb', 'Plus Photographer / 플러스 포토그래퍼'],
              ['Eurosports', 'Contributing Photographer / 기고 포토그래퍼'],
              ['AIJC', 'Registered Journalist / 등록 저널리스트'],
            ].map(([name, role]) => (
              <div key={name} className="border border-border p-4">
                <p className="text-sm font-semibold text-ink mb-0.5">{name}</p>
                <p className="text-xs text-muted">{role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section>
          <p className="text-xs tracking-widest text-muted mb-8 uppercase">Skills / 스킬</p>
          <div className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <span key={s.label} className="border border-border px-4 py-2 text-xs text-muted">
                {s.label} <span className="text-dim">/ {s.ko}</span>
              </span>
            ))}
          </div>
          <p className="text-xs text-dim mt-6">
            Languages: Fluent Korean, Working-level English / 한국어 원어민, 영어 비즈니스 레벨
          </p>
        </section>

      </div>
    </div>
  )
}
