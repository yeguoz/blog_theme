export const SUPPORTED_LOCALES = ["en", "zh-CN", "zh-TW", "ja", "ko"] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_OPTIONS: Array<{
  id: Locale;
  label: string;
  short: string;
  dateLocale: string;
}> = [
  { id: "en", label: "English", short: "EN", dateLocale: "en-US" },
  { id: "zh-CN", label: "简体中文", short: "简", dateLocale: "zh-CN" },
  { id: "zh-TW", label: "繁體中文", short: "繁", dateLocale: "zh-TW" },
  { id: "ja", label: "日本語", short: "日", dateLocale: "ja-JP" },
  { id: "ko", label: "한국어", short: "한", dateLocale: "ko-KR" },
];

export type TranslationDict = {
  "nav.posts": string;
  "nav.archives": string;
  "nav.categories": string;
  "nav.tags": string;
  "nav.links": string;
  "nav.about": string;
  "nav.more": string;
  "nav.searchAria": string;
  "nav.toggleThemeAria": string;
  "nav.menuAria": string;

  "page.archives": string;
  "page.categories": string;
  "page.tags": string;
  "page.links": string;
  "page.about": string;
  "page.noPosts": string;
  "page.postCountOne": string;
  "page.postCountMany": string;
  "page.pinned": string;
  "page.updated": string;
  "page.prevPage": string;
  "page.nextPage": string;
  "page.loadingMore": string;
  "page.allLoaded": string;

  "about.focusTitle": string;
  "about.connectTitle": string;
  "links.subtitle": string;
  "links.empty": string;

  "callout.note": string;
  "callout.tip": string;
  "callout.important": string;
  "callout.warning": string;
  "callout.caution": string;

  "toc.title": string;
  "code.copy": string;
  "code.copied": string;
  "code.failed": string;
  "heading.copyLinkAria": string;
  "heading.copied": string;
  "mermaid.errorPrefix": string;
  "readingTime.minutes": string;

  "post.previous": string;
  "post.next": string;
  "post.related": string;

  "lightbox.closeAria": string;
  "lightbox.zoomInAria": string;
  "lightbox.zoomOutAria": string;
  "lightbox.resetAria": string;

  "notFound.title": string;
  "notFound.description": string;
  "notFound.backHome": string;
  "notFound.searchPosts": string;

  "floating.top": string;
  "floating.home": string;
  "floating.palette": string;
  "floating.language": string;
  "floating.light": string;
  "floating.dark": string;
  "floating.paletteTitle": string;
  "floating.languageTitle": string;
  "floating.paletteAria": string;
  "floating.languageAria": string;
  "floating.topAria": string;
  "floating.homeAria": string;
  "floating.fontSize": string;
  "floating.width": string;
  "floating.sizeSm": string;
  "floating.sizeMd": string;
  "floating.sizeLg": string;
  "floating.widthNarrow": string;
  "floating.widthDefault": string;
  "floating.widthWide": string;

  "palette.classic": string;
  "palette.clay": string;
  "palette.sage": string;
  "palette.slate": string;
  "palette.ink": string;

  "search.dialogAria": string;
  "search.resultsAria": string;
  "search.closeAria": string;
  "search.placeholder": string;
  "search.typeToSearch": string;
  "search.navigate": string;
  "search.open": string;
  "search.loading": string;
  "search.loadFailed": string;
  "search.loadFailedBody": string;
  "search.noMatches": string;
  "search.zeroResults": string;
  "search.resultCountOne": string;
  "search.resultCountMany": string;
  "search.allPostsOne": string;
  "search.allPostsMany": string;
};

export type TranslationKey = keyof TranslationDict;

