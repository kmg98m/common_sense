const categories = [
  "직장생활",
  "자취·생활",
  "금융·은행",
  "행정·공공기관",
  "경조사·예절",
  "인간관계",
  "병원·건강생활",
  "계약·주거"
];

const commonSenseItems = [
  {
    id: "late-work",
    category: "직장생활",
    title: "회사에 지각할 것 같을 때 연락하는 법",
    keywords: ["회사 지각", "지각", "출근", "늦을 때", "상사 연락"],
    situation: "출근 시간에 맞추기 어려운 상황입니다. 교통 문제, 몸 상태, 갑작스러운 일 등 이유는 다양할 수 있습니다.",
    why: "지각 자체보다 더 문제가 되는 것은 연락이 늦거나 없는 경우입니다. 회사는 업무 배치와 일정 조정이 필요하기 때문에 빠른 공유가 중요합니다.",
    action: ["늦을 가능성이 보이는 즉시直属 상사나 팀 채널에 알립니다.", "예상 도착 시간을 함께 말합니다.", "도착 후 짧게 사과하고 바로 업무 상태를 확인합니다."],
    avoid: ["출근 시간이 지난 뒤에야 연락하기", "동료에게만 슬쩍 말하고 책임자에게 알리지 않기", "변명만 길게 설명하기"],
    phrase: "죄송합니다. 지하철 지연으로 20분 정도 늦을 것 같습니다. 도착 예상 시간은 9시 20분이고, 도착하면 바로 업무 확인하겠습니다.",
    summary: "늦을 것 같으면 확정 전이라도 바로 알리고 예상 도착 시간을 함께 말하세요."
  },
  {
    id: "annual-half-day",
    category: "직장생활",
    title: "연차와 반차의 차이",
    keywords: ["연차", "반차", "휴가", "오전 반차", "오후 반차"],
    situation: "개인 일정이나 휴식이 필요해 근무일에 쉬어야 하는 상황입니다.",
    why: "연차와 반차는 사용 시간과 업무 인수인계 방식이 다릅니다. 회사마다 신청 절차도 다를 수 있어 미리 확인해야 합니다.",
    action: ["연차는 하루 단위 휴가, 반차는 보통 오전 또는 오후 반나절 휴가입니다.", "업무 일정과 겹치는지 먼저 확인합니다.", "사내 시스템이나 팀 규칙에 맞춰 미리 신청합니다."],
    avoid: ["당일 아침에 통보하듯 말하기", "회의나 마감 일정을 확인하지 않기", "승인 전에 이미 쉬기로 확정한 것처럼 행동하기"],
    phrase: "다음 주 수요일 오후에 개인 일정이 있어 오후 반차를 사용해도 괜찮을지 확인 부탁드립니다. 오전 중 필요한 업무는 정리해두겠습니다.",
    summary: "연차는 하루, 반차는 반나절 휴가이며 일정 확인과 사전 공유가 핵심입니다."
  },
  {
    id: "team-dinner-pay",
    category: "직장생활",
    title: "회사 회식비는 보통 누가 계산하나요?",
    keywords: ["회식비", "회식", "회사 밥", "계산", "법인카드"],
    situation: "팀 회식이나 업무 관련 식사 자리에 참석한 상황입니다.",
    why: "회식비 처리 방식은 회사 문화와 예산에 따라 다릅니다. 신입이 계산 방식 때문에 당황하지 않으려면 기본 흐름을 알면 좋습니다.",
    action: ["공식 회식은 보통 팀 예산, 법인카드, 상급자 결제로 처리되는 경우가 많습니다.", "개인 친목 모임은 각자 부담일 수 있습니다.", "애매하면 가까운 선배에게 조용히 물어봅니다."],
    avoid: ["누가 내는지 모른 채 먼저 큰소리로 묻기", "개인 모임인데 회사가 당연히 낼 것처럼 행동하기", "영수증 처리 여부를 확인하지 않기"],
    phrase: "혹시 오늘 자리는 회식비로 처리되는 자리인지, 아니면 각자 부담인지 확인해도 될까요?",
    summary: "공식 회식과 개인 모임은 다를 수 있으니 분위기를 보고 조용히 확인하세요."
  },
  {
    id: "condolence-reply",
    category: "경조사·예절",
    title: "부고 문자를 받았을 때 답장하는 법",
    keywords: ["부고", "부고 연락", "부고 답장", "장례식", "조문"],
    situation: "지인, 동료, 거래처로부터 가족상이나 장례 소식을 문자로 받은 상황입니다.",
    why: "상대가 큰 슬픔을 겪는 중이므로 과한 질문보다 짧고 정중한 위로가 필요합니다.",
    action: ["먼저 애도의 뜻을 전합니다.", "방문 가능 여부가 정해졌다면 간단히 알립니다.", "자세한 사정이나 사망 원인을 캐묻지 않습니다."],
    avoid: ["왜 돌아가셨는지 바로 묻기", "가벼운 농담이나 이모티콘 사용하기", "답장을 너무 늦게 보내기"],
    phrase: "삼가 고인의 명복을 빕니다. 큰 슬픔을 겪고 계실 텐데 마음 잘 추스르시길 바랍니다. 조문 가능 여부 확인 후 다시 연락드리겠습니다.",
    summary: "부고 답장은 짧고 정중하게 애도와 위로를 전하는 것이 좋습니다."
  },
  {
    id: "wedding-gift",
    category: "경조사·예절",
    title: "결혼식 축의금은 얼마 정도 내나요?",
    keywords: ["축의금", "결혼식", "결혼식 돈", "친구 결혼식", "직장 동료 결혼"],
    situation: "친구, 지인, 회사 동료의 결혼식에 초대받은 상황입니다.",
    why: "축의금은 관계와 참석 여부에 따라 달라집니다. 정답은 없지만 너무 부담스럽거나 어색하지 않은 기준을 알면 결정이 쉬워집니다.",
    action: ["가까운 친구나 친한 동료는 관계에 맞춰 조금 더 챙깁니다.", "식사 참석 여부도 고려합니다.", "같은 회사 동료라면 주변 분위기를 참고합니다."],
    avoid: ["무리해서 과하게 내기", "관계가 애매한데 금액만으로 마음을 증명하려 하기", "봉투에 이름을 안 쓰기"],
    phrase: "초대해줘서 고마워. 결혼 정말 축하하고, 식장에서 인사할게.",
    summary: "축의금은 관계, 참석 여부, 본인 형편을 함께 고려하면 됩니다."
  },
  {
    id: "resident-copy",
    category: "행정·공공기관",
    title: "주민등록등본과 초본의 차이",
    keywords: ["주민등록등본", "주민등록초본", "등본", "초본", "서류"],
    situation: "회사, 은행, 부동산, 공공기관에서 주민등록 관련 서류를 요구받은 상황입니다.",
    why: "등본과 초본은 담긴 정보가 다릅니다. 잘못 제출하면 다시 발급해야 할 수 있습니다.",
    action: ["등본은 현재 세대 구성 정보가 중심입니다.", "초본은 개인의 주소 변동 이력 등이 필요할 때 많이 씁니다.", "제출처가 요구한 서류명과 포함 정보를 정확히 확인합니다."],
    avoid: ["등본과 초본을 같은 서류로 생각하기", "주민등록번호 전체 공개가 필요한지 확인하지 않기", "오래된 서류를 제출하기"],
    phrase: "제출 서류가 주민등록등본인지 초본인지, 주민등록번호 뒷자리 포함 여부도 확인 부탁드립니다.",
    summary: "등본은 세대 중심, 초본은 개인 이력 중심으로 이해하면 쉽습니다."
  },
  {
    id: "move-in-report",
    category: "행정·공공기관",
    title: "전입신고를 왜 해야 하나요?",
    keywords: ["전입신고", "이사", "주소 이전", "확정일자", "주민센터"],
    situation: "새로운 집으로 이사한 뒤 주소를 옮겨야 하는 상황입니다.",
    why: "전입신고는 실제 거주지를 행정적으로 등록하는 절차입니다. 우편, 민원, 선거, 주거 보호와도 관련됩니다.",
    action: ["이사 후 가능한 빨리 전입신고를 합니다.", "정부24 또는 주민센터에서 처리할 수 있습니다.", "월세나 전세라면 확정일자도 함께 확인합니다."],
    avoid: ["주소 이전을 오래 미루기", "계약서 보관을 소홀히 하기", "전입신고와 확정일자를 같은 것으로 착각하기"],
    phrase: "이사해서 전입신고를 하려고 합니다. 임대차계약서가 있는데 확정일자도 함께 받을 수 있을까요?",
    summary: "이사 후 전입신고는 주소 등록과 주거 관련 권리 보호의 기본 절차입니다."
  },
  {
    id: "rent-contract",
    category: "계약·주거",
    title: "월세 계약 전에 확인할 항목",
    keywords: ["월세", "월세 계약", "집 계약", "원룸", "보증금"],
    situation: "원룸, 오피스텔, 빌라 등 월세 집을 계약하기 전입니다.",
    why: "집 계약은 돈과 거주 안정이 걸린 일입니다. 계약 전 확인이 부족하면 보증금, 수리, 관리비 문제로 이어질 수 있습니다.",
    action: ["등기부등본으로 소유자와 권리관계를 확인합니다.", "보증금, 월세, 관리비 포함 항목을 적어둡니다.", "누수, 곰팡이, 수압, 난방, 콘센트, 방범 상태를 확인합니다."],
    avoid: ["계약금을 서두르기", "구두 약속만 믿고 계약서에 안 적기", "관리비 포함 항목을 확인하지 않기"],
    phrase: "관리비에 인터넷, 수도, 전기, 가스가 포함되는지 확인 부탁드립니다. 수리 필요한 부분은 계약서 특약에 적을 수 있을까요?",
    summary: "월세 계약 전에는 소유자, 비용, 집 상태, 특약을 꼭 확인하세요."
  },
  {
    id: "card-date",
    category: "금융·은행",
    title: "신용카드 결제일과 이용 기간의 차이",
    keywords: ["신용카드", "카드 결제일", "이용 기간", "카드값", "청구"],
    situation: "신용카드를 사용하고 다음 달에 얼마가 빠져나가는지 헷갈리는 상황입니다.",
    why: "카드 결제일은 돈이 빠져나가는 날이고, 이용 기간은 그 결제일에 청구되는 사용 범위입니다.",
    action: ["카드사 앱에서 결제일별 이용 기간을 확인합니다.", "월급일 이후로 결제일을 맞추면 관리가 쉬울 수 있습니다.", "할부와 일시불 청구 시점을 구분합니다."],
    avoid: ["결제일만 보고 이번 달 사용분이라고 단정하기", "통장 잔액을 비워두기", "리볼빙을 쉽게 선택하기"],
    phrase: "이번 결제일에 청구되는 이용 기간이 언제부터 언제까지인지 확인하고 싶습니다.",
    summary: "결제일은 출금일, 이용 기간은 그날 청구되는 카드 사용 범위입니다."
  },
  {
    id: "laundry-dryer",
    category: "자취·생활",
    title: "세탁기와 건조기 사용 시 주의할 점",
    keywords: ["세탁", "세탁기", "건조기", "빨래", "옷 줄어듦"],
    situation: "혼자 빨래를 하거나 공용 세탁실, 코인세탁소를 이용하는 상황입니다.",
    why: "세탁과 건조 방법을 잘못 선택하면 옷이 줄어들거나 색이 빠지고, 세탁기 고장의 원인이 될 수 있습니다.",
    action: ["흰색과 진한 색 옷은 되도록 분리합니다.", "건조기 사용 가능 표시가 있는지 확인합니다.", "세제는 정량만 넣고 주머니를 비웁니다."],
    avoid: ["울, 니트, 기능성 의류를 고온 건조하기", "세제를 많이 넣으면 더 깨끗할 것이라 생각하기", "물건이 든 주머니 그대로 세탁하기"],
    phrase: "이 옷은 건조기 사용 가능 표시가 없으니 자연 건조해야겠다.",
    summary: "색 분리, 세제 정량, 건조기 가능 여부만 확인해도 큰 실수를 줄일 수 있습니다."
  },
  {
    id: "hospital-visit",
    category: "병원·건강생활",
    title: "병원에서 진료받을 때 준비할 것",
    keywords: ["병원", "진료", "건강보험", "처방전", "초진"],
    situation: "아파서 병원에 처음 가거나 오랜만에 진료를 받는 상황입니다.",
    why: "증상과 복용 중인 약을 정확히 말하면 진료가 빠르고 안전해집니다.",
    action: ["신분증을 챙깁니다.", "언제부터 어떤 증상이 있었는지 정리합니다.", "복용 중인 약, 알레르기, 과거 병력을 말합니다."],
    avoid: ["증상을 너무 참고 늦게 가기", "먹고 있는 약을 숨기거나 잊고 말하지 않기", "처방전 사용법을 확인하지 않고 나오기"],
    phrase: "어제 저녁부터 목이 아프고 열이 났습니다. 현재 복용 중인 약은 없고, 약 알레르기는 없습니다.",
    summary: "병원에서는 신분증, 증상 시작 시점, 복용 약 정보를 준비하면 좋습니다."
  },
  {
    id: "wrong-delivery",
    category: "자취·생활",
    title: "택배를 잘못 받았을 때 대처 방법",
    keywords: ["택배", "잘못 온 택배", "오배송", "문앞 택배", "배송"],
    situation: "내 것이 아닌 택배가 문 앞에 있거나 잘못 배송된 물건을 받은 상황입니다.",
    why: "다른 사람의 물건을 임의로 열거나 가져가면 문제가 될 수 있습니다. 배송사나 판매처를 통해 바로잡는 것이 안전합니다.",
    action: ["운송장 이름과 주소를 확인하되 개인정보는 외부에 공유하지 않습니다.", "택배 기사나 배송사 고객센터에 오배송을 알립니다.", "아파트라면 관리실에 맡길 수 있는지 확인합니다."],
    avoid: ["상자를 열어보기", "주인을 직접 찾아다니며 개인정보를 노출하기", "귀찮다고 방치하거나 가져가기"],
    phrase: "제 주소로 다른 분 택배가 잘못 배송된 것 같습니다. 회수 또는 재배송 처리 부탁드립니다.",
    summary: "잘못 온 택배는 열지 말고 배송사나 관리실을 통해 처리하세요."
  },
  {
    id: "relationship-boundary",
    category: "인간관계",
    title: "거절할 때 관계를 덜 어색하게 만드는 말",
    keywords: ["거절", "인간관계", "약속 거절", "부탁 거절", "불편한 부탁"],
    situation: "부탁, 약속, 모임 제안을 받았지만 응하기 어려운 상황입니다.",
    why: "거절을 못 하면 피로가 쌓이고 관계가 더 불편해질 수 있습니다. 정중하지만 분명한 표현이 필요합니다.",
    action: ["감사나 이해를 먼저 표현합니다.", "어려운 이유를 짧게 말합니다.", "가능하다면 대안을 제시하되 무리하지 않습니다."],
    avoid: ["답을 미루다 잠수타기", "장황하게 변명하기", "마음에도 없는 약속을 하기"],
    phrase: "제안해줘서 고마워. 그런데 이번에는 일정상 어렵겠어. 다음에 시간이 맞으면 그때 함께하자.",
    summary: "거절은 짧고 분명하게, 상대를 존중하는 표현과 함께 말하면 됩니다."
  }
];

