"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var textFrameElement_1 = require("../../../../text-frame/textFrameElement");
var ConcatOnNextPage = /** @class */ (function () {
    function ConcatOnNextPage(propertiesManeger) {
        this.name = 'concatOnNextPage';
        this.root_document = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document;
        this.PropertiesManeger = propertiesManeger;
    }
    ConcatOnNextPage.prototype.isMatch = function (nameEvent) {
        return (this.name === nameEvent);
    };
    ConcatOnNextPage.prototype.attach = function (element, properties) {
        if (element.overflows)
            element.fit(FitOptions.FRAME_TO_CONTENT);
        var elementPosition = element.geometricBounds;
        var elementBottomSide = elementPosition[2];
        if (elementBottomSide > properties.limitY || element.overflows) {
            /**
             * @var reSizeElement
             * @description This variable inserts element into the parent page
             * @description (IT) Questa variable fa entrare elemento nella pagina padre
             */
            // headerRows
            if (properties.hasOwnProperty("headerRows")) {
                element.tables[0].rows[0].rowType = RowTypes.HEADER_ROW;
            }
            var reSizeElement = [
                element.geometricBounds[0],
                element.geometricBounds[1],
                properties.limitY,
                element.geometricBounds[3]
            ];
            element.geometricBounds = reSizeElement;
            if (element.overflows) {
                var concatElement = true;
                while (concatElement) {
                    // create new page
                    var newWorkingPage = this.root_document.pages.add();
                    // create new textfream properties
                    var propertiesNewTextfream = {
                        geometricBounds: [
                            properties.goToY,
                            properties.goToX,
                            properties.goToY + 5,
                            element.geometricBounds[3]
                        ]
                    };
                    /**
                     * @description if new working pagethe side is LEFT_HAND subtract one page
                     */
                    if (newWorkingPage.side == PageSideOptions.LEFT_HAND) {
                        propertiesNewTextfream.geometricBounds[3] = Number(element.geometricBounds[3]) - Number(app.documentPreferences.pageWidth);
                    }
                    // create new textfream
                    //let textFrame: any = newWorkingPage.textFrames.add(propertiesNewTextfream);
                    var textFrame = new textFrameElement_1.TextFrameElement(propertiesNewTextfream, newWorkingPage, this.PropertiesManeger).getSource();
                    textFrame.textFramePreferences.textColumnCount = element.textFramePreferences.textColumnCount;
                    element.nextTextFrame = textFrame;
                    // set position on the new textFream
                    var positionLeftHand = [
                        properties.goToX,
                        properties.goToY
                    ];
                    var pageWidth = app.documentPreferences.pageWidth;
                    var positionRightHand = [
                        properties.goToX + pageWidth,
                        properties.goToY
                    ];
                    if (newWorkingPage.side == PageSideOptions.LEFT_HAND) {
                        textFrame.move(positionLeftHand);
                    }
                    else {
                        textFrame.move(positionRightHand);
                    }
                    textFrame.fit(FitOptions.FRAME_TO_CONTENT);
                    var elementPosition_1 = textFrame.geometricBounds;
                    var elementBottomSide_1 = elementPosition_1[2];
                    if (elementBottomSide_1 > properties.limitY) {
                        var reSizeElement_1 = [
                            textFrame.geometricBounds[0],
                            textFrame.geometricBounds[1],
                            properties.limitY,
                            textFrame.geometricBounds[3]
                        ];
                        textFrame.geometricBounds = reSizeElement_1;
                    }
                    if (!textFrame.overflows)
                        concatElement = false;
                    else {
                        element = textFrame;
                        var reSizeElement_2 = [
                            element.geometricBounds[0],
                            element.geometricBounds[1],
                            properties.limitY,
                            element.geometricBounds[3]
                        ];
                        element.geometricBounds = reSizeElement_2;
                    }
                }
            }
        }
    };
    return ConcatOnNextPage;
}());
exports.ConcatOnNextPage = ConcatOnNextPage;
