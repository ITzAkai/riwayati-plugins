"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var fetch_1 = require("@libs/fetch");
var novelStatus_1 = require("@libs/novelStatus");
var cheerio_1 = require("cheerio");

var BASE = "https://jlnovels.com";

function stripHtml(text) {
  if (!text) return "";
  return text.replace(/<[^>]+>/g, "").replace(/&#(\d+);/g, function (_, n) {
    return String.fromCharCode(parseInt(n, 10));
  }).replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#039;/g, "'").trim();
}

function getCover(item) {
  try {
    var media = item && item._embedded && item._embedded["wp:featuredmedia"];
    if (media && media[0] && media[0].source_url) {
      return media[0].source_url;
    }
  } catch (e) {}
  return "";
}

function JLNovelsPlugin() {
  this.id = "jlnovels";
  this.name = "JLNovels";
  this.version = "1.0.0";
  this.site = BASE + "/";
  this.headers = {
    "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1"
  };
}

JLNovelsPlugin.prototype.popularNovels = async function (pageNo) {
  var url = BASE + "/wp-json/wp/v2/novel?per_page=20&page=" + pageNo + "&_embed=1";
  var res = await (0, fetch_1.fetchApi)(url, { headers: this.headers });
  if (!res.ok) return [];
  var list = await res.json();
  if (!Array.isArray(list)) return [];
  return list.map(function (item) {
    var link = item.link || "";
    var path = link.replace(BASE, "") || ("/novel/" + item.slug + "/");
    return {
      name: stripHtml(item.title && item.title.rendered ? item.title.rendered : item.slug),
      path: path,
      cover: getCover(item)
    };
  });
};

JLNovelsPlugin.prototype.parseNovel = async function (novelPath) {
  var url = novelPath.indexOf("http") === 0 ? novelPath : BASE + novelPath;
  var res = await (0, fetch_1.fetchApi)(url, { headers: this.headers });
  var html = await res.text();
  var $ = (0, cheerio_1.load)(html);

  var title = $('meta[property="og:title"]').attr("content") || $("h1").first().text() || novelPath;
  var cover = $('meta[property="og:image"]').attr("content") || "";
  var summary = $('meta[property="og:description"]').attr("content") || $('meta[name="description"]').attr("content") || "";

  var seen = {};
  var chapters = [];

  function addChapter(href, name) {
    if (!href) return;
    if (href.indexOf("/chapter/") === -1) return;
    var path = href.indexOf(BASE) === 0 ? href.slice(BASE.length) : href;
    if (path.indexOf("/") !== 0) path = "/" + path;
    if (seen[path]) return;
    seen[path] = true;
    var cleanName = (name || "").replace(/\s+/g, " ").trim();
    if (!cleanName) {
      try {
        cleanName = decodeURIComponent(path.replace(/^\/chapter\//, "").replace(/\/$/, "").replace(/-/g, " "));
      } catch (e) {
        cleanName = path.replace(/^\/chapter\//, "").replace(/\/$/, "");
      }
    }
    chapters.push({
      name: cleanName,
      path: path,
      chapterNumber: chapters.length + 1
    });
  }

  $("a[href*='/chapter/']").each(function () {
    addChapter($(this).attr("href"), $(this).text());
  });

  // JLNovels also embeds chapter lists inside inline JS arrays like ['01','Title','chapter','https://jlnovels.com/chapter/...']
  var arrayRegex = /\[\s*'([^']*)'\s*,\s*'([^']*)'\s*,\s*'[^']*'\s*,\s*'(https:\/\/jlnovels\.com\/chapter\/[^']+)'\s*\]/g;
  var match;
  while ((match = arrayRegex.exec(html)) !== null) {
    var chNo = match[1] ? match[1] + " - " : "";
    addChapter(match[3], chNo + match[2]);
  }

  var rawRegex = /https:\/\/jlnovels\.com\/chapter\/[^"'\s<>)]+/g;
  while ((match = rawRegex.exec(html)) !== null) {
    addChapter(match[0], "");
  }

  return {
    path: novelPath,
    name: stripHtml(title).replace(/\s*\|\s*JLNovels.*$/i, "").trim(),
    cover: cover,
    summary: stripHtml(summary),
    status: novelStatus_1.NovelStatus.Unknown,
    chapters: chapters
  };
};

JLNovelsPlugin.prototype.parseChapter = async function (chapterPath) {
  var url = chapterPath.indexOf("http") === 0 ? chapterPath : BASE + chapterPath;
  var res = await (0, fetch_1.fetchApi)(url, { headers: this.headers });
  var html = await res.text();
  var $ = (0, cheerio_1.load)(html);

  $("script, style, nav, footer, .sharedaddy, .jp-relatedposts, .ct-share-box").remove();
  var content = $(".entry-content").first();
  if (!content.length) content = $("article").first();
  if (!content.length) content = $("main").first();
  return content.length ? (content.html() || "") : "<p>Unable to extract chapter content. Open in WebView.</p>";
};

JLNovelsPlugin.prototype.searchNovels = async function (searchTerm, pageNo) {
  var url = BASE + "/wp-json/wp/v2/novel?per_page=20&page=" + pageNo + "&_embed=1&search=" + encodeURIComponent(searchTerm);
  var res = await (0, fetch_1.fetchApi)(url, { headers: this.headers });
  if (!res.ok) return [];
  var list = await res.json();
  if (!Array.isArray(list)) return [];
  return list.map(function (item) {
    var link = item.link || "";
    var path = link.replace(BASE, "") || ("/novel/" + item.slug + "/");
    return {
      name: stripHtml(item.title && item.title.rendered ? item.title.rendered : item.slug),
      path: path,
      cover: getCover(item)
    };
  });
};

exports.default = new JLNovelsPlugin();