const checklistItems = [
  { text: "회사에 지각할 때 연락 방법을 알고 있다.", category: "직장생활" },
  { text: "전입신고가 무엇인지 알고 있다.", category: "행정·공공기관" },
  { text: "경조사 문자를 받았을 때 답장 방법을 알고 있다.", category: "경조사·예절" },
  { text: "카드 결제일과 사용 기간의 차이를 알고 있다.", category: "금융·은행" },
  { text: "월세 계약 전 확인할 항목을 알고 있다.", category: "계약·주거" },
  { text: "병원 진료 전에 준비할 정보를 알고 있다.", category: "병원·건강생활" },
  { text: "세탁기와 건조기 사용 시 주의점을 알고 있다.", category: "자취·생활" },
  { text: "불편한 부탁을 정중하게 거절하는 방법을 알고 있다.", category: "인간관계" }
];

const state = {
  selectedCategory: "전체",
  searchTerm: ""
};

const elements = {};

document.addEventListener("DOMContentLoaded", () => {
  cacheElements();
  renderTodayTip();
  renderCategoryMenu();
  renderCategoryFilter();
  renderCards();
  renderSearchResults();
  renderChecklist();
  bindEvents();
});

function cacheElements() {
  elements.searchInput = document.querySelector("#searchInput");
  elements.clearSearch = document.querySelector("#clearSearch");
  elements.searchMeta = document.querySelector("#searchMeta");
  elements.searchResults = document.querySelector("#searchResults");
  elements.todayTip = document.querySelector("#todayTip");
  elements.categoryMenu = document.querySelector("#categoryMenu");
  elements.categoryFilter = document.querySelector("#categoryFilter");
  elements.contentCards = document.querySelector("#contentCards");
  elements.checklistItems = document.querySelector("#checklistItems");
  elements.checklistResult = document.querySelector("#checklistResult");
  elements.modal = document.querySelector("#detailModal");
  elements.modalCategory = document.querySelector("#modalCategory");
  elements.modalTitle = document.querySelector("#modalTitle");
  elements.modalBody = document.querySelector("#modalBody");
}

