import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  Clock3,
  Gavel,
  LayoutDashboard,
  MapPin,
  Newspaper,
  ShieldAlert,
  Sparkles,
} from "lucide-react";

const metrics = [
  {
    label: "추적 중인 사건",
    value: "1,284",
    detail: "전월 대비 8.2%",
    direction: "up",
    icon: ShieldAlert,
    tone: "blue",
  },
  {
    label: "최근 30일 신규",
    value: "86",
    detail: "지난달보다 12건",
    direction: "up",
    icon: Activity,
    tone: "coral",
  },
  {
    label: "판결 완료",
    value: "642",
    detail: "전체의 50.0%",
    direction: "flat",
    icon: Gavel,
    tone: "violet",
  },
  {
    label: "장기 미해결",
    value: "37",
    detail: "180일 이상 미보도",
    direction: "down",
    icon: Clock3,
    tone: "amber",
  },
] as const;

const categories = [
  { label: "교제폭력", count: "328", share: 26, color: "#4f6bed" },
  { label: "스토킹", count: "264", share: 21, color: "#21a6a1" },
  { label: "디지털 성범죄", count: "211", share: 16, color: "#8b70e8" },
  { label: "성폭력", count: "187", share: 15, color: "#ff786e" },
  { label: "기타 여성 현안", count: "294", share: 22, color: "#cbd5e1" },
];

const regions = [
  { name: "서울", count: 284 },
  { name: "경기", count: 221 },
  { name: "부산", count: 126 },
];

const stalledCases = [
  {
    title: "수도권 교제폭력 사건",
    category: "교제폭력",
    stage: "수사 진행",
    days: "213일",
  },
  {
    title: "온라인 불법촬영물 유포 사건",
    category: "디지털 성범죄",
    stage: "추가 보도 없음",
    days: "187일",
  },
  {
    title: "직장 내 성차별 집단 진정",
    category: "여성 노동",
    stage: "제도 개선 대기",
    days: "184일",
  },
];

const updates = [
  {
    time: "오늘 09:41",
    outlet: "한빛일보",
    title: "스토킹 사건 항소심 선고… 접근금지 조치 실효성 쟁점",
    category: "스토킹",
    stage: "항소심",
    tone: "teal",
  },
  {
    time: "오늘 08:15",
    outlet: "시민뉴스",
    title: "디지털 성범죄 피해자 지원 제도 개선안, 상임위 논의",
    category: "디지털 성범죄",
    stage: "제도 개선",
    tone: "violet",
  },
  {
    time: "어제 17:26",
    outlet: "오늘의신문",
    title: "교제폭력 사건 검찰 송치… 수사 경과 추가 확인",
    category: "교제폭력",
    stage: "송치",
    tone: "coral",
  },
];

function TrendChart() {
  return (
    <svg
      className="trend-chart"
      viewBox="0 0 760 250"
      role="img"
      aria-labelledby="trend-title trend-description"
      preserveAspectRatio="none"
    >
      <title id="trend-title">월별 보도 추이</title>
      <desc id="trend-description">
        최근 12개월 동안 추적 사건에 연결된 보도 건수의 변화
      </desc>
      <defs>
        <linearGradient id="trend-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#4f6bed" stopOpacity=".14" />
          <stop offset="100%" stopColor="#4f6bed" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[24, 72, 120, 168, 216].map((y, index) => (
        <g key={y}>
          <line x1="44" x2="748" y1={y} y2={y} className="chart-grid" />
          <text x="0" y={y + 4} className="chart-y-label">
            {[80, 60, 40, 20, 0][index]}
          </text>
        </g>
      ))}
      <path
        d="M44 150 C92 141 104 126 145 132 S204 154 244 124 S302 108 344 118 S402 92 444 103 S502 129 544 84 S603 97 644 66 S708 79 748 39 L748 216 L44 216 Z"
        fill="url(#trend-fill)"
      />
      <path
        d="M44 150 C92 141 104 126 145 132 S204 154 244 124 S302 108 344 118 S402 92 444 103 S502 129 544 84 S603 97 644 66 S708 79 748 39"
        className="chart-line chart-line-primary"
      />
      <path
        d="M44 178 C90 170 105 182 145 168 S204 175 244 164 S302 178 344 156 S402 171 444 149 S502 162 544 141 S603 156 644 130 S706 145 748 116"
        className="chart-line chart-line-secondary"
      />
      <circle cx="748" cy="39" r="5" className="chart-point chart-point-primary" />
      <circle cx="748" cy="116" r="5" className="chart-point chart-point-secondary" />
      {["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"].map(
        (month, index) => (
          <text
            key={month}
            x={44 + index * 64}
            y="242"
            className="chart-x-label"
            textAnchor="middle"
          >
            {month}
          </text>
        ),
      )}
    </svg>
  );
}

