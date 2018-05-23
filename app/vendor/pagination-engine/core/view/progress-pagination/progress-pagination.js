"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var ProgressPagination = /** @class */ (function () {
    function ProgressPagination() {
        this.id = 'ProgressPagination';
        _.window({ id: this.id, type: 'palette', title: 'Pagination Engine - Progress Pagination', visible: true }).add([
            _.group({ id: 'progress_pagination_body', orientation: 'column', alignChildren: 'column' }).add([])
        ]);
        this.window = q.get({ id: this.id });
        this.body = q.get({ id: 'progress_pagination_body' });
    }
    ProgressPagination.prototype._createWindow = function () {
    };
    ProgressPagination.prototype.show = function () {
        this.addStaticText();
        this.window.show();
        this.isShow = true;
    };
    ProgressPagination.prototype.hide = function () {
        this.isShow = false;
        this.window.hide();
    };
    ProgressPagination.prototype.print = function (message) {
        if (this.isShow) {
            var arrOfstaticTexts = this.body.children;
            var len = arrOfstaticTexts.length;
            this.body.children[len - 1].text = message;
        }
        else {
            $.writeln('ProgressPagination is NOT posible execute print() in mode hide!');
        }
    };
    ProgressPagination.prototype.addStaticText = function () {
        // create UI
        var staticText = this.body.add("statictext");
        staticText.multiline = true;
        staticText.preferredSize = {
            height: 20,
            width: 400
        };
        this.window.layout.layout(true);
    };
    return ProgressPagination;
}());
exports.ProgressPagination = ProgressPagination;
