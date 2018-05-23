"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var LoadExternalFileView = /** @class */ (function () {
    function LoadExternalFileView() {
        this.WIDTH_WINDOW = 500;
        this.id = 'LoadExternalFileView';
    }
    LoadExternalFileView.prototype.render = function ($scope) {
        // create window
        _.window({ id: this.id, type: 'palette', title: $scope.title, margins: 0, alignChildren: 'left', alignment: 'left', spacing: 0 }).add([
            // create window primary container
            _.group({ orientation: 'column', alignChildren: 'left', alignment: 'left', spacing: 0, margins: 0 }).add([
                // create window Header
                _.group({ orientation: 'column', alignChildren: 'left', alignment: 'left', spacing: 10, margins: 0 }).add([
                    _.image({ image: $scope.banner })
                ]),
                //separator line - border
                _.group(null).add([
                    _.panel({ minimumSize: { height: 2, width: this.WIDTH_WINDOW }, maximumSize: { height: 2, width: this.WIDTH_WINDOW } })
                ]),
                // create window content
                _.group({ orientation: "column", alignment: "left", alignChildren: 'left', spacing: 0, margins: 0 }).add([
                    // container select project menu
                    _.group({ orientation: 'column', alignment: ['fill', 'fill'], spacing: 0, margins: [10, 5, 0, 5] }).add([
                        // menu select project 
                        _.group({ alignment: "left", margins: [0, 5, 0, 0] }).add([
                            _.button({ text: i18n.__('Select external layout'), minimumSize: { height: 40, width: 205 }, onClick: $scope.selectExternalLayoutBtn }),
                            _.statictext({ id: 'select_external_layout', text: '', margins: [10, 5, 0, 0], minimumSize: { height: 0, width: 275 } })
                        ]),
                        // container digital asset directory
                        _.group({ alignment: "left", margins: [0, 5, 0, 0] }).add([
                            _.button({ text: i18n.__('Select images folder'), minimumSize: { height: 40, width: 205 }, onClick: $scope.selectImagesFolderBtn }),
                            _.statictext({ id: 'select_images_folder', text: '', margins: [10, 5, 0, 0], minimumSize: { height: 0, width: 275 } })
                        ])
                    ])
                ]),
                //separator line - border
                _.group(null).add([
                    _.panel({ minimumSize: { height: 2, width: this.WIDTH_WINDOW }, maximumSize: { height: 2, width: this.WIDTH_WINDOW } })
                ]),
                // foother
                _.group({ orientation: 'row', alignment: ['fill', 'fill'], spacing: 0, margins: [5, 5, 0, 10] }).add([
                    _.group({ alignment: "left", margins: [5, 5, 0, 0] }).add([
                        _.button({ text: i18n.__('Pagination'), onClick: $scope.paginationBtn })
                    ]),
                    // message logge
                    _.group({ spacing: 0, margins: [5, 5, 0, 0] }).add($scope.messageLogger.render()),
                    _.group({ alignment: "left", margins: [15, 5, 0, 0] }).add([
                        _.button({ text: i18n.__('Exit'), onClick: $scope.exitBtn })
                    ])
                ])
            ])
        ]);
    };
    return LoadExternalFileView;
}());
exports.LoadExternalFileView = LoadExternalFileView;