export default function Home() {
  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <a className="brand" href="#overview" aria-label="Attention 홈">
          <span className="brand-mark">
            <Sparkles size={18} />
          </span>
          <span className="brand-copy">
            <strong>attention</strong>
            <small>사건 추적 대시보드</small>
          </span>
        </a>

        <nav className="side-nav" aria-label="주요 메뉴">
          <a className="nav-link active" href="#overview" aria-current="page">
            <LayoutDashboard size={18} />
            <span>대시보드</span>
          </a>
          <a className="nav-link" href="#issues">
            <ShieldAlert size={18} />
            <span>사건 현황</span>
            <span className="nav-count">128</span>
          </a>
          <a className="nav-link" href="#updates">
            <Newspaper size={18} />
            <span>최근 보도</span>
          </a>
        </nav>

        <div className="sidebar-bottom">
          <span className="status-orb" />
          <span>목업 데이터</span>
        </div>
      </aside>

      <main className="main-content" id="overview">
        <header className="topbar">
          <span className="breadcrumb">대시보드</span>
          <span className="topbar-date">2026년 12월 12일</span>
        </header>

        <div className="dashboard-content">
          <section className="page-intro">
            <div>
              <h1>사건의 흐름을 한눈에.</h1>
              <p>흩어진 보도를 연결해 중요한 후속을 놓치지 않도록 기록합니다.</p>
            </div>
            <div className="intro-actions">
              <span className="demo-label">
                <i />
                목업 데이터
              </span>
              <button className="period-button" type="button">
                <CalendarDays size={16} />
                최근 30일
                <ChevronDown size={15} />
              </button>
            </div>
          </section>

          <section className="metrics-grid" aria-label="핵심 지표">
            {metrics.map((metric) => {
              const Icon = metric.icon;
              const TrendIcon =
                metric.direction === "down" ? ArrowDownRight : ArrowUpRight;

              return (
                <article className="metric-card" key={metric.label}>
                  <div className="metric-heading">
                    <span className={`metric-icon ${metric.tone}`}>
                      <Icon size={18} strokeWidth={1.9} />
                    </span>
                    <span className="metric-label">{metric.label}</span>
                  </div>
                  <div className="metric-value">{metric.value}</div>
                  <div className={`metric-detail ${metric.direction}`}>
                    {metric.direction !== "flat" && <TrendIcon size={14} />}
                    {metric.detail}
                  </div>
                </article>
              );
            })}
          </section>

          <section className="analytics-grid" id="insights">
            <article className="panel trend-panel">
              <div className="panel-heading">
                <div>
                  <h2>보도 추이</h2>
                  <p>최근 12개월 · 총 1,842건</p>
                </div>
                <span className="chart-period">2026년</span>
              </div>
              <div className="chart-legend">
                <span>
                  <i className="legend-dot primary" />
                  전체 보도
                </span>
                <span>
                  <i className="legend-dot secondary" />
                  후속 보도
                </span>
              </div>
              <TrendChart />
            </article>

            <article className="panel category-panel">
              <div className="panel-heading">
                <div>
                  <h2>유형별 사건</h2>
                  <p>전체 1,284건</p>
                </div>
              </div>
              <div className="category-content">
                <div
                  className="donut-chart"
                  role="img"
                  aria-label="유형별 사건 분포"
                  style={{
                    background:
                      "conic-gradient(#4f6bed 0% 26%, #21a6a1 26% 47%, #8b70e8 47% 63%, #ff786e 63% 78%, #cbd5e1 78% 100%)",
                  }}
                >
                  <div className="donut-hole">
                    <strong>1,284</strong>
                    <span>사건</span>
                  </div>
                </div>
                <ul className="category-list">
                  {categories.map((category) => (
                    <li key={category.label}>
                      <span className="category-name">
                        <i style={{ backgroundColor: category.color }} />
                        {category.label}
                      </span>
                      <strong>{category.share}%</strong>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="region-summary">
                <MapPin size={14} />
                <span>주요 지역</span>
                {regions.map((region) => (
                  <span className="region-chip" key={region.name}>
                    {region.name} <strong>{region.count}</strong>
                  </span>
                ))}
              </div>
            </article>
          </section>

          <section className="lower-grid">
            <article className="panel attention-panel" id="issues">
              <div className="panel-heading">
                <div>
                  <h2>후속 확인이 필요한 사건</h2>
                  <p>마지막 보도 후 6개월 이상</p>
                </div>
                <span className="attention-count">37건</span>
              </div>
              <div className="case-list">
                {stalledCases.map((item) => (
                  <a className="case-row" href="#updates" key={item.title}>
                    <span className="case-status" />
                    <span className="case-copy">
                      <strong>{item.title}</strong>
                      <small>
                        {item.category}
                        <i />
                        {item.stage}
                      </small>
                    </span>
                    <span className="case-age">{item.days}</span>
                    <ArrowRight className="case-arrow" size={16} />
                  </a>
                ))}
              </div>
              <a className="panel-link" href="#updates">
                미해결 사건 더 보기
                <ArrowRight size={15} />
              </a>
            </article>

            <article className="panel updates-panel" id="updates">
              <div className="panel-heading">
                <div>
                  <h2>최근 업데이트</h2>
                  <p>타임라인에 추가된 보도</p>
                </div>
                <a className="panel-link compact" href="#updates">
                  전체 보기
                  <ArrowRight size={14} />
                </a>
              </div>
              <div className="updates-list">
                {updates.map((update) => (
                  <a className="update-row" href="#updates" key={update.title}>
                    <span className={`update-marker ${update.tone}`} />
                    <span className="update-copy">
                      <strong>{update.title}</strong>
                      <small>
                        {update.outlet}
                        <i />
                        {update.category}
                      </small>
                    </span>
                    <span className="update-meta">
                      <span className={`stage-pill ${update.tone}`}>
                        {update.stage}
                      </span>
                      <time>{update.time}</time>
                    </span>
                  </a>
                ))}
              </div>
            </article>
          </section>

          <footer className="dashboard-footer">
            화면의 사건과 수치는 실제 보도와 무관한 목업 데이터입니다.
          </footer>
        </div>
      </main>
    </div>
  );
}
