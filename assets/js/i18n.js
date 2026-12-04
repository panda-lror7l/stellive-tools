/* =========================================================
   STELLIVE TOOLS — i18n.js
   한국어 / English / 日本語 문구 전환
   스텔 노트(stellive-portal)와 같은 오리진이라 언어 키를 그대로 나눠 쓴다.
   화면의 [data-i18n] · [data-i18n-html] · [data-i18n-aria] · [data-i18n-title]
   자리에 사전 값을 넣는다.
   ========================================================= */
(function () {
  "use strict";

  const KEY = "stellive-portal-lang";
  const LANGS = ["ko", "en", "ja"];

  // [한국어, English, 日本語]
  const DICT = {
    "page.title": [
      "스텔라이브 도구 · STELLIVE TOOLS — 팬 제작 도구 모음",
      "STELLIVE TOOLS — Fan-made tool collection",
      "STELLIVE TOOLS — ファンメイドツール集"
    ],
    "a11y.skip": ["본문으로 바로 가기", "Skip to content", "本文へスキップ"],

    /* 상단 퀵 전환 바 · 내비 */
    "qs.aria": ["스텔라이브 도구 전환", "STELLIVE tool switcher", "STELLIVEツール切り替え"],
    "qs.portal": ["스텔 노트", "StelNote", "StelNote"],
    "qs.music": ["뮤직", "Music", "ミュージック"],
    "qs.tools": ["도구 모음", "Tools", "ツール集"],
    "nav.home": ["맨 위로", "Back to top", "ページ上部へ"],
    "nav.aria": ["주요 섹션", "Main sections", "主なセクション"],
    "nav.tools": ["도구", "Tools", "ツール"],
    "nav.feeds": ["캘린더 주소", "Calendar feeds", "カレンダーURL"],
    "nav.more": ["더 보기", "More", "もっと見る"],
    "nav.license": ["라이선스", "License", "ライセンス"],
    "nav.repo": ["GitHub 저장소", "GitHub repository", "GitHubリポジトリ"],
    "nav.theme": ["테마 바꾸기", "Switch theme", "テーマを切り替え"],
    "nav.themeTitle": ["다크 / 라이트 테마", "Dark / light theme", "ダーク / ライトテーマ"],
    "nav.menuOpen": ["메뉴 열기", "Open menu", "メニューを開く"],
    "nav.menuClose": ["메뉴 닫기", "Close menu", "メニューを閉じる"],
    "nav.lang": ["언어", "Language", "言語"],

    /* 히어로 */
    "hero.badge": [
      "비공식 팬 제작 · UNOFFICIAL FAN PROJECT",
      "Unofficial fan project",
      "非公式ファンメイドプロジェクト"
    ],
    "hero.title1": ["스텔라이브", "STELLIVE", "STELLIVE"],
    "hero.title2": ["도구 모음", "Tools", "ツール集"],
    "hero.sub": [
      '스텔라이브를 좋아하는 마음으로 혼자 만든 <strong>무료 웹 도구 3종</strong>이에요.\n        <br class="br-pc">설치도, 가입도, 결제도 없이 주소만 열면 바로 써요.\n        <br class="br-pc">스텔 노트에서 고른 <strong>다크·라이트</strong>와 <strong>최애 상징색</strong>이 이 페이지에도 그대로 이어져요.',
      'Three <strong>free web tools</strong> made by one fan who loves STELLIVE.\n        <br class="br-pc">No install, no sign-up and no payment — just open the address.\n        <br class="br-pc">The <strong>dark / light</strong> theme and <strong>favorite color</strong> you picked in StelNote carry over to this page.',
      'STELLIVEが好きで一人で作った<strong>無料ウェブツール3種</strong>です。\n        <br class="br-pc">インストールも登録も支払いもなし、URLを開くだけ。<br class="br-pc">StelNoteで選んだ<strong>ダーク・ライト</strong>と<strong>推しカラー</strong>も、このページにそのまま引き継がれます。'
    ],
    "hero.cta1": ["스텔 노트부터 열기", "Open StelNote first", "StelNoteから開く"],
    "hero.cta2": ["도구 한눈에 보기", "See all tools", "ツールを一覧で見る"],
    "stats.tools": ["웹 도구", "Web tools", "ウェブツール"],
    "stats.members": ["활동 멤버", "Active members", "活動メンバー"],
    "stats.songs": ["공식 영상 곡", "Official songs", "公式楽曲"],
    "stats.feeds": ["캘린더 피드", "Calendar feeds", "カレンダーフィード"],
    "hero.made": [
      "만든 날짜 <strong>2026.12.01</strong>",
      "Made on <strong>2026.12.01</strong>",
      "制作日 <strong>2026.12.01</strong>"
    ],
    "hero.cost": [
      "서버비 <strong>0원</strong> · 정적 파일만",
      "Server cost <strong>0 won</strong> · static files only",
      "サーバー代<strong>0円</strong>・静的ファイルのみ"
    ],
    "hero.scroll": ["아래로", "Scroll down", "下へ"],

    /* 도구 */
    "tools.title": ["지금 바로 쓸 수 있는 것", "Ready to use right now", "今すぐ使えるもの"],
    "tools.desc": [
      "셋 다 같은 계정 없이 열려요. 스텔 노트에서 최애 상징색을 골랐다면 이 페이지의 포인트 컬러도 같이 바뀌어요.",
      "All three open without an account. If you picked a favorite color in StelNote, this page's accent color follows it.",
      "3つともアカウントなしで開けます。StelNoteで推しカラーを選んでいれば、このページのアクセントカラーも一緒に変わります。"
    ],
    "card1.kicker": ["대표 · STELNOTE", "FEATURED · STELNOTE", "代表・STELNOTE"],
    "card1.name": ["스텔 노트", "StelNote", "StelNote"],
    "card1.tag": ["팬 노트", "Fan note", "ファンノート"],
    "card1.desc": [
      "생일 D-DAY부터 멤버 도감, 연혁, 라이브, 오늘의 추천곡까지 — 스텔라이브를 한 페이지에 모은 노트예요.\n              치지직으로 로그인하면 내 팔로우·구독 기록도 볼 수 있어요.",
      "From birthday D-DAY to the member archive, history, live status and today's pick — a note that gathers STELLIVE on one page. Sign in with CHZZK to see your own follow and subscription record.",
      "誕生日D-DAYからメンバー図鑑・沿革・ライブ・今日のおすすめ曲まで、STELLIVEを1ページにまとめたノートです。CHZZKでログインすると、自分のフォロー・サブスク記録も見られます。"
    ],
    "card1.p1": [
      "생일·기념일 <b>1초 단위</b> D-DAY",
      "Birthday and anniversary D-DAY <b>to the second</b>",
      "誕生日・記念日のD-DAYを<b>1秒単位</b>で"
    ],
    "card1.p2": [
      "멤버 도감 <b>14명</b> · 연혁 타임라인",
      "Member archive <b>of 14</b> · history timeline",
      "メンバー図鑑<b>14人</b>・沿革タイムライン"
    ],
    "card1.p3": ["치지직 라이브 <b>ON AIR</b>", "CHZZK live <b>ON AIR</b>", "CHZZKライブ<b>ON AIR</b>"],
    "card1.p4": [
      "최애 상징색 테마 · 다크/라이트",
      "Favorite color theme · dark/light",
      "推しカラーテーマ・ダーク/ライト"
    ],
    "card.open": ["열기", "Open", "開く"],
    "card.repo": ["저장소", "Source", "ソース"],
    "card.useK": ["이럴 때 쓰세요", "Use it when", "こんな時に"],
    "card1.use": [
      "멤버 정보·실시간 방송·내 팔로우 기록까지 한 번에 보고 싶을 때",
      "You want member info, live status and your own follow record in one place",
      "メンバー情報・ライブ配信・自分のフォロー記録を一度に見たいとき"
    ],
    "card1.miniLabel": ["한 페이지에", "On one page", "1ページに"],
    "card1.mini1v": ["생일 · 기념일", "Birthdays & anniversaries", "誕生日・記念日"],
    "card1.mini2k": ["도감", "Archive", "図鑑"],
    "card1.mini2v": ["멤버 14명", "14 members", "メンバー14人"],
    "card1.mini3k": ["연혁", "History", "沿革"],
    "card1.mini3v": ["31건의 기록", "31 entries", "31件の記録"],
    "card1.mini4k": ["추천곡", "Track", "おすすめ曲"],
    "card1.mini4v": ["공식 영상 76곡", "76 official songs", "公式動画76曲"],
    "card1.miniFoot": [
      "치지직 로그인하면 내 기록까지",
      "Sign in with CHZZK for your record",
      "CHZZKログインで自分の記録も"
    ],

    "card2.kicker": ["CALENDAR", "CALENDAR", "カレンダー"],
    "card2.name": ["일정 캘린더", "Schedule calendar", "スケジュールカレンダー"],
    "card2.desc": [
      "생일·기념일·굿즈 일정에 확정 방송까지. 내 캘린더 앱에 <b>한 번만 구독</b>하면 매일 오전 9시에 알아서 갱신돼요.",
      "Birthdays, anniversaries, merch dates and confirmed streams. Subscribe <b>once</b> in your calendar app and it refreshes itself at 9 a.m. every day.",
      "誕生日・記念日・グッズ日程に確定配信まで。カレンダーアプリで<b>一度購読</b>すれば、毎朝9時に自動で更新されます。"
    ],
    "card2.p1": ["생일 14명 · 기념일 6건", "14 birthdays · 6 anniversaries", "誕生日14人・記念日6件"],
    "card2.p2": [
      "굿즈·행사 공지 자동 반영",
      "Merch and event notices added automatically",
      "グッズ・イベント告知を自動反映"
    ],
    "card2.p3": ["StelLight 확정 방송 연동", "Confirmed streams from StelLight", "StelLightの確定配信と連携"],
    "card2.use": [
      "생일·기념일·확정 방송을 내 폰 캘린더에 자동 저장하고 싶을 때",
      "You want birthdays, anniversaries and confirmed streams saved to your phone calendar",
      "誕生日・記念日・確定配信をスマホのカレンダーに自動で入れたいとき"
    ],

    "card3.kicker": ["MUSIC", "MUSIC", "ミュージック"],
    "card3.name": ["테마별 뮤직 플레이어", "Music player by theme", "テーマ別ミュージックプレーヤー"],
    "card3.desc": [
      "공식 유튜브 <b>76곡</b>을 테마와 멤버로 골라 듣는 미니 플레이어예요. 영상은 유튜브 공식 플레이어로 연결만 해요.",
      "A mini player for <b>76 official songs</b> from YouTube, picked by theme and member. Videos play through the official YouTube player.",
      "公式YouTubeの<b>76曲</b>をテーマとメンバーで選んで聴けるミニプレーヤーです。再生はYouTube公式プレーヤーで行います。"
    ],
    "card3.p1": [
      "오리지널 19곡 + 커버·단체 57곡",
      "19 originals + 57 covers and group songs",
      "オリジナル19曲＋カバー・グループ57曲"
    ],
    "card3.p2": [
      "테마·멤버 필터 · 셔플",
      "Theme and member filters · shuffle",
      "テーマ・メンバーフィルター・シャッフル"
    ],
    "card3.p3": ["PC 단축키 · 영상 모드", "Desktop shortcuts · video mode", "PCショートカット・動画モード"],
    "card3.use": [
      "스텔라이브 노래를 분위기·멤버별로 틀어 두고 듣고 싶을 때",
      "You want to keep STELLIVE songs playing by mood or member",
      "STELLIVEの曲を雰囲気やメンバー別に流して聴きたいとき"
    ],
    "tools.note": [
      '세 도구 모두 서버·빌드 없이 정적 파일로 돌아가요. 자세한 설명과 사용법은 <a href="https://github.com/panda-lror7l/stellive-tools#readme" target="_blank" rel="noopener">README</a>에 정리해 뒀어요.',
      'All three tools run as static files with no server or build. Setup notes and usage live in the <a href="https://github.com/panda-lror7l/stellive-tools#readme" target="_blank" rel="noopener">README</a>.',
      '3つともサーバーもビルドも不要の静的ファイルで動きます。詳しい説明と使い方は<a href="https://github.com/panda-lror7l/stellive-tools#readme" target="_blank" rel="noopener">README</a>にまとめています。'
    ],

    /* 캘린더 주소 */
    "feeds.title": ["캘린더는 주소만 복사하면 끝", "For the calendar, just copy an address", "カレンダーはURLをコピーするだけ"],
    "feeds.desc": [
      "아이폰·안드로이드 캘린더나 구글 캘린더에서 <b>인터넷 캘린더</b> · <b>URL로 추가</b> 메뉴에 아래 주소를 붙여넣으면 돼요. 원하는 것만 골라서 구독할 수 있어요.",
      "In the iPhone or Android calendar, or Google Calendar, paste one of the addresses below into <b>Add internet calendar</b> or <b>Add by URL</b>. Subscribe to only the ones you want.",
      "iPhone・AndroidのカレンダーやGoogleカレンダーで、<b>インターネットカレンダー</b>・<b>URLで追加</b>に下のURLを貼り付けてください。必要なものだけ購読できます。"
    ],
    "feed1.name": ["전체", "All", "すべて"],
    "feed1.tag": ["추천", "Recommended", "おすすめ"],
    "feed2.name": ["생일 · 기념일만", "Birthdays & anniversaries only", "誕生日・記念日のみ"],
    "feed3.name": ["굿즈 · 행사만", "Merch & events only", "グッズ・イベントのみ"],
    "feed4.name": ["확정 방송 (StelLight)", "Confirmed streams (StelLight)", "確定配信（StelLight）"],
    "feed5.name": ["확정 방송 · 아라하시 타비", "Confirmed streams · Arahashi Tabi", "確定配信・アラハシ・タビ"],
    "feeds.copy": ["복사", "Copy", "コピー"],
    "feeds.copied": ["복사됨", "Copied", "コピー済み"],
    "feeds.toastOk": ["캘린더 주소를 복사했어요", "Calendar address copied", "カレンダーのURLをコピーしました"],
    "feeds.toastFail": [
      "주소를 직접 복사해 주세요",
      "Please copy the address yourself",
      "URLを直接コピーしてください"
    ],
    "feeds.note": [
      '멤버별 방송 피드는 주소의 <b>tabi</b> 자리에 <b>yuni · huya · hina · mashiro · lize · shibuki · rin · nana · riko · toa · rang · hiyori · mary</b>를 넣으면 돼요. 아이폰은 구독 페이지의 “아이폰 캘린더” 버튼이 더 간편해요.',
      'For a per-member feed, replace <b>tabi</b> in the address with one of <b>yuni · huya · hina · mashiro · lize · shibuki · rin · nana · riko · toa · rang · hiyori · mary</b>. On iPhone the “iPhone calendar” button on the subscribe page is easier.',
      'メンバー別の配信フィードは、URLの<b>tabi</b>を<b>yuni · huya · hina · mashiro · lize · shibuki · rin · nana · riko · toa · rang · hiyori · mary</b>に置き換えてください。iPhoneは購読ページの「iPhoneカレンダー」ボタンが手軽です。'
    ],

    /* 더 보기 */
    "more.title": ["다른 곳에서도", "Elsewhere", "ほかの場所でも"],
    "more.desc": [
      "노트로 돌아가거나, 소스와 원문을 확인하고 싶을 때.",
      "When you want to head back to the note, or check the source and the original notices.",
      "ノートに戻りたいとき、ソースや原文を確認したいときに。"
    ],
    "more.c1": ["스텔 노트로 돌아가기", "Back to StelNote", "StelNoteに戻る"],
    "more.c1d": [
      "생일 D-DAY · 멤버 도감 · 연혁",
      "Birthday D-DAY · member archive · history",
      "誕生日D-DAY・メンバー図鑑・沿革"
    ],
    "more.c2": ["GitHub 저장소", "GitHub repositories", "GitHubリポジトリ"],
    "more.c2d": [
      "panda-lror7l · 도구 3종 소스",
      "panda-lror7l · source for all three tools",
      "panda-lror7l・3つのツールのソース"
    ],
    "more.c3": ["2차 창작 가이드라인", "Fan-work guidelines", "二次創作ガイドライン"],
    "more.c3d": ["stellive.me · 팬 창작 안내", "stellive.me · fan creation rules", "stellive.me・ファン創作のご案内"],
    "more.c4": ["스텔라이브 공지", "STELLIVE notices", "STELLIVEお知らせ"],
    "more.c4d": [
      "stellive.me · 일정 원문 확인",
      "stellive.me · check original schedules",
      "stellive.me・日程の原文を確認"
    ],

    /* 라이선스 */
    "license.title": ["코드는 이렇게 쓸 수 있어요", "How you can use the code", "コードの使い方"],
    "license.desc": [
      "세 도구의 코드는 <b>Panda-LrOr7l Custom Source License</b>(비공개·출처 표시 조건)를 따라요.",
      "The code for all three tools follows the <b>Panda-LrOr7l Custom Source License</b> — no republishing without permission, credit required.",
      "3つのツールのコードは<b>Panda-LrOr7l Custom Source License</b>（無断公開不可・クレジット表示条件）に従います。"
    ],
    "license.k1": ["허용", "Allowed", "許可"],
    "license.v1": [
      "비상업적·개인적 목적의 사용 · 복사 · 수정 · 병합",
      "Use, copy, modify and merge for personal, non-commercial purposes",
      "非営利・個人目的での使用・コピー・改変・統合"
    ],
    "license.k2": ["금지", "Not allowed", "禁止"],
    "license.v2": [
      "원작자의 사전 서면 허가 없는 출판과 상업적 판매·제공",
      "Publishing, or selling or providing commercially, without the original author's prior written permission",
      "原作者の事前の書面許可のない公開、商用の販売・提供"
    ],
    "license.k3": ["배포 시", "When sharing", "配布するとき"],
    "license.v3": [
      "원작자 <b>panda-lror7l</b> 표시, 원본 저장소 출처, 라이선스 전문 함께 표시",
      "Credit <b>panda-lror7l</b>, link the original repository, and include the full license text",
      "原作者<b>panda-lror7l</b>の表示、元リポジトリの出典、ライセンス全文の併記"
    ],
    "license.btn": ["라이선스 전문 보기", "Read the full license", "ライセンス全文を見る"],
    "license.content": [
      "곡·영상·프로필 사진·일정 정보의 권리는 스텔라이브와 각 원저작자에게 있고, 이 라이선스는 그 콘텐츠에 적용되지 않아요. 확정 방송 일정은 <b>StelLight</b>(MIT) 공개 API에서 가져와요.",
      "Rights to songs, videos, profile photos and schedule information belong to STELLIVE and the original authors; this license does not cover that content. Confirmed schedules come from the public <b>StelLight</b> (MIT) API.",
      "曲・動画・プロフィール写真・日程情報の権利はSTELLIVEと各原著作者にあり、このライセンスはそのコンテンツには適用されません。確定配信の日程は<b>StelLight</b>（MIT）の公開APIから取得しています。"
    ],

    /* 푸터 */
    "foot.sub": [
      "비공식 팬 제작 도구 모음 · 만든 날짜 <strong>2026.12.01</strong>",
      "Unofficial fan-made tool collection · Made on <strong>2026.12.01</strong>",
      "非公式ファンメイドツール集・制作日 <strong>2026.12.01</strong>"
    ],
    "foot.disc": [
      '<strong>비공식 프로젝트입니다.</strong> 스텔라이브 공식 서비스가 아니며, 공식 로고를 사용하지 않았고 스텔라이브 및 각 원저작자와 제휴 관계가 없습니다.\n      멤버 프로필 사진은 스텔라이브 공식 프로필 이미지를 비영리 팬 목적으로 인용한 것으로, 멤버 정보·사진·일정·곡의 모든 권리는 스텔라이브(STELLIVE)와 원저작자에게 있습니다.\n      일정·곡 정보의 원문은 항상 <a href="https://stellive.me/news" target="_blank" rel="noopener">stellive.me 공지</a>에서 확인해 주세요.',
      '<strong>This is an unofficial project.</strong> It is not an official STELLIVE service, uses no official logo, and is not affiliated with STELLIVE or the original authors.\n      Member photos quote official STELLIVE profile images for a non-profit fan purpose; all rights to member information, photos, schedules and songs belong to STELLIVE and the original authors.\n      Always check the original schedule and song information at the <a href="https://stellive.me/news" target="_blank" rel="noopener">stellive.me notices</a>.',
      '<strong>非公式プロジェクトです。</strong>STELLIVE公式のサービスではなく、公式ロゴも使用しておらず、STELLIVEおよび各原著作者と提携関係はありません。\n      メンバー写真はSTELLIVE公式プロフィール画像を非営利のファン目的で引用したもので、メンバー情報・写真・日程・楽曲のすべての権利はSTELLIVEと原著作者にあります。\n      日程・楽曲情報の原文はいつも<a href="https://stellive.me/news" target="_blank" rel="noopener">stellive.meのお知らせ</a>でご確認ください。'
    ],
    "foot.link1": ["스텔 노트", "StelNote", "StelNote"],
    "foot.link2": ["캘린더", "Calendar", "カレンダー"],
    "foot.link3": ["뮤직 플레이어", "Music player", "ミュージックプレーヤー"],
    "foot.link5": ["커스텀 라이선스", "Custom license", "カスタムライセンス"],
    "foot.link6": ["2차 창작 가이드라인", "Fan-work guidelines", "二次創作ガイドライン"],

    /* 최애 상징색 창 */
    "fav.title": ["최애 상징색", "Favorite color", "推しカラー"],
    "fav.sub": [
      "스텔 노트와 같은 값이에요. 여기서 골라도 두 사이트가 같이 바뀌어요.",
      "Same setting as StelNote — picking here changes both sites.",
      "StelNoteと同じ設定です。ここで選ぶと2つのサイトが一緒に変わります。"
    ],
    "fav.label": ["테마 색", "Theme color", "テーマカラー"],
    "fav.reset": ["기본 색으로 되돌리기", "Back to the default color", "デフォルトの色に戻す"],
    "fav.aria": ["최애 상징색 테마", "Favorite color theme", "推しカラーテーマ"],
    "fav.ariaWith": ["최애 상징색 — {name}", "Favorite color — {name}", "推しカラー — {name}"]
  };

  const normLang = (v) => {
    const s = String(v || "").toLowerCase();
    return LANGS.indexOf(s) >= 0 ? s : "ko";
  };

  let lang = "ko";
  try { lang = normLang(localStorage.getItem(KEY)); } catch (e) {}

  function t(key, fallback) {
    const entry = DICT[key];
    if (!entry) return fallback == null ? "" : fallback;
    const out = entry[LANGS.indexOf(lang)];
    return out == null ? entry[0] : out;
  }

  function paintPicker() {
    const list = document.querySelectorAll("[data-lang]");
    for (let i = 0; i < list.length; i++) {
      const on = list[i].getAttribute("data-lang") === lang;
      list[i].classList.toggle("is-on", on);
      list[i].setAttribute("aria-pressed", String(on));
    }
  }

  function paint(root) {
    const base = root || document;
    const text = base.querySelectorAll("[data-i18n]");
    for (let i = 0; i < text.length; i++) {
      text[i].textContent = t(text[i].getAttribute("data-i18n"));
    }
    const html = base.querySelectorAll("[data-i18n-html]");
    for (let i = 0; i < html.length; i++) {
      html[i].innerHTML = t(html[i].getAttribute("data-i18n-html"));
    }
    const aria = base.querySelectorAll("[data-i18n-aria]");
    for (let i = 0; i < aria.length; i++) {
      aria[i].setAttribute("aria-label", t(aria[i].getAttribute("data-i18n-aria")));
    }
    const title = base.querySelectorAll("[data-i18n-title]");
    for (let i = 0; i < title.length; i++) {
      title[i].setAttribute("title", t(title[i].getAttribute("data-i18n-title")));
    }
  }

  function apply(silent) {
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("data-lang", lang);
    document.title = t("page.title");
    paint();
    paintPicker();
    if (!silent) document.dispatchEvent(new CustomEvent("stools:lang", { detail: { lang: lang } }));
  }

  function set(id) {
    lang = normLang(id);
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply(false);
  }

  window.STOOLS = window.STOOLS || {};
  window.STOOLS.i18n = {
    lang: function () { return lang; },
    set: set,
    t: t,
    list: LANGS.slice()
  };

  if (document.body) apply(true);
  else document.addEventListener("DOMContentLoaded", function () { apply(true); });

  /* 퀵 전환 바로 넘어왔을 때와 스텔 노트에서 언어를 바꾼 뒤 돌아왔을 때 */
  document.addEventListener("click", function (e) {
    const btn = e.target.closest ? e.target.closest("[data-lang]") : null;
    if (!btn) return;
    const next = btn.getAttribute("data-lang");
    if (next && next !== lang) set(next);
  });

  window.addEventListener("storage", function (e) {
    if (e.key !== KEY) return;
    const next = normLang(e.newValue);
    if (next === lang) return;
    lang = next;
    apply(false);
  });
})();
