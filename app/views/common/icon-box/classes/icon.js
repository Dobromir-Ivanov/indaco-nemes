"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Icon = /** @class */ (function () {
    function Icon(id, path) {
        var _this = this;
        this.id = id;
        this.changeState = {
            to: {
                ON: function () {
                    _this.state = _this.stateOn;
                },
                OF: function () {
                    _this.state = _this.stateOf;
                }
            }
        };
        this.stateOn = path.stateOn;
        this.stateOf = path.stateOf;
        // set default state
        this.state = this.stateOf;
    }
    return Icon;
}());
exports.Icon = Icon;
