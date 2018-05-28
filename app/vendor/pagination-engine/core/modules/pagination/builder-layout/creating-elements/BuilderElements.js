"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//@include './elements/table/tableElement.js'
var tableElement_1 = require("./elements/table/tableElement");
//@include './elements/rectangle/rectangleElement.js'
var rectangleElement_1 = require("./elements/rectangle/rectangleElement");
//@include './elements/text-frame/textFrameElement.js'
var textFrameElement_1 = require("./elements/text-frame/textFrameElement");
//@include './elements/graphicLine/graphicLineElement.js'
var graphicLineElement_1 = require("./elements/graphicLine/graphicLineElement");
//@include '../../enums/type-element/type-element-enum.js'
var type_element_enum_1 = require("../../enums/type-element/type-element-enum");
//@include './properties-elements/all-properties.js'
var PropertiesManeger = require("./properties-elements/all-properties");
var notifier_1 = require("../../../../../../../services/notifier");
var BuilderElements = /** @class */ (function () {
    function BuilderElements(contentOfElements, page, progressPagination) {
        var dataIsValid = this.validationContentData(contentOfElements);
        (page) ? this.workingPage = page : notifier_1.Notifier.error('param: page is undefined \n' + $.fileName);
        (progressPagination) ? this.progressPagination = progressPagination : notifier_1.Notifier.error('param: progressPagination is undefined \n' + $.fileName);
        if (dataIsValid) {
            this.createByType.call(this, contentOfElements);
        }
    }
    BuilderElements.prototype.createByType = function (content) {
        var caountElements = content.length;
        for (var i = 0; i < caountElements; i++) {
            var elementProperties = content[i];
            if (elementProperties.hasOwnProperty('type')) {
                switch (elementProperties.type) {
                    case type_element_enum_1.ETypeElement.textFrame:
                        new textFrameElement_1.TextFrameElement(elementProperties, this.workingPage, PropertiesManeger);
                        break;
                    case type_element_enum_1.ETypeElement.table:
                        new tableElement_1.TableElement(elementProperties, this.workingPage, PropertiesManeger);
                        break;
                    case type_element_enum_1.ETypeElement.rectangle:
                        new rectangleElement_1.RectangleElement(elementProperties, this.workingPage, null, PropertiesManeger);
                        break;
                    case type_element_enum_1.ETypeElement.graphicLines:
                        new graphicLineElement_1.GraphicLineElement(elementProperties, this.workingPage, null, PropertiesManeger);
                        break;
                }
            }
            // set working page
            if (this.workingPage.parent.constructor.name !== MasterSpread.name) {
                this.workingPage = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document.pages.lastItem();
            }
            // select working page
            try {
                this.workingPage.select();
            }
            catch (error) { }
            this.progressPagination.print("Create " + elementProperties.type + " -> " + (i + 1) + "/" + caountElements);
        }
    };
    // validation content data
    BuilderElements.prototype.validationContentData = function (content) {
        var isValid = true;
        if (content.constructor.name != 'Array') {
            notifier_1.Notifier.error('The data for CreatingElements.content is not from array!\n' + $.fileName);
            $.bp(true);
            return false;
        }
        return isValid;
    };
    return BuilderElements;
}());
exports.BuilderElements = BuilderElements;
