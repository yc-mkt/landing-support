/* 로봇활용 제조혁신 지원사업 랜딩 (전호영)
 * 식스샵: TARGET_PATH + PAGE_ID가 모두 맞을 때만 본문을 바꾼다. PAGE_ID가 비어 있으면 식스샵에서는 동작하지 않는다.
 * 단독 미리보기: robot/index.html (#yc-robot-standalone)
 */
(function () {
  'use strict';
  var TARGET_PATH = '/robot';
  var PAGE_ID = ''; // 식스샵 페이지를 만든 뒤 'page숫자' 입력
  var HOST_ID = 'yc-robot-root';
  var VER = '20261201-03';
  var BASE = (document.currentScript && document.currentScript.src || 'https://yc-mkt.github.io/landing-support/robot/robot.js').replace(/robot\.js.*$/, '');
  var FORM = 'https://wkf.ms/4i5fr8k';
  var NOTICE = 'https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1063884&parentSeq=1063884';

  var PROC = [
    ['tending', '머신텐딩', '가공기 앞에 사람이 붙어 있나요?', ['CNC 소재 투입·배출', 'MCT 가공 후 절삭유 제거', '축가공 연속라인 로딩·언로딩']],
    ['weld-main', '용접', '용접사를 구하기 어려우신가요?', ['파이프·강관 내외면 용접', '후크·턴테이블 용접', '레이저·스팟 복합 용접']],
    ['transfer', '이송', '부품 나르는 일에 인력이 묶여 있나요?', ['빈피킹', '베어링 부품 투입·이송', '도금라인 이송']],
    ['assembly', '조립', '같은 조립을 하루 종일 반복하나요?', ['베어링 조립', '전자부품 조립 라인', '리벳팅']],
    ['inspect', '검사', '눈으로만 검사하고 있나요?', ['납땜부 비전 검사', '자동차 내장재 비전 검사', 'PCB 검사 공급']],
    ['packing', '포장·적재', '박스를 사람이 담고 쌓고 있나요?', ['제품 포장', '팔레트 적재']],
    ['label', '라벨 부착', '라벨을 손으로 붙이고 있나요?', ['생산라인 라벨 부착', '제품 라벨 부착']],
    ['polish', '연마·청소', '분진 작업을 사람이 하고 있나요?', ['스프링 연마 (실증)', '출하 전 표면 청소', '용접부 사상 (과제 진행 중)']],
    ['forging', '단조·프레스', '뜨겁고 위험한 작업이 남아 있나요?', ['단조 이형제 분사', '프레스 투입·배출 (과제 진행 중)']]
  ];
  var WELD = [
    ['w-pipe', '파이프·원통 용접', '로테이터 연동 협동로봇 용접설비'],
    ['w-laser', '레이저·스팟 복합 용접', '협동로봇 2대가 핸들링과 용접 분담'],
    ['weld', '턴테이블 용접', '회전 장치 연동 원형 용접'],
    ['w-port', '휴대형 용접로봇', '자석 베이스로 부착 (시제품)']
  ];
  var GOV = [
    ['2026', '로봇활용 제조혁신 지원사업', '레이저·MIG 복합 용접'],
    ['2026', '로봇활용 제조혁신 지원사업', '프레스 투입·성형·배출'],
    ['2024', '첨단 제조로봇 실증사업', '항공 부품 검사·리벳팅'],
    ['2024', '첨단 제조로봇 실증사업', '자동차 부품 로딩·언로딩'],
    ['2024', '뿌리기업 맞춤형 로봇 보급 (경남)', '단조 이형제 분사'],
    ['2023', '제조로봇 선도보급 실증사업', '도금 공정 로딩·언로딩'],
    ['2023', '제조로봇 플러스', 'MCT 머신텐딩'],
    ['2021', '제조로봇 플러스 실증사업', '스프링 연마']
  ];
  var CHECK = ['국내 중소·중견 제조기업', '로봇 설치 장소의 공장등록증 보유', '국세·지방세 완납', '금융기관 채무불이행 없음', '이미 지원받은 내용과 겹치지 않음', '정부 지원사업 참여제한 중이 아님'];
  var FAQ = [
    ['지금 신청할 수 있나요?', '2026년 접수는 2026년 1월 22일에 끝났습니다. 다음 공고에 맞춰 공정 진단과 서류 준비를 미리 진행합니다.'],
    ['로봇 본체만 살 수 있나요?', '공정 자동화 시스템 단위로 심사합니다. 그리퍼, 주변설비, 안전설비까지 함께 설계합니다.'],
    ['10년 넘은 로봇 교체도 되나요?', '2026년 기준, 내용연수 10년 이상인 로봇의 교체도 대상입니다. 노후 증빙자료가 필요합니다.'],
    ['공장이 두 곳이면 어떻게 하나요?', '사업자번호로 구분되는 사업장별로 신청합니다. 종된 사업장도 가능합니다.'],
    ['외산 로봇도 되나요?', '2026년 공고문에 국산·외산 제한 문구는 없습니다. 공고별 관리지침에서 최종 확인합니다.'],
    ['스마트공장과 같이 받을 수 있나요?', '2026년 공고 기준, 정부형 스마트공장 등과 동시수행이 가능합니다. 같은 설비·SW를 두 사업에 중복 편성할 수 없으며 다음 공고에서 다시 확인합니다.']
  ];

  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function cta(t, c) { return '<a class="btn ' + (c || '') + '" data-form href="' + FORM + '" target="_blank" rel="noopener">' + t + '</a>'; }
  function rows(a) { return a.map(function (r) { return '<tr><th scope="row">' + r[0] + '</th><td>' + r[1] + '</td></tr>'; }).join(''); }

  function html() {
    return '' +
    '<div class="bar"><div class="w">2027 로봇 지원사업 사전 상담 <span>2026년 공고 기준</span></div></div>' +
    '<section class="hero"><img src="' + BASE + 'img/hero.jpg" alt="협동로봇 두 대가 강관을 용접하는 현장"><div class="shade"></div><div class="w hero-in">' +
      '<p class="kick">로봇활용 제조혁신 지원사업</p><h1>로봇 도입비의 절반,<br>정부가 최대 2.5억 원까지</h1>' +
      '<p class="sub">머신텐딩부터 용접·검사·적재까지.<br>우리 공정에 로봇이 맞는지 먼저 확인하세요.</p>' +
      cta('우리 공정 로봇 진단 신청') +
      '<dl class="nums"><div><dt>총사업비 대비</dt><dd>50%</dd></div><div><dt>과제당 최대</dt><dd>2.5억 원</dd></div><div><dt>2026년 선정 규모</dt><dd>180개 내외</dd></div></dl>' +
    '</div></section>' +

    '<section class="s" id="process"><div class="w"><p class="kick">YC가 잘하는 9개 공정</p><h2>우리 공장의 이 작업,<br>로봇으로 구축할 수 있습니다</h2><div class="cards">' +
      PROC.map(function (p) {
        return '<article class="card"><img src="' + BASE + 'img/' + p[0] + '.jpg" alt="' + p[1] + ' 로봇 자동화 현장" loading="lazy"><div class="cb"><h3>' + p[1] + '</h3><p>' + p[2] + '</p><b>구축 가능한 예시</b><ul>' + p[3].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></article>';
      }).join('') +
    '</div><p class="note">로봇 SI 협력 파트너 올댓오토메이션 수행 사례입니다. 시제품·실증·진행 중 과제는 따로 표시했습니다.</p><div class="c">' + cta('이 공정으로 상담하기') + '</div></div></section>' +

    '<section class="s alt" id="weld"><div class="w"><p class="kick">용접 특화</p><h2>사람 구하기 가장 어려운 용접,<br>방식별로 준비돼 있습니다</h2><div class="cards four">' + WELD.map(function (x) { return '<article class="card"><img src="' + BASE + 'img/' + x[0] + '.jpg" alt="' + x[1] + '" loading="lazy"><div class="cb"><h3>' + x[1] + '</h3><p>' + x[2] + '</p></div></article>'; }).join('') + '</div><div class="c">' + cta('용접 자동화 상담하기') + '</div></div></section>' +

    '<section class="s" id="ref"><div class="w"><p class="kick">로봇 SI 협력 파트너 올댓오토메이션</p><h2>정부 로봇 지원사업<br>공급기업 참여 8건</h2><div class="tb gov"><table>' + GOV.map(function (g) { return '<tr><th scope="row">' + g[0] + '</th><td>' + g[1] + '</td><td><b>' + g[2] + '</b></td></tr>'; }).join('') + '</table></div><p class="note">협력 파트너의 협약연도·공급기업 참여 기준 (YC코퍼레이션과 MOU 체결). 2026년 과제는 협약 기준입니다.</p>' +
    '<h3 class="mt">협력 파트너 거래·협력업체 등록</h3><ul class="tags"><li>한화오션</li><li>삼성중공업</li><li>셰플러코리아</li><li>NSK-KOREA</li><li>한화모멘텀</li><li>DN솔루션즈</li><li>스맥</li></ul><h3 class="mt">기술·인증</h3><ul class="tags"><li>특허 등록 5건</li><li>특허 출원 2건</li><li>ISO 9001·14001·45001</li><li>벤처기업</li><li>기업부설연구소</li><li>뿌리기업</li><li>소재부품장비 전문기업</li><li>한화로보틱스 경남 총판</li></ul></div></section>' +

    '<section class="s dark" id="calc"><div class="w two"><div><h2>얼마까지<br>지원받을 수 있나요?</h2><label class="rl" for="yr-range">총사업비 (예시) <b id="yr-t"></b></label><input id="yr-range" type="range" min="0.5" max="8" step="0.5" value="5"><div class="rs"><span>5천만 원</span><span>8억 원</span></div></div>' +
      '<div class="res"><div><span>정부지원</span><b id="yr-g"></b></div><div><span>기업부담</span><b id="yr-c"></b></div></div></div>' +
      '<div class="w"><p class="note">2026년 공고 기준, 부가세 별도. 사업비 심의에 따라 조정될 수 있습니다.</p></div></section>' +

    '<section class="s"><div class="w"><h2>새로 도입해도,<br>낡은 로봇을 바꿔도</h2><div class="three">' +
      '<div class="box"><h3>신규 도입</h3><p>생산성·품질 향상,<br>산업재해 감소 목적의 로봇 도입</p></div>' +
      '<div class="box"><h3>노후 로봇 교체</h3><p>내용연수 10년 이상 로봇을<br>신규 로봇으로 교체</p></div>' +
      '<div class="box"><h3>AI 기술 활용</h3><p>AI로 공정을 최적화하는<br>로봇 시스템 구축</p></div></div></div></section>' +

    '<section class="s alt"><div class="w"><h2>로봇만이 아니라<br>주변설비까지</h2><div class="tb"><table>' + rows([
      ['로봇', '협동·다관절·스카라·직교·병렬·무인이송 로봇, 그리퍼, 센서'],
      ['주변설비', '컨베이어, 지그, 팔레트'],
      ['전기장비', 'PLC, 제어판넬, 전장박스'],
      ['안전설비', '안전펜스, 안전센서, 라이트커튼'],
      ['설치비', '인건비·운반비 (총사업비 15% 이내)'],
      ['SW', '일반형은 기본 구동 라이선스만, AI형은 AI SW 총사업비 15% 이내'],
      ['필수 비용', '감리·정산 수수료']
    ]) + '</table></div><p class="note">2026년 공고 기준</p></div></section>' +

    '<section class="s"><div class="w"><h2>우리 공장도 신청할 수 있을까?</h2><div class="chk">' +
      CHECK.map(function (t, i) { return '<label for="yr-c' + i + '"><input type="checkbox" id="yr-c' + i + '"><span>' + t + '</span></label>'; }).join('') +
      '</div><p class="cr" id="yr-cr" aria-live="polite"></p><div class="c">' + cta('신청 자격 확인받기') + '</div>' +
      '<h3 class="mt">가점 항목 (항목당 2점, 최대 6점)</h3><ul class="tags"><li>뿌리기업</li><li>스마트그린산업단지 입주</li><li>로봇 엔지니어링 컨설팅 수행</li><li>지능형 공정모델 활용</li><li>글로벌 강소기업 1,000+</li><li>국내복귀기업</li><li>특별재난 산불 피해기업</li></ul></div></section>' +

    '<section class="s alt"><div class="w"><h2>진단부터 감리까지 한 팀으로</h2><ol class="step"><li><b>현장 진단</b>공정 영상과 작업 시간을 보고 로봇 적용 판단</li><li><b>사전 검증</b>Ency Robot(OLP)으로 동선·간섭·작업 시간 시뮬레이션</li><li><b>설계·구축</b>그리퍼·지그·전장·안전설비와 현장 설치</li><li><b>사업 관리</b>사업계획서, 감리·정산, 완료보고</li></ol></div></section>' +

    '<section class="s"><div class="w"><h2>MES는 스마트공장,<br>로봇은 로봇 사업으로</h2><div class="three two2"><div class="box"><h3>스마트공장 구축지원</h3><p>Smart Line(MES), 현장 단말, 설비 연동</p></div><div class="box"><h3>로봇활용 제조혁신</h3><p>로봇, 주변설비, 전기·안전설비</p></div></div><p class="note">2026년 공고 기준 동시수행 가능. 같은 설비·SW는 중복 편성할 수 없으며, 다음 공고에서 다시 확인합니다.</p></div></section>' +

    '<section class="s alt"><div class="w"><h2>2026년에는 이렇게 진행됐습니다</h2><div class="tb"><table>' + rows([
      ['공고·접수 시작', '2025년 12월 9일'], ['접수 마감', '2026년 1월 22일 17시'], ['평가', '서류 → 서면 → 발표 → 현장·사업비'], ['협약·구축', '협약일 ~ 2026년 11월'], ['의무', '로봇 자동화 교육 1회 이상 수료']
    ]) + '</table></div><h3 class="mt">미리 준비할 서류</h3><ul class="tags"><li>공장등록증</li><li>최근 2개년 재무제표</li><li>사업자등록증명원</li><li>국세·지방세 완납증명</li><li>기업규모 확인서</li><li>견적서·비교견적</li><li>공정 동영상 (2분 이내)</li></ul><p class="note"><a href="' + NOTICE + '" target="_blank" rel="noopener">2026년 공고 원문 보기</a></p></div></section>' +

    '<section class="s"><div class="w"><h2>자주 묻는 질문</h2>' + FAQ.map(function (f) { return '<details><summary>' + esc(f[0]) + '</summary><p>' + esc(f[1]) + '</p></details>'; }).join('') + '</div></section>' +

    '<section class="s end"><div class="w"><h2>공정 영상 하나면<br>진단이 빨라집니다</h2>' + cta('로봇 진단 신청', 'inv') + '<p class="tel">문의 010-8698-1235 · hyj@ycgroup.co.kr</p></div></section>' +
    '<div class="mob">' + cta('로봇 진단 신청') + '</div>';
  }

  function won(x) { // 억 단위
    var man = Math.round(x * 10000), e = Math.floor(man / 10000), m = man % 10000;
    return (e ? e + '억' : '') + (e && m ? ' ' : '') + (m ? m.toLocaleString('ko-KR') + '만' : '') + ' 원';
  }
  function utm(a) { // Shadow DOM 안이라 공용 UTM 스크립트가 닿지 않아 직접 붙인다
    var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'], s = {}, q = new URLSearchParams(location.search);
    try { s = JSON.parse(sessionStorage.getItem('yc_utm') || '{}'); } catch (e) {}
    var u = new URL(FORM);
    keys.forEach(function (k) { var v = q.get(k) || s[k]; if (v) u.searchParams.set(k, v); });
    a.href = u.toString();
  }
  function wire(r) {
    var $ = function (i) { return r.getElementById(i); };
    function calc() { var t = +$('yr-range').value, g = Math.min(t / 2, 2.5); $('yr-t').textContent = won(t); $('yr-g').textContent = won(g) + (t >= 5 ? ' (한도)' : ''); $('yr-c').textContent = won(t - g); }
    $('yr-range').addEventListener('input', calc); calc();
    function chk() { var n = r.querySelectorAll('.chk input:checked').length; $('yr-cr').textContent = n === CHECK.length ? '기본 요건을 모두 갖추셨습니다. 공정 진단으로 이어가세요.' : n ? (CHECK.length - n) + '개 항목은 상담에서 확인해 드립니다.' : ''; }
    r.querySelectorAll('.chk input').forEach(function (i) { i.addEventListener('change', chk); });
    r.querySelectorAll('[data-form]').forEach(function (a) { utm(a); a.addEventListener('click', function () { utm(a); if (window.gtag) window.gtag('event', 'robot_form_click'); }); });
  }
  function mount(parent) {
    if (document.getElementById(HOST_ID)) return;
    var h = document.createElement('div'); h.id = HOST_ID; h.style.cssText = 'display:block;width:100%;visibility:hidden';
    var r = h.attachShadow({ mode: 'open' }), l = document.createElement('link'), d = document.createElement('div');
    l.rel = 'stylesheet'; l.href = BASE + 'robot.css?v=' + VER; d.className = 'yr'; d.innerHTML = html();
    l.onload = l.onerror = function () { h.style.visibility = 'visible'; };
    r.appendChild(l); r.appendChild(d); parent.appendChild(h); wire(r);
  }
  function run() {
    var solo = document.getElementById('yc-robot-standalone');
    if (solo) return mount(solo);
    var page = PAGE_ID && location.pathname.replace(/\/$/, '') === TARGET_PATH && document.getElementById(PAGE_ID);
    var host = document.getElementById(HOST_ID);
    if (!page) { if (host) host.remove(); return; }
    Array.prototype.forEach.call(page.children, function (c) { if (c.id !== HOST_ID) c.style.display = 'none'; });
    page.style.height = 'auto';
    mount(page);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  setInterval(run, 350); // 식스샵 SPA 이동 대응
})();
