"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//@include "../../enums/types-style/types-style-enum.js"
var types_style_enum_1 = require("../../enums/types-style/types-style-enum");
var notifier_1 = require("../../../../../../../services/notifier");
var Style = /** @class */ (function () {
    function Style(properties, rootDocument, typeStyle) {
        this.type = typeStyle;
        if (!!rootDocument) {
            this.rootDocument = rootDocument;
        }
        else {
            notifier_1.Notifier.error('rootDocument is undefined' + '\n' + $.fileName);
            return;
        }
        // Sett. properties on tha all type styles
        (!!properties.fillColor) ?
            properties.fillColor = PAGINATION_ENGINE_GLOBAL_FUNCTIONS.createColor(properties.fillColor, this.rootDocument, $.fileName) :
            delete properties.fillColor;
        // Type Paragraph Styles
        // Type Cell Style
        this.properties = properties;
        this.createStyle.call(this);
    }
    Style.prototype.createStyle = function () {
        if (this.type == types_style_enum_1.ETypeStyle.paragraphs) {
            try {
                this.createParagraphStyle(this.properties);
            }
            catch (error) {
                notifier_1.Notifier.error('ERROR: paragraphStyles\n' + error + '\n' + $.fileName);
                return;
            }
        }
        if (this.type == types_style_enum_1.ETypeStyle.cells) {
            try {
                this.createCellStyle(this.properties);
            }
            catch (error) {
                notifier_1.Notifier.error('ERROR: cellStyles\n' + error + '\n' + $.fileName);
                return;
            }
        }
    };
    Style.prototype.createParagraphStyle = function (properties) {
        // set justification
        switch (properties.justification) {
            case "left":
                properties.justification = Justification.LEFT_ALIGN;
                break;
            case "right":
                properties.justification = Justification.RIGHT_ALIGN;
                break;
            case "center":
                properties.justification = Justification.CENTER_ALIGN;
                break;
            case "justifiedleft":
                properties.justification = Justification.LEFT_JUSTIFIED;
                break;
            default:
                properties.justification = Justification.LEFT_ALIGN;
                break;
        }
        var paragraphStyle = this.rootDocument.paragraphStyles.add(properties);
        if (!paragraphStyle.isValid) {
            $.bp();
        }
    };
    Style.prototype.createCellStyle = function (properties) {
        // border color; bottomEdgeStrokeColor / topEdgeStrokeColor / leftEdgeStrokeColor / rightEdgeStrokeColor
        (!!properties.bottomEdgeStrokeColor) ?
            properties.bottomEdgeStrokeColor = PAGINATION_ENGINE_GLOBAL_FUNCTIONS.createColor(properties.bottomEdgeStrokeColor, this.rootDocument, $.fileName) :
            delete properties.bottomEdgeStrokeColor;
        (!!properties.topEdgeStrokeColor) ?
            properties.topEdgeStrokeColor = PAGINATION_ENGINE_GLOBAL_FUNCTIONS.createColor(properties.topEdgeStrokeColor, this.rootDocument, $.fileName) :
            delete properties.topEdgeStrokeColor;
        (!!properties.leftEdgeStrokeColor) ?
            properties.leftEdgeStrokeColor = PAGINATION_ENGINE_GLOBAL_FUNCTIONS.createColor(properties.leftEdgeStrokeColor, this.rootDocument, $.fileName) :
            delete properties.leftEdgeStrokeColor;
        (!!properties.rightEdgeStrokeColor) ?
            properties.rightEdgeStrokeColor = PAGINATION_ENGINE_GLOBAL_FUNCTIONS.createColor(properties.rightEdgeStrokeColor, this.rootDocument, $.fileName) :
            delete properties.rightEdgeStrokeColor;
        switch (properties.verticalJustification) {
            case "middle":
                properties.verticalJustification = VerticalJustification.CENTER_ALIGN;
                break;
            case "top":
                properties.verticalJustification = VerticalJustification.TOP_ALIGN;
                break;
            case "bottum":
                properties.verticalJustification = VerticalJustification.BOTTOM_ALIGN;
                break;
            default:
                properties.verticalJustification = VerticalJustification.BOTTOM_ALIGN;
                break;
        }
        var cellStyle = this.rootDocument.cellStyles.add(properties);
        if (!cellStyle.isValid) {
            $.bp();
        }
    };
    return Style;
}());
exports.Style = Style;