function bindEvents() {
  elements.searchInput.addEventListener("input", (event) => {
    state.searchTerm = event.target.value.trim();
    renderSearchResults();
  });

  elements.clearSearch.addEventListener("click", () => {
    elements.searchInput.value = "";
    state.searchTerm = "";
    renderSearchResults();
    elements.searchInput.focus();
  });

  elements.categoryFilter.addEventListener("change", (event) => {
    state.selectedCategory = event.target.value;
    renderCategoryMenu();
    renderCards();
  });

  elements.modal.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-close-modal")) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !elements.modal.hidden) {
      closeModal();
    }
  });
}

function renderTodayTip() {
  const item = commonSenseItems[Math.floor(Math.random() * commonSenseItems.length)];
  elements.todayTip.innerHTML = `
    <h2 id="today-title">${item.title}</h2>
    <p>${item.summary}</p>
    <button class="button primary" type="button" data-item-id="${item.id}">자세히 보기</button>
  `;
  elements.todayTip.querySelector("button").addEventListener("click", () => openModal(item.id));
}

function renderCategoryMenu() {
  const counts = countByCategory();
  elements.categoryMenu.innerHTML = categories.map((category) => {
    const isActive = state.selectedCategory === category;
    return `
      <button class="category-button ${isActive ? "active" : ""}" type="button" data-category="${category}">
        <strong>${category}</strong>
        <span>${counts[category] || 0}개 상식</span>
      </button>
    `;
  }).join("");

  elements.categoryMenu.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedCategory = button.dataset.category;
      elements.categoryFilter.value = state.selectedCategory;
      renderCategoryMenu();
      renderCards();
      document.querySelector("#cards").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function renderCategoryFilter() {
  elements.categoryFilter.innerHTML = [
    `<option value="전체">전체</option>`,
    ...categories.map((category) => `<option value="${category}">${category}</option>`)
  ].join("");
}

function renderCards() {
  const items = state.selectedCategory === "전체"
    ? commonSenseItems
    : commonSenseItems.filter((item) => item.category === state.selectedCategory);

  elements.contentCards.innerHTML = items.map(createCardMarkup).join("");
  bindCardButtons(elements.contentCards);
}

function renderSearchResults() {
  if (!state.searchTerm) {
    elements.searchMeta.textContent = "검색어를 입력하면 관련 상식이 여기에 표시됩니다.";
    elements.searchResults.innerHTML = "";
    return;
  }

  const normalizedTerm = normalizeText(state.searchTerm);
  const results = commonSenseItems.filter((item) => {
    const searchable = [
      item.title,
      item.category,
      item.situation,
      item.why,
      item.summary,
      item.phrase,
      ...item.keywords
    ].join(" ");
    return normalizeText(searchable).includes(normalizedTerm);
  });

  elements.searchMeta.textContent = results.length
    ? `${results.length}개의 관련 상식을 찾았습니다.`
    : "관련 결과가 없습니다. 다른 단어나 카테고리명으로 검색해보세요.";
  elements.searchResults.innerHTML = results.map(createCardMarkup).join("");
  bindCardButtons(elements.searchResults);
}

function renderChecklist() {
  elements.checklistItems.innerHTML = checklistItems.map((item, index) => `
    <label class="check-item">
      <input type="checkbox" data-index="${index}">
      <span>${item.text}</span>
    </label>
  `).join("");

  elements.checklistItems.querySelectorAll("input").forEach((input) => {
    input.addEventListener("change", updateChecklistResult);
  });

  updateChecklistResult();
}

function updateChecklistResult() {
  const checked = [...elements.checklistItems.querySelectorAll("input:checked")].map((input) => Number(input.dataset.index));
  const uncheckedItems = checklistItems.filter((_, index) => !checked.includes(index));
  const weakCategories = [...new Set(uncheckedItems.map((item) => item.category))];
  const score = checked.length;

  if (score === checklistItems.length) {
    elements.checklistResult.innerHTML = `<strong>현재 등록된 기본 항목은 모두 알고 있어요.</strong><p>그래도 상황별 예시는 다를 수 있으니 추천 상식을 천천히 둘러보면 좋습니다.</p>`;
    return;
  }

  const categoryText = weakCategories.length ? weakCategories.join(", ") : "추천 상식";
  elements.checklistResult.innerHTML = `
    <strong>${checklistItems.length}개 중 ${score}개를 체크했습니다.</strong>
    <p>먼저 보면 좋은 분야는 ${categoryText}입니다. 모르는 항목은 부족함이 아니라 아직 배울 기회가 없었던 내용일 수 있습니다.</p>
  `;
}

function createCardMarkup(item) {
  return `
    <article class="content-card">
      <span class="tag">${item.category}</span>
      <h3>${item.title}</h3>
      <p>${item.summary}</p>
      <button type="button" data-item-id="${item.id}">상세 보기</button>
    </article>
  `;
}

function bindCardButtons(container) {
  container.querySelectorAll("[data-item-id]").forEach((button) => {
    button.addEventListener("click", () => openModal(button.dataset.itemId));
  });
}

function openModal(itemId) {
  const item = commonSenseItems.find((entry) => entry.id === itemId);
  if (!item) return;

  elements.modalCategory.textContent = item.category;
  elements.modalTitle.textContent = item.title;
  elements.modalBody.innerHTML = `
    ${createModalSection("어떤 상황인가요?", item.situation)}
    ${createModalSection("왜 알아야 하나요?", item.why)}
    ${createModalListSection("실제로 어떻게 행동하면 좋나요?", item.action)}
    ${createModalListSection("하면 안 되는 행동", item.avoid)}
    ${createModalSection("바로 사용할 수 있는 말", item.phrase)}
    <div class="modal-section">
      <h3>핵심 한 줄</h3>
      <p class="summary-line">${item.summary}</p>
    </div>
  `;
  elements.modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  elements.modal.hidden = true;
  document.body.style.overflow = "";
}

function createModalSection(title, content) {
  return `
    <section class="modal-section">
      <h3>${title}</h3>
      <p>${content}</p>
    </section>
  `;
}

function createModalListSection(title, items) {
  return `
    <section class="modal-section">
      <h3>${title}</h3>
      <ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>
    </section>
  `;
}

function countByCategory() {
  return commonSenseItems.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});
}

function normalizeText(value) {
  return value.toLowerCase().replace(/\s+/g, "");
}
