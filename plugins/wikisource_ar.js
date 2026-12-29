"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var fetch_1 = require("@libs/fetch");
var novelStatus_1 = require("@libs/novelStatus");

var BASE = "https://ar.wikisource.org";
var API = BASE + "/w/api.php";

function WikisourceArPlugin() {
  this.id = "wikisource_ar";
  this.name = "ويكي مصدر (كتب وروايات مجانية)";
  this.version = "1.0.0";
  this.site = BASE + "/";
  this.headers = {
    "User-Agent": "RiwayatiReader/1.0 (https://github.com/ITzAkai/riwayati)"
  };
}

WikisourceArPlugin.prototype.fetchJson = async function (params) {
  var qs = Object.keys(params).map(function (k) {
    return encodeURIComponent(k) + "=" + encodeURIComponent(params[k]);
  }).join("&");
  var res = await (0, fetch_1.fetchApi)(API + "?" + qs, { headers: this.headers });
  if (!res.ok) throw new Error("Wikisource API error: " + res.status);
  return res.json();
};

WikisourceArPlugin.prototype.popularNovels = async function (pageNo) {
  if (pageNo > 1) return [];
  var data = await this.fetchJson({
    action: "query",
    list: "categorymembers",
    cmtitle: "تصنيف:روايات",
    cmtype: "page|subcat",
    cmlimit: "50",
    format: "json"
  });
  var members = (data && data.query && data.query.categorymembers) || [];
  return members
    .filter(function (m) {
      return m && m.title && m.title.indexOf("فهرس:") !== 0;
    })
    .map(function (m) {
      var isCat = m.ns === 14;
      var cleanName = m.title.replace(/^تصنيف:/, "");
      return {
        name: cleanName,
        path: (isCat ? "cat:" : "page:") + m.title,
        cover: ""
      };
    });
};

WikisourceArPlugin.prototype.parseNovel = async function (novelPath) {
  var isCat = novelPath.indexOf("cat:") === 0;
  var title = novelPath.replace(/^(cat:|page:)/, "");
  var cleanName = title.replace(/^تصنيف:/, "");
  var chapters = [];

  if (isCat) {
    var data = await this.fetchJson({
      action: "query",
      list: "categorymembers",
      cmtitle: title,
      cmtype: "page",
      cmlimit: "200",
      format: "json"
    });
    var pages = (data && data.query && data.query.categorymembers) || [];
    chapters = pages.map(function (p, idx) {
      return {
        name: p.title.replace(cleanName + "/", "").trim() || p.title,
        path: "page:" + p.title,
        chapterNumber: idx + 1
      };
    });
  } else {
    chapters = [
      {
        name: cleanName,
        path: "page:" + title,
        chapterNumber: 1
      }
    ];
  }

  return {
    path: novelPath,
    name: cleanName,
    cover: "",
    author: "ويكي مصدر العربي (ملكية عامة)",
    summary: "عمل أدبي مجاني من مكتبة ويكي مصدر العربية (https://ar.wikisource.org).",
    status: novelStatus_1.NovelStatus.Completed,
    chapters: chapters
  };
};

WikisourceArPlugin.prototype.parseChapter = async function (chapterPath) {
  var title = chapterPath.replace(/^page:/, "");
  var data = await this.fetchJson({
    action: "parse",
    page: title,
    prop: "text",
    disableeditsection: "1",
    format: "json"
  });
  var html = (data && data.parse && data.parse.text && data.parse.text["*"]) || "";
  if (!html) return "<p>تعذّر تحميل النص.</p>";
  // Strip noisy navboxes/styles/scripts cleanly
  html = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<div[^>]*class="[^"]*(?:ws-noexport|noprint|printfooter|catlinks|headertemplate)[^"]*"[^>]*>[\s\S]*?<\/div>/gi, "");
  return '<div dir="rtl">' + html + "</div>";
};

WikisourceArPlugin.prototype.searchNovels = async function (searchTerm, pageNo) {
  var offset = Math.max(0, (pageNo - 1) * 20);
  var data = await this.fetchJson({
    action: "query",
    list: "search",
    srsearch: searchTerm,
    srlimit: "20",
    sroffset: String(offset),
    srnamespace: "0|14",
    format: "json"
  });
  var results = (data && data.query && data.query.search) || [];
  return results.map(function (r) {
    var isCat = r.ns === 14;
    return {
      name: r.title.replace(/^تصنيف:/, ""),
      path: (isCat ? "cat:" : "page:") + r.title,
      cover: ""
    };
  });
};

exports.default = new WikisourceArPlugin();
