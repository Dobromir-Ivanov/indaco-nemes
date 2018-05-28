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
//@include '../abstract-classes/element.js'
var element_1 = require("../abstract-classes/element");
var notifier_1 = require("../../../../../../../../../services/notifier");
var GraphicLineElement = /** @class */ (function (_super) {
    __extends(GraphicLineElement, _super);
    function GraphicLineElement(properties, page, insertionPoint, PropertiesManeger) {
        var _this = _super.call(this, properties, page, PropertiesManeger) || this;
        (!!page) ? _this.parent = page : _this.parent = insertionPoint;
        _this.createIndesignElement.call(_this);
        return _this;
    }
    GraphicLineElement.prototype.createIndesignElement = function () {
        var properties = this.properties;
        try {
            this.graphicLines = this.parent.graphicLines.add(properties);
        }
        catch (error) {
            $.bp(true);
            notifier_1.Notifier.error('Imposible create.\n\n' + error + '\n\n' + $.fileName);
        }
        // move element
        if (!!this.page) {
            this.applyPositionAndSaveLastElement(this.graphicLines);
        }
    };
    ;
    return GraphicLineElement;
}(element_1.Element));
exports.GraphicLineElement = GraphicLineElement;
