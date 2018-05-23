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
var TextFrameElement = /** @class */ (function (_super) {
    __extends(TextFrameElement, _super);
    function TextFrameElement(properties, page, PropertiesManeger) {
        var _this = _super.call(this, properties, page, PropertiesManeger) || this;
        _this.numberPageKey = '#PageNumber';
        _this.createIndesignElement.call(_this);
        return _this;
    }
    TextFrameElement.prototype.createIndesignElement = function () {
        var textFrame;
        var properties = this.properties;
        try {
            textFrame = this.page.textFrames.add(properties);
        }
        catch (error) {
            notifier_1.Notifier.error('Not posible creating text fream. \n' + JSON.stringify(properties) + '\n\n' + error + '\n\n' + $.fileName);
        }
        //textFrame.textFramePreferences.autoSizingType =  AutoSizingTypeEnum.HEIGHT_ONLY;
        /**
         * Set TextFrames properties
         * *************************
         * - paragraphs
         * - rotationAngle;
         */
        var textFramesPropertiesKeys = [
            new this.PropertiesManeger.PropertiesParagraphs(textFrame)
        ];
        for (var i = 0; i < textFramesPropertiesKeys.length; i++) {
            var textFramesProperties = textFramesPropertiesKeys[i];
            if (textFramesProperties.isMatch(properties)) {
                textFramesProperties.applied();
            }
        }
        // rotationAngle
        if (this.rotationAngle > 0 || this.rotationAngle < 0) {
            textFrame.rotationAngle = 360 - this.rotationAngle;
        }
        // set. position
        this.applyPositionAndSaveLastElement(textFrame, properties);
        /**
         * attach events
         * -------------
         * @description If exists properties events, using parant class method attachElementEvents()
         */
        if (properties.events != null) {
            this.attachElementEvents(textFrame, properties);
        }
        this.textFrame = textFrame;
    };
    /**
     * @description Return Indesign object(TextFrame)
     */
    TextFrameElement.prototype.getSource = function () {
        return this.textFrame;
    };
    return TextFrameElement;
}(element_1.Element));
exports.TextFrameElement = TextFrameElement;
