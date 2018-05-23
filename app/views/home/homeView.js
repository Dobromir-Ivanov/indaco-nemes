"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var HomeView = /** @class */ (function () {
    function HomeView() {
        this.id = 'HomeView';
        this.WIDTH_WINDOW = 500;
    }
    /**
     * render
     * @param  $scope: any
     * @description render view
     */
    HomeView.prototype.render = function ($scope) {
        // create window
        _.window({ id: this.id, type: 'palette', title: $scope.title, margins: 0, alignChildren: 'left', alignment: 'left', spacing: 0 }).add([
            // create window primary container
            _.group({ orientation: 'column', alignChildren: 'left', alignment: 'left', spacing: 0, margins: 0 }).add([
                // create window Header
                _.group({ orientation: 'column', alignChildren: 'left', alignment: 'left', spacing: 10, margins: 0 }).add([
                    _.image({ image: File($scope.banner) })
                ]),
                // separator line - border
                _.group(null).add([
                    _.panel({ minimumSize: { height: 2, width: this.WIDTH_WINDOW }, maximumSize: { height: 2, width: this.WIDTH_WINDOW } })
                ]),
                // create window content
                _.group({ orientation: "column", alignment: "left", alignChildren: 'left', spacing: 0, margins: 0 }).add([
                    _.group({ orientation: 'column', alignment: "left", spacing: 0, margins: [20, 5, 0, 5] }).add([
                        _.button({ text: i18n.__('connect').toUpperCase(), onClick: $scope.connectBtn })
                    ]),
                    // separator line - border
                    _.group(null).add([
                        _.panel({ minimumSize: { height: 2, width: this.WIDTH_WINDOW }, maximumSize: { height: 2, width: this.WIDTH_WINDOW } })
                    ]),
                    // container button menu
                    _.group({ orientation: 'row', alignChildren: 'right', size: [480, 150], alignment: 'left', spacing: 20, margins: [20, 0, 0, 0] }).add([
                        // create Publication Btn
                        _.group({ orientation: 'column' }).add([
                            _.iconbutton({ id: 'publicationBtn', image: File($scope.publicIcon), enabled: false, onClick: $scope.publicationBtn }),
                            _.statictext({ text: i18n.__('Publication').toUpperCase() })
                        ]),
                        // create load external file
                        _.group({ orientation: 'column' }).add([
                            _.iconbutton({ image: File($scope.loadExternalFileIcon), enabled: true, onClick: $scope.loadExternalFileBtn }),
                            _.statictext({ text: i18n.__('Load External File').toUpperCase() })
                        ])
                    ])
                ]),
                // separator line - border
                _.group(null).add([
                    _.panel({ minimumSize: { height: 2, width: this.WIDTH_WINDOW }, maximumSize: { height: 2, width: this.WIDTH_WINDOW } })
                ]),
                // foother
                _.group({ orientation: 'row', spacing: 0, margins: [5, 5, 0, 5] }).add([
                    // message logger
                    _.group({ margins: [15, 0, 0, 0] }).add([
                        $scope.messageLogger.render()
                    ]),
                    // icon box
                    _.group(null).add([
                        $scope.iconBox.render()
                    ])
                ]),
            ])
        ]);
    };
    return HomeView;
}());
exports.HomeView = HomeView;
