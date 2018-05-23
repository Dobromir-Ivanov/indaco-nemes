"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var notifier_1 = require("./../../../../../../../../../services/notifier");
// GetAllElementEvents
//@include './common/element-events/elementEvents.js'
var elementEvents_1 = require("./common/element-events/elementEvents");
var Element = /** @class */ (function () {
    function Element(properties, page, propertiesManeger) {
        this.rotationAngle = null;
        this.rootDocument = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document;
        this.page = page;
        this.PropertiesManeger = propertiesManeger;
        this.properties = properties;
        try {
            this.basePropertiesProcessing.call(this);
        }
        catch (error) {
            notifier_1.Notifier.error("\n                Error from basePropertiesProcessing()\n\n                " + error + "\n\n                File:" + $.fileName);
        }
    }
    /**
     * @description This method is used to create Indesign element
     * @description (IT)Questo metodo serve per creare indesign elemento
     */
    //abstract createIndesignElemen(...PropertiesElements: <T>): void;
    //.......... Public Methods ...........
    //^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
    /**
     * @name attachElementEvents
     * @class Element
     * @method attachElementEvents(element: TextFrame, properties: IExternalElementProperties): void
     */
    Element.prototype.attachElementEvents = function (element, properties) {
        // get exist events
        var allExistEvents = elementEvents_1.GetAllElementEvents();
        // get external element events
        for (var index = 0; index < properties.events.length; index++) {
            var externalElementEvents = properties.events[index];
            var eventIsAtach = false;
            for (var i = 0; i < allExistEvents.length; i++) {
                var event = allExistEvents[i];
                // attach event to element
                if (event.isMatch(externalElementEvents.type)) {
                    event.attach(element, externalElementEvents.properties);
                    eventIsAtach = true;
                }
            }
            if (!eventIsAtach) {
                $.writeln("Element event: " + externalElementEvents.type + " not exsist from events!");
            }
        }
    };
    /**
     * applyPositionAndSaveLastElement
     * @description apply position on the element and save to PAGINATION_ENGINE_GLOBAL_VARIABLES.lastItem
     */
    Element.prototype.applyPositionAndSaveLastElement = function (content, elementProperties) {
        var lastElement = this.applyPosition(content, elementProperties);
        PAGINATION_ENGINE_GLOBAL_VARIABLES.lastItem = lastElement;
    };
    //.......... Private Methods ...........
    //^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
    Element.prototype.basePropertiesProcessing = function () {
        var properties = this.properties;
        /**
        * @description Imlement Behavioral Disign Patterns (Chain of Resp.)
        *
        * Sett base properties for all types
        * **********************************
        * - link
        * - newPage
        * - fillColor
        * - bordersTypes
        * - rotationAngle
        * - appliedMasterPage
        */
        // add new page
        //let propertiesNewPage: ElementProperties.PNewPage = new ElementProperties.PNewPage(this.page);
        var propertiesNewPage = new this.PropertiesManeger.PropertiesNewPage(this.page);
        if (propertiesNewPage.isMatch(properties)) {
            this.page = propertiesNewPage.createNewPageAndResetLastItem();
        }
        var elementPropertiesKeys = [
            //new ElementProperties.PLink(this.page),
            new this.PropertiesManeger.PropertiesLink(this.page),
            //new ElementProperties.PFillColor(),
            new this.PropertiesManeger.PropertiesFillColor(),
            //new ElementProperties.PBordersTypes(),
            new this.PropertiesManeger.PropertiesBordersTypes(),
            //new ElementProperties.PAppliedMasterPage(this.page)
            new this.PropertiesManeger.PropertiesAppliedMasterPage(this.page)
        ];
        for (var i = 0; i < elementPropertiesKeys.length; i++) {
            var elementProperties = elementPropertiesKeys[i];
            if (elementProperties.isMatch(properties)) {
                elementProperties.applied();
            }
        }
        // rotationAngle
        if (properties.hasOwnProperty('rotationAngle')) {
            this.rotationAngle = properties.rotationAngle;
            delete properties.rotationAngle;
        }
        return properties;
    };
    Element.prototype.moveToNewPage = function (element) {
        var docPref = this.rootDocument.documentPreferences; //PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document.documentPreferences;
        var pw = docPref.pageWidth;
        element.move([0, 0], [pw, 0]);
    };
    /**
 * @name applyPosition
 * @class Element
 * @method applyPosition(content: TextFrame | any, elementProperties?: any): void
 */
    Element.prototype.applyPosition = function (content, elementProperties) {
        // to deal element position from pege side
        if (!!elementProperties && this.page.parent.constructor.name == Spread.name) {
            var pw = this.page.parent.parent.documentPreferences.pageWidth;
            var goToX = elementProperties.geometricBounds[0];
            var goToY = elementProperties.geometricBounds[1];
            var coordX = [goToY, goToX];
            var margin = this.page.marginPreferences.top;
            if (this.page.side == PageSideOptions.LEFT_HAND) {
                content.move(coordX);
            }
            if (this.page.side == PageSideOptions.RIGHT_HAND) {
                if (content.parentPage.side == PageSideOptions.LEFT_HAND) {
                    content.move([goToY + pw, goToX]); // content.move([goToY  + pw, goToX]);  // 20 mm
                }
                else {
                    content.move(coordX);
                }
            }
        }
        if (!elementProperties && this.page.parent.constructor.name == Spread.name) {
            var pw = this.page.parent.parent.documentPreferences.pageWidth;
            var goToX = content.geometricBounds[0];
            var goToY = content.geometricBounds[1];
            var coordX = [goToY, goToX];
            var margin = this.page.marginPreferences.top;
            if (this.page.side == PageSideOptions.LEFT_HAND) {
                content.move(coordX);
            }
            if (this.page.side == PageSideOptions.RIGHT_HAND) {
                if (content.parentPage.side == PageSideOptions.LEFT_HAND) {
                    content.move([goToY + pw, goToX]); // content.move([goToY  + pw, goToX]);  // 20 mm
                }
                else {
                    content.move(coordX);
                }
            }
        }
        //this.page.side == PageSideOptions.LEFT_HAND
        if (this.page.parent.constructor.name == MasterSpread.name && this.page.side == PageSideOptions.RIGHT_HAND) {
            this.moveToNewPage(content);
        }
        return content;
    };
    return Element;
}());
exports.Element = Element;
