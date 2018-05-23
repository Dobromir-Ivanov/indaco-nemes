"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var notifier_1 = require("../../../../../../../../../services/notifier");
var PropertiesRowsHeight = /** @class */ (function () {
    function PropertiesRowsHeight(table) {
        this.table = table;
    }
    PropertiesRowsHeight.prototype.isMatch = function (properties) {
        var respons = false;
        if (properties.hasOwnProperty('rowsHeight') && !!properties.rowsHeight) {
            respons = true;
            this.properties = properties;
        }
        return respons;
    };
    PropertiesRowsHeight.prototype.applied = function () {
        var arrOfValues = this.properties.rowsHeight;
        var rowsCount = arrOfValues.length;
        var DEFAULT_HEIGHT = arrOfValues[0] || 10;
        // validation data
        if (rowsCount != this.properties.bodyRowCount) {
            notifier_1.Notifier.error('Data Table, properties error;\n' + ("rowsHeight is: " + arrOfValues.length + "\n") + ("bodyRowCount is: " + this.properties.bodyRowCount + "\n"));
            //$.bp(true);
            /**
             * @description In the event of an error, take the number of columns in the table created. It may not work as expected
             * @description (IT) In caso di errore, prende il numero delle colonne della tabella creata. È possibile che non funziona in modo previsto
             */
            rowsCount = this.table.bodyRowCount;
        }
        for (var i = 0; i < rowsCount; i++) {
            var heightValue = arrOfValues[i];
            this.table.rows[i].height = heightValue || DEFAULT_HEIGHT;
        }
    };
    return PropertiesRowsHeight;
}());
exports.PropertiesRowsHeight = PropertiesRowsHeight;
