import { IControllerMenager } from '../interfaces/controllers-manager/controller-menager-interface';

export class NavigationRoute implements INavigationParams {

    // set menu rout
    public home_view: () => void;
    public publication_view: () => void;
    public load_external_file_view: () => void;

    constructor(Controller: IControllerMenager) {

        // home view
        this.home_view = () => {
            Controller.Home();
        };

        // publication view
        this.publication_view = () => {
            Controller.Publication();
        };

        // load external file view
        this.load_external_file_view = () => {
            Controller.LoadExternalFile();
        };
    }
}