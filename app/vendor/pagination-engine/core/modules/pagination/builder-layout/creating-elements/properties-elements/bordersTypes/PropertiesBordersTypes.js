"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var PropertiesBordersTypes = /** @class */ (function () {
    function PropertiesBordersTypes() {
        this.typeRoundAngle = 'roundAngle';
    }
    PropertiesBordersTypes.prototype.isMatch = function (properties) {
        var respons = false;
        if (properties.hasOwnProperty('bordersTypes') && !!properties.bordersTypes) {
            respons = true;
            this.properties = properties;
        }
        return respons;
    };
    PropertiesBordersTypes.prototype.applied = function () {
        // apply borders type
        if (this.properties.bordersTypes.type == this.typeRoundAngle) {
            this.applyBordersType();
        }
        // apply border radius value
        this.applyBorderRadiusValue();
    };
    PropertiesBordersTypes.prototype.applyBordersType = function () {
        this.properties.topLeftCornerOption = CornerOptions.ROUNDED_CORNER;
        this.properties.topRightCornerOption = CornerOptions.ROUNDED_CORNER;
        this.properties.bottomLeftCornerOption = CornerOptions.ROUNDED_CORNER;
        this.properties.bottomRightCornerOption = CornerOptions.ROUNDED_CORNER;
    };
    PropertiesBordersTypes.prototype.applyBorderRadiusValue = function () {
        var value = this.properties.bordersTypes.value;
        this.properties.topLeftCornerRadius = value;
        this.properties.topRightCornerRadius = value;
        this.properties.bottomRightCornerRadius = value;
        this.properties.bottomLeftCornerRadius = value;
        delete this.properties.bordersTypes;
    };
    return PropertiesBordersTypes;
}());
exports.PropertiesBordersTypes = PropertiesBordersTypes;
