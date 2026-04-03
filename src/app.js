const projects = [
  {
    id: 1,
    title: "생성AI 선도인재양성사업 및 독자 AI 파운데이션 모델 참여",
    category: "생성AI",
    status: "확장",
    updatedAt: "2025-08-13",
    type: "국가 R&D",
    summary:
      "KAIST가 생성AI 선도인재양성사업 3개 과제에 공동연구기관으로 참여하고, 독자 AI 파운데이션 모델 개발 사업에서는 5개 컨소시엄 중 4곳에 핵심 연구진으로 참여 중입니다.",
    highlights: [
      "생성AI 선도인재양성사업은 2028년 말까지 진행",
      "LG AI연구원, NC AI, KETI 등과 산학 협력",
      "피지컬 AI, 멀티모달 AI, 버티컬 모델 중심"
    ],
    sourceLabel: "KAIST 뉴스",
    sourceUrl:
      "https://www.kaist.ac.kr/news/html/news/?sval=ICCV+2025"
  },
  {
    id: 2,
    title: "InnoCORE 초거대언어모델 혁신 연구단",
    category: "초거대언어모델",
    status: "진행중",
    updatedAt: "2025-06-19",
    type: "AI+S&T",
    summary:
      "InnoCORE 사업 내 KAIST 주관 4대 연구단 가운데 하나로, 생성AI, 멀티모달 AI, 신뢰성까지 포함한 초거대언어모델 고도화를 담당합니다.",
    highlights: [
      "2025년 7월부터 본격 연구 착수",
      "글로벌 포닥 유치형 구조",
      "AI 핵심기술과 융합기술의 허브 역할"
    ],
    sourceLabel: "KAIST News Center",
    sourceUrl:
      "https://www.kaist.ac.kr/newsen/html/news/%3Fskey%3Ddepartment%26sval%3DOffice%2Bof%2Bthe%2BPresident"
  },
  {
    id: 3,
    title: "InnoCORE AI 기반 지능형 설계-제조 통합 연구단",
    category: "제조 AI",
    status: "진행중",
    updatedAt: "2025-06-19",
    type: "AI+제조",
    summary:
      "제조 산업 전 주기의 AI 플랫폼 구축과 설계·공정 혁신을 목표로 하는 연구단으로, KAIST가 InnoCORE에서 직접 운영합니다.",
    highlights: [
      "라이프사이클 단위 제조 데이터 통합",
      "설계 자동화와 공정 혁신 초점",
      "산업 확산형 AI+제조 과제"
    ],
    sourceLabel: "KAIST News Center",
    sourceUrl:
      "https://www.kaist.ac.kr/newsen/html/news/%3Fskey%3Ddepartment%26sval%3DOffice%2Bof%2Bthe%2BPresident"
  },
  {
    id: 4,
    title: "InnoCORE AI-혁신신약 연구단",
    category: "바이오 AI",
    status: "진행중",
    updatedAt: "2025-06-19",
    type: "AI+바이오",
    summary:
      "신약개발 전 주기에서 AI 기반 기술을 확보하고 난치성 질환 극복을 겨냥하는 KAIST 주관 융합 연구단입니다.",
    highlights: [
      "AI 기반 후보물질 발굴과 개발 전주기 지원",
      "의생명 융합형 AI 과제",
      "인재 유치와 글로벌 협력 구조 포함"
    ],
    sourceLabel: "KAIST News Center",
    sourceUrl:
      "https://www.kaist.ac.kr/newsen/html/news/%3Fskey%3Ddepartment%26sval%3DOffice%2Bof%2Bthe%2BPresident"
  },
  {
    id: 5,
    title: "InnoCORE 항공우주 AI 전환 연구단",
    category: "항공우주 AI",
    status: "진행중",
    updatedAt: "2025-06-19",
    type: "AI+항공우주",
    summary:
      "항공우주 시스템 전 주기의 AI 전환과 자율비행, 우주통신 등 신기술 개발을 목표로 하는 InnoCORE 연구단입니다.",
    highlights: [
      "항공우주 시스템 전환형 AI",
      "자율비행·우주통신 기술 포함",
      "전략 산업 지향 과제"
    ],
    sourceLabel: "KAIST News Center",
    sourceUrl:
      "https://www.kaist.ac.kr/newsen/html/news/%3Fskey%3Ddepartment%26sval%3DOffice%2Bof%2Bthe%2BPresident"
  },
  {
    id: 6,
    title: "국가 AI 연구거점(NAIRL) 및 글로벌 AI 프론티어 연계",
    category: "AI 연구 인프라",
    status: "운영중",
    updatedAt: "2025-10-27",
    type: "연구거점",
    summary:
      "KAIST는 국가 AI 연구거점과 글로벌 AI 프론티어 랩을 연결해 국제 심포지엄과 연구 네트워크를 확장하고 있습니다.",
    highlights: [
      "Global AI Frontier Symposium 2025 공동 주최",
      "국내외 산학연 전문가 500명 이상 참여",
      "연구거점형 생태계 운영 신호"
    ],
    sourceLabel: "KAIST News Center",
    sourceUrl:
      "https://www.kaist.ac.kr/newsen/html/news/?mng_no=54570&mode=V"
  },
  {
    id: 7,
    title: "KAIST-NIK AI 공동연구센터",
    category: "국제협력 AI",
    status: "협력",
    updatedAt: "2025-04-30",
    type: "국제 공동연구",
    summary:
      "KAIST와 일본 국립정보학연구소(NII)의 협력으로 출범한 공동연구센터로, AI 공동연구와 인재 교류를 추진합니다.",
    highlights: [
      "한일 공동 AI 연구 플랫폼",
      "연구자 교류와 장기 협력 기반",
      "센터형 국제협력 과제"
    ],
    sourceLabel: "KAIST 뉴스",
    sourceUrl:
      "https://news.kaist.ac.kr/news/html/news/?mode=V&mng_no=38890"
  },
  {
    id: 8,
    title: "신경과학-인공지능 융합 연구센터",
    category: "융합 AI",
    status: "운영중",
    updatedAt: "2024-09-01",
    type: "연구센터",
    summary:
      "KAIST 연구원 산하 융합형 연구센터로, 신경과학과 인공지능의 접점을 중심으로 장기 연구를 수행하는 조직입니다.",
    highlights: [
      "KAIST 연구원 산하 센터",
      "뇌과학과 AI의 융합 연구",
      "상시 운영형 중장기 연구 기반"
    ],
    sourceLabel: "KAIST 연구",
    sourceUrl:
      "https://www.kaist.ac.kr/kr/html/research/04.html"
  },
  {
    id: 9,
    title: "AI 거버넌스 글로벌 협력 프로그램",
    category: "AI 정책",
    status: "협력",
    updatedAt: "2025-09-01",
    type: "정책·거버넌스",
    summary:
      "KAIST가 해외 대학 및 글로벌 기업과 함께 AI 거버넌스, 생성AI의 사회적 방향성을 논의하는 국제 협력 흐름입니다.",
    highlights: [
      "Yejin Choi, Yann LeCun 등 글로벌 참여",
      "기술 개발과 정책 논의를 함께 전개",
      "거버넌스 트랙 확장에 적합"
    ],
    sourceLabel: "KAIST News Center",
    sourceUrl:
      "https://www.kaist.ac.kr/newsen/html/news/?mng_no=54570&mode=V"
  }
];

