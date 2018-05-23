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
var DownloadDigitalAsset = /** @class */ (function (_super) {
    __extends(DownloadDigitalAsset, _super);
    function DownloadDigitalAsset() {
        var _this = _super.call(this, 'DownloadDigitalAsset') || this;
        _this.text = 'Download digital asset';
        _.checkbox({ id: _this.id, text: _this.text, onClick: _this.onClick });
        DownloadDigitalAsset.self = _this;
        return _this;
    }
    ;
    DownloadDigitalAsset.prototype.onClick = function () {
    };
    DownloadDigitalAsset.self = {};
    return DownloadDigitalAsset;
}(option_1.Option));
exports.DownloadDigitalAsset = DownloadDigitalAsset;
