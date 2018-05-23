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
var WithoutDigitalAsset = /** @class */ (function (_super) {
    __extends(WithoutDigitalAsset, _super);
    function WithoutDigitalAsset() {
        var _this = _super.call(this, 'WithoutDigitalAsset') || this;
        _this.text = 'Without digital asset';
        _.checkbox({ id: _this.id, text: _this.text, onClick: _this.onClick });
        WithoutDigitalAsset.self = _this;
        return _this;
    }
    ;
    WithoutDigitalAsset.prototype.onClick = function () {
        var self = WithoutDigitalAsset.self;
        // get buttons
        var thisBtn = q.get({ id: self.id });
        var downloadDigitalAssetBtn = q.get({ id: 'DownloadDigitalAsset' });
        if (thisBtn.value && downloadDigitalAssetBtn != null) {
            downloadDigitalAssetBtn.value = false;
        }
    };
    WithoutDigitalAsset.self = {};
    return WithoutDigitalAsset;
}(option_1.Option));
exports.WithoutDigitalAsset = WithoutDigitalAsset;
