"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var PropertiesFillColor = /** @class */ (function () {
    function PropertiesFillColor() {
        this.rootDocument = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document;
    }
    PropertiesFillColor.prototype.isMatch = function (properties) {
        var respons = false;
        if (properties.hasOwnProperty('fillColor') && !!properties.fillColor) {
            respons = true;
            this.properties = properties;
        }
        else {
            delete properties.fillColor;
        }
        return respons;
    };
    PropertiesFillColor.prototype.applied = function () {
        /*if(PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document != undefined){
            let color: Color = PAGINATION_ENGINE_GLOBAL_FUNCTIONS.createColor(properties.fillColor,rootDocument, $.fileName);
            properties.fillColor = color;
        }*/
        var color = PAGINATION_ENGINE_GLOBAL_FUNCTIONS.createColor(this.properties.fillColor, this.rootDocument, $.fileName);
        this.properties.fillColor = color;
    };
    return PropertiesFillColor;
}());
exports.PropertiesFillColor = PropertiesFillColor;
