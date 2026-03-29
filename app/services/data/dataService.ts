import { IDataService, IRouteDataService, IDataServiceConfiguration } from '../../interfaces/data-service/data-service-interface';
import { IUserProject } from '../../interfaces/user/user-interface';
import { ILayoutData } from '../../interfaces/layout-data/layout-data-interface';


/**
 * @description Get Data from server
 * @method connected()
 * @author Dobromir Ivanov
 */
export class DataService implements IDataService {

    private host: string;
    private http: any;
    private directory: string;
    private authentication: string;
    private route: IRouteDataService;

    constructor(http: any, config: IDataServiceConfiguration){
        this.http = http;
        this.host = config.host;
        this.directory = config.directory;
        this.authentication = config.key;
        this.route = this.setRoute();
    }

    connectToServer(): boolean {
        let respons: boolean = false;

        let url: IHttpGetOptins = {
            host: this.host,
            key: this.authentication,
            route: this.route.connectToServer
        }

        this.http.get(url, (res: {status: boolean}) => {
            respons = res.status;
        });
        
        return respons;
    }

    getUserProjects(): IUserProject[] {
        let userProjects: IUserProject[] = [];

        let url: IHttpGetOptins = {
            host: this.host,
            key: this.authentication,
            route: this.route.getProjects
        }

        this.http.get(url, (res: IUserProject[]) => {
            userProjects = res;
        });

        return userProjects;
    }

    getSelectLayout(userProjectId: number): ILayoutData {
        let layoutData: ILayoutData & any;

        if(userProjectId == undefined || userProjectId == null){
            throw "ID projects is not select!";
        }

        let url: IHttpGetOptins = {
            host: this.host,
            key: this.authentication,
            route: this.route.getSelectLayout + `/?id=${userProjectId}`
        }

        this.http.get(url, (res: ILayoutData) => {
            layoutData = res;
        });

        return layoutData;
    }

    private setRoute(): IRouteDataService {
        let route: IRouteDataService = {
            connectToServer: this.directory + '/connect/server',
            getProjects: this.directory + '/nemes/get_projects',
            getSelectLayout: this.directory + '/nemes/create_json_indesign'
                
        }

        return route;
    }
}