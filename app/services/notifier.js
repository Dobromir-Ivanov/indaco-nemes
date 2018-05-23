"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Notifier = /** @class */ (function () {
    function Notifier() {
    }
    Notifier.success = function (message) {
        alert(message, 'Success');
    };
    Notifier.error = function (message) {
        $.writeln(message);
        //alert(message, 'Error', true);
    };
    // using from home view
    Notifier.setMessageLogger = function (messageLogger) {
        Notifier.messageLogger = messageLogger;
    };
    Notifier.messageLog = function (message) {
        if (Notifier.messageLogger != undefined) {
            Notifier.messageLogger.updateMessage(message);
        }
        else {
            $.writeln('Notifier error: NOT message logger!');
        }
    };
    Notifier.addErrors = function (error) {
        Notifier.errorsColection.push(error);
    };
    Notifier.showErrors = function () {
        var errorMessage = '';
        var arrOfErrors = Notifier.errorsColection || [];
        if (arrOfErrors.length == 0) {
            alert('Not errors!', 'Notifier');
            return;
        }
        for (var i = 0; i < arrOfErrors.length; i++) {
            errorMessage += i + 1 + " -> " + arrOfErrors[i] + "\n";
        }
        alert(errorMessage, 'Notifier', true);
    };
    Notifier.errorsColection = [];
    return Notifier;
}());
exports.Notifier = Notifier;
