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
var ActiveDocument = /** @class */ (function (_super) {
    __extends(ActiveDocument, _super);
    function ActiveDocument() {
        var _this = _super.call(this, 'ActiveDocument') || this;
        _this.text = 'Active document';
        _.checkbox({ id: _this.id, text: _this.text, onClick: _this.onClick });
        ActiveDocument.self = _this;
        return _this;
    }
    ;
    ActiveDocument.prototype.onClick = function () {
        var self = ActiveDocument.self;
        // get buttons
        var thisBtn = q.get({ id: self.id });
        var createNewDocumentBtn = q.get({ id: 'CreateNewDocument' });
        var selectStartPageBtn = q.get({ id: 'SelectStartPage' });
        var selectStartPageContentGroup = q.get({ id: 'select_page_content' });
        try {
            app.activeDocument;
            if (thisBtn.value) {
                createNewDocumentBtn.value = false;
                selectStartPageBtn.value = false;
                selectStartPageBtn.visible = true;
                if (selectStartPageContentGroup.visible) {
                    selectStartPageContentGroup.visible = false;
                }
                ;
            }
            else {
                createNewDocumentBtn.value = true;
                selectStartPageBtn.value = false;
                thisBtn.value = false;
            }
        }
        catch (error) {
            createNewDocumentBtn.value = true;
            thisBtn.value = false;
            selectStartPageBtn.value = false;
        }
    };
    ActiveDocument.self = {};
    return ActiveDocument;
}(option_1.Option));
exports.ActiveDocument = ActiveDocument;
