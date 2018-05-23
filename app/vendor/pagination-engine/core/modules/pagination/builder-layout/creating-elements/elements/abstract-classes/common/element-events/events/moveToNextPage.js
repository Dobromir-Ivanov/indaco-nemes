"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var notifier_1 = require("../../../../../../../../../../../../services/notifier");
var MoveToNextPage = /** @class */ (function () {
    function MoveToNextPage() {
        this.name = 'moveToNextPage';
        this.root_document = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document;
    }
    MoveToNextPage.prototype.isMatch = function (nameEvent) {
        return (this.name === nameEvent);
    };
    MoveToNextPage.prototype.attach = function (element, properties) {
        var elementPosition = element.geometricBounds;
        var elementCordY = elementPosition[2];
        var pageHeight = this.root_document.documentPreferences.pageHeight;
        var pageWidth = this.root_document.documentPreferences.pageWidth;
        if (elementCordY > properties.limitY) {
            var page = this.root_document.pages.add();
            try {
                element.move(page);
                element.geometricBounds = [
                    element.geometricBounds[0] + properties.goToY,
                    element.geometricBounds[1] + properties.goToX,
                    element.geometricBounds[2] + properties.goToY,
                    element.geometricBounds[3] + properties.goToX
                ];
            }
            catch (error) {
                notifier_1.Notifier.error(error);
            }
        }
        else if (element.overflows) {
            element.geometricBounds = [
                element.geometricBounds[0],
                element.geometricBounds[1],
                pageHeight,
                element.geometricBounds[3]
            ];
            if (element.overflows) {
                var page = this.root_document.pages.add();
                try {
                    element.move(page);
                    element.geometricBounds = [
                        element.geometricBounds[0] + properties.goToY,
                        element.geometricBounds[1] + properties.goToX,
                        element.geometricBounds[2] + properties.goToY,
                        element.geometricBounds[3] + properties.goToX
                    ];
                }
                catch (error) {
                    notifier_1.Notifier.error(error);
                }
            }
        }
    };
    return MoveToNextPage;
}());
exports.MoveToNextPage = MoveToNextPage;