const els = {
  summaryGrid: document.getElementById("summary-grid"),
  projectGrid: document.getElementById("project-grid"),
  tableBody: document.getElementById("table-body"),
  timeline: document.getElementById("timeline"),
  resultCount: document.getElementById("result-count"),
  searchInput: document.getElementById("search-input"),
  statusFilter: document.getElementById("status-filter"),
  categoryFilter: document.getElementById("category-filter")
};

const formatDate = (value) =>
  new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "short",
    day: "numeric"
  }).format(new Date(value));

const getUniqueValues = (key) => [...new Set(projects.map((project) => project[key]))];

const buildSelectOptions = () => {
  getUniqueValues("status").forEach((status) => {
    const option = document.createElement("option");
    option.value = status;
    option.textContent = status;
    els.statusFilter.append(option);
  });

  getUniqueValues("category").forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    els.categoryFilter.append(option);
  });
};

const renderSummary = (items) => {
  const statusCount = items.reduce((acc, item) => {
    acc[item.status] = (acc[item.status] || 0) + 1;
    return acc;
  }, {});

  const cards = [
    {
      label: "추적 중 과제",
      value: `${items.length}`,
      sub: "공식 공개 자료 기준"
    },
    {
      label: "진행중/확장",
      value: `${(statusCount["진행중"] || 0) + (statusCount["확장"] || 0)}`,
      sub: "본격 추진 또는 스케일업"
    },
    {
      label: "협력형 과제",
      value: `${statusCount["협력"] || 0}`,
      sub: "국제 또는 산학 협력 트랙"
    },
    {
      label: "분야 수",
      value: `${new Set(items.map((item) => item.category)).size}`,
      sub: "생성AI·제조·바이오 등"
    }
  ];

  els.summaryGrid.innerHTML = cards
    .map(
      (card) => `
        <article class="summary-card">
          <p class="section-label">${card.label}</p>
          <strong class="summary-number">${card.value}</strong>
          <p class="caption">${card.sub}</p>
        </article>
      `
    )
    .join("");
};

