"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var PropertiesNewPage = /** @class */ (function () {
    function PropertiesNewPage(page) {
        this.rootDocument = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document;
        this.page = page;
    }
    PropertiesNewPage.prototype.isMatch = function (properties) {
        var respons = false;
        if (properties.hasOwnProperty('newPage') && !!properties.newPage) {
            respons = true;
            this.properties = properties;
        }
        return respons;
    };
    /**
     * applied
     * @returns Page
     * @description create new page and reset last item create (PAGINATION_ENGINE_GLOBAL_VARIABLES.lastItem)
     */
    PropertiesNewPage.prototype.createNewPageAndResetLastItem = function () {
        // create new page
        var newPage = this.createNewPage();
        // reset last item create (PAGINATION_ENGINE_GLOBAL_VARIABLES.lastItem)
        PAGINATION_ENGINE_GLOBAL_VARIABLES.lastItem = null;
        delete this.properties.newPage;
        return newPage;
    };
    PropertiesNewPage.prototype.createNewPage = function () {
        if (typeof this.properties.newPage == 'number') {
            var numberPagesForAdding = this.properties.newPage;
            this.rootDocument.documentPreferences.pagesPerDocument += numberPagesForAdding;
        }
        if (this.properties.newPage == 'L') {
            (this.page.side == PageSideOptions.RIGHT_HAND) ? this.rootDocument.documentPreferences.pagesPerDocument += 1 : this.rootDocument.documentPreferences.pagesPerDocument += 2;
        }
        if (this.properties.newPage == 'R') {
            (this.page.side == PageSideOptions.LEFT_HAND) ? this.rootDocument.documentPreferences.pagesPerDocument += 1 : this.rootDocument.documentPreferences.pagesPerDocument += 2;
        }
        return this.rootDocument.pages.lastItem();
    };
    return PropertiesNewPage;
}());
exports.PropertiesNewPage = PropertiesNewPage;
