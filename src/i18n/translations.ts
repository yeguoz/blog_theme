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
  "nav.categories": string;
  "nav.tags": string;
  "nav.searchAria": string;
  "nav.toggleThemeAria": string;

  "page.categories": string;
  "page.tags": string;
  "page.noPosts": string;
  "page.postCountOne": string;
  "page.postCountMany": string;

  "toc.title": string;
  "code.copy": string;
  "code.copied": string;
  "code.failed": string;
  "mermaid.errorPrefix": string;
  "readingTime.minutes": string;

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
    "nav.categories": "Categories",
    "nav.tags": "Tags",
    "nav.searchAria": "Search posts",
    "nav.toggleThemeAria": "Toggle Dark Mode",

    "page.categories": "CATEGORIES",
    "page.tags": "TAGS",
    "page.noPosts": "No published posts yet.",
    "page.postCountOne": "{count} post",
    "page.postCountMany": "{count} posts",

    "toc.title": "On this page",
    "code.copy": "copy",
    "code.copied": "Copied!",
    "code.failed": "Failed",
    "mermaid.errorPrefix": "Mermaid render error:",
    "readingTime.minutes": "{n} min read",

    "floating.top": "Top",
    "floating.home": "Home",
    "floating.palette": "Palette",
    "floating.language": "Language",
    "floating.light": "Light",
    "floating.dark": "Dark",
    "floating.paletteTitle": "Palette",
    "floating.languageTitle": "Language",
    "floating.paletteAria": "Customize palette",
    "floating.languageAria": "Switch language",
    "floating.topAria": "Back to top",
    "floating.homeAria": "Back to home",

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
    "nav.categories": "分类",
    "nav.tags": "标签",
    "nav.searchAria": "搜索文章",
    "nav.toggleThemeAria": "切换深浅模式",

    "page.categories": "分类",
    "page.tags": "标签",
    "page.noPosts": "暂无已发布的文章",
    "page.postCountOne": "共 {count} 篇文章",
    "page.postCountMany": "共 {count} 篇文章",

    "toc.title": "本页目录",
    "code.copy": "复制",
    "code.copied": "已复制",
    "code.failed": "失败",
    "mermaid.errorPrefix": "Mermaid 渲染失败：",
    "readingTime.minutes": "约 {n} 分钟阅读",

    "floating.top": "顶部",
    "floating.home": "主页",
    "floating.palette": "调色板",
    "floating.language": "语言",
    "floating.light": "浅色",
    "floating.dark": "深色",
    "floating.paletteTitle": "调色板",
    "floating.languageTitle": "语言",
    "floating.paletteAria": "自定义调色板",
    "floating.languageAria": "切换语言",
    "floating.topAria": "回到顶部",
    "floating.homeAria": "回到主页",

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
    "nav.categories": "分類",
    "nav.tags": "標籤",
    "nav.searchAria": "搜尋文章",
    "nav.toggleThemeAria": "切換深淺模式",

    "page.categories": "分類",
    "page.tags": "標籤",
    "page.noPosts": "暫無已發佈的文章",
    "page.postCountOne": "共 {count} 篇文章",
    "page.postCountMany": "共 {count} 篇文章",

    "toc.title": "本頁目錄",
    "code.copy": "複製",
    "code.copied": "已複製",
    "code.failed": "失敗",
    "mermaid.errorPrefix": "Mermaid 渲染失敗：",
    "readingTime.minutes": "約 {n} 分鐘閱讀",

    "floating.top": "頂部",
    "floating.home": "首頁",
    "floating.palette": "調色板",
    "floating.language": "語言",
    "floating.light": "淺色",
    "floating.dark": "深色",
    "floating.paletteTitle": "調色板",
    "floating.languageTitle": "語言",
    "floating.paletteAria": "自訂調色板",
    "floating.languageAria": "切換語言",
    "floating.topAria": "回到頂部",
    "floating.homeAria": "回到首頁",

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
    "nav.categories": "カテゴリー",
    "nav.tags": "タグ",
    "nav.searchAria": "記事を検索",
    "nav.toggleThemeAria": "テーマを切り替え",

    "page.categories": "カテゴリー",
    "page.tags": "タグ",
    "page.noPosts": "公開された記事はまだありません。",
    "page.postCountOne": "{count} 件の記事",
    "page.postCountMany": "{count} 件の記事",

    "toc.title": "目次",
    "code.copy": "コピー",
    "code.copied": "コピー済み",
    "code.failed": "失敗",
    "mermaid.errorPrefix": "Mermaid 描画エラー：",
    "readingTime.minutes": "約 {n} 分で読了",

    "floating.top": "トップ",
    "floating.home": "ホーム",
    "floating.palette": "パレット",
    "floating.language": "言語",
    "floating.light": "ライト",
    "floating.dark": "ダーク",
    "floating.paletteTitle": "パレット",
    "floating.languageTitle": "言語",
    "floating.paletteAria": "パレットを変更",
    "floating.languageAria": "言語を切り替え",
    "floating.topAria": "ページ上部へ戻る",
    "floating.homeAria": "ホームへ戻る",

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
    "nav.categories": "카테고리",
    "nav.tags": "태그",
    "nav.searchAria": "글 검색",
    "nav.toggleThemeAria": "테마 전환",

    "page.categories": "카테고리",
    "page.tags": "태그",
    "page.noPosts": "아직 게시된 글이 없습니다.",
    "page.postCountOne": "총 {count}개의 글",
    "page.postCountMany": "총 {count}개의 글",

    "toc.title": "목차",
    "code.copy": "복사",
    "code.copied": "복사됨",
    "code.failed": "실패",
    "mermaid.errorPrefix": "Mermaid 렌더링 오류:",
    "readingTime.minutes": "{n}분 소요",

    "floating.top": "맨 위로",
    "floating.home": "홈",
    "floating.palette": "팔레트",
    "floating.language": "언어",
    "floating.light": "라이트",
    "floating.dark": "다크",
    "floating.paletteTitle": "팔레트",
    "floating.languageTitle": "언어",
    "floating.paletteAria": "팔레트 설정",
    "floating.languageAria": "언어 변경",
    "floating.topAria": "맨 위로 이동",
    "floating.homeAria": "홈으로 이동",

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
