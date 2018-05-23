"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = Object.setPrototypeOf ||
        ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
        function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
var element_1 = require("../abstract-classes/element");
var notifier_1 = require("../../../../../../../../../services/notifier");
// Element
//@include '../abstract-classes/element.js'
{
    element_1.Element;
}
var RectangleElement = /** @class */ (function (_super) {
    __extends(RectangleElement, _super);
    function RectangleElement(properties, page, insertionPoint, PropertiesManeger) {
        var _this = _super.call(this, properties, page, PropertiesManeger) || this;
        _this.EMPTY_IMAGE_COLOR = '15,100,100,0';
        (!!page) ? _this.parent = page : _this.parent = insertionPoint;
        _this.createIndesignElement.call(_this);
        return _this;
    }
    /**
     * @description Return Indesign object(TextFrame)
     */
    /*public getSource (): Rectangle {
        return this.rectangle;
    }*/
    RectangleElement.prototype.createIndesignElement = function () {
        var properties = this.properties;
        /*let rectangleProperties: Rectangle | any = {
            geometricBounds: properties.geometricBounds
            //strokeWeightValue : properties.strokeWeight || 0
        }*/
        try {
            this.rectangle = this.parent.rectangles.add(properties); //this.parent.rectangles.add(rectangleProperties)
        }
        catch (error) {
            $.bp(true);
            notifier_1.Notifier.error('Imposible create.\n\n' + error + '\n\n' + $.fileName);
        }
        // insert images
        if (properties.hasOwnProperty('image')) {
            this.createImage(this.rectangle);
        }
        // move element
        if (!!this.page) {
            this.applyPositionAndSaveLastElement(this.rectangle);
        }
    };
    RectangleElement.prototype.createImage = function (rectangle) {
        var digitalAssetDirectory = PAGINATION_ENGINE_GLOBAL_VARIABLES.digitalAssetDirectory;
        var image;
        var properties = this.properties;
        try {
            image = File(digitalAssetDirectory + ("/" + properties.image.filePath));
            rectangle.place(image);
        }
        catch (error) {
            rectangle.fillColor = PAGINATION_ENGINE_GLOBAL_FUNCTIONS.createColor(this.EMPTY_IMAGE_COLOR, this.rootDocument, $.fileName);
            $.writeln(error);
            //Notifier.error(error + '\n' + $.fileName);
        }
        // fit to image container
        var fitOptions = properties.image.options.fit;
        if (fitOptions.length > 0) {
            for (var f = 0; f < fitOptions.length; f++) {
                var imageFit = fitOptions[f];
                rectangle.fit(imageFit);
            }
        }
    };
    return RectangleElement;
}(element_1.Element));
exports.RectangleElement = RectangleElement;
