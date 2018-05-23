"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var notifier_1 = require("../../../../../../../../../services/notifier");
var PropertiesColumnsWidth = /** @class */ (function () {
    function PropertiesColumnsWidth(table) {
        this.table = table;
    }
    PropertiesColumnsWidth.prototype.isMatch = function (properties) {
        var respons = false;
        if (properties.hasOwnProperty('columnsWidth') && !!properties.columnsWidth) {
            respons = true;
            this.properties = properties;
        }
        return respons;
    };
    PropertiesColumnsWidth.prototype.applied = function () {
        var arrOfValues = this.properties.columnsWidth;
        var columnCount = arrOfValues.length;
        var DEFAULT_WIDTH = arrOfValues[0] || 10;
        // validation data
        if (columnCount != this.properties.columnCount) {
            notifier_1.Notifier.error('Data Table, properties error;\n' + ("columnsWidth is: " + arrOfValues.length + "\n") + ("columnCount is: " + this.properties.columnCount + "\n"));
            $.bp(true);
            /**
             * @description In the event of an error, take the number of columns in the table created. It may not work as expected
             * @description (IT) In caso di errore, prende il numero delle colonne della tabella creata. È possibile che non funziona in modo previsto
             */
            columnCount = this.table.columnCount;
        }
        for (var i = 0; i < columnCount; i++) {
            var widthValue = arrOfValues[i];
            this.table.columns[i].width = widthValue || DEFAULT_WIDTH;
        }
    };
    return PropertiesColumnsWidth;
}());
exports.PropertiesColumnsWidth = PropertiesColumnsWidth;
