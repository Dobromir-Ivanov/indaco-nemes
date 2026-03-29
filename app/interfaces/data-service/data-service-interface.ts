import { IUserProject } from "../user/user-interface";
import { ILayoutData } from '../layout-data/layout-data-interface';

export interface IDataService {
    connectToServer(): boolean;
    getUserProjects(): IUserProject[];
    getSelectLayout(userProjectId: number): ILayoutData;
}

export interface IRouteDataService{
    connectToServer: string;
    getProjects: string;
    getSelectLayout: string;
}

export interface IDataServiceConfiguration {
    host: string;
    directory: string;
    key: string;
}