export const TRANSLATIONS: Record<Locale, TranslationDict> = {
  en: {
    "nav.posts": "Posts",
    "nav.archives": "Archives",
    "nav.categories": "Categories",
    "nav.tags": "Tags",
    "nav.links": "Links",
    "nav.about": "About",
    "nav.more": "More",
    "nav.searchAria": "Search posts",
    "nav.toggleThemeAria": "Toggle Dark Mode",
    "nav.menuAria": "Toggle menu",

    "page.archives": "ARCHIVES",
    "page.categories": "CATEGORIES",
    "page.tags": "TAGS",
    "page.links": "LINKS",
    "page.about": "ABOUT",
    "page.noPosts": "No published posts yet.",
    "page.postCountOne": "{count} post",
    "page.postCountMany": "{count} posts",
    "page.pinned": "Pinned",
    "page.updated": "Updated",
    "page.prevPage": "Newer",
    "page.nextPage": "Older",
    "page.loadingMore": "Loading more...",
    "page.allLoaded": "All posts loaded",

    "about.focusTitle": "What I write about",
    "about.connectTitle": "Connect",
    "links.subtitle": "Friends, tools, and inspiring corners of the web.",
    "links.empty": "No links added yet.",

    "callout.note": "Note",
    "callout.tip": "Tip",
    "callout.important": "Important",
    "callout.warning": "Warning",
    "callout.caution": "Caution",

    "toc.title": "On this page",
    "code.copy": "copy",
    "code.copied": "Copied!",
    "code.failed": "Failed",
    "heading.copyLinkAria": "Copy link to section",
    "heading.copied": "Link copied",
    "mermaid.errorPrefix": "Mermaid render error:",
    "readingTime.minutes": "{n} min read",

    "post.previous": "Previous",
    "post.next": "Next",
    "post.related": "Related Posts",

    "lightbox.closeAria": "Close preview",
    "lightbox.zoomInAria": "Zoom in",
    "lightbox.zoomOutAria": "Zoom out",
    "lightbox.resetAria": "Reset zoom",

    "notFound.title": "Page not found",
    "notFound.description":
      "The page you are looking for may have been moved, renamed, or does not exist.",
    "notFound.backHome": "Back to Home",
    "notFound.searchPosts": "Search Posts",

    "floating.top": "Top",
    "floating.home": "Home",
    "floating.palette": "Palette",
    "floating.language": "Language",
    "floating.light": "Light",
    "floating.dark": "Dark",
    "floating.paletteTitle": "Appearance",
    "floating.languageTitle": "Language",
    "floating.paletteAria": "Customize appearance",
    "floating.languageAria": "Switch language",
    "floating.topAria": "Back to top",
    "floating.homeAria": "Back to home",
    "floating.fontSize": "Font",
    "floating.width": "Width",
    "floating.sizeSm": "S",
    "floating.sizeMd": "M",
    "floating.sizeLg": "L",
    "floating.widthNarrow": "S",
    "floating.widthDefault": "M",
    "floating.widthWide": "L",

    "palette.classic": "Classic Sand",
    "palette.clay": "Soft Clay",
    "palette.sage": "Soft Sage",
    "palette.slate": "Mist Slate",
    "palette.ink": "Warm Ink",

    "search.dialogAria": "Search posts",
    "search.resultsAria": "Search results",
    "search.closeAria": "Close search",
    "search.placeholder": "Search title, tags, category, or content...",
    "search.typeToSearch": "Type to search...",
    "search.navigate": "↑↓ Navigate",
    "search.open": "↵ Open",
    "search.loading": "Loading index...",
    "search.loadFailed": "Load failed",
    "search.loadFailedBody": "Failed to load search index. Please try again.",
    "search.noMatches": "No posts matching “{query}”",
    "search.zeroResults": "0 results",
    "search.resultCountOne": "{count} result",
    "search.resultCountMany": "{count} results",
    "search.allPostsOne": "{count} post",
    "search.allPostsMany": "{count} posts",
  },

  "zh-CN": {
    "nav.posts": "文章",
    "nav.archives": "归档",
    "nav.categories": "分类",
    "nav.tags": "标签",
    "nav.links": "友链",
    "nav.about": "关于",
    "nav.more": "更多",
    "nav.searchAria": "搜索文章",
    "nav.toggleThemeAria": "切换深浅模式",
    "nav.menuAria": "展开菜单",

    "page.archives": "归档",
    "page.categories": "分类",
    "page.tags": "标签",
    "page.links": "友链",
    "page.about": "关于",
    "page.noPosts": "暂无已发布的文章",
    "page.postCountOne": "共 {count} 篇文章",
    "page.postCountMany": "共 {count} 篇文章",
    "page.pinned": "置顶",
    "page.updated": "更新于",
    "page.prevPage": "上一页",
    "page.nextPage": "下一页",
    "page.loadingMore": "加载更多...",
    "page.allLoaded": "已加载全部文章",

    "about.focusTitle": "关注方向",
    "about.connectTitle": "联系与订阅",
    "links.subtitle": "朋友、常用工具与值得逛一逛的站点。",
    "links.empty": "暂未添加友链。",

    "callout.note": "说明",
    "callout.tip": "提示",
    "callout.important": "重要",
    "callout.warning": "注意",
    "callout.caution": "警告",

    "toc.title": "本页目录",
    "code.copy": "复制",
    "code.copied": "已复制",
    "code.failed": "失败",
    "heading.copyLinkAria": "复制小节链接",
    "heading.copied": "已复制链接",
    "mermaid.errorPrefix": "Mermaid 渲染失败：",
    "readingTime.minutes": "约 {n} 分钟阅读",

    "post.previous": "上一篇",
    "post.next": "下一篇",
    "post.related": "相关文章",

    "lightbox.closeAria": "关闭预览",
    "lightbox.zoomInAria": "放大",
    "lightbox.zoomOutAria": "缩小",
    "lightbox.resetAria": "重置缩放",

    "notFound.title": "页面未找到",
    "notFound.description": "你访问的页面可能已移动、重命名或不存在。",
    "notFound.backHome": "回到主页",
    "notFound.searchPosts": "搜索文章",

    "floating.top": "顶部",
    "floating.home": "主页",
    "floating.palette": "外观",
    "floating.language": "语言",
    "floating.light": "浅色",
    "floating.dark": "深色",
    "floating.paletteTitle": "外观",
    "floating.languageTitle": "语言",
    "floating.paletteAria": "自定义外观",
    "floating.languageAria": "切换语言",
    "floating.topAria": "回到顶部",
    "floating.homeAria": "回到主页",
    "floating.fontSize": "字号",
    "floating.width": "行宽",
    "floating.sizeSm": "小",
    "floating.sizeMd": "中",
    "floating.sizeLg": "大",
    "floating.widthNarrow": "窄",
    "floating.widthDefault": "中",
    "floating.widthWide": "宽",

    "palette.classic": "经典暖沙",
    "palette.clay": "陶土柔纸",
    "palette.sage": "青苔淡纸",
    "palette.slate": "雾蓝砚纸",
    "palette.ink": "松烟暖灰",

    "search.dialogAria": "搜索文章",
    "search.resultsAria": "搜索结果",
    "search.closeAria": "关闭搜索",
    "search.placeholder": "搜索标题、标签、分类或正文...",
    "search.typeToSearch": "输入关键词开始搜索",
    "search.navigate": "↑↓ 选择",
    "search.open": "↵ 打开",
    "search.loading": "加载索引中...",
    "search.loadFailed": "加载失败",
    "search.loadFailedBody": "搜索索引加载失败，请稍后重试。",
    "search.noMatches": "未找到匹配 “{query}” 的文章",
    "search.zeroResults": "0 篇匹配",
    "search.resultCountOne": "找到 {count} 篇文章",
    "search.resultCountMany": "找到 {count} 篇文章",
    "search.allPostsOne": "全部 {count} 篇文章",
    "search.allPostsMany": "全部 {count} 篇文章",
  },

  "zh-TW": {
    "nav.posts": "文章",
    "nav.archives": "歸檔",
    "nav.categories": "分類",
    "nav.tags": "標籤",
    "nav.links": "友站",
    "nav.about": "關於",
    "nav.more": "更多",
    "nav.searchAria": "搜尋文章",
    "nav.toggleThemeAria": "切換深淺模式",
    "nav.menuAria": "展開選單",

    "page.archives": "歸檔",
    "page.categories": "分類",
    "page.tags": "標籤",
    "page.links": "友站",
    "page.about": "關於",
    "page.noPosts": "暫無已發佈的文章",
    "page.postCountOne": "共 {count} 篇文章",
    "page.postCountMany": "共 {count} 篇文章",
    "page.pinned": "置頂",
    "page.updated": "更新於",
    "page.prevPage": "上一頁",
    "page.nextPage": "下一頁",
    "page.loadingMore": "載入更多...",
    "page.allLoaded": "已載入全部文章",

    "about.focusTitle": "關注主題",
    "about.connectTitle": "聯絡與訂閱",
    "links.subtitle": "朋友、常用工具與值得造訪的網站。",
    "links.empty": "尚未新增友站連結。",

    "callout.note": "說明",
    "callout.tip": "提示",
    "callout.important": "重要",
    "callout.warning": "注意",
    "callout.caution": "警告",

    "toc.title": "本頁目錄",
    "code.copy": "複製",
    "code.copied": "已複製",
    "code.failed": "失敗",
    "heading.copyLinkAria": "複製小節連結",
    "heading.copied": "已複製連結",
    "mermaid.errorPrefix": "Mermaid 渲染失敗：",
    "readingTime.minutes": "約 {n} 分鐘閱讀",

    "post.previous": "上一篇",
    "post.next": "下一篇",
    "post.related": "相關文章",

    "lightbox.closeAria": "關閉預覽",
    "lightbox.zoomInAria": "放大",
    "lightbox.zoomOutAria": "縮小",
    "lightbox.resetAria": "重設縮放",

    "notFound.title": "找不到頁面",
    "notFound.description": "你造訪的頁面可能已移動、重新命名或不存在。",
    "notFound.backHome": "回到首頁",
    "notFound.searchPosts": "搜尋文章",

    "floating.top": "頂部",
    "floating.home": "首頁",
    "floating.palette": "外觀",
    "floating.language": "語言",
    "floating.light": "淺色",
    "floating.dark": "深色",
    "floating.paletteTitle": "外觀",
    "floating.languageTitle": "語言",
    "floating.paletteAria": "自訂外觀",
    "floating.languageAria": "切換語言",
    "floating.topAria": "回到頂部",
    "floating.homeAria": "回到首頁",
    "floating.fontSize": "字級",
    "floating.width": "行寬",
    "floating.sizeSm": "小",
    "floating.sizeMd": "中",
    "floating.sizeLg": "大",
    "floating.widthNarrow": "窄",
    "floating.widthDefault": "中",
    "floating.widthWide": "寬",

    "palette.classic": "經典暖沙",
    "palette.clay": "陶土柔紙",
    "palette.sage": "青苔淡紙",
    "palette.slate": "霧藍硯紙",
    "palette.ink": "松煙暖灰",

    "search.dialogAria": "搜尋文章",
    "search.resultsAria": "搜尋結果",
    "search.closeAria": "關閉搜尋",
    "search.placeholder": "搜尋標題、標籤、分類或內文...",
    "search.typeToSearch": "輸入關鍵詞開始搜尋",
    "search.navigate": "↑↓ 選擇",
    "search.open": "↵ 開啟",
    "search.loading": "載入索引中...",
    "search.loadFailed": "載入失敗",
    "search.loadFailedBody": "搜尋索引載入失敗，請稍後重試。",
    "search.noMatches": "找不到符合 “{query}” 的文章",
    "search.zeroResults": "0 篇符合",
    "search.resultCountOne": "找到 {count} 篇文章",
    "search.resultCountMany": "找到 {count} 篇文章",
    "search.allPostsOne": "全部 {count} 篇文章",
    "search.allPostsMany": "全部 {count} 篇文章",
  },

  ja: {
    "nav.posts": "記事",
    "nav.archives": "アーカイブ",
    "nav.categories": "カテゴリー",
    "nav.tags": "タグ",
    "nav.links": "リンク",
    "nav.about": "概要",
    "nav.more": "その他",
    "nav.searchAria": "記事を検索",
    "nav.toggleThemeAria": "テーマを切り替え",
    "nav.menuAria": "メニューを開く",

    "page.archives": "アーカイブ",
    "page.categories": "カテゴリー",
    "page.tags": "タグ",
    "page.links": "リンク",
    "page.about": "概要",
    "page.noPosts": "公開された記事はまだありません。",
    "page.postCountOne": "{count} 件の記事",
    "page.postCountMany": "{count} 件の記事",
    "page.pinned": "固定",
    "page.updated": "更新",
    "page.prevPage": "前へ",
    "page.nextPage": "次へ",
    "page.loadingMore": "読み込み中...",
    "page.allLoaded": "すべての記事を表示しました",

    "about.focusTitle": "主なトピック",
    "about.connectTitle": "リンク",
    "links.subtitle": "友人・ツール・おすすめのウェブサイト。",
    "links.empty": "リンクはまだありません。",

    "callout.note": "ノート",
    "callout.tip": "ヒント",
    "callout.important": "重要",
    "callout.warning": "注意",
    "callout.caution": "警告",

    "toc.title": "目次",
    "code.copy": "コピー",
    "code.copied": "コピー済み",
    "code.failed": "失敗",
    "heading.copyLinkAria": "セクションリンクをコピー",
    "heading.copied": "コピーしました",
    "mermaid.errorPrefix": "Mermaid 描画エラー：",
    "readingTime.minutes": "約 {n} 分で読了",

    "post.previous": "前の記事",
    "post.next": "次の記事",
    "post.related": "関連記事",

    "lightbox.closeAria": "プレビューを閉じる",
    "lightbox.zoomInAria": "拡大",
    "lightbox.zoomOutAria": "縮小",
    "lightbox.resetAria": "リセット",

    "notFound.title": "ページが見つかりません",
    "notFound.description":
      "お探しのページは移動・変更されたか、存在しない可能性があります。",
    "notFound.backHome": "ホームへ戻る",
    "notFound.searchPosts": "記事を検索",

    "floating.top": "トップ",
    "floating.home": "ホーム",
    "floating.palette": "外観",
    "floating.language": "言語",
    "floating.light": "ライト",
    "floating.dark": "ダーク",
    "floating.paletteTitle": "外観",
    "floating.languageTitle": "言語",
    "floating.paletteAria": "外観をカスタマイズ",
    "floating.languageAria": "言語を切り替え",
    "floating.topAria": "ページ上部へ戻る",
    "floating.homeAria": "ホームへ戻る",
    "floating.fontSize": "文字",
    "floating.width": "幅",
    "floating.sizeSm": "小",
    "floating.sizeMd": "中",
    "floating.sizeLg": "大",
    "floating.widthNarrow": "狭",
    "floating.widthDefault": "標準",
    "floating.widthWide": "広",

    "palette.classic": "クラシックサンド",
    "palette.clay": "ソフトクレイ",
    "palette.sage": "ソフトセージ",
    "palette.slate": "ミストスレート",
    "palette.ink": "ウォームインク",

    "search.dialogAria": "記事を検索",
    "search.resultsAria": "検索結果",
    "search.closeAria": "検索を閉じる",
    "search.placeholder": "タイトル・タグ・カテゴリー・本文を検索...",
    "search.typeToSearch": "キーワードを入力して検索...",
    "search.navigate": "↑↓ 移動",
    "search.open": "↵ 開く",
    "search.loading": "読み込み中...",
    "search.loadFailed": "読み込み失敗",
    "search.loadFailedBody": "検索インデックスの読み込みに失敗しました。",
    "search.noMatches": "「{query}」に一致する記事はありません",
    "search.zeroResults": "0 件",
    "search.resultCountOne": "{count} 件の結果",
    "search.resultCountMany": "{count} 件の結果",
    "search.allPostsOne": "全 {count} 件の記事",
    "search.allPostsMany": "全 {count} 件の記事",
  },

  ko: {
    "nav.posts": "글",
    "nav.archives": "아카이브",
    "nav.categories": "카테고리",
    "nav.tags": "태그",
    "nav.links": "링크",
    "nav.about": "소개",
    "nav.more": "더보기",
    "nav.searchAria": "글 검색",
    "nav.toggleThemeAria": "테마 전환",
    "nav.menuAria": "메뉴 열기",

    "page.archives": "아카이브",
    "page.categories": "카테고리",
    "page.tags": "태그",
    "page.links": "링크",
    "page.about": "소개",
    "page.noPosts": "아직 게시된 글이 없습니다.",
    "page.postCountOne": "총 {count}개의 글",
    "page.postCountMany": "총 {count}개의 글",
    "page.pinned": "고정",
    "page.updated": "수정",
    "page.prevPage": "이전",
    "page.nextPage": "다음",
    "page.loadingMore": "더 불러오는 중...",
    "page.allLoaded": "모든 글을 불러왔습니다",

    "about.focusTitle": "주요 관심사",
    "about.connectTitle": "연결",
    "links.subtitle": "친구, 도구 및 추천 웹사이트 모음입니다.",
    "links.empty": "등록된 링크가 없습니다.",

    "callout.note": "참고",
    "callout.tip": "팁",
    "callout.important": "중요",
    "callout.warning": "주의",
    "callout.caution": "경고",

    "toc.title": "목차",
    "code.copy": "복사",
    "code.copied": "복사됨",
    "code.failed": "실패",
    "heading.copyLinkAria": "섹션 링크 복사",
    "heading.copied": "링크 복사됨",
    "mermaid.errorPrefix": "Mermaid 렌더링 오류:",
    "readingTime.minutes": "{n}분 소요",

    "post.previous": "이전 글",
    "post.next": "다음 글",
    "post.related": "관련 글",

    "lightbox.closeAria": "미리보기 닫기",
    "lightbox.zoomInAria": "확대",
    "lightbox.zoomOutAria": "축소",
    "lightbox.resetAria": "초기화",

    "notFound.title": "페이지를 찾을 수 없습니다",
    "notFound.description":
      "요청하신 페이지가 이동되었거나 삭제되었을 수 있습니다.",
    "notFound.backHome": "홈으로",
    "notFound.searchPosts": "글 검색",

    "floating.top": "맨 위로",
    "floating.home": "홈",
    "floating.palette": "외관",
    "floating.language": "언어",
    "floating.light": "라이트",
    "floating.dark": "다크",
    "floating.paletteTitle": "외관",
    "floating.languageTitle": "언어",
    "floating.paletteAria": "외관 설정",
    "floating.languageAria": "언어 변경",
    "floating.topAria": "맨 위로 이동",
    "floating.homeAria": "홈으로 이동",
    "floating.fontSize": "글꼴",
    "floating.width": "너비",
    "floating.sizeSm": "소",
    "floating.sizeMd": "중",
    "floating.sizeLg": "대",
    "floating.widthNarrow": "좁게",
    "floating.widthDefault": "보통",
    "floating.widthWide": "넓게",

    "palette.classic": "클래식 샌드",
    "palette.clay": "소프트 클레이",
    "palette.sage": "소프트 세이지",
    "palette.slate": "미스트 슬레이트",
    "palette.ink": "웜 잉크",

    "search.dialogAria": "글 검색",
    "search.resultsAria": "검색 결과",
    "search.closeAria": "검색 닫기",
    "search.placeholder": "제목, 태그, 카테고리 또는 본문 검색...",
    "search.typeToSearch": "검색어를 입력하세요...",
    "search.navigate": "↑↓ 이동",
    "search.open": "↵ 열기",
    "search.loading": "인덱스 불러오는 중...",
    "search.loadFailed": "불러오기 실패",
    "search.loadFailedBody": "검색 인덱스를 불러오지 못했습니다.",
    "search.noMatches": "“{query}”와(과) 일치하는 글이 없습니다",
    "search.zeroResults": "0개 결과",
    "search.resultCountOne": "{count}개 결과",
    "search.resultCountMany": "{count}개 결과",
    "search.allPostsOne": "전체 {count}개의 글",
    "search.allPostsMany": "전체 {count}개의 글",
  },
};

export function isLocale(value: unknown): value is Locale {
  return (
    typeof value === "string" &&
    (SUPPORTED_LOCALES as readonly string[]).includes(value)
  );
}

export function formatMessage(
  locale: Locale,
  key: TranslationKey,
  params?: Record<string, string | number>,
): string {
  const template = TRANSLATIONS[locale]?.[key] ?? TRANSLATIONS.en[key];
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (_, k) =>
    params[k] !== undefined ? String(params[k]) : `{${k}}`,
  );
}

export function formatLocalizedDate(
  date: Date | string,
  locale: Locale,
): string {
  const opt =
    LOCALE_OPTIONS.find((item) => item.id === locale) ?? LOCALE_OPTIONS[0];
  return new Date(date).toLocaleDateString(opt.dateLocale, {
    year: "numeric",
    month: locale === "en" ? "short" : "long",
    day: "numeric",
  });
}

export function formatLocalizedReadingTime(
  raw: string,
  locale: Locale,
): string {
  const match = raw.match(/(\d+)/);
  if (!match) return raw;
  return formatMessage(locale, "readingTime.minutes", { n: match[1] });
}
