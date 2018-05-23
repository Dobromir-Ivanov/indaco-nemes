"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var PropertiesAppliedMasterPage = /** @class */ (function () {
    function PropertiesAppliedMasterPage(page) {
        this.rootDocument = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document;
        this.page = page;
    }
    PropertiesAppliedMasterPage.prototype.isMatch = function (properties) {
        var respons = false;
        if (properties.hasOwnProperty('appliedMasterPage') && !!properties.appliedMasterPage) {
            respons = true;
            this.properties = properties;
        }
        return respons;
    };
    PropertiesAppliedMasterPage.prototype.applied = function () {
        try {
            var indacoMastersNamePrefix = this.rootDocument.masterSpreads.lastItem().namePrefix;
            var nameRequiredMastro = indacoMastersNamePrefix + "-" + this.properties.appliedMasterPage;
            var requiredMastro = this.rootDocument.masterSpreads.itemByName(nameRequiredMastro);
            this.page.appliedMaster = requiredMastro;
        }
        catch (error) {
            $.bp(true);
            throw 'Not posible applied master page. \n' + JSON.stringify(this.properties) + '\n\n' + error + '\n\n' + $.fileName;
        }
        delete this.properties.appliedMasterPage;
    };
    return PropertiesAppliedMasterPage;
}());
exports.PropertiesAppliedMasterPage = PropertiesAppliedMasterPage;
