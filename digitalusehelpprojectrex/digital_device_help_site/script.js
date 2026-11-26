// 안내 항목 검색: 카드 제목과 키워드를 기준으로 표시합니다.
const searchInput = document.querySelector('#guideSearch');
const guideCards = [...document.querySelectorAll('.guide-card')];
const emptyState = document.querySelector('#emptyState');
const guideGroups = [...document.querySelectorAll('[data-guide-group]')];

searchInput.addEventListener('input', () => {
  const keyword = searchInput.value.trim().toLocaleLowerCase('ko');
  let visibleCount = 0;
  guideCards.forEach((card) => {
    const searchableText = `${card.innerText} ${card.dataset.search}`.toLocaleLowerCase('ko');
    const matched = searchableText.includes(keyword);
    card.hidden = !matched;
    if (matched) visibleCount += 1;
  });
  guideGroups.forEach((group) => {
    group.hidden = !group.querySelector('.guide-card:not([hidden])');
  });
  emptyState.hidden = visibleCount !== 0;
});

// 모바일 화면 메뉴 열기/닫기
const menuToggle = document.querySelector('#menuToggle');
const mainNav = document.querySelector('#mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
});
mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', '메뉴 열기');
  });
});

// 실제 따라 할 수 있도록 구성한 해결 안내 데이터
const guides = {
  site: {
    tag: 'CHROMEBOOK · WEBSITE ACCESS', title: '사이트가 열리지 않을 때',
    intro: '먼저 인터넷 전체가 안 되는지, 특정 사이트만 안 되는지 구분해야 합니다. 아래 순서대로 한 단계씩 확인하세요.',
    sections: [
      {title:'1. 다른 사이트도 열리지 않는지 확인', list:[
        '열리지 않는 사이트 주소를 다시 확인합니다. 주소 철자, 점(.)과 슬래시(/), 학교에서 안내한 주소인지 확인하세요.',
        '새 탭에서 학교에서 평소 사용하는 다른 사이트(예: 학교 홈페이지 또는 Google)를 열어 봅니다.',
        '다른 사이트도 모두 열리지 않으면 이 창을 닫고 ‘와이파이 연결 문제’ 안내로 이동합니다. 다른 사이트는 열리는데 특정 사이트만 안 되면 다음 단계로 진행합니다.'
      ]},
      {title:'2. 로그인과 오류 문구 확인', list:[
        '로그인 화면이 나오면 학교에서 사용하는 계정으로 로그인했는지 확인합니다. 개인 계정과 학교 계정이 다를 수 있습니다.',
        '화면에 ‘관리자에 의해 차단됨’, ‘접근 권한 없음’, ‘조직에서 제한함’이라고 나오면 학생이 설정을 바꿔 해결할 수 있는 문제가 아닙니다. 오류 화면과 사이트 주소를 기록해 담당 교사에게 보여 주세요.',
        'ERR_INTERNET_DISCONNECTED는 인터넷 연결 문제일 가능성이 높으므로 와이파이 안내를 확인합니다. ERR_CONNECTION_REFUSED 또는 차단 안내는 사이트 서버나 학교 정책 문제일 수 있습니다.'
      ]},
      {title:'3. 페이지 새로고침 및 캐시 확인', list:[
        '사이트 탭에서 Ctrl + R을 눌러 새로고침합니다. 그래도 안 되면 Chrome 오른쪽 위 점 3개(⋮)를 누릅니다.',
        '인터넷 사용 기록 삭제를 열고 기간을 ‘전체 기간’으로 설정합니다.',
        '‘캐시된 이미지 및 파일’만 선택하고 ‘데이터 삭제’를 누릅니다. 쿠키 및 기타 사이트 데이터, 비밀번호 항목은 선택하지 마세요. 쿠키를 지우면 사이트에서 로그아웃될 수 있습니다.',
        '브라우저를 다시 열고 해당 사이트에 접속합니다.'
      ]}
    ],
    callout:'학교 계정 로그인, 사이트 접근 권한, 학교 필터링으로 차단된 경우에는 VPN·프록시·다른 DNS로 우회하지 마세요. 사이트 주소, 오류 문구, 발생 시각을 적어 담당 교사에게 알려 주세요.',
    test:'해결 확인: 다른 사이트는 열리는지, 문제가 있던 사이트도 다시 로그인 후 열리는지 확인합니다. 한 사이트만 계속 안 되면 사이트 담당자나 교사의 확인이 필요합니다.',
    sources:[['Chrome의 일반적인 페이지 오류 안내','https://support.google.com/chromebook/answer/95669?hl=ko'],['Chrome 인터넷 사용 기록 삭제 안내','https://support.google.com/chrome/answer/2392709?hl=ko']]
  },
  wifi: {
    tag: 'CHROMEBOOK · WI-FI', title: '와이파이가 연결되지 않을 때',
    intro: '크롬북에서 와이파이 연결 상태를 확인하고, 저장된 네트워크를 다시 연결하는 방법입니다. 학교 네트워크의 비밀번호나 인증 설정은 임의로 추측하지 마세요.',
    sections:[
      {title:'1. 와이파이 켜기 및 학교 네트워크 선택', list:[
        '화면 오른쪽 아래의 시간 영역을 클릭합니다.',
        '네트워크 또는 Wi-Fi가 꺼져 있으면 켭니다.',
        '주변 네트워크 목록에서 학교에서 안내한 Wi-Fi 이름(SSID)을 선택합니다.',
        '비밀번호를 묻는 경우 학교에서 공식적으로 안내받은 비밀번호를 정확히 입력하고 연결을 누릅니다.'
      ]},
      {title:'2. 저장된 네트워크를 잊고 다시 연결하기', list:[
        '화면 오른쪽 아래 시간 → 설정(톱니바퀴)을 엽니다.',
        '왼쪽에서 네트워크 → Wi-Fi → 알려진 네트워크를 선택합니다.',
        '문제가 생기는 네트워크 이름을 찾고, 네트워크 옆 더보기(⋮)에서 삭제 또는 잊기를 선택합니다.',
        '네트워크 목록으로 돌아가 같은 Wi-Fi를 선택하고, 공식 비밀번호를 다시 입력해 연결합니다.'
      ]},
      {title:'3. 재시작하고 연결 상태 검사', list:[
        '열려 있는 문서를 먼저 저장하거나 저장 완료 상태인지 확인합니다.',
        '크롬북을 정상적으로 종료한 뒤 다시 켭니다.',
        '오른쪽 아래 시간 → 설정 → ChromeOS 정보 → 진단(Diagnostics)을 엽니다. 진단 메뉴가 보이지 않으면 런처에서 Diagnostics를 검색합니다.',
        '네트워크 또는 Wi-Fi 검사를 실행할 수 있으면 실행하고, 오류가 나오면 화면을 사진으로 남깁니다.'
      ]}
    ],
    callout:'학교 Wi-Fi가 목록에 아예 없거나, 사용자 이름·인증서·관리자 승인을 요구하거나, ‘이 네트워크는 관리됨’이라고 표시되면 설정을 임의로 추가하지 말고 담당 교사에게 요청하세요. 학교 공유기나 네트워크 장비는 직접 재설정하지 않습니다.',
    test:'해결 확인: 오른쪽 아래 네트워크 표시가 연결됨으로 바뀌었는지 확인한 뒤, 학교에서 사용하는 사이트를 열어 봅니다. 와이파이는 연결됐지만 한 사이트만 안 열리면 ‘사이트 접속 문제’ 안내를 확인합니다.',
    sources:[['Chromebook을 Wi-Fi에 연결하기','https://support.google.com/chromebook/answer/1047420?hl=ko'],['Chromebook 연결 문제 해결','https://support.google.com/chromebook/answer/6318213?hl=ko'],['Chromebook 진단 도구 사용하기','https://support.google.com/chromebook/answer/10566784?hl=ko']]
  },
  slow: {
    tag:'CHROMEBOOK · PERFORMANCE', title:'컴퓨터가 느리거나 자주 멈출 때',
    intro:'작업을 잃지 않도록 저장한 뒤, 열려 있는 탭·앱과 저장 공간을 순서대로 확인하세요. 한 번에 하나씩 실행하고 매 단계 후 속도를 확인합니다.',
    sections:[
      {title:'1. 사용하지 않는 탭과 앱 닫기', list:[
        '문서나 과제에서 저장이 완료되었는지 확인합니다.',
        '사용하지 않는 Chrome 탭을 하나씩 닫습니다. 현재 작업 중인 문서와 필요한 탭은 닫지 마세요.',
        'Shift + Esc를 눌러 작업 관리자를 엽니다. 사용하지 않는 탭이나 앱이 표시되면 해당 항목을 선택하고 프로세스 종료를 누릅니다. 무엇인지 모르는 시스템 항목은 종료하지 마세요.',
        '속도가 나아졌는지 확인합니다.'
      ]},
      {title:'2. 크롬북 다시 시작하기', list:[
        '작업 중인 파일을 저장합니다.',
        '오른쪽 아래 시간 영역을 클릭하고 전원 메뉴에서 종료를 선택합니다.',
        '화면이 꺼진 뒤 전원 버튼을 눌러 다시 켜고, 필요한 탭만 열어 속도를 확인합니다.'
      ]},
      {title:'3. 저장 공간 확인하기', list:[
        '오른쪽 아래 시간 → 설정을 엽니다.',
        '시스템 환경설정에서 저장용량 관리를 선택합니다.',
        '다운로드 항목에 필요 없는 파일이 있는지 확인합니다. 파일을 열어 필요한 자료가 아닌지 확인한 뒤에만 삭제하세요.',
        '필요한 파일은 먼저 Google Drive 등 학교에서 허용한 저장 공간에 보관합니다. 다른 사람의 파일이나 학교 관리 파일은 삭제하지 마세요.'
      ]},
      {title:'4. ChromeOS 업데이트 확인', list:[
        '인터넷에 연결한 상태에서 설정 → ChromeOS 정보로 이동합니다.',
        '업데이트 확인을 누릅니다. 업데이트가 다운로드되면 안내에 따라 다시 시작합니다.',
        '학교에서 관리하는 크롬북이라 업데이트 버튼이 없거나 권한이 제한되면 담당 교사에게 문의합니다.'
      ]}
    ],
    callout:'확장 프로그램을 무작정 삭제하거나 학교 보안 프로그램을 끄지 마세요. 특정 사이트 하나에서만 느리다면 기기 자체보다 해당 사이트의 문제일 수 있습니다.',
    test:'해결 확인: 재시작 후 필요한 탭 2~3개만 열어 사용해 봅니다. 여러 앱에서 계속 느리거나 자주 멈추면 기기 이름과 느려지는 상황을 기록해 학교 담당자에게 점검을 요청합니다.',
    sources:[['Chromebook 하드웨어·시스템 문제 해결','https://support.google.com/chromebook/answer/6309225?hl=ko'],['Chromebook 저장 공간 확보','https://support.google.com/chromebook/answer/1061547?hl=ko'],['Chromebook 업데이트','https://support.google.com/chromebook/answer/15468740?hl=ko']]
  },
  docs: {
    tag:'GOOGLE DOCS · GOOGLE SHEETS', title:'구글 문서와 스프레드시트 작성하기',
    intro:'글을 작성할 때는 Google 문서(Docs), 표와 숫자를 정리할 때는 Google 스프레드시트(Sheets)를 사용하면 편리합니다.',
    sections:[
      {title:'A. Google 문서로 글 작성하기', list:[
        'Chrome 주소창에 docs.google.com/create를 입력하고 Enter를 누릅니다. 학교 계정으로 로그인하라는 화면이 나오면 학교 계정을 사용합니다.',
        '새 문서가 열리면 왼쪽 위 ‘제목 없는 문서’를 클릭하고 파일 이름을 입력한 뒤 Enter를 누릅니다.',
        '본문 영역을 클릭하고 글을 입력합니다. 문장을 고치려면 마우스로 해당 부분을 선택하고 다시 입력합니다.',
        '제목을 꾸미려면 제목 문장을 선택하고 도구 모음의 ‘일반 텍스트’ 메뉴에서 제목 또는 제목 1을 선택합니다. 글꼴·크기·굵게(B)도 도구 모음에서 바꿀 수 있습니다.',
        '표가 필요하면 삽입 → 표에서 필요한 행과 열을 선택합니다. 실수했을 때는 Ctrl + Z로 직전 작업을 되돌립니다.'
      ]},
      {title:'B. Google 스프레드시트로 표 만들기', list:[
        'Chrome 주소창에 sheets.google.com/create를 입력하고 Enter를 누릅니다.',
        '맨 위 왼쪽 ‘제목 없는 스프레드시트’를 눌러 파일 이름을 입력합니다.',
        'A1 셀을 클릭하고 첫 번째 열 제목을 입력한 뒤 Enter를 누릅니다. 다음 셀을 클릭해 항목을 계속 입력합니다. 예: A1=이름, B1=점수.',
        '숫자를 더하려면 결과를 표시할 빈 셀을 클릭하고 =SUM(B2:B5)를 입력한 뒤 Enter를 누릅니다. B2부터 B5까지의 숫자를 합산하는 공식입니다.',
        '셀의 글자나 숫자 모양을 바꾸려면 셀을 선택하고 도구 모음에서 굵게, 글자 색, 정렬, 테두리 등을 선택합니다.'
      ]},
      {title:'C. 저장과 공유 확인', list:[
        '인터넷에 연결되어 있으면 Google 문서와 스프레드시트는 입력 내용이 자동으로 저장됩니다. 스프레드시트는 셀 입력 후 Enter를 눌러 입력을 마칩니다.',
        '다른 사람이 파일을 수정해야 한다면 오른쪽 위 공유를 눌러 상대방 계정을 지정하고 필요한 권한(뷰어·댓글 작성자·편집자)만 선택합니다.',
        '학교 과제나 설문 자료는 링크가 있는 모든 사용자에게 공개하지 말고, 선생님이 안내한 범위 안에서만 공유합니다.'
      ]}
    ],
    callout:'‘보기 전용’이라 입력이 안 된다면 파일 소유자나 선생님이 편집 권한을 부여해야 합니다. 권한을 우회하거나 다른 사람 계정으로 접속하지 마세요.',
    test:'해결 확인: 문서를 만든 뒤 제목을 바꾸고 문장 한 줄을 입력해 봅니다. 스프레드시트에서는 B2에 3, B3에 4를 입력하고 빈 셀에 =SUM(B2:B3)를 입력했을 때 7이 표시되는지 확인합니다.',
    sources:[['Google 문서 사용 방법','https://support.google.com/docs/answer/7068618?hl=ko'],['Google 스프레드시트 사용 방법','https://support.google.com/docs/answer/6000292?hl=ko'],['Google 스프레드시트 수식 및 함수','https://support.google.com/docs/answer/46977?hl=ko'],['Google 파일 자동 저장 안내','https://support.google.com/docs/answer/49114?hl=ko']]
  },
  answers: {
    tag:'AI USE · GETTING A RELEVANT ANSWER', title:'AI가 원하는 답을 주지 않을 때',
    intro:'AI는 질문이 모호하거나 배경 정보가 부족하면 의도와 다른 답을 할 수 있습니다. 질문을 더 구체적으로 만들고, 답변을 검토하며 수정 요청을 해 보세요.',
    sections:[
      {title:'1. 질문의 목적을 한 가지로 좁히기', list:[
        '한 번에 여러 가지를 묻고 있다면 질문을 나눕니다. 예를 들어 ‘보고서 전체를 써 줘’ 대신 ‘먼저 탐구 주제를 좁히는 방법 3가지를 제안해 줘’라고 요청합니다.',
        '내가 최종적으로 알고 싶은 것이 설명인지, 비교인지, 요약인지, 표 작성인지 먼저 정합니다.'
      ]},
      {title:'2. 필요한 배경과 조건 추가하기', list:[
        '대상과 수준을 밝힙니다. 예: ‘고등학교 1학년이 이해할 수 있게 설명해 줘.’',
        '상황과 범위를 알려 줍니다. 예: ‘학교 크롬북에서 Google 문서를 사용하는 상황이야.’',
        '원하는 결과의 형태를 정합니다. 예: ‘원인 3개, 해결 순서, 확인 방법을 표로 정리해 줘.’',
        '자료를 바탕으로 답해야 한다면 관련 글이나 표를 함께 제공하고 ‘아래 자료에서 확인되는 내용만 정리해 줘’라고 요청합니다.'
      ]},
      {title:'3. 첫 답변을 검토하고 수정 요청하기', list:[
        '답변 중 내 질문과 맞지 않는 부분을 정확히 짚습니다. 예: ‘2번은 내가 겪는 상황과 달라. 학교 계정으로 로그인한 경우만 다뤄 줘.’',
        '근거가 필요한 사실은 ‘근거가 되는 공식 문서의 링크와 해당 내용을 함께 알려 줘. 확인할 수 없는 내용은 추측하지 마.’라고 요청합니다.',
        '최신 정보가 필요한 경우 ChatGPT에서는 검색 도구를 켜거나 웹 검색을 요청하고, 제시된 출처 링크를 직접 열어 내용과 날짜를 확인합니다.'
      ]}
    ],
    prompt:'내가 원하는 것은 [구체적인 목표]야.\n상황은 [배경 정보]이고, 대상 수준은 [예: 고등학교 1학년]이야.\n다음 조건을 지켜 줘: [분량·범위·제외할 내용].\n결과는 [표/단계별 설명/핵심 요약] 형식으로 작성해 줘.\n자료로 확인되지 않은 내용은 추측하지 말고, 불확실한 부분을 표시해 줘.',
    callout:'AI는 사실과 다른 내용을 자연스럽고 자신 있게 말할 수 있습니다. 이름·날짜·수치·논문·인용문은 원문이나 공식 출처에서 다시 확인하세요. 학생 이름, 연락처, 계정 정보, 비공개 과제 파일 등 개인정보는 입력하지 마세요.',
    test:'해결 확인: 처음 질문과 비교해 답변이 내 목표·수준·형식에 맞는지 확인합니다. 여전히 맞지 않으면 부족한 조건 한 가지를 추가해 다시 요청합니다.',
    sources:[['ChatGPT 프롬프트 작성 모범 사례','https://help.openai.com/ko-kr/articles/10032626-chatgpt-prompt-engineering-best-practices'],['ChatGPT 답변의 정확성과 검증','https://help.openai.com/ko-kr/articles/8313428-does-chatgpt-tell-the-truth'],['ChatGPT 웹 검색 및 출처 확인','https://help.openai.com/ko-kr/articles/9237897-searching-the-web-with-chatgpt']]
  },
  prompt: {
    tag:'AI USE · PROMPT WRITING', title:'AI에게 효과적으로 질문하는 방법',
    intro:'좋은 질문은 길기만 한 질문이 아닙니다. AI가 해야 할 일과 상황, 지켜야 할 조건, 원하는 결과 형식을 분명히 알려 주는 것이 중요합니다.',
    sections:[
      {title:'1. 질문에 들어갈 5가지 요소', list:[
        '역할: 어떤 관점에서 도와줄지 지정합니다. 예: ‘너는 과학 탐구를 돕는 튜터야.’',
        '목표: 무엇을 해 달라는지 한 문장으로 말합니다. 예: ‘버스 도착 시간 예측 원리를 설명해 줘.’',
        '배경: 학년, 현재 이해 수준, 실험 조건 등 필요한 정보를 줍니다.',
        '조건: 분량, 범위, 금지할 내용, 반드시 포함할 내용을 지정합니다.',
        '결과 형식: 표, 목록, 단계별 절차, 짧은 요약 중 원하는 형태를 말합니다.'
      ]},
      {title:'2. 모호한 질문을 구체적으로 바꾸기', list:[
        '모호한 질문: ‘AI에 대해 알려 줘.’',
        '구체적인 질문: ‘고등학교 1학년 수준에서 머신러닝과 딥러닝의 차이를 설명해 줘. 각각의 학습 방식과 실제 사례를 표로 비교하고, 어려운 용어는 괄호 안에 쉽게 풀어 써 줘.’',
        '처음 결과가 적절하지 않으면 ‘설명이 너무 어려워. 중학생도 이해할 수 있는 예시를 추가해 줘’처럼 바꾸고 싶은 점을 구체적으로 말합니다.'
      ]}
    ],
    prompt:'역할: 너는 [도움을 줄 역할]이야.\n목표: [해결하고 싶은 일]을 도와줘.\n배경: [현재 상황·대상·수준]이야.\n조건: [분량·범위·반드시 포함할 것·제외할 것]을 지켜 줘.\n결과 형식: [표/목록/단계별 설명]으로 작성해 줘.\n추가 조건: 정보가 부족하면 먼저 질문하고, 확인되지 않은 내용은 추측하지 마.',
    callout:'한 번에 모든 것을 완성하려 하기보다 ‘아이디어 찾기 → 비교하기 → 초안 검토하기’처럼 작은 단계로 나누어 질문하면 결과를 조정하기 쉽습니다.',
    test:'해결 확인: AI 답변이 요청한 대상 수준, 분량, 형식을 지켰는지 확인합니다. 빠진 조건이 있다면 그 조건만 다시 알려 줍니다.',
    sources:[['ChatGPT 프롬프트 작성 모범 사례','https://help.openai.com/ko-kr/articles/10032626-chatgpt-prompt-engineering-best-practices']]
  },
  report: {
    tag:'AI USE · RESEARCH REPORT', title:'AI를 탐구 보고서 작성에 활용하기',
    intro:'AI에게 보고서 전체를 대신 작성하게 하기보다, 탐구의 각 단계를 보조하도록 활용하세요. 탐구 질문과 결과 해석, 최종 주장은 작성자 본인이 검토하고 결정해야 합니다.',
    sections:[
      {title:'1. 탐구 질문과 범위를 먼저 정하기', list:[
        '내가 궁금한 현상을 한 문장으로 씁니다.',
        '탐구 대상·기간·조건·사용할 데이터를 정합니다.',
        'AI에게 질문을 다듬거나 세부 탐구 질문을 제안해 달라고 요청하되, 실제 탐구 목적과 맞는지 직접 선택합니다.'
      ]},
      {title:'2. 자료 조사와 출처 정리', list:[
        '공공기관, 대학·연구기관, 논문 원문 등 신뢰할 수 있는 자료를 직접 찾습니다.',
        'AI에게 자료의 핵심 주장, 사용한 데이터, 한계점을 표로 정리해 달라고 요청할 수 있습니다. 이때 자료의 제목과 본문 또는 정확한 링크를 함께 제공합니다.',
        'AI가 제시한 논문·저자·통계·URL이 실제 존재하는지 원문을 열어 확인합니다. 확인되지 않는 출처는 보고서에 쓰지 않습니다.'
      ]},
      {title:'3. 보고서 구조 만들기', list:[
        'AI에게 서론(탐구 동기·목적), 이론적 배경, 탐구 방법, 결과, 분석, 한계 및 개선 방안, 결론의 개요를 제안해 달라고 합니다.',
        '실제로 수행하지 않은 실험이나 수집하지 않은 데이터가 개요에 들어가면 삭제합니다.',
        '자료와 실험 결과를 바탕으로 본인이 각 부분을 작성합니다.'
      ]},
      {title:'4. 초안 검토와 최종 확인', list:[
        '작성한 문단을 AI에게 보여 주고 논리의 비약, 용어 설명 부족, 문장 중복을 찾아 달라고 요청합니다.',
        '수정 제안을 그대로 복사하기보다 사실과 내 의도에 맞는지 확인한 뒤 직접 고칩니다.',
        '모든 수치·인용·참고문헌을 원자료와 대조하고, 학교의 AI 사용 및 출처 표기 규칙을 따릅니다.'
      ]}
    ],
    prompt:'아래는 내가 직접 조사한 자료의 내용이야.\n1) 자료에서 확인되는 사실과 내 해석을 구분해 줘.\n2) 탐구 보고서의 [결과 분석/한계/개선 방안]에 활용할 수 있도록 핵심 내용을 항목별로 정리해 줘.\n3) 자료에 없는 수치나 출처를 새로 만들지 마.\n4) 근거가 부족한 주장은 ‘추가 확인 필요’라고 표시해 줘.\n\n[내가 수집한 자료를 여기에 붙여 넣기]',
    callout:'AI가 만들어 낸 데이터, 인터뷰, 실험 결과, 논문 제목을 실제 조사한 것처럼 쓰면 안 됩니다. 설문 응답이나 보고서 초안에 학생 이름·연락처 등 개인 정보가 포함되어 있다면 가리고 입력하세요.',
    test:'해결 확인: 보고서의 모든 수치와 참고문헌에 실제 원본 자료가 있는지 확인하고, 결과 분석이 내가 수행한 탐구와 일치하는지 다시 읽어 봅니다.',
    sources:[['ChatGPT 답변 확인 및 사실 검증','https://help.openai.com/ko-kr/articles/8313428-does-chatgpt-tell-the-truth'],['ChatGPT 웹 검색과 출처 검토','https://help.openai.com/ko-kr/articles/9237897-searching-the-web-with-chatgpt'],['ChatGPT 프롬프트 작성 모범 사례','https://help.openai.com/ko-kr/articles/10032626-chatgpt-prompt-engineering-best-practices']]
  },
  image: {
    tag:'AI USE · IMAGE CREATION', title:'AI에게 이미지 제작·편집 요청하기',
    intro:'원하는 그림을 머릿속으로만 설명하기보다 주제, 목적, 배치, 그림체, 색상, 비율을 나누어 알려 주면 원하는 결과에 가까워집니다. 아래 예시는 ChatGPT 이미지 기능 기준이며, 다른 AI 도구는 메뉴 이름이 다를 수 있습니다.',
    sections:[
      {title:'1. 새 이미지 만들기', list:[
        'ChatGPT 대화 입력창에 만들 이미지의 목적과 장면을 문장으로 설명합니다. 또는 사이드바에서 이미지 메뉴가 보이면 이미지 만들기를 선택합니다.',
        '무엇을 그릴지(주제), 어디에 사용할지(목적), 화면에 어떻게 배치할지(구도), 어떤 그림체인지(스타일), 어떤 색을 쓸지(색상), 가로·세로 비율을 차례대로 적습니다.',
        '포스터에 넣을 글자가 정확해야 한다면 이미지에는 배경 그림만 생성해 달라고 요청하고, 글자는 Google 문서나 프레젠테이션에서 직접 입력하는 방법이 안전합니다.'
      ]},
      {title:'2. 결과가 마음에 들지 않을 때 수정 요청', list:[
        '생성된 이미지를 선택하거나 편집 기능을 엽니다.',
        '이미지 전체를 바꾸기보다 원하는 부분을 구체적으로 지시합니다. 예: ‘왼쪽의 책상만 밝은 나무색으로 바꾸고, 사람과 배경은 그대로 유지해 줘.’',
        '선택 도구가 있으면 수정할 영역을 표시하고, 무엇을 어떻게 바꿀지 설명한 뒤 적용합니다.',
        '가로형·세로형이 필요하면 원하는 가로세로 비율을 프롬프트나 비율 설정에서 지정합니다.'
      ]},
      {title:'3. 저장하기', list:[
        '완성된 이미지에서 저장 또는 다운로드를 선택합니다.',
        '파일이 다운로드 폴더에 저장되었는지 확인합니다.',
        '보고서나 포스터에 넣기 전 이미지 안의 글자·숫자·표시가 정확한지 확인합니다.'
      ]}
    ],
    prompt:'학교 프로젝트 포스터에 사용할 이미지가 필요해.\n주제: 디지털 기기 사용 도움 프로젝트\n목적: 학생들에게 크롬북 사용을 쉽게 안내하는 포스터 배경\n장면: 책상 위의 크롬북과 노트, 연필\n구도: 중앙에 크롬북을 크게 배치하고 주변은 여백을 남겨 줘.\n스타일: 깔끔하고 친근한 교육용 일러스트\n색상: 파란색과 흰색 중심\n비율: 세로형 3:4\n주의: 이미지 안에 글자는 넣지 말고, 로고나 실제 학생의 얼굴도 넣지 마.',
    callout:'다른 학생의 얼굴·사진을 업로드하거나 실제 인물처럼 합성하려면 먼저 당사자의 동의와 학교 규칙을 확인하세요. 계정 정보나 개인 문서가 보이는 스크린샷은 업로드하지 마세요.',
    test:'해결 확인: 이미지가 주제와 목적에 맞는지, 잘못된 글자나 숫자가 들어가지 않았는지, 포스터에 넣었을 때 필요한 여백이 있는지 확인합니다.',
    sources:[['ChatGPT 이미지 만들기 및 편집하기','https://help.openai.com/ko-kr/articles/11084440-images-in-chatgpt']]
  }
};

