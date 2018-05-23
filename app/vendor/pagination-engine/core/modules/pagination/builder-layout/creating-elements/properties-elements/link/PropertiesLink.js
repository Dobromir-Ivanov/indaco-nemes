"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var PropertiesLink = /** @class */ (function () {
    function PropertiesLink(page) {
        this.page = page;
    }
    PropertiesLink.prototype.isMatch = function (properties) {
        var respons = false;
        if (properties.hasOwnProperty('link') && !!properties.link) {
            respons = true;
            this.properties = properties;
        }
        return respons;
    };
    PropertiesLink.prototype.applied = function () {
        var newGeometricBounds;
        var pw = this.page.parent.parent.documentPreferences.pageWidth;
        var anyItems = this.page.allPageItems;
        var lastItemCreate = PAGINATION_ENGINE_GLOBAL_VARIABLES.lastItem;
        var widthObj = this.properties.geometricBounds[3] - this.properties.geometricBounds[1];
        var heightObj = this.properties.geometricBounds[2] - this.properties.geometricBounds[0];
        if (lastItemCreate != null) {
            var linkGeometricBounds = lastItemCreate.geometricBounds;
            switch (this.properties.link.position) {
                case "bottomLink":
                    if (this.page.side == PageSideOptions.LEFT_HAND) {
                        newGeometricBounds = [
                            linkGeometricBounds[2] + this.properties.link.size,
                            this.properties.geometricBounds[1],
                            linkGeometricBounds[2] + this.properties.link.size + heightObj,
                            this.properties.geometricBounds[1] + widthObj,
                        ];
                    }
                    if (this.page.side == PageSideOptions.RIGHT_HAND) {
                        newGeometricBounds = [
                            linkGeometricBounds[2] + this.properties.link.size,
                            this.properties.geometricBounds[1] + pw,
                            linkGeometricBounds[2] + this.properties.link.size + heightObj,
                            this.properties.geometricBounds[1] + widthObj + pw,
                        ];
                    }
                    break;
                case "leftLink":
                    if (linkGeometricBounds[3] > pw) {
                        newGeometricBounds = [
                            linkGeometricBounds[0],
                            linkGeometricBounds[3] + this.properties.link.size - pw,
                            linkGeometricBounds[0] + heightObj,
                            linkGeometricBounds[3] + this.properties.link.size + widthObj - pw,
                        ];
                    }
                    else {
                        newGeometricBounds = [
                            linkGeometricBounds[0],
                            linkGeometricBounds[3] + this.properties.link.size,
                            linkGeometricBounds[0] + heightObj,
                            linkGeometricBounds[3] + this.properties.link.size + widthObj,
                        ];
                    }
                    break;
                case "rightLink":
                    if (linkGeometricBounds[3] > pw) {
                        newGeometricBounds = [
                            linkGeometricBounds[0],
                            linkGeometricBounds[1] - this.properties.link.size - pw - widthObj,
                            linkGeometricBounds[0] + heightObj,
                            linkGeometricBounds[1] - this.properties.link.size - pw,
                        ];
                    }
                    else {
                        newGeometricBounds = [
                            linkGeometricBounds[0],
                            linkGeometricBounds[1] - this.properties.link.size - widthObj,
                            linkGeometricBounds[0] + heightObj,
                            linkGeometricBounds[1] - this.properties.link.size,
                        ];
                    }
                    break;
            }
            this.properties.geometricBounds = newGeometricBounds;
        }
        delete this.properties.link;
    };
    return PropertiesLink;
}());
exports.PropertiesLink = PropertiesLink;
