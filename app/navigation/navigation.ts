//@include "./navigationRoute.js"
import { NavigationRoute } from './navigationRoute';

//@include "../views/controllers-manager/controller-manager.js"
import {ControllerManager} from '../views/controllers-manager/controller-manager';

export class Navigation {
    static route: INavigationParams = new NavigationRoute(new ControllerManager());
}