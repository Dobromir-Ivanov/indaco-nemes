"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var PropertiesGreps = /** @class */ (function () {
    /**
    * Properties Greps
    * @name PGreps
    * @param table Table
    * @method isMatch(properties: ITableProperties): boolean
    * @method applied(): void
    */
    function PropertiesGreps(table) {
        this.table = table;
    }
    /**
     * @param properties ITableProperties
     */
    PropertiesGreps.prototype.isMatch = function (properties) {
        var respons = false;
        if (properties.hasOwnProperty('greps') && !!properties.greps) {
            respons = true;
            this.properties = properties;
        }
        return respons;
    };
    PropertiesGreps.prototype.applied = function () {
        var rootDocument = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document;
        var greps = this.properties.greps;
        for (var i = 0; i < greps.length; i++) {
            var grep = greps[i];
            // create style color
            if (grep.style.hasOwnProperty('fillColor') && !!grep.style.fillColor) {
                ;
                grep.style.fillColor = PAGINATION_ENGINE_GLOBAL_FUNCTIONS.createColor(grep.style.fillColor, rootDocument, $.fileName);
            }
            var selectCell = this.table.cells.item(grep.indexCels);
            var text = grep.grep_phrase;
            var leng = text.length - 1;
            var arrCharacters = selectCell.characters.itemByRange(grep.start_selection, (grep.start_selection + leng)); //.properties = grep.style;
            arrCharacters.properties = grep.style;
        }
    };
    return PropertiesGreps;
}());
exports.PropertiesGreps = PropertiesGreps;
