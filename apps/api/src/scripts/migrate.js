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
var mysql2_1 = require("drizzle-orm/mysql2");
var promise_1 = require("mysql2/promise");
var schema = require("../db/schema");
function migrate() {
    return __awaiter(this, void 0, void 0, function () {
        var connection, db, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, promise_1.default.createConnection(process.env.DATABASE_URL)];
                case 1:
                    connection = _a.sent();
                    db = (0, mysql2_1.drizzle)(connection, { schema: schema, mode: "default" });
                    console.log("Running migrations...");
                    _a.label = 2;
                case 2:
                    _a.trys.push([2, 7, 8, 10]);
                    // Create site_pages table
                    return [4 /*yield*/, connection.execute("\n      CREATE TABLE IF NOT EXISTS site_pages (\n        id INT AUTO_INCREMENT PRIMARY KEY,\n        slug VARCHAR(255) UNIQUE NOT NULL,\n        name_tr VARCHAR(255) NOT NULL,\n        name_en VARCHAR(255) NOT NULL,\n        content_tr JSON NOT NULL,\n        content_en JSON NOT NULL,\n        is_active TINYINT(1) DEFAULT 1,\n        is_system TINYINT(1) DEFAULT 0,\n        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,\n        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP\n      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;\n    ")];
                case 3:
                    // Create site_pages table
                    _a.sent();
                    console.log("✓ site_pages table created");
                    // Create theme_settings table
                    return [4 /*yield*/, connection.execute("\n      CREATE TABLE IF NOT EXISTS theme_settings (\n        id INT AUTO_INCREMENT PRIMARY KEY,\n        name VARCHAR(255) NOT NULL,\n        colors JSON NOT NULL,\n        is_active TINYINT(1) DEFAULT 0,\n        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,\n        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP\n      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;\n    ")];
                case 4:
                    // Create theme_settings table
                    _a.sent();
                    console.log("✓ theme_settings table created");
                    // Create media_library table
                    return [4 /*yield*/, connection.execute("\n      CREATE TABLE IF NOT EXISTS media_library (\n        id INT AUTO_INCREMENT PRIMARY KEY,\n        filename VARCHAR(255) NOT NULL,\n        original_name VARCHAR(255) NOT NULL,\n        path VARCHAR(500) NOT NULL,\n        url VARCHAR(500) NOT NULL,\n        mime_type VARCHAR(100) NOT NULL,\n        size INT NOT NULL,\n        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;\n    ")];
                case 5:
                    // Create media_library table
                    _a.sent();
                    console.log("✓ media_library table created");
                    // Insert default theme
                    return [4 /*yield*/, connection.execute("\n      INSERT IGNORE INTO theme_settings (id, name, colors, is_active)\n      VALUES (\n        1,\n        'Default Theme',\n        '{\"primary\":\"#8B7355\",\"secondary\":\"#D4C5B9\",\"accent\":\"#A0826D\",\"background\":\"#FDFCFB\",\"text\":\"#4A4A4A\",\"textSecondary\":\"#8B7355\",\"border\":\"#E8DFD8\"}',\n        1\n      );\n    ")];
                case 6:
                    // Insert default theme
                    _a.sent();
                    console.log("✓ Default theme inserted");
                    console.log("\n✅ Migration completed successfully!");
                    return [3 /*break*/, 10];
                case 7:
                    error_1 = _a.sent();
                    console.error("❌ Migration failed:", error_1);
                    throw error_1;
                case 8: return [4 /*yield*/, connection.end()];
                case 9:
                    _a.sent();
                    return [7 /*endfinally*/];
                case 10: return [2 /*return*/];
            }
        });
    });
}
migrate().catch(function (error) {
    console.error(error);
    process.exit(1);
});
