"use strict";
// CreatingElements
// "../creating-elements/CreatingElements.js"
Object.defineProperty(exports, "__esModule", { value: true });
// CreatingElements
var BuilderElements_1 = require("../creating-elements/BuilderElements");
var notifier_1 = require("../../../../../../../services/notifier");
var Master = /** @class */ (function () {
    function Master(properties, rootDocument, progressPagination) {
        this.indacoMastersNamePrefix = 'I';
        // Sett. root document
        if (!!rootDocument) {
            this.rootDocument = rootDocument;
        }
        else {
            notifier_1.Notifier.error('rootDocument is undefined' + '\n' + $.fileName);
            return;
        }
        this.properties = properties;
        this.progressPagination = progressPagination;
        this.createMaster.call(this);
    }
    Master.prototype.createMaster = function () {
        var master;
        //let pageLeft: Page;
        //let pageRight: Page;
        // Delite first Master Spreads
        //this.rootDocument.masterSpreads.firstItem().remove;
        // Add Master Spreads to root document
        try {
            var masterProperties = {
                baseName: this.properties.baseName,
                namePrefix: this.indacoMastersNamePrefix
            };
            master = this.rootDocument.masterSpreads.add(2, masterProperties);
        }
        catch (error) {
            notifier_1.Notifier.error('MasterSpreads\n' + error + '\n' + $.fileName);
        }
        // Get the Pages of the current Master
        var pageLeft = master.pages.firstItem();
        //pageLeft.select();
        //pages.firstItem().select();
        var elementsForPageLeft = this.properties.L.content;
        if (elementsForPageLeft != undefined && pageLeft.isValid) {
            new BuilderElements_1.BuilderElements(elementsForPageLeft, pageLeft, this.progressPagination);
            //new CreatingElements(elementsForPageLeft, pageLeft); 
        }
        else {
            notifier_1.Notifier.error('Error from MasterSpreads.createMaster();\n' + 'Page left is not valid or elements for page left is undefined.\n' + $.fileName);
            $.bp(true);
        }
        var pageRight = master.pages.nextItem(pageLeft);
        //pageRight.select();
        var elementsForPageRight = this.properties.R.content;
        if (elementsForPageRight != undefined && pageRight.isValid) {
            new BuilderElements_1.BuilderElements(elementsForPageRight, pageRight, this.progressPagination);
            //new CreatingElements(elementsForPageRight, pageRight); 
        }
        else {
            notifier_1.Notifier.error('Error from MasterSpreads.createMaster();\n' + 'Page right is not valid or elements for page right is undefined.\n' + $.fileName);
            $.bp(true);
        }
    };
    return Master;
}());
exports.Master = Master;
