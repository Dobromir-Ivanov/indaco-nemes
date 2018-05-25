import { IDataService, IRouteDataService } from '../../interfaces/data-service/data-service-interface';
import { IUserProject } from '../../interfaces/user/user-interface';
import { ILayoutData } from '../../interfaces/layout-data/layout-data-interface';


/**
 * @description Get Data from server
 * @method connected()
 * @author Dobromir Ivanov
 */
export class DataService implements IDataService {

    private host: string;
    private directory: string;
    private authentication: string;
    private route: IRouteDataService;

    constructor(config: any){
        this.host = config.authenticationPermission.host;
        this.directory = config.authenticationPermission.directory;
        this.authentication = config.authenticationPermission.key;
        this.route = this.setRoute();
    }

    connectToServer(): boolean {
        let respons: boolean;

        let url: IHttpGetOptins = {
            host: this.host,
            key: this.authentication,
            route: this.route.connectToServer
        }

        http.get(url, (res: {status: boolean}) => {
            respons = res.status;
        });
        
        return respons;
    }

    getUserProjects(): IUserProject[] {
        let userProjects: IUserProject[] = null;

        let url: IHttpGetOptins = {
            host: this.host,
            key: this.authentication,
            route: this.route.getProjects
        }

        http.get(url, (res: IUserProject[]) => {
            userProjects = res;
        });

        return userProjects;
    }

    getSelectProject(userProjectId: number): ILayoutData {
        let LayoutData: ILayoutData & any = {
            documentPreferences: {},
            styles: {},
            masters: [],
            content: []
        }

        return LayoutData;
    }

    private setRoute(): IRouteDataService {
        let route: IRouteDataService = {
            connectToServer: this.directory + '/connect/server',
            getProjects: this.directory + '/nemes/get_projects'
        }

        return route;
    }
}