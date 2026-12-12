# Attention

여성 현안 및 젠더 기반 범죄 관련 보도를 사건 단위로 장기 추적하는 공익 데이터 플랫폼입니다.

## 프로젝트 구조

```text
.
├── frontend/                         # Next.js App Router, TypeScript, Tailwind, shadcn/ui
│   ├── app/                           # 대시보드, 사건 목록, 사건 상세 라우트
│   ├── components/                    # 공통 UI 및 차트/타임라인 컴포넌트
│   └── lib/                           # Supabase 클라이언트와 프론트엔드 유틸리티
├── backend/                           # Python FastAPI 및 뉴스 데이터 파이프라인
│   ├── app/
│   │   ├── api/                       # API 라우트
│   │   ├── core/                      # 설정과 공통 기반 코드
│   │   ├── db/                        # DB 연결 및 저장소 계층
│   │   ├── models/                    # 데이터 모델
│   │   └── services/                  # 수집, 클러스터링, 추출 서비스
│   ├── workers/                       # RSS 수집 및 예약 작업
│   └── tests/
├── supabase/
│   └── migrations/                    # PostgreSQL 스키마 마이그레이션
└── README.md
```

현재 구현 범위는 Step 1입니다. `frontend/`와 `backend/`는 다음 단계에서 구현할 위치를 나타내며, 현재 코드가 들어 있지는 않습니다.

## 데이터베이스 스키마

Supabase SQL Editor 또는 Supabase CLI 마이그레이션으로 다음 SQL을 적용합니다.

- [초기 스키마 마이그레이션](./supabase/migrations/20261212125331_initial_schema.sql)
- `events`: 사건 대표 정보, 진행 단계, 지역, 선택적 임베딩
- `articles`: 화면에 표시 가능한 기사 제목·언론사·날짜·URL·요약·추출 단계
- `article_contents`: 분석용 기사 원문 보관. 프론트엔드 `anon`/`authenticated` 역할에는 권한과 RLS 읽기 정책을 부여하지 않습니다.
- `legislation_links`: 사건과 연관된 법안·제도 개선 현황

`events.embedding`은 현재 널 허용 `vector(1536)`으로 정의했습니다. 임베딩 모델을 확정하지 않은 상태에서의 초기 호환 기본값이며, 다른 차원의 모델을 선택하면 AI 연동 전에 차원을 조정해야 합니다.

브라우저 클라이언트는 공개 메타데이터 테이블만 읽을 수 있습니다. 데이터 수집·변경 및 원문 보관은 백엔드의 비공개 Supabase 서비스 자격 증명으로 수행하고, 서비스 역할 키는 프론트엔드에 절대 노출하지 않습니다. 원문 전문을 API 응답이나 화면에 포함하지 말고, 화면에는 제목·언론사·발행일·원문 링크·비식별 요약과 필요한 메타데이터만 제공합니다.

새 후속 기사를 사건에 연결할 때 백엔드는 해당 사건의 `last_updated_at`과 `current_stage`도 함께 갱신해야 합니다.
