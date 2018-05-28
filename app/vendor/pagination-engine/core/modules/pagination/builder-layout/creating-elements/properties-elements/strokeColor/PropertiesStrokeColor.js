"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var PropertiesStrokeColor = /** @class */ (function () {
    function PropertiesStrokeColor() {
        this.rootDocument = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document;
    }
    PropertiesStrokeColor.prototype.isMatch = function (properties) {
        var respons = false;
        if (properties.hasOwnProperty('strokeColor') && !!properties.strokeColor) {
            respons = true;
            this.properties = properties;
        }
        else {
            delete properties.strokeColor;
        }
        return respons;
    };
    PropertiesStrokeColor.prototype.applied = function () {
        var color = PAGINATION_ENGINE_GLOBAL_FUNCTIONS.createColor(this.properties.strokeColor, this.rootDocument, $.fileName);
        this.properties.strokeColor = color;
    };
    return PropertiesStrokeColor;
}());
exports.PropertiesStrokeColor = PropertiesStrokeColor;