const dialog = document.querySelector('#guideDialog');
const dialogBody = document.querySelector('#guideDialogBody');
const closeDialog = document.querySelector('#closeGuideDialog');

function renderGuide(guide) {
  const sectionHtml = guide.sections.map((section) => `
    <section class="guide-detail-section">
      <h3>${section.title}</h3>
      <ol>${section.list.map((item) => `<li>${item}</li>`).join('')}</ol>
    </section>`).join('');
  const promptHtml = guide.prompt ? `<h3>복사해서 사용할 수 있는 질문 예시</h3><div class="guide-prompt">${guide.prompt}</div>` : '';
  const calloutHtml = guide.callout ? `<div class="guide-callout ${guide.tag.includes('WI-FI') || guide.tag.includes('ACCESS') ? 'guide-warning' : ''}">${guide.callout}</div>` : '';
  const sourcesHtml = `<div class="guide-sources"><strong>공식 참고 자료</strong>${guide.sources.map(([label, url]) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`).join('')}</div>`;
  dialogBody.innerHTML = `<article class="guide-dialog-content"><p class="guide-eyebrow">${guide.tag}</p><h2 id="guideDialogTitle">${guide.title}</h2><p class="guide-intro">${guide.intro}</p>${sectionHtml}${promptHtml}${calloutHtml}<div class="guide-test">${guide.test}</div>${sourcesHtml}</article>`;
}

document.querySelectorAll('.guide-open').forEach((button) => {
  button.addEventListener('click', () => {
    const guide = guides[button.dataset.guideId];
    if (!guide) return;
    renderGuide(guide);
    dialog.showModal();
  });
});
closeDialog.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

// 신청 폼: 실제 전송 없이 화면에 접수 완료 상태를 표시합니다.
const requestForm = document.querySelector('#requestForm');
const requestType = document.querySelector('#requestType');
const deviceFieldWrap = document.querySelector('#deviceFieldWrap');
const deviceType = document.querySelector('#deviceType');
const issueTitleLabel = document.querySelector('#issueTitleLabel');
const issueTitle = document.querySelector('#issueTitle');
const problemText = document.querySelector('#problemText');
const formNotice = document.querySelector('#formNotice');

function updateRequestMode() {
  const isSuggestion = requestType.value === 'suggest';
  deviceFieldWrap.hidden = isSuggestion;
  deviceType.required = false;
  issueTitleLabel.firstChild.textContent = isSuggestion ? '추가하고 싶은 안내 주제' : '어떤 도움이 필요한가요?';
  issueTitle.placeholder = isSuggestion
    ? '예: 크롬북 화면 녹화 방법'
    : '예: 학교 사이트에 로그인되지 않아요';
  problemText.placeholder = isSuggestion
    ? '어떤 상황에서 이 안내가 필요할지, 사이트에 어떤 내용을 추가하면 좋을지 적어 주세요.'
    : '어떤 작업을 하다가 문제가 발생했는지, 화면에 어떤 문구가 표시되는지 적어 주세요.';
}
requestType.addEventListener('change', updateRequestMode);
updateRequestMode();

requestForm.addEventListener('submit', (event) => {
  // 화면상 접수 완료 상태를 보여 주는 동작입니다. 외부 서버로는 전송하지 않습니다.
  event.preventDefault();
  formNotice.classList.remove('notice-warning', 'notice-demo');

  const title = issueTitle.value.trim();
  const details = problemText.value.trim();
  if (title.length < 2) {
    formNotice.textContent = '제목을 2글자 이상 입력해 주세요.';
    issueTitle.focus();
    return;
  }
  if (details.length < 5) {
    formNotice.textContent = '상황을 5글자 이상으로 구체적으로 적어 주세요.';
    problemText.focus();
    return;
  }
  if (details.length > 2500 || title.length > 100) {
    formNotice.textContent = '제목은 100자, 설명은 2,500자 이내로 작성해 주세요.';
    return;
  }

  formNotice.classList.remove('notice-warning', 'notice-demo');
  formNotice.classList.add('notice-success');
  formNotice.textContent = '신청이 성공적으로 접수되었습니다. 소중한 의견을 보내주셔서 감사합니다.';
  requestForm.reset();
  updateRequestMode();
});

// 웹사이트 사용 방법 영상 (로컬 MP4).
const videoDialog = document.querySelector('#videoDialog');
const videoDialogTitle = document.querySelector('#videoDialogTitle');
const videoFrameWrap = document.querySelector('#videoFrameWrap');
const videoCaption = document.querySelector('#videoCaption');
const closeVideoDialog = document.querySelector('#closeVideoDialog');
const defaultLocalVideoMarkup = videoFrameWrap.innerHTML;

function openLocalHowToVideo() {
  videoDialogTitle.textContent = '웹사이트 사용 방법';
  videoFrameWrap.className = 'video-frame video-frame-local';
  videoFrameWrap.innerHTML = defaultLocalVideoMarkup;
  videoCaption.textContent = '검색 → 해결 안내 → 단계별 따라 하기 → 도움 신청 또는 새 문제 제안 순서로 이용하세요. 이 영상은 화면 설명 중심이며 음성은 없습니다.';
  videoDialog.showModal();
  const video = videoFrameWrap.querySelector('video');
  if (video) video.play().catch(() => {});
}

document.querySelector('#openHowToVideo').addEventListener('click', openLocalHowToVideo);

closeVideoDialog.addEventListener('click', () => {
  const video = videoFrameWrap.querySelector('video');
  if (video) { video.pause(); video.currentTime = 0; }
  videoDialog.close();
});
videoDialog.addEventListener('click', (event) => {
  if (event.target === videoDialog) {
    const video = videoFrameWrap.querySelector('video');
    if (video) { video.pause(); video.currentTime = 0; }
    videoDialog.close();
  }
});
videoDialog.addEventListener('close', () => {
  const video = videoFrameWrap.querySelector('video');
  if (video) { video.pause(); video.currentTime = 0; }
});
