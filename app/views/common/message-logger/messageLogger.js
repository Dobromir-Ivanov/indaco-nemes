"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var MessageLogger = /** @class */ (function () {
    //static ID: number = 0;
    //private readonly default_text_width: number = 300;
    function MessageLogger() {
        this.id = 'message_logger';
        this.message = '';
        this.width = null;
        this._timeDuration = 3000;
    }
    MessageLogger.prototype.updateMessage = function (message) {
        var staticText = q.get({ id: this.id });
        staticText.text = message;
        if (this._timeDuration > 0) {
            setTimeout(function () {
                staticText.text = '';
            }, this._timeDuration);
        }
    };
    ;
    MessageLogger.prototype.setWidth = function (value) {
        this.width = value;
    };
    MessageLogger.prototype.setTimeDuration = function (v) {
        this._timeDuration = v;
    };
    // UI
    MessageLogger.prototype.render = function () {
        if (this.width != null) {
            _.statictext({ id: this.id, text: '', minimumSize: { height: 10, width: this.width } });
        }
        else {
            $.writeln('Set width to MessageLogger!');
        }
    };
    return MessageLogger;
}());
exports.MessageLogger = MessageLogger;
