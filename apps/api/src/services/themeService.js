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
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.activateTheme = exports.deleteTheme = exports.updateTheme = exports.createTheme = exports.getThemeById = exports.getActiveTheme = exports.getAllThemes = void 0;
var db_1 = require("../db");
var schema_1 = require("../db/schema");
var drizzle_orm_1 = require("drizzle-orm");
function getAllThemes() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, db_1.db.select().from(schema_1.themeSettings).orderBy(schema_1.themeSettings.name)];
                case 1: return [2 /*return*/, _a.sent()];
            }
        });
    });
}
exports.getAllThemes = getAllThemes;
function getActiveTheme() {
    return __awaiter(this, void 0, void 0, function () {
        var results;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, db_1.db.select().from(schema_1.themeSettings).where((0, drizzle_orm_1.eq)(schema_1.themeSettings.isActive, 1)).limit(1)];
                case 1:
                    results = _a.sent();
                    return [2 /*return*/, results[0]];
            }
        });
    });
}
exports.getActiveTheme = getActiveTheme;
function getThemeById(id) {
    return __awaiter(this, void 0, void 0, function () {
        var results;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, db_1.db.select().from(schema_1.themeSettings).where((0, drizzle_orm_1.eq)(schema_1.themeSettings.id, id)).limit(1)];
                case 1:
                    results = _a.sent();
                    return [2 /*return*/, results[0]];
            }
        });
    });
}
exports.getThemeById = getThemeById;
function createTheme(data) {
    return __awaiter(this, void 0, void 0, function () {
        var result, insertId, theme;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, db_1.db.insert(schema_1.themeSettings).values(data)];
                case 1:
                    result = _a.sent();
                    insertId = Number(result[0].insertId);
                    return [4 /*yield*/, getThemeById(insertId)];
                case 2:
                    theme = _a.sent();
                    if (!theme) {
                        throw new Error("Failed to create theme");
                    }
                    return [2 /*return*/, theme];
            }
        });
    });
}
exports.createTheme = createTheme;
function updateTheme(id, data) {
    return __awaiter(this, void 0, void 0, function () {
        var theme;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, db_1.db.update(schema_1.themeSettings).set(data).where((0, drizzle_orm_1.eq)(schema_1.themeSettings.id, id))];
                case 1:
                    _a.sent();
                    return [4 /*yield*/, getThemeById(id)];
                case 2:
                    theme = _a.sent();
                    if (!theme) {
                        throw new Error("Theme not found");
                    }
                    return [2 /*return*/, theme];
            }
        });
    });
}
exports.updateTheme = updateTheme;
function deleteTheme(id) {
    return __awaiter(this, void 0, void 0, function () {
        var theme;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, getThemeById(id)];
                case 1:
                    theme = _a.sent();
                    if (theme === null || theme === void 0 ? void 0 : theme.isActive) {
                        throw new Error("Cannot delete active theme");
                    }
                    return [4 /*yield*/, db_1.db.delete(schema_1.themeSettings).where((0, drizzle_orm_1.eq)(schema_1.themeSettings.id, id))];
                case 2:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}
exports.deleteTheme = deleteTheme;
function activateTheme(id) {
    return __awaiter(this, void 0, void 0, function () {
        var theme;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: 
                // Deactivate all themes
                return [4 /*yield*/, db_1.db.update(schema_1.themeSettings).set({ isActive: 0 })];
                case 1:
                    // Deactivate all themes
                    _a.sent();
                    // Activate the selected theme
                    return [4 /*yield*/, db_1.db.update(schema_1.themeSettings).set({ isActive: 1 }).where((0, drizzle_orm_1.eq)(schema_1.themeSettings.id, id))];
                case 2:
                    // Activate the selected theme
                    _a.sent();
                    return [4 /*yield*/, getThemeById(id)];
                case 3:
                    theme = _a.sent();
                    if (!theme) {
                        throw new Error("Theme not found");
                    }
                    return [2 /*return*/, theme];
            }
        });
    });
}
exports.activateTheme = activateTheme;
