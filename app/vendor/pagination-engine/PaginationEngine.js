"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// PaginationModule
//@include "./core/modules/pagination/PaginationModule.js"
var PaginationModule_1 = require("./core/modules/pagination/PaginationModule");
// PAGINATION_ENGINE_GLOBAL_VARIABLES
//@include "./global/variables.js"
// PAGINATION_ENGINE_GLOBAL_FUNCTIONS
//@include "./global/functions.js"
var PaginationEngine = /** @class */ (function () {
    function PaginationEngine() {
    }
    PaginationEngine.prototype.pagination = function (layou, paginationSettings) {
        return new PaginationModule_1.PaginationModule(layou, paginationSettings);
    };
    return PaginationEngine;
}());
exports.PaginationEngine = PaginationEngine;
