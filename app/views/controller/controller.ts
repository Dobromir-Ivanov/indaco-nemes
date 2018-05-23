import { IController } from '../../interfaces/controller/controller-interface';
import { IView } from '../../interfaces/view/view-interface';
import { IMessageLogger } from "../common/message-logger/message-logger-interface";

export abstract class Controller implements IController {
    public $scope: any;
    public readonly view: IView;
    public readonly messageLogger: IMessageLogger;

    constructor(view: IView, messageLogger: IMessageLogger) {
        this.view = view;
        this.messageLogger = messageLogger;
    }
    

    abstract setScope(): any;
    abstract showView(): void;
}