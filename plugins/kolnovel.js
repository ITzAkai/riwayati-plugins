"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
Object.defineProperty(exports, "__esModule", { value: true });
// Kol Novel source for LNReader, written for the site's "starless" theme.
var cheerio_1 = require("cheerio");
var fetch_1 = require("@libs/fetch");
var filterInputs_1 = require("@libs/filterInputs");
var novelStatus_1 = require("@libs/novelStatus");
var options = { "genre": [{ "label": "أبراج", "value": "%d8%a3%d8%a8%d8%b1%d8%a7%d8%ac" }, { "label": "أسرار", "value": "%d8%a3%d8%b3%d8%b1%d8%a7%d8%b1" }, { "label": "أشباح", "value": "%d8%a3%d8%b4%d8%a8%d8%a7%d8%ad" }, { "label": "أعراق", "value": "%d8%a3%d8%b9%d8%b1%d8%a7%d9%82" }, { "label": "أكشن", "value": "action" }, { "label": "أكشن مغامرة", "value": "%d8%a3%d9%83%d8%b4%d9%86-%d9%85%d8%ba%d8%a7%d9%85%d8%b1%d8%a9" }, { "label": "ألعاب", "value": "%d8%a3%d9%84%d8%b9%d8%a7%d8%a8" }, { "label": "ألغاز", "value": "%d8%a3%d9%84%d8%ba%d8%a7%d8%b2" }, { "label": "إثارة", "value": "excitement" }, { "label": "إثارة وتشويق", "value": "%d8%a5%d8%ab%d8%a7%d8%b1%d8%a9-%d9%88%d8%aa%d8%b4%d9%88%d9%8a%d9%82" }, { "label": "إسلامي", "value": "%d8%a5%d8%b3%d9%84%d8%a7%d9%85%d9%8a" }, { "label": "إنتقال الى عالم أخر", "value": "isekai" }, { "label": "إنتقام", "value": "%d8%a5%d9%86%d8%aa%d9%82%d8%a7%d9%85" }, { "label": "إيسيكاي", "value": "%d8%a5%d9%8a%d8%b3%d9%8a%d9%83%d8%a7%d9%8a" }, { "label": "استراتيجي", "value": "%d8%a7%d8%b3%d8%aa%d8%b1%d8%a7%d8%aa%d9%8a%d8%ac%d9%8a" }, { "label": "اكشن مغامرات", "value": "%d8%a7%d9%83%d8%b4%d9%86-%d9%85%d8%ba%d8%a7%d9%85%d8%b1%d8%a7%d8%aa" }, { "label": "خيال علمي", "value": "%d8%ae%d9%8a%d8%a7%d9%84-%d8%b9%d9%84%d9%85%d9%8a" }, { "label": "العصر الحديث", "value": "%d8%a7%d9%84%d8%b9%d8%b5%d8%b1-%d8%a7%d9%84%d8%ad%d8%af%d9%8a%d8%ab" }, { "label": "انتقال إلى عالم آخر", "value": "%d8%a7%d9%86%d8%aa%d9%82%d8%a7%d9%84-%d8%a5%d9%84%d9%89-%d8%b9%d8%a7%d9%84%d9%85-%d8%a2%d8%ae%d8%b1" }, { "label": "انتقام", "value": "%d8%a7%d9%86%d8%aa%d9%82%d8%a7%d9%85" }, { "label": "ايسيكاي", "value": "%d8%a7%d9%8a%d8%b3%d9%8a%d9%83%d8%a7%d9%8a" }, { "label": "بطل ذكي", "value": "%d8%a8%d8%b7%d9%84-%d8%b0%d9%83%d9%8a" }, { "label": "بطل رمادي", "value": "%d8%a8%d8%b7%d9%84-%d8%b1%d9%85%d8%a7%d8%af%d9%8a" }, { "label": "بطل شرير", "value": "%d8%a8%d8%b7%d9%84-%d8%b4%d8%b1%d9%8a%d8%b1" }, { "label": "بطل مضاد", "value": "%d8%a8%d8%b7%d9%84-%d9%85%d8%b6%d8%a7%d8%af" }, { "label": "بطل ناضج", "value": "%d8%a8%d8%b7%d9%84-%d9%86%d8%a7%d8%b6%d8%ac" }, { "label": "بطل وقح", "value": "%d8%a8%d8%b7%d9%84-%d9%88%d9%82%d8%ad" }, { "label": "بقاء", "value": "%d8%a8%d9%82%d8%a7%d8%a1" }, { "label": "بقاء على قيد الحياة", "value": "%d8%a8%d9%82%d8%a7%d8%a1-%d8%b9%d9%84%d9%89-%d9%82%d9%8a%d8%af-%d8%a7%d9%84%d8%ad%d9%8a%d8%a7%d8%a9" }, { "label": "بناء إمبراطورية", "value": "%d8%a8%d9%86%d8%a7%d8%a1-%d8%a5%d9%85%d8%a8%d8%b1%d8%a7%d8%b7%d9%88%d8%b1%d9%8a%d8%a9" }, { "label": "بناء ممالك", "value": "%d8%a8%d9%86%d8%a7%d8%a1-%d9%85%d9%85%d8%a7%d9%84%d9%83" }, { "label": "بناء مملكة", "value": "%d8%a8%d9%86%d8%a7%d8%a1-%d9%85%d9%85%d9%84%d9%83%d8%a9" }, { "label": "بوليسي", "value": "policy" }, { "label": "تاريخ", "value": "%d8%aa%d8%a7%d8%b1%d9%8a%d8%ae" }, { "label": "تاريخي", "value": "historical" }, { "label": "تحقيقات", "value": "%d8%aa%d8%ad%d9%82%d9%8a%d9%82" }, { "label": "تدريب", "value": "%d8%aa%d8%af%d8%b1%d9%8a%d8%a8" }, { "label": "تشويق", "value": "%d8%aa%d8%b4%d9%88%d9%8a%d9%82" }, { "label": "تطور شخصيات", "value": "%d8%aa%d8%b7%d9%88%d8%b1-%d8%b4%d8%ae%d8%b5%d9%8a%d8%a7%d8%aa" }, { "label": "تقمص شخصيات", "value": "rpg" }, { "label": "تناسخ", "value": "%d8%aa%d9%86%d8%a7%d8%b3%d8%ae" }, { "label": "جريمة", "value": "crime" }, { "label": "جوسي", "value": "%d8%ac%d9%88%d8%b3%d9%8a" }, { "label": "حرب", "value": "%d8%ad%d8%b1%d8%a8" }, { "label": "حرب بين النجوم", "value": "%d8%ad%d8%b1%d8%a8-%d8%a8%d9%8a%d9%86-%d8%a7%d9%84%d9%86%d8%ac%d9%88%d9%85" }, { "label": "حروب", "value": "%d8%ad%d8%b1%d9%88%d8%a8" }, { "label": "حريم", "value": "harem" }, { "label": "حل الألغاز", "value": "%d8%ad%d9%84-%d8%a7%d9%84%d8%a3%d9%84%d8%ba%d8%a7%d8%b2" }, { "label": "حياة مدرسية", "value": "school-life" }, { "label": "خارق للطبيعة", "value": "%d8%ae%d8%a7%d8%b1%d9%82-%d9%84%d9%84%d8%b7%d8%a8%d9%8a%d8%b9%d8%a9" }, { "label": "خوارق", "value": "%d8%ae%d9%88%d8%a7%d8%b1%d9%82" }, { "label": "خيال", "value": "%d8%ae%d9%8a%d8%a7%d9%84" }, { "label": "خيال علمي مظلم", "value": "%d8%ae%d9%8a%d8%a7%d9%84-%d8%b9%d9%84%d9%85%d9%8a-%d9%85%d8%b8%d9%84%d9%85" }, { "label": "خيال مظلم", "value": "%d8%ae%d9%8a%d8%a7%d9%84-%d9%85%d8%b8%d9%84%d9%85" }, { "label": "داخل لعبة", "value": "%d8%af%d8%a7%d8%ae%d9%84-%d9%84%d8%b9%d8%a8%d8%a9" }, { "label": "دراما", "value": "drama" }, { "label": "دموي", "value": "%d8%af%d9%85%d9%88%d9%8a" }, { "label": "دهاليز", "value": "%d8%af%d9%87%d8%a7%d9%84%d9%8a%d8%b2" }, { "label": "رعب", "value": "horror" }, { "label": "رعب كوني", "value": "%d8%b1%d8%b9%d8%a8-%d9%83%d9%88%d9%86%d9%8a" }, { "label": "رعب نفسي", "value": "%d8%b1%d8%b9%d8%a8-%d9%86%d9%81%d8%b3%d9%8a" }, { "label": "رومانسي", "value": "romantic" }, { "label": "رومانسية", "value": "%d8%b1%d9%88%d9%85%d8%a7%d9%86%d8%b3%d9%8a%d8%a9" }, { "label": "رياضة", "value": "%d8%b1%d9%8a%d8%a7%d8%b6%d8%a9" }, { "label": "زراعة", "value": "%d8%b2%d8%b1%d8%a7%d8%b9%d8%a9" }, { "label": "زنزانات", "value": "%d8%b2%d9%86%d8%b2%d8%a7%d9%86%d8%a7%d8%aa" }, { "label": "سحر", "value": "magic" }, { "label": "سفر بالزمن", "value": "%d8%b3%d9%81%d8%b1-%d8%a8%d8%a7%d9%84%d8%b2%d9%85%d9%86" }, { "label": "سفر عبر الزمن", "value": "%d8%b3%d9%81%d8%b1-%d8%b9%d8%a8%d8%b1-%d8%a7%d9%84%d8%b2%d9%85%d9%86" }, { "label": "سلالة نادرة", "value": "%d8%b3%d9%84%d8%a7%d9%84%d8%a9-%d9%86%d8%a7%d8%af%d8%b1%d8%a9" }, { "label": "سنين", "value": "%d8%b3%d9%86%d9%8a%d9%86" }, { "label": "سوداوي", "value": "%d8%b3%d9%88%d8%af%d8%a7%d9%88%d9%8a" }, { "label": "سياسة", "value": "%d8%b3%d9%8a%d8%a7%d8%b3%d8%a9" }, { "label": "سياسية", "value": "%d8%b3%d9%8a%d8%a7%d8%b3%d9%8a%d8%a9" }, { "label": "سينن", "value": "senen" }, { "label": "سينين", "value": "%d8%b3%d9%8a%d9%86%d9%8a%d9%86" }, { "label": "شريحة من الحياة", "value": "slice-of-life" }, { "label": "شعر", "value": "%d8%b4%d8%b9%d8%b1" }, { "label": "شوانهوان", "value": "%d8%b4%d9%88%d8%a7%d9%86%d9%87%d9%88%d8%a7%d9%86" }, { "label": "شوجو", "value": "shojo" }, { "label": "شونين", "value": "shonen" }, { "label": "شياطين", "value": "%d8%b4%d9%8a%d8%a7%d8%b7%d9%8a%d9%86" }, { "label": "شيانشيا", "value": "%d8%b4%d9%8a%d8%a7%d9%86%d8%b4%d9%8a%d8%a7" }, { "label": "صراعات سياسية", "value": "%d8%b5%d8%b1%d8%a7%d8%b9%d8%a7%d8%aa-%d8%b3%d9%8a%d8%a7%d8%b3%d9%8a%d8%a9" }, { "label": "طبي", "value": "medical" }, { "label": "ظواهر خارقة للطبيعة", "value": "supernatural" }, { "label": "عائلي", "value": "%d8%b9%d8%a7%d8%a6%d9%84%d9%8a" }, { "label": "عالم واسع", "value": "%d8%b9%d8%a7%d9%84%d9%85-%d9%88%d8%a7%d8%b3%d8%b9" }, { "label": "عسكري", "value": "%d8%b9%d8%b3%d9%83%d8%b1%d9%8a" }, { "label": "عسكرية", "value": "%d8%b9%d8%b3%d9%83%d8%b1%d9%8a%d8%a9" }, { "label": "عشائر", "value": "%d8%b9%d8%b4%d8%a7%d8%a6%d8%b1" }, { "label": "عموض", "value": "%d8%b9%d9%85%d9%88%d8%b6" }, { "label": "غموض", "value": "mysteries" }, { "label": "غموض تدريجي", "value": "%d8%ba%d9%85%d9%88%d8%b6-%d8%aa%d8%af%d8%b1%d9%8a%d8%ac%d9%8a" }, { "label": "غموض نفسي", "value": "%d8%ba%d9%85%d9%88%d8%b6-%d9%86%d9%81%d8%b3%d9%8a" }, { "label": "غير بشري", "value": "%d8%ba%d9%8a%d8%b1-%d8%a8%d8%b4%d8%b1%d9%8a" }, { "label": "فان فيكشن", "value": "%d9%81%d8%a7%d9%86-%d9%81%d9%8a%d9%83%d8%b4%d9%86" }, { "label": "فانتازيا", "value": "%d9%81%d8%a7%d9%86%d8%aa%d8%a7%d8%b2%d9%8a%d8%a7" }, { "label": "فانفيك", "value": "%d9%81%d8%a7%d9%86%d9%81%d9%8a%d9%83" }, { "label": "فضاء", "value": "%d9%81%d8%b6%d8%a7%d8%a1" }, { "label": "فلسفي", "value": "%d9%81%d9%84%d8%b3%d9%81%d9%8a" }, { "label": "فناء", "value": "%d9%81%d9%86%d8%a7%d8%a1" }, { "label": "فنون القتال", "value": "martial-arts" }, { "label": "فنون قتال", "value": "%d9%81%d9%86%d9%88%d9%86-%d9%82%d8%aa%d8%a7%d9%84" }, { "label": "فنون قتالية", "value": "%d9%81%d9%86%d9%88%d9%86-%d9%82%d8%aa%d8%a7%d9%84%d9%8a%d8%a9" }, { "label": "قصة قصيرة", "value": "%d9%82%d8%b5%d8%a9-%d9%82%d8%b5%d9%8a%d8%b1%d8%a9" }, { "label": "قصيرة", "value": "%d9%82%d8%b5%d9%8a%d8%b1%d8%a9" }, { "label": "قوة خارقة", "value": "%d9%82%d9%88%d8%a9-%d8%ae%d8%a7%d8%b1%d9%82%d8%a9" }, { "label": "قوى خارقة", "value": "superpower" }, { "label": "كوميديا", "value": "%d9%83%d9%88%d9%85%d9%8a%d8%af%d9%8a%d8%a7" }, { "label": "كوميدية", "value": "%d9%83%d9%88%d9%85%d9%8a%d8%af%d9%8a%d8%a9" }, { "label": "مأسأة", "value": "%d9%85%d8%a3%d8%b3%d8%a3%d8%a9" }, { "label": "مأساة", "value": "%d9%85%d8%a3%d8%b3%d8%a7%d8%a9" }, { "label": "مأساوي", "value": "tragedy" }, { "label": "مؤامرة", "value": "%d9%85%d8%a4%d8%a7%d9%85%d8%b1%d8%a9" }, { "label": "ما بعد الكارثة", "value": "after-the-disaster" }, { "label": "ما بعد نهاية العالم", "value": "%d9%85%d8%a7-%d8%a8%d8%b9%d8%af-%d9%86%d9%87%d8%a7%d9%8a%d8%a9-%d8%a7%d9%84%d8%b9%d8%a7%d9%84%d9%85" }, { "label": "ماساة", "value": "%d9%85%d8%a7%d8%b3%d8%a7%d8%a9" }, { "label": "مدرسي", "value": "%d9%85%d8%af%d8%b1%d8%b3%d9%8a" }, { "label": "مدرسية", "value": "%d9%85%d8%af%d8%b1%d8%b3%d9%8a%d8%a9" }, { "label": "مضاد البطل", "value": "%d9%85%d8%b6%d8%a7%d8%af-%d8%a7%d9%84%d8%a8%d8%b7%d9%84" }, { "label": "مظلمة", "value": "%d9%85%d8%b8%d9%84%d9%85%d8%a9" }, { "label": "مغامرة", "value": "adventure" }, { "label": "مكر و خداع", "value": "%d9%85%d9%83%d8%b1-%d9%88-%d8%ae%d8%af%d8%a7%d8%b9" }, { "label": "ميثولوجيا", "value": "%d9%85%d9%8a%d8%ab%d9%88%d9%84%d9%88%d8%ac%d9%8a%d8%a7" }, { "label": "ميكا", "value": "mechanical" }, { "label": "ناضج", "value": "mature" }, { "label": "نجاة", "value": "%d9%86%d8%ac%d8%a7%d8%a9" }, { "label": "نظام", "value": "%d9%86%d8%b8%d8%a7%d9%85" }, { "label": "نفسي", "value": "psychological" }, { "label": "هوية مخفية", "value": "%d9%87%d9%88%d9%8a%d8%a9-%d9%85%d8%ae%d9%81%d9%8a%d8%a9" }, { "label": "ون شوت", "value": "%d9%88%d9%86-%d8%b4%d9%88%d8%aa" }, { "label": "ووشيا", "value": "%d9%88%d9%88%d8%b4%d9%8a%d8%a7" }], "type": [{ "label": "أقصوصة", "value": "%d9%88%d9%86-%d8%b4%d9%88%d8%aa" }, { "label": "إنجليزية", "value": "english" }, { "label": "ا", "value": "%d8%a7" }, { "label": "رواية خفيفة", "value": "light-novel" }, { "label": "رواية شبكية", "value": "web-novel" }, { "label": "رواية قصيرة", "value": "%d8%b1%d9%88%d8%a7%d9%8a%d8%a9-%d9%82%d8%b5%d9%8a%d8%b1%d8%a9" }, { "label": "صينية", "value": "chinese" }, { "label": "عربية", "value": "arabic" }, { "label": "كتاب ورقي", "value": "%d9%83%d8%aa%d8%a7%d8%a8-%d9%88%d8%b1%d9%82%d9%8a" }, { "label": "كورية", "value": "korean" }, { "label": "لايت نوفل", "value": "%d9%84%d8%a7%d9%8a%d8%aa-%d9%86%d9%88%d9%81%d9%84" }, { "label": "مؤلفة", "value": "%d9%85%d8%a4%d9%84%d9%81%d8%a9" }, { "label": "ويب نوفل", "value": "%d9%88%d9%8a%d8%a8-%d9%86%d9%88%d9%81%d9%84" }, { "label": "يابانية", "value": "japanese" }], "status": [{ "label": "الكل", "value": "" }, { "label": "مستمرة", "value": "ongoing" }, { "label": "متوقفة مؤقتًا", "value": "hiatus" }, { "label": "مكتملة", "value": "completed" }], "order": [{ "label": "الأحدث", "value": "" }, { "label": "العنوان: أ–ي", "value": "title" }, { "label": "العنوان: ي–أ", "value": "titlereverse" }, { "label": "آخر التحديثات", "value": "update" }, { "label": "المضاف حديثًا", "value": "latest" }, { "label": "الأكثر رواجًا", "value": "popular" }, { "label": "الأعلى تقييمًا", "value": "rating" }] };
var SITE = 'https://kolnovel.com/';
var API = SITE + 'wp-json/app/v2/';
// The site lists 24 chapters a page, so long novels need many requests
var PARALLEL_PAGES = 4;
var STATUS = {
    ongoing: novelStatus_1.NovelStatus.Ongoing,
    completed: novelStatus_1.NovelStatus.Completed,
    hiatus: novelStatus_1.NovelStatus.OnHiatus,
};
var get = function (url) { return __awaiter(void 0, void 0, void 0, function () {
    var res, error;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, fetch_1.fetchApi)(url)];
            case 1:
                res = _a.sent();
                if (!res.ok) {
                    error = new Error('Kol Novel answered ' + res.status + ', try to open in webview.');
                    error.status = res.status;
                    throw error;
                }
                return [2 /*return*/, res.text()];
        }
    });
}); };
// A page past the last one is a 404, which only means there is nothing more
var getListing = function (url) { return __awaiter(void 0, void 0, void 0, function () {
    var error_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, get(url)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                error_1 = _a.sent();
                if (error_1.status === 404)
                    return [2 /*return*/, ''];
                throw error_1;
            case 3: return [2 /*return*/];
        }
    });
}); };
var toPath = function (url) { return url.replace(/^https?:\/\/[^/]+\//, ''); };
var parseCards = function (html) {
    var $ = (0, cheerio_1.load)(html);
    return $('a.kol-series-archive__cover, a.kol-search__cover')
        .toArray()
        .map(function (link) {
        var image = $(link).find('img').first();
        return {
            name: image.attr('alt') || $(link).attr('aria-label'),
            cover: image.attr('src'),
            path: toPath($(link).attr('href') || ''),
        };
    })
        .filter(function (novel) { return novel.name && novel.path; });
};
var parseRows = function ($) {
    return $('li.kol-series-chapter')
        .toArray()
        .map(function (row) {
        var link = $(row).find('a.kol-series-chapter__link');
        var number = $(row)
            .find('[data-kol-chapter-number]')
            .attr('data-kol-chapter-number');
        var title = $(row).find('[data-kol-chapter-title]').text().trim();
        var name = title || 'الفصل ' + number;
        if (title && number && title.indexOf(number) < 0) {
            name = number + ' - ' + title;
        }
        return {
            name: name,
            path: toPath(link.attr('href') || ''),
            releaseTime: $(row).find('time').attr('datetime'),
            chapterNumber: parseFloat(number) || 0,
        };
    })
        .filter(function (chapter) { return chapter.path; });
};
var allChapters = function (novelUrl) { return __awaiter(void 0, void 0, void 0, function () {
    var pageUrl, first, _a, pages, chapters, start, batch, p, _b, _c, html, e_1_1, seen;
    var e_1, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                pageUrl = function (page) {
                    return novelUrl +
                        '?chapter_volume=__kol_all__&chapter_order=oldest&chapter_page=' +
                        page;
                };
                _a = cheerio_1.load;
                return [4 /*yield*/, get(pageUrl(1))];
            case 1:
                first = _a.apply(void 0, [_e.sent()]);
                pages = Number(first('[data-kol-volume-pages]').first().attr('data-kol-volume-pages')) || 1;
                chapters = parseRows(first);
                start = 2;
                _e.label = 2;
            case 2:
                if (!(start <= pages)) return [3 /*break*/, 11];
                batch = [];
                for (p = start; p < start + PARALLEL_PAGES && p <= pages; p++) {
                    batch.push(get(pageUrl(p)));
                }
                _e.label = 3;
            case 3:
                _e.trys.push([3, 8, 9, 10]);
                e_1 = void 0;
                return [4 /*yield*/, Promise.all(batch)];
            case 4:
                _b = (__values.apply(void 0, [_e.sent()])), _c = _b.next();
                _e.label = 5;
            case 5:
                if (!!_c.done) return [3 /*break*/, 7];
                html = _c.value;
                chapters = chapters.concat(parseRows((0, cheerio_1.load)(html)));
                _e.label = 6;
            case 6:
                _c = _b.next();
                return [3 /*break*/, 5];
            case 7: return [3 /*break*/, 10];
            case 8:
                e_1_1 = _e.sent();
                e_1 = { error: e_1_1 };
                return [3 /*break*/, 10];
            case 9:
                try {
                    if (_c && !_c.done && (_d = _b.return)) _d.call(_b);
                }
                finally { if (e_1) throw e_1.error; }
                return [7 /*endfinally*/];
            case 10:
                start += PARALLEL_PAGES;
                return [3 /*break*/, 2];
            case 11:
                seen = {};
                return [2 /*return*/, chapters.filter(function (c) { return !seen[c.path] && (seen[c.path] = true); })];
        }
    });
}); };
var cleanChapter = function (html) {
    var $ = (0, cheerio_1.load)(html, null, false);
    $('script, style, noscript, iframe').remove();
    $('*').each(function (_, element) {
        Object.keys(element.attribs || {})
            .filter(function (name) { return /^on/i.test(name); })
            .forEach(function (name) { return $(element).removeAttr(name); });
    });
    if (!$.text().trim() && !$('img').length) {
        throw new Error('Chapter text not found, try to open in webview.');
    }
    return $.html();
};
var picker = function (label, list) { return ({
    type: filterInputs_1.FilterTypes.Picker,
    label: label,
    value: '',
    options: list,
}); };
var checkboxes = function (label, list) { return ({
    type: filterInputs_1.FilterTypes.CheckboxGroup,
    label: label,
    value: [],
    options: list,
}); };
exports.default = {
    id: 'kolnovel',
    name: 'Kol Novel',
    site: SITE,
    version: '1.3.0',
    icon: 'multisrc/lightnovelwp/kolnovel/icon.png',
    filters: {
        order: picker('الترتيب', options.order),
        status: picker('الحالة', options.status),
        type: checkboxes('النوع', options.type),
        genre: checkboxes('تصنيف', options.genre),
    },
    popularNovels: function (page_1, _a) {
        return __awaiter(this, arguments, void 0, function (page, _b) {
            var chosen, order, url, _c, _d, value, _e, _f, value, _g;
            var e_2, _h, e_3, _j;
            var filters = _b.filters, showLatestNovels = _b.showLatestNovels;
            return __generator(this, function (_k) {
                switch (_k.label) {
                    case 0:
                        chosen = filters || this.filters;
                        order = showLatestNovels
                            ? 'update'
                            : chosen.order.value || 'popular';
                        url = SITE + 'series/page/' + page + '/?order=' + order;
                        if (chosen.status.value)
                            url += '&status=' + chosen.status.value;
                        try {
                            // Values are already percent encoded, as the site's own form sends them
                            for (_c = __values(chosen.type.value), _d = _c.next(); !_d.done; _d = _c.next()) {
                                value = _d.value;
                                url += '&type[]=' + value;
                            }
                        }
                        catch (e_2_1) { e_2 = { error: e_2_1 }; }
                        finally {
                            try {
                                if (_d && !_d.done && (_h = _c.return)) _h.call(_c);
                            }
                            finally { if (e_2) throw e_2.error; }
                        }
                        try {
                            for (_e = __values(chosen.genre.value), _f = _e.next(); !_f.done; _f = _e.next()) {
                                value = _f.value;
                                url += '&genre[]=' + value;
                            }
                        }
                        catch (e_3_1) { e_3 = { error: e_3_1 }; }
                        finally {
                            try {
                                if (_f && !_f.done && (_j = _e.return)) _j.call(_e);
                            }
                            finally { if (e_3) throw e_3.error; }
                        }
                        _g = parseCards;
                        return [4 /*yield*/, getListing(url)];
                    case 1: return [2 /*return*/, _g.apply(void 0, [_k.sent()])];
                }
            });
        });
    },
    searchNovels: function (term, page) {
        return __awaiter(this, void 0, void 0, function () {
            var prefix, url, _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        prefix = page > 1 ? 'page/' + page + '/' : '';
                        url = SITE + prefix + '?s=' + encodeURIComponent(term);
                        _a = parseCards;
                        return [4 /*yield*/, getListing(url)];
                    case 1: return [2 /*return*/, _a.apply(void 0, [_b.sent()])];
                }
            });
        });
    },
    parseNovel: function (path) {
        return __awaiter(this, void 0, void 0, function () {
            var $, _a, id, data, _b, _c;
            var _d;
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0:
                        _a = cheerio_1.load;
                        return [4 /*yield*/, get(SITE + path)];
                    case 1:
                        $ = _a.apply(void 0, [_e.sent()]);
                        id = $('[data-kol-series-id]').first().attr('data-kol-series-id');
                        if (!id) {
                            throw new Error('Novel page not recognised, try to open in webview.');
                        }
                        _c = (_b = JSON).parse;
                        return [4 /*yield*/, get(API + 'titles/' + id)];
                    case 2:
                        data = _c.apply(_b, [_e.sent()]).data;
                        _d = {
                            path: path,
                            name: data.title,
                            cover: $('.kol-series-dossier__cover img').attr('src') || data.cover_url,
                            summary: (data.description || '').replace(/\r/g, '').trim(),
                            author: data.author || '',
                            artist: data.artist || '',
                            genres: (data.genres || []).map(function (genre) { return genre.name; }).join(', '),
                            status: STATUS[(data.status || '').toLowerCase()] || novelStatus_1.NovelStatus.Unknown
                        };
                        return [4 /*yield*/, allChapters(SITE + path)];
                    case 3: return [2 /*return*/, (_d.chapters = _e.sent(),
                            _d)];
                }
            });
        });
    },
    parseChapter: function (path) {
        return __awaiter(this, void 0, void 0, function () {
            var id, data, _a, _b, $, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        id = (path.match(/-(\d+)\/?$/) || [])[1];
                        if (!id) return [3 /*break*/, 2];
                        _b = (_a = JSON).parse;
                        return [4 /*yield*/, get(API + 'reader/' + id)];
                    case 1:
                        data = _b.apply(_a, [_d.sent()]).data;
                        if (!data.access.has_access) {
                            throw new Error('This chapter is locked on the site.');
                        }
                        return [2 /*return*/, cleanChapter(data.entry.content)];
                    case 2:
                        _c = cheerio_1.load;
                        return [4 /*yield*/, get(SITE + path)];
                    case 3:
                        $ = _c.apply(void 0, [_d.sent()]);
                        return [2 /*return*/, cleanChapter($('.epcontent').first().html() || '')];
                }
            });
        });
    },
};
