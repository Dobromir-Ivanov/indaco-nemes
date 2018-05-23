"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var notifier_1 = require("../../../../../../../../../services/notifier");
/**
 * Properties Style
 * @name PropertiesStyle
 * @class PropertiesStyle
 * @constructor
 * @argument table: Table
 */
var PropertiesStyle = /** @class */ (function () {
    /**
    * Properties Style
    * @name PStyle
    * @param table Table
    * @method isMatch(properties: ITableProperties): boolean
    * @method applied(): void
    */
    function PropertiesStyle(table) {
        this.table = table;
    }
    /**
     * @param properties ITableProperties
     */
    PropertiesStyle.prototype.isMatch = function (properties) {
        var respons = false;
        if (properties.hasOwnProperty('styles') && !!properties.styles) {
            respons = true;
            this.properties = properties;
        }
        return respons;
    };
    PropertiesStyle.prototype.applied = function () {
        var arrStyles = this.properties.styles;
        for (var i = 0; i < arrStyles.length; i++) {
            var style = arrStyles[i];
            var docCellStyle = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document.cellStyles.itemByName(style.name);
            if (docCellStyle.isValid) {
                for (var indexCell = 0; indexCell < style.cells.length; indexCell++) {
                    var id = style.cells[indexCell];
                    this.table.cells.itemByID(id).appliedCellStyle = docCellStyle.name;
                }
            }
            else {
                notifier_1.Notifier.error('CellStyle: ' + style.name + ' is not valid.');
                $.bp(true);
            }
        }
    };
    return PropertiesStyle;
}());
exports.PropertiesStyle = PropertiesStyle;
