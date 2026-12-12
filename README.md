# Attention

여성 현안 및 젠더 기반 범죄 관련 보도를 사건 단위로 장기 추적하는 공익 데이터 플랫폼입니다.

## 프로젝트 구조

```text
.
├── frontend/                         # Next.js App Router, TypeScript, Tailwind
│   └── src/
│       ├── app/                       # 앱 라우트와 레이아웃
│       └── lib/supabase/              # 브라우저용 Supabase 클라이언트
├── backend/                           # Python FastAPI 기본 API
│   ├── app/
│   │   ├── core/                      # 환경 설정
│   │   ├── db/                        # Supabase 클라이언트 생성
│   │   └── main.py                    # API 앱 및 헬스체크
│   ├── .env.example
│   └── requirements.txt
├── supabase/
│   ├── config.jsonc                  # Supabase CLI 로컬 설정
│   └── migrations/                    # PostgreSQL 스키마 마이그레이션
└── README.md
```

현재 구현 범위는 초기 환경 설정입니다. 뉴스 수집과 LLM 처리는 아직 구현하지 않았습니다.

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

## 로컬 개발 환경

필요한 도구: Node.js 20.9 이상, npm, Python 3.12 이상, Docker, Supabase CLI.

### Supabase 로컬 실행

```sh
npx supabase start
npx supabase db reset
```

`db reset`은 로컬 데이터베이스에 마이그레이션을 적용합니다. 로컬 Supabase 키는 `npx supabase status`에서 확인하고, 호스팅 프로젝트 키는 Supabase 대시보드에서 확인합니다. 키는 저장소에 커밋하지 마세요.

### 프론트엔드

프론트엔드와 백엔드는 저장소 루트의 `.env`를 자동으로 읽지 않습니다. 템플릿은 앱별 환경 파일이 아직 없을 때만 복사하고, 이미 값이 설정된 파일은 덮어쓰지 마세요.

```sh
cp frontend/.env.example frontend/.env.local
cd frontend
npm install
npm run dev
```

Supabase Project URL과 publishable key를 `frontend/.env.local`에 설정합니다. 프론트엔드에는 publishable key만 넣고 service role key는 절대 넣지 않습니다.

### 백엔드

```sh
cp backend/.env.example backend/.env
cd backend
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
uvicorn app.main:app --reload
```

Supabase Project URL과 publishable key는 `backend/.env`에 설정합니다. service role key가 필요한 관리자 작업은 해당 키가 준비될 때까지 비활성 상태이며, 키를 얻더라도 `backend/.env`에만 저장합니다. 헬스체크는 `http://127.0.0.1:8000/health`에서 확인할 수 있습니다. RLS가 적용되는 공개 접근은 `app.db.supabase.create_supabase_public_client()`로, 관리자 접근은 `app.db.supabase.create_supabase_admin_client()`로 분리되어 있습니다.
