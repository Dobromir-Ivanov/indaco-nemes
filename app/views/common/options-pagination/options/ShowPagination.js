"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = Object.setPrototypeOf ||
        ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
        function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
//@include './option.js'
var option_1 = require("./option");
var ShowPagination = /** @class */ (function (_super) {
    __extends(ShowPagination, _super);
    function ShowPagination() {
        var _this = _super.call(this, 'ShowPagination') || this;
        _this.text = 'Show pagination';
        _.checkbox({ id: _this.id, text: _this.text });
        return _this;
        //ShowPagination.self = this;
    }
    ;
    ShowPagination.self = {};
    return ShowPagination;
}(option_1.Option));
exports.ShowPagination = ShowPagination;
