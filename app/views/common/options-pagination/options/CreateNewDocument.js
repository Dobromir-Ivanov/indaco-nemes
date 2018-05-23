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
var CreateNewDocument = /** @class */ (function (_super) {
    __extends(CreateNewDocument, _super);
    function CreateNewDocument() {
        var _this = _super.call(this, 'CreateNewDocument') || this;
        _this.text = "Create new document";
        _.checkbox({ id: _this.id, text: _this.text, value: true, onClick: _this.onClick });
        CreateNewDocument.self = _this;
        return _this;
    }
    ;
    CreateNewDocument.prototype.onClick = function () {
        var self = CreateNewDocument.self;
        // get buttons
        var thisBtn = q.get({ id: self.id });
        var activeDocumentBtn = q.get({ id: 'ActiveDocument' });
        var selectStartPageBtn = q.get({ id: 'SelectStartPage' });
        try {
            app.activeDocument;
            if (thisBtn.value) {
                activeDocumentBtn.value = false;
                selectStartPageBtn.value = false;
                selectStartPageBtn.visible = false;
            }
            else {
                thisBtn.value = false;
                activeDocumentBtn.value = true;
            }
        }
        catch (error) {
            thisBtn.value = true;
            activeDocumentBtn.value = false;
            selectStartPageBtn.value = false;
        }
    };
    CreateNewDocument.self = {};
    return CreateNewDocument;
}(option_1.Option));
exports.CreateNewDocument = CreateNewDocument;
