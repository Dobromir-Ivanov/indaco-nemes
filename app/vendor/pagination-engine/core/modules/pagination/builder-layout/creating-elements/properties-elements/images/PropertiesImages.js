"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//@include '../../elements/rectangle/rectangleElement.js'
var rectangleElement_1 = require("../../elements/rectangle/rectangleElement");
var PropertiesImages = /** @class */ (function () {
    /**
    * Properties Images
    * @name PImages
    * @param table Table
    * @method isMatch(properties: ITableProperties): boolean
    * @method applied(): void
    */
    function PropertiesImages(table, container, propertiesManeger) {
        this.table = table;
        this.container = container;
        this.PropertiesManeger = propertiesManeger;
    }
    /**
     * @param properties ITableProperties
     */
    PropertiesImages.prototype.isMatch = function (properties) {
        var respons = false;
        if (properties.hasOwnProperty('images') && properties.images.length > 0) {
            respons = true;
            this.properties = properties;
        }
        return respons;
    };
    PropertiesImages.prototype.applied = function () {
        var arrImages = this.properties.images;
        var pageHeight = app.documentPreferences.pageHeight;
        var pageWidth = app.documentPreferences.pageWidth;
        this.container.textFramePreferences.autoSizingType = AutoSizingTypeEnum.OFF;
        var initGeometricBounds = this.container.geometricBounds;
        this.container.geometricBounds = [0, 0, pageHeight, pageWidth];
        for (var i = 0; i < arrImages.length; i++) {
            var imageObj = arrImages[i];
            var cell = this.table.cells.itemByID(imageObj.cellIndex);
            var rectangleProperties = {
                geometricBounds: [0, 0, imageObj.options.size.height, imageObj.options.size.width],
                fillColor: null,
                image: {
                    filePath: imageObj.filePath,
                    options: {
                        fit: imageObj.options.fit
                    }
                }
            };
            if (this.container.overflows) {
                this.container.textFramePreferences.textColumnCount = this.container.textFramePreferences.textColumnCount + 1;
            }
            new rectangleElement_1.RectangleElement(rectangleProperties, null, cell.insertionPoints[0], this.PropertiesManeger);
        }
        this.container.geometricBounds = initGeometricBounds;
        this.container.textFramePreferences.textColumnCount = 1;
    };
    return PropertiesImages;
}());
exports.PropertiesImages = PropertiesImages;
