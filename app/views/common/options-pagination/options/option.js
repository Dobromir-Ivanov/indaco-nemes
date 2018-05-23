"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Option = /** @class */ (function () {
    function Option(id) {
        this.id = id;
    }
    Option.prototype.setValue = function (atchObject) {
        atchObject[this.id] = q.get({ id: this.id });
    };
    return Option;
}());
exports.Option = Option;
