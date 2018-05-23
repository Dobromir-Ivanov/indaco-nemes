"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var User = /** @class */ (function () {
    function User() {
        this._isConnected = false;
        /*getProjectsName(): string[] {
            let projectsName: string[] = [];
    
            try {
                let arrProjects: IUserProject[] = this.projects;
    
                for (let i = 0; i < arrProjects.length; i++) {
                    const userProject: IUserProject  = arrProjects[i];
                    projectsName.push(userProject.name);
                }
    
            } catch (error) {
                Notifier.messageLog(error);
            }
    
            return projectsName;
        }*/
    }
    Object.defineProperty(User.prototype, "projects", {
        get: function () {
            if (this._projects.length > 0) {
                return this._projects;
            }
            else {
                throw 'Not exist user projects!';
            }
        },
        // projects
        set: function (v) {
            this._projects = v;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(User.prototype, "isConnected", {
        get: function () {
            return this._isConnected;
        },
        // isConnected
        set: function (v) {
            this._isConnected = v;
        },
        enumerable: true,
        configurable: true
    });
    return User;
}());
exports.User = User;
