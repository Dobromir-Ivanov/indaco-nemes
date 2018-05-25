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

        // validation
        if(userProjects != null){
            for (let i = 0; i < userProjects.length; i++) {
                if (userProjects[i].hasOwnProperty('linked_file') && userProjects[i].linked_file == '') {
                    userProjects[i].linked_file = null;
                }
            }
        }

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




    /**
     * @description Get Items Data from server, validate data and return array of data!
     */
   /* getItems(): IDataItem[]{
        let allItems: IDataItem[];
        this.setUrls();

        let url: IHttpGetOptins = {
            host: this.host,
            key: this.authentication,
            route: this.route.get_items
        }

        this.http.get(url , (resp: any) => {
            allItems = resp;
        });

        // validate Items Data
        try {
            ValidationData.Item(allItems);
        } catch (error) {
            Notifier.error(error + '\n' + $.fileName);
            allItems = [];
        }

        this.settingsItems(allItems);
        return allItems;
    }*/

    /**
     * @description Get Languages Data from server, validate data and return array of data!
     */
    /*getLanguages(): IDataLanguage[] {
        let allLanguages: IDataLanguage[];
        this.setUrls();

        let url: IHttpGetOptins = {
            host: this.host,
            key: this.authentication,
            route: this.route.get_all_languages
        }

        this.http.get(url, (resp: IDataLanguage[]) => {
            allLanguages = resp;
        });

        // Validation data
        try {
            ValidationData.languages(allLanguages);            
        } catch (error) {
            //Notifier.error(error + '\n' + $.fileName);
            Notifier.addErrors('Languages: ' + error);
            return [];
        }

        return allLanguages;
    }

    /**
     * @description Get Layout Categories Data from server, return array of data!
     */
    /*getLayoutCategories(): string[] {
        let allCategories: string[];
        
        this.setUrls();

        let url: IHttpGetOptins = {
            host: this.host,
            key: this.authentication,
            route: this.route.get_categories
        }

        this.http.get(url, function(res){
            allCategories = res;
        });

        // Controll data
        if(allCategories == undefined){
            Notifier.error('Server error!\n' + 'Data: Layout Category is empty!\n' + $.fileName);
            allCategories = [];
        }

        return allCategories;
    }

    /**
     * @description Get Price Format Data from server, validate data and return array of data!
     */
    /*getPriceFormat(): IDataPriceFormat[] {
        let allPriceFormat: IDataPriceFormat[];
        this.setUrls();

        let url: IHttpGetOptins = {
            host: this.host,
            key: this.authentication,
            route: this.route.get_price_format
        }

        this.http.get(url, (resp: IDataPriceFormat[]) => {
            allPriceFormat = resp;
        });

        // Validation data
        try {
            ValidationData.priceFormat(allPriceFormat);
        } catch (error) {
            //Notifier.error(error + '\n' + $.fileName);
            Notifier.addErrors('PriceFormat: ' + error);
            return [];
        }

        return allPriceFormat;
    }

    /**
     * @description Get Price Lists Data from server, validate data and return array of data!
     */
    /*getPriceLists(): IDataPriceList[] {
        let allPriceLists: IDataPriceList[];
        this.setUrls();

        let url: IHttpGetOptins = {
            host: this.host,
            key: this.authentication,
            route: this.route.get_price_lists
        }

        this.http.get(url, (resp: IDataPriceList[]) => {
            allPriceLists = resp;
        });

        // Validation data
        try {
            ValidationData.priceList(allPriceLists);
        } catch (error) {
            Notifier.error(error + '\n' + $.fileName);
            return [];
        }

        return allPriceLists;
    }
    


    getSelectLayout(params: IParamsSelectLayouts): ILayoutData {
        let selectLayouts: ILayoutData;
        this.setUrls();

        'GetSelectLayouts' + 
            '?id=' + params.id + 
            '&root_id=' + params.root +
            '&language_id=' + params.language_id + 
            '&price_list_id=' + params.price_list_id +
            '&number_format_id=' + params.number_format_id +
            '&category_name=' + params.category

        let url: IHttpGetOptins = {
            host: this.host,
            key: this.authentication,
            route: this.route.get_select_layouts + `?id=${params.id}&root_id=${params.root}&language_id=${params.language_id}&price_list_id=${params.price_list_id}&number_format_id=${params.number_format_id}&category_name=${params.category}`
        }
        
        this.http.get(url, (resp: ILayoutData) => {
            selectLayouts = resp;
        });
        

        return selectLayouts;
    }

    // Set urls
    private setUrls(): void{
        this.host = this.activPoject.configuration.authenticationPermission.host;
        this.authentication = this.activPoject.configuration.authenticationPermission.key;
        let directory: string = '/Api/Indaco';

        this.route = {
            get_items:              directory + '/GetItem',
            get_all_languages:      directory + '/GetLanguages',
            get_price_lists:        directory + '/GetPriceLists',
            get_price_format:       directory + '/GetPriceFormat',
            get_item_kinships:      directory + '/GetItemKinships',
            get_select_layouts:     directory + '/GetSelectLayouts',
            get_categories:         directory + '/GetLayoutCategories'
        }
    }

    private getItemKinships(parentId: number, rootId: number): IDataKinship[]{
        let allKinships: IDataKinship[];

        // example: http://iesbft.spheracloud.com/indaco/GetItemKinships?parent_id=1&root_id=1
        this.setUrls();

        let url: IHttpGetOptins = {
            host: this.host,
            key: this.authentication,
            route: this.route.get_item_kinships + '?parent_id=' + parentId + '&root_id=' + rootId // /Api/Indaco/GetItemKinships?parent_id=1&root_id=1
        }

        this.http.get(url, (resp: any[]) => {
            allKinships = resp;
        });

        // validate Items Data
        try {
            ValidationData.Kinships(allKinships);
        } catch (error) {
            Notifier.error(error + '\n' + $.fileName);
            allKinships = [];
        }

        this.settingsItems(allKinships);
        return allKinships;
    }

    private settingsItems(allItems: any[]): IDataKinship[]{
        let self: any = this;
        var itams: IDataKinship[] = [];

        for(var i = 0; i < allItems.length; i++){
            //let serverItem: IDataKinship = allItems[i];
            
            // create items
            let item: IDataKinship = allItems[i];

            // attach function getChildren
            item.getChildrens = (item: any ): IDataKinship[] => {
                let arrOfKinship: IDataKinship[];
                try {
                    arrOfKinship = self.getItemKinships(item.properties.id, item.properties.root);
                } catch (error) {
                    Notifier.error(error + '\n' + $.fileName);
                }
                
                return arrOfKinship;
            }

            itams[i] = item;
        }

        return itams;
    }*/

}