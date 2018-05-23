"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//@include "./classes/icon.js"
var icon_1 = require("./classes/icon");
var IconBox = /** @class */ (function () {
    function IconBox() {
        //this._iconsPatch.grantedNo;
        this.grantedIcon = new icon_1.Icon('granted_icon', {
            stateOf: GLOBAL_VARIABLES.app_assets__path + "icn-access-no-granted.idrc",
            stateOn: GLOBAL_VARIABLES.app_assets__path + "icn-access-granted.idrc"
        });
    }
    IconBox.prototype.updateIcons = function (isConnect) {
        isConnect = isConnect || false;
        // set granted icon
        if (isConnect) {
            this.grantedIcon.changeState.to.ON();
        }
        else {
            this.grantedIcon.changeState.to.OF();
        }
        q.get({ id: this.grantedIcon.id }).image = File(this.grantedIcon.state);
    };
    ;
    // UI
    IconBox.prototype.render = function () {
        _.group({ orientation: "row", alignChildren: "left", spacing: 5 }).add([
            _.image({ id: this.grantedIcon.id, image: File(this.grantedIcon.state) })
        ]);
    };
    return IconBox;
}());
exports.IconBox = IconBox;
;