const renderProjects = (items) => {
  els.resultCount.textContent = `${items.length}개 과제 표시 중`;

  if (!items.length) {
    els.projectGrid.innerHTML = `
      <article class="project-card">
        <h3 class="project-title">조건에 맞는 과제가 없습니다</h3>
        <p class="project-desc">검색어나 필터를 조금 넓혀 보면 다시 표시됩니다.</p>
      </article>
    `;
    return;
  }

  els.projectGrid.innerHTML = items
    .map(
      (project) => `
        <article class="project-card">
          <div class="project-top">
            <span class="chip status-${project.status}">${project.status}</span>
            <span class="project-meta">${project.type}</span>
          </div>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${project.summary}</p>
          <div class="tags">
            <span class="tag">${project.category}</span>
            ${project.highlights.map((item) => `<span class="tag">${item}</span>`).join("")}
          </div>
          <div class="card-footer">
            <span class="project-meta">최근 공개 업데이트 ${formatDate(project.updatedAt)}</span>
            <a href="${project.sourceUrl}" target="_blank" rel="noreferrer">${project.sourceLabel}</a>
          </div>
        </article>
      `
    )
    .join("");
};

const renderTable = (items) => {
  if (!items.length) {
    els.tableBody.innerHTML = `
      <tr>
        <td colspan="5">표시할 데이터가 없습니다.</td>
      </tr>
    `;
    return;
  }

  els.tableBody.innerHTML = items
    .map(
      (project) => `
        <tr>
          <td>${project.title}</td>
          <td>${project.category}</td>
          <td>${project.status}</td>
          <td>${formatDate(project.updatedAt)}</td>
          <td>${project.highlights[0]}</td>
        </tr>
      `
    )
    .join("");
};

const renderTimeline = (items) => {
  const sorted = [...items].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

  if (!sorted.length) {
    els.timeline.innerHTML = `
      <article class="timeline-item">
        <strong>업데이트 없음</strong>
        <p class="timeline-desc">현재 선택된 조건에서는 최근 업데이트 항목이 없습니다.</p>
      </article>
    `;
    return;
  }

  els.timeline.innerHTML = sorted
    .slice(0, 6)
    .map(
      (project) => `
        <article class="timeline-item">
          <div class="timeline-head">
            <strong>${project.title}</strong>
            <span class="chip status-${project.status}">${project.status}</span>
          </div>
          <p class="timeline-desc">${formatDate(project.updatedAt)} 기준 공개 업데이트. ${project.highlights[0]}.</p>
        </article>
      `
    )
    .join("");
};

const filterProjects = () => {
  const query = els.searchInput.value.trim().toLowerCase();
  const status = els.statusFilter.value;
  const category = els.categoryFilter.value;

  const filtered = projects.filter((project) => {
    const matchesQuery =
      !query ||
      [project.title, project.category, project.summary, ...project.highlights]
        .join(" ")
        .toLowerCase()
        .includes(query);

    const matchesStatus = status === "all" || project.status === status;
    const matchesCategory = category === "all" || project.category === category;

    return matchesQuery && matchesStatus && matchesCategory;
  });

  renderSummary(filtered);
  renderProjects(filtered);
  renderTable(filtered);
  renderTimeline(filtered);
};

buildSelectOptions();
filterProjects();

["input", "change"].forEach((eventName) => {
  els.searchInput.addEventListener(eventName, filterProjects);
  els.statusFilter.addEventListener(eventName, filterProjects);
  els.categoryFilter.addEventListener(eventName, filterProjects);
});
