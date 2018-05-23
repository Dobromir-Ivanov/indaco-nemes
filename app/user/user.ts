import { IUser, IUserProject } from '../interfaces/user/user-interface';
import { Notifier } from '../services/notifier';

export class User implements IUser {

    private _projects: IUserProject[];
    private _isConnected: boolean = false;

    // projects
    
    public set projects(v : IUserProject[]) {
        this._projects = v;
    }
    
    public get projects() : IUserProject[] {

        if (this._projects.length > 0) {
            return  this._projects;
        }else{
            throw 'Not exist user projects!';
        }
    }


    // isConnected
    public set isConnected (v : boolean) {
        this._isConnected = v;
    }
    
    public get isConnected() : boolean {
        return  this._isConnected;
    }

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