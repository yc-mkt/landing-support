/* 로봇활용 제조혁신 지원사업 랜딩 (전호영)
 * 식스샵: TARGET_PATH + PAGE_ID가 모두 맞을 때만 본문을 바꾼다. PAGE_ID가 비어 있으면 식스샵에서는 동작하지 않는다.
 * 단독 미리보기: robot/index.html (#yc-robot-standalone)
 */
(function () {
  'use strict';
  var TARGET_PATH = '/robot27';
  var PAGE_ID = 'page2768172'; // 식스샵 /robot27
  var HOST_ID = 'yc-robot-root';
  var VER = '20261214-01';
  var BASE = (document.currentScript && document.currentScript.src || 'https://yc-mkt.github.io/landing-support/robot/robot.js').replace(/robot\.js.*$/, '');
  var FORM = 'https://wkf.ms/4i5fr8k';
  var SMART = 'https://www.ycgroup.co.kr/smart-factory-2027';
  var NOTICE = 'https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1073236&cbIdx=310';

  var PROC = [
    ['tending', '머신텐딩', '가공기 앞에 사람이 붙어 있나요?', ['CNC 소재 투입·배출', 'MCT 가공 후 절삭유 제거', '축가공 연속라인 로딩·언로딩']],
    ['weld-main', '용접', '용접사를 구하기 어려우신가요?', ['파이프·강관 내외면 용접', '후크·턴테이블 용접', '레이저·스팟 복합 용접']],
    ['transfer', '이송', '부품 나르는 일에 인력이 묶여 있나요?', ['빈피킹', '베어링 부품 투입·이송', '도금라인 이송']],
    ['assembly', '조립', '같은 조립을 하루 종일 반복하나요?', ['베어링 조립', '전자부품 조립 라인', '리벳팅']],
    ['inspect', '검사', '눈으로만 검사하고 있나요?', ['납땜부 비전 검사', '자동차 내장재 비전 검사', 'PCB 검사 공급']],
    ['packing', '포장·적재', '박스를 사람이 담고 쌓고 있나요?', ['제품 포장', '팔레트 적재']],
    ['label', '라벨 부착', '라벨을 손으로 붙이고 있나요?', ['생산라인 라벨 부착', '제품 라벨 부착']],
    ['polish', '연마·청소', '분진 작업을 사람이 하고 있나요?', ['스프링 연마', '출하 전 표면 청소', '용접부 사상']],
    ['forging', '단조·프레스', '뜨겁고 위험한 작업이 남아 있나요?', ['단조 이형제 분사', '프레스 투입·배출']]
  ];
  var WELD = [
    ['w-pipe', '파이프·원통 용접', '로테이터 연동 협동로봇 용접설비'],
    ['w-laser', '레이저·스팟 복합 용접', '협동로봇 2대가 핸들링과 용접 분담'],
    ['weld', '턴테이블 용접', '회전 장치 연동 원형 용접'],
    ['w-port', '휴대형 용접로봇', '자석 베이스로 부착 (시제품)']
  ];
  var HYPER = [
    ['디지털트윈', '실제 로봇과 똑같이 움직이는 가상 로봇'],
    ['실시간 구동', '만든 프로그램을 실제 로봇에서 바로 실행'],
    ['실시간 모니터링', '로봇 동작·툴 상태·센서를 한 화면에서'],
    ['충돌 회피', '실행 전 간섭·충돌 확인'],
    ['현장 보정', '실제 위치 몇 점만 찍으면 나머지 자동 재계산'],
    ['브랜드 무관', '여러 제조사 로봇을 한 SW로']
  ];
  var CHECK = ['국내 중소·중견 제조기업', '로봇 설치 장소의 공장등록증 보유', '국세·지방세 완납', '금융기관 채무불이행 없음', '이미 지원받은 내용과 겹치지 않음', '정부 지원사업 참여제한 중이 아님'];
  var FAQ = [
    ['지금 신청할 수 있나요?', '네. 2026년 12월 11일부터 2027년 1월 21일(목) 17시까지 접수합니다. 마감일은 접속이 몰리니 2~3일 전 제출을 권장합니다. (중소벤처기업부 공고 제2026-662호)'],
    ['로봇 본체만 살 수 있나요?', '지원 대상은 로봇자동화시스템 설치입니다. 로봇 본체, 그리퍼, 주변설비, 전기장비, 안전설비, 설치비가 사업비에 포함됩니다.'],
    ['SW도 사업비에 넣을 수 있나요?', '일반 과제는 로봇 운용에 필수적인 기본 구동 SW만 로봇 부속품으로 인정되고, SW 개발·커스터마이징은 인정되지 않습니다. AI 기술 활용 과제는 AI SW 개발·구매비를 총사업비 15% 이내로 편성할 수 있으며, 인정 여부는 평가위원회가 판단합니다.'],
    ['10년 넘은 로봇 교체도 되나요?', '네. 내용연수 10년 이상인 로봇을 신규 로봇으로 교체하는 경우도 일반 과제로 신청할 수 있습니다. 노후 증빙자료가 필요합니다.'],
    ['공장이 두 곳이면 어떻게 하나요?', '사업자번호로 구분되는 사업장별로 신청합니다. 종된 사업장은 사업자단위과세 적용 종된 사업장 명세를 제출하면 신청할 수 있습니다.'],
    ['스마트공장과 같이 받을 수 있나요?', '네. 2027년 공고에 스마트공장 구축 사업과 동시 신청·수행이 가능하다고 명시되어 있습니다. 이미 지원받은 내용과 유사하거나 중복되면 제외됩니다.']
  ];

  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function cta(t, c) { return '<a class="btn ' + (c || '') + '" data-form href="' + FORM + '" target="_blank" rel="noopener">' + t + '</a>'; }
  function rows(a) { return a.map(function (r) { return '<tr><th scope="row">' + r[0] + '</th><td>' + r[1] + '</td></tr>'; }).join(''); }

  function html() {
    return '' +
    '<div class="bar"><div class="w">2027 로봇활용 제조혁신 지원사업 공고 <span>접수 마감 2027년 1월 21일(목) 17시</span></div></div>' +
    '<section class="hero"><img src="' + BASE + 'img/hero.jpg" alt="협동로봇 두 대가 강관을 용접하는 현장"><div class="shade"></div><div class="w hero-in">' +
      '<p class="kick">2027년 공고 시작 · 191개 내외 선정</p><h1>2027 로봇활용 제조혁신<br>지원사업, 지금 신청하세요</h1>' +
      '<p class="sub">로봇 도입비 정부지원 최대 2.5억 원.<br>1월 21일 마감 전, 우리 공정에 맞는 구성부터 상담받으세요.</p>' +
      cta('우리 공정 로봇 진단 신청', 'inv') +
      '<dl class="nums"><div><dt>과제당 정부지원</dt><dd>최대 2.5억</dd></div><div><dt>총사업비 대비</dt><dd>최대 50%</dd></div><div><dt>접수 마감</dt><dd>1월 21일</dd></div></dl>' +
    '</div></section>' +

    '<section class="s" id="process"><div class="w"><p class="kick">YC가 잘하는 9개 공정</p><h2>우리 공장의 이 작업,<br>로봇으로 구축할 수 있습니다</h2><div class="cards">' +
      PROC.map(function (p) {
        return '<article class="card"><img src="' + BASE + 'img/' + p[0] + '.jpg" alt="' + p[1] + ' 로봇 자동화 현장" loading="lazy"><div class="cb"><h3>' + p[1] + '</h3><p>' + p[2] + '</p><b>구축 가능한 예시</b><ul>' + p[3].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></article>';
      }).join('') +
    '</div><p class="note">사진은 공정별 적용 예시입니다.</p><div class="c">' + cta('이 공정으로 상담하기') + '</div></div></section>' +

    '<section class="s alt" id="weld"><div class="w"><p class="kick">용접 특화</p><h2>사람 구하기 가장 어려운 용접,<br>방식별로 준비돼 있습니다</h2><div class="cards four">' + WELD.map(function (x) { return '<article class="card"><img src="' + BASE + 'img/' + x[0] + '.jpg" alt="' + x[1] + '" loading="lazy"><div class="cb"><h3>' + x[1] + '</h3><p>' + x[2] + '</p></div></article>'; }).join('') + '</div><div class="c">' + cta('용접 자동화 상담하기') + '</div></div></section>' +

    '<section class="s dark" id="calc"><div class="w"><h2>얼마까지 지원받을 수 있나요?</h2><div class="max"><div><span>정부지원금</span><b>최대 2.5억 원</b></div><div><span>지원비율</span><b>최대 50%</b></div><div><span>최대 지원 시 총사업비</span><b>5억 원</b></div></div><p class="note">중소벤처기업부 공고 제2026-662호 「2027년도 로봇활용 제조혁신 지원사업 공고」 기준. 총사업비의 50% 이상은 기업 부담이며 부가세는 별도입니다. 지원금은 사업비 심의에 따라 조정될 수 있습니다.</p></div></section>' +

    '<section class="s"><div class="w"><h2>새로 도입해도,<br>낡은 로봇을 바꿔도</h2><div class="three">' +
      '<div class="box"><h3>신규 도입</h3><p>생산성·품질 향상,<br>산업재해 감소 목적의 로봇 도입</p></div>' +
      '<div class="box"><h3>노후 로봇 교체</h3><p>내용연수 10년 이상 로봇을<br>신규 로봇으로 교체</p></div>' +
      '<div class="box"><h3>AI 기술 활용</h3><p>AI로 공정을 최적화하는<br>로봇 시스템 구축</p></div></div></div></section>' +

    '<section class="s alt" id="items"><div class="w"><h2>이렇게 구성할 수 있습니다</h2><div class="three two2">' +
      '<div class="box"><h3>일반 과제</h3><ul class="ul">' +
        '<li>로봇 본체 · 그리퍼 · 센서</li><li>주변설비 (컨베이어 · 지그 · 팔레트)</li><li>전기장비 (PLC · 제어판넬)</li><li>안전설비 (안전펜스 · 라이트커튼)</li><li>설치비 (내부 인력 · 운반비)</li><li><b>ENCY Hyper</b> 로봇 구동 SW</li></ul></div>' +
      '<div class="box"><h3>AI 기술 활용 과제</h3><ul class="ul">' +
        '<li>일반 과제 구성 전체</li><li><b>AI SW 구매</b> (ENCY Hyper · ENCY Robot)</li><li><b>AI SW 개발</b> (공정 맞춤 개발 · 커스터마이징)</li><li>AI 비전 · 공정 최적화</li></ul></div>' +
    '</div><p class="note">2027년 공고 기준 · 설치비, AI SW 개발·구매비는 각각 총사업비 15% 이내 · 일반 과제의 SW는 로봇 운용에 필수적인 기본 구동 SW만 인정 · SW 인정 여부는 사업비 심의·평가위원회 판단</p></div></section>' +

    '<section class="s" id="hyper"><div class="w"><p class="kick">ENCY Hyper</p><h2>로봇을 화면에서 만들고,<br>현장에서 바로 움직입니다</h2><div class="three">' +
      HYPER.map(function (x) { return '<div class="box"><h3>' + x[0] + '</h3><p>' + x[1] + '</p></div>'; }).join('') +
    '</div><p class="note">ENCY Hyper: ENCY Software의 로봇 디지털트윈·실시간 제어 SW, YC 국내 총판 · 가점 항목 지능형 공정모델 중 「디지털트윈 기반 온라인 티칭 혼류생산 표준공정모델」 연계 검토 가능</p><div class="c">' + cta('ENCY Hyper 구성 상담하기') + '</div></div></section>' +

    '<section class="s"><div class="w"><h2>우리 공장도 신청할 수 있을까?</h2><div class="chk">' +
      CHECK.map(function (t, i) { return '<label for="yr-c' + i + '"><input type="checkbox" id="yr-c' + i + '"><span>' + t + '</span></label>'; }).join('') +
      '</div><p class="cr" id="yr-cr" aria-live="polite"></p><div class="c">' + cta('신청 자격 확인받기') + '</div>' +
      '<h3 class="mt">가점 항목 (항목당 2점, 최대 6점)</h3><ul class="tags"><li>뿌리기업</li><li>스마트그린산업단지 입주</li><li>로봇 엔지니어링 컨설팅 수행</li><li>지능형 공정모델 활용</li><li>글로벌 강소기업 1,000+</li><li>국내복귀기업</li><li>특별재난 산불 피해기업</li></ul></div></section>' +

    '<section class="s alt"><div class="w"><h2>진단부터 완료보고까지 한 팀으로</h2><ol class="step"><li><b>현장 진단</b>공정과 작업 시간을 보고 로봇 적용 판단</li><li><b>사전 검증</b>ENCY Robot · ENCY Hyper로 동선·간섭·작업 시간 시뮬레이션</li><li><b>설계·구축</b>그리퍼·지그·전장·안전설비와 현장 설치</li><li><b>사업 관리</b>사업계획서, 정산, 완료보고</li></ol></div></section>' +

    '<section class="s"><div class="w"><h2>2027년 일정</h2><div class="tb"><table>' + rows([
      ['접수', '2026년 12월 11일 ~ 2027년 1월 21일(목) 17시'], ['사업설명회', '12/14 대구 · 12/15 안산 · 12/16 부산 · 12/17 대전 · 12/18 광주'], ['평가', '서류 검토 → 서면평가 → 발표평가 → 현장평가·사업비 심의'], ['구축 기간', '협약일 ~ 2027년 11월'], ['의무', '관련 교육 1회 이상 수료']
    ]) + '</table></div><h3 class="mt">미리 준비할 서류</h3><ul class="tags"><li>공장등록증 (로봇 설치 장소)</li><li>2024·2025년 재무제표</li><li>사업자등록증명원</li><li>국세·지방세 완납증명</li><li>기업규모 확인서</li><li>견적서·비교견적</li><li>공정 동영상 (2분 이내)</li></ul><p class="note"><a href="' + NOTICE + '" target="_blank" rel="noopener">2027년 공고 원문 보기</a></p></div></section>' +

    '<section class="s faq"><div class="w"><h2>자주 묻는 질문</h2>' + FAQ.map(function (f) { return '<details><summary>' + esc(f[0]) + '</summary><p>' + esc(f[1]) + '</p></details>'; }).join('') + '</div></section>' +

    '<section class="s alt" id="smart"><div class="w"><p class="kick">로봇과 함께 준비</p><h2>스마트공장도<br>동시에 받을 수 있습니다</h2><div class="three two2"><div class="box"><h3>로봇활용 제조혁신</h3><p class="big">최대 2.5억 원</p><p>로봇, 주변설비, 전기·안전설비</p></div><div class="box"><h3>스마트공장 구축지원</h3><p class="big">최대 2억 원</p><p>Smart Line(MES), 현장 단말, 설비 연동</p><p><a class="sub-btn" data-smart href="' + SMART + '" target="_blank" rel="noopener">2027 스마트공장 지원사업 보기</a></p></div></div><p class="note">2027년 로봇사업·스마트공장 공고 기준. 같은 설비·SW는 중복 편성할 수 없습니다.</p></div></section>' +

    '<section class="s end"><div class="w"><h2>우리 공정에 맞는 로봇,<br>먼저 확인하세요</h2>' + cta('로봇 진단 신청', 'inv') + '<p class="tel">문의 010-8698-1235 · hyj@ycgroup.co.kr</p></div></section>' +
    '<div class="mob">' + cta('로봇 진단 신청') + '</div>';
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
    function chk() { var n = r.querySelectorAll('.chk input:checked').length; $('yr-cr').textContent = n === CHECK.length ? '기본 요건을 모두 갖추셨습니다. 공정 진단으로 이어가세요.' : n ? (CHECK.length - n) + '개 항목은 상담에서 확인해 드립니다.' : ''; }
    r.querySelectorAll('.chk input').forEach(function (i) { i.addEventListener('change', chk); });
    r.querySelectorAll('[data-smart]').forEach(function (a) { a.addEventListener('click', function () { if (window.gtag) window.gtag('event', 'robot_smartfactory_click'); }); });
    r.querySelectorAll('[data-form]').forEach(function (a) { utm(a); a.addEventListener('click', function () { utm(a); if (window.gtag) window.gtag('event', 'robot_form_click'); }); });
  }
  function mount(parent) {
    if (document.getElementById(HOST_ID)) return;
    var h = document.createElement('div'); h.id = HOST_ID; h.style.cssText = 'display:block;width:100%;visibility:hidden';
    var r = h.attachShadow({ mode: 'open' }), l = document.createElement('link'), d = document.createElement('div');
    if (!document.getElementById('yr-font')) { var f = document.createElement('link'); f.id = 'yr-font'; f.rel = 'stylesheet'; f.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;800&display=swap'; document.head.appendChild(f); }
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
