"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var PublicationView = /** @class */ (function () {
    //private readonly POSITION_EXIT_BTN = 1024 - 170;
    function PublicationView() {
        this.id = 'PublicationView';
        this.WINDOW_WIDTH = 1024;
        this.POSITION_ERRORS_BTN = (1000 / 2) - 150 + 2;
    }
    /**
     * render
     * @param  $scope: any
     * @description render view
     */
    PublicationView.prototype.render = function ($scope) {
        _.window({ id: this.id, type: "palette", title: $scope.title, preferredSize: { height: undefined, width: this.WINDOW_WIDTH } }).add([
            // Container 
            _.group({ id: 'PublicationWindow-Container', orientation: "column", alignChildren: "left", alignment: "left", spacing: 1, margins: [0, 0, 0, 0] }).add([
                // Header
                _.group(null).add([
                    _.image({ image: File($scope.banner) })
                ]),
                //separator line - border
                _.group(null).add([
                    _.panel({ preferredSize: { height: 2, width: this.WINDOW_WIDTH } })
                ]),
                // Body - container
                _.group({ id: "PublicationWindow-BodyBox", orientation: "row", alignChildren: "top" }).add([
                    // items box
                    _.group({ id: "PublicationWindow-ItamsBox", margins: [0, 5, 0, 10] }).add([
                        _.treeview({ id: 'treeview', size: [(this.WINDOW_WIDTH / 2) - 30, 500] })
                        //$scope.items()
                    ]),
                    // settings box
                    _.group({ orientation: "column", margins: [-5, 0, 0, 0] }).add([
                        _.panel({ id: "options_panel", text: "Options", orientation: "column", alignChildren: "left", size: [this.WINDOW_WIDTH / 4, 100], visible: false }).add([
                            // images folder
                            _.group({ alignment: "left", orientation: "column", margins: [0, 10, 0, 0] }).add([
                                _.button({ text: i18n.__("Select images folder"), size: [220, 30], onClick: $scope.selectImagesFolderBtn }),
                                _.statictext({ id: 'select_images_folder_text', text: '', minimumSize: { height: 0, width: 220 } })
                            ])
                        ]),
                        _.group({ id: "pagination_btn_panel", alignment: "left", orientation: "column", margins: [0, 345, 0, 0], visible: false }).add([
                            _.button({ text: i18n.__("PAGINATION").toUpperCase(), size: [this.WINDOW_WIDTH / 4, 50], onClick: $scope.paginationBtn })
                        ])
                    ])
                ]),
                //separator line - border
                _.group(null).add([
                    _.panel({ minimumSize: { height: 2, width: this.WINDOW_WIDTH }, maximumSize: { height: 2, width: this.WINDOW_WIDTH } })
                ]),
                // foother
                _.group({ spacing: 0, margins: [0, 5, 0, 5] }).add([
                    // create button load layout
                    _.group({ alignment: "left", margins: [0, 0, 0, 0] }).add([
                        _.button({ text: i18n.__("Load layout"), onClick: $scope.loadLayoutBtn })
                    ]),
                    // foother massage content
                    _.group({ margins: [5, 0, 0, 0] }).add([
                        $scope.messageLogger.render()
                    ]),
                    // create button Exit button
                    _.group({ alignment: "right", alignChildren: "right", margins: [0, 0, 0, 0] }).add([
                        _.button({ text: i18n.__("Exit"), onClick: $scope.exitBtn })
                    ]),
                ])
            ])
        ]);
    };
    return PublicationView;
}());
exports.PublicationView = PublicationView;
