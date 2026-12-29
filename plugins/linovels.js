"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var fetch_1 = require("@libs/fetch");
var novelStatus_1 = require("@libs/novelStatus");
var cheerio_1 = require("cheerio");

var BASE = "https://linovels.com";

var SKIP_PATHS = {
  "/": true,
  "/search/": true,
  "/app/": true,
  "/wp-json/": true,
  "/login/": true,
  "/register/": true,
  "/profile/": true,
  "/shop/": true,
  "/coins/": true,
  "/store/": true,
  "/contact/": true,
  "/about/": true,
  "/privacy-policy/": true,
  "/terms/": true,
  "/dmca/": true,
  "/novels/": true,
  "/genres/": true,
  "/ranking/": true,
  "/latest/": true
};

function cleanText(str) {
  return (str || "").replace(/\s+/g, " ").trim();
}

function extractNovels(html) {
  var $ = (0, cheerio_1.load)(html);
  var seen = {};
  var novels = [];

  $("a[href]").each(function () {
    var href = $(this).attr("href") || "";
    if (href.indexOf(BASE) !== 0 && href.indexOf("/") !== 0) return;
    var path = href.indexOf(BASE) === 0 ? href.slice(BASE.length) : href;
    if (path.indexOf("?") !== -1) return;
    if (path.indexOf("#") !== -1) return;
    if (!/^\/[^\/]+\/$/.test(path)) return;
    if (SKIP_PATHS[path]) return;
    if (path.indexOf("-chapter-") !== -1) return;
    if (seen[path]) return;

    var img = $(this).find("img").first();
    if (!img.length) return;
    var cover = img.attr("data-src") || img.attr("src") || "";
    if (cover.indexOf("data:image") === 0) {
      cover = img.attr("data-lazy-src") || img.attr("data-src") || "";
    }
    var name = cleanText(img.attr("alt") || $(this).attr("title") || $(this).text());
    if (!name || name.length < 2) return;

    seen[path] = true;
    novels.push({ name: name, path: path, cover: cover });
  });

  return novels;
}

function LinovelsPlugin() {
  this.id = "linovels";
  this.name = "Linovels (مملكة الروايات)";
  this.version = "1.0.0";
  this.site = BASE + "/";
  this.headers = {
    "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "ar,en-US;q=0.9,en;q=0.8"
  };
}

LinovelsPlugin.prototype.popularNovels = async function (pageNo) {
  var url = pageNo > 1 ? (BASE + "/page/" + pageNo + "/") : (BASE + "/");
  var res = await (0, fetch_1.fetchApi)(url, { headers: this.headers });
  if (!res.ok) return [];
  return extractNovels(await res.text());
};

LinovelsPlugin.prototype.parseNovel = async function (novelPath) {
  var url = novelPath.indexOf("http") === 0 ? novelPath : BASE + novelPath;
  var res = await (0, fetch_1.fetchApi)(url, { headers: this.headers });
  var html = await res.text();
  var $ = (0, cheerio_1.load)(html);

  var title = cleanText($('meta[property="og:title"]').attr("content") || $("h1").first().text() || novelPath);
  var cover = $('meta[property="og:image"]').attr("content") || "";
  var summary = cleanText($('meta[property="og:description"]').attr("content") || $('meta[name="description"]').attr("content") || "");

  var slug = novelPath.replace(/^\/|\/$/g, "");
  var seen = {};
  var chapters = [];

  $("a[href]").each(function () {
    var href = $(this).attr("href") || "";
    if (href.indexOf("chapter") === -1) return;
    var path = href.indexOf(BASE) === 0 ? href.slice(BASE.length) : href;
    if (slug && path.indexOf("/" + slug + "-") !== 0 && path.indexOf("/" + slug + "/") !== 0) return;
    if (seen[path]) return;
    seen[path] = true;

    var chTitle = cleanText($(this).text());
    if (!chTitle) {
      chTitle = path.replace(/^\/|\/$/g, "").replace(/-/g, " ");
    }
    var numMatch = path.match(/chapter-?(\d+(?:\.\d+)?)/i);
    chapters.push({
      name: chTitle,
      path: path,
      chapterNumber: numMatch ? parseFloat(numMatch[1]) : undefined
    });
  });

  // Ensure oldest -> newest order if numbered
  if (chapters.length > 1 && chapters[0].chapterNumber && chapters[chapters.length - 1].chapterNumber && chapters[0].chapterNumber > chapters[chapters.length - 1].chapterNumber) {
    chapters.reverse();
  }

  return {
    path: novelPath,
    name: title.replace(/\s*\|\s*Linovels.*$/i, "").replace(/\s*[-–]\s*مملكة الروايات.*$/i, "").trim(),
    cover: cover,
    summary: summary,
    status: novelStatus_1.NovelStatus.Unknown,
    chapters: chapters
  };
};

LinovelsPlugin.prototype.parseChapter = async function (chapterPath) {
  var url = chapterPath.indexOf("http") === 0 ? chapterPath : BASE + chapterPath;
  var res = await (0, fetch_1.fetchApi)(url, {
    headers: Object.assign({}, this.headers, { Referer: BASE + "/" })
  });
  if (res.status === 403 || !res.ok) {
    return "<p>الفصل غير متاح مباشرة (" + res.status + "). افتح الفصل عبر WebView داخل التطبيق لإتمام التحقق من الموقع أو إذا كان الفصل مقفلاً بالعملات.</p>";
  }
  var html = await res.text();
  var $ = (0, cheerio_1.load)(html);
  $("script, style, nav, footer, .comments-area, .sharedaddy").remove();

  var content = $(".chapter-content, .reading-content, .entry-content, .nk-chapter-content, .reader-content, article .content").first();
  if (!content.length) content = $("article").first();
  var out = content.length ? (content.html() || "") : "";
  if (!out || out.length < 40) {
    return "<p>تعذّر قراءة نص الفصل مباشرة. افتحه عبر WebView داخل التطبيق.</p>";
  }
  return out;
};

LinovelsPlugin.prototype.searchNovels = async function (searchTerm, pageNo) {
  var url = pageNo > 1
    ? (BASE + "/page/" + pageNo + "/?s=" + encodeURIComponent(searchTerm))
    : (BASE + "/?s=" + encodeURIComponent(searchTerm));
  var res = await (0, fetch_1.fetchApi)(url, { headers: this.headers });
  if (!res.ok) return [];
  return extractNovels(await res.text());
};

exports.default = new LinovelsPlugin();
