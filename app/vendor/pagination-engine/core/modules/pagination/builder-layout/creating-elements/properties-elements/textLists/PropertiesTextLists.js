"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var PropertiesTextLists = /** @class */ (function () {
    /**
    * Properties TextLists
    * @name TextLists
    * @param table Table
    * @method isMatch(properties: ITableProperties): boolean
    * @method applied(): void
    */
    function PropertiesTextLists(table) {
        this.table = table;
    }
    /**
     * @param properties ITableProperties
     */
    PropertiesTextLists.prototype.isMatch = function (properties) {
        var respons = false;
        if (properties.hasOwnProperty('textLists') && !!properties.textLists) {
            respons = true;
            this.properties = properties;
        }
        return respons;
    };
    PropertiesTextLists.prototype.applied = function () {
        var doc = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document;
        var textLists = this.properties.textLists;
        for (var i = 0; i < textLists.length; i++) {
            var textList = textLists[i];
            var cell = this.table.cells.item(textList.indexCels);
            for (var indexParagraph = 0; indexParagraph < cell.paragraphs.length; indexParagraph++) {
                var paragraph = cell.paragraphs[indexParagraph];
                paragraph.contents = String.fromCharCode(0x2022) + '\t' + paragraph.contents;
                paragraph.leftIndent = 3.5;
                paragraph.firstLineIndent = -3.5;
                paragraph.characters[0].fillColor = PAGINATION_ENGINE_GLOBAL_FUNCTIONS.createColor(textList.textColor, doc, $.fileName);
            }
        }
    };
    return PropertiesTextLists;
}());
exports.PropertiesTextLists = PropertiesTextLists;
