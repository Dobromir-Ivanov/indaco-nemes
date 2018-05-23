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
var SelectStartPage = /** @class */ (function (_super) {
    __extends(SelectStartPage, _super);
    function SelectStartPage() {
        var _this = _super.call(this, 'SelectStartPage') || this;
        _this.text = 'Select start page;';
        _this.idContent = 'select_page_content';
        _.checkbox({ id: _this.id, text: _this.text, value: false, visible: false, onClick: _this.onClick });
        _.group({ id: _this.idContent, orientation: "column", spacing: 5, margins: [20, 5, 0, 0], alignChildren: "left", visible: false }).add([
            _.edittext({ id: 'SelectStartPage_index_page', text: 1 }),
            _.radiobutton({ classe: 'PaginationMode', text: 'Overwrite' }),
            _.radiobutton({ classe: 'PaginationMode', text: 'Add new page (AFTER)', value: true }),
            _.radiobutton({ classe: 'PaginationMode', text: 'Delete contents and write' })
        ]);
        SelectStartPage.self = _this;
        _this.attachEvents();
        return _this;
    }
    ;
    SelectStartPage.prototype.onClick = function () {
        var self = SelectStartPage.self;
        var contentGroup = q.get({ id: self.idContent });
        // get buttons
        var thisBtn = q.get({ id: self.id });
        var activeDocumentBtn = q.get({ id: 'ActiveDocument' });
        var createNewDocumentBtn = q.get({ id: 'CreateNewDocument' });
        try {
            app.activeDocument;
            if (thisBtn.value) {
                createNewDocumentBtn.value = false;
                activeDocumentBtn.value = false;
                contentGroup.visible = true;
            }
            else {
                createNewDocumentBtn.value = true;
                thisBtn.visible = false;
                contentGroup.visible = false;
            }
        }
        catch (error) {
            createNewDocumentBtn.value = true;
            activeDocumentBtn.value = false;
            thisBtn.value = false;
        }
    };
    SelectStartPage.prototype.setValue = function (atchObject) {
        atchObject[this.id] = q.get({ id: this.id });
        atchObject['SelectPage'] = q.get({ id: 'SelectStartPage_index_page' });
        atchObject['PaginationMode'] = q.get({ classe: 'PaginationMode' });
    };
    SelectStartPage.prototype.attachEvents = function () {
        var edittext = q.get({ id: 'SelectStartPage_index_page' });
        edittext.addEventListener("change", function (ev) {
            var ddl = ev.target, pageNum = parseInt(ddl.text), lenPagesFromDocument = app.activeDocument.pages.length;
            // validation
            if (pageNum > lenPagesFromDocument || pageNum == 0) {
                alert("Select pages not exist: 1/" + lenPagesFromDocument);
                ddl.text = "1";
            }
        });
    };
    ;
    SelectStartPage.self = {};
    return SelectStartPage;
}(option_1.Option));
exports.SelectStartPage = SelectStartPage;
