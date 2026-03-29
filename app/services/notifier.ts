import { IMessageLogger } from '../views/common/message-logger/message-logger-interface';
export class Notifier {
    static errorsColection: string[] = [];
    static messageLogger: IMessageLogger;
    
    static success(message: string): void {
        alert(message, 'Success');
    }

    static error(message: string): void {

        $.writeln(message);
        //alert(message, 'Error', true);
    }

    // using from home view
    static setMessageLogger(messageLogger: IMessageLogger): void {
        Notifier.messageLogger = messageLogger;
    }

    static messageLog(message: string): void {
        if(Notifier.messageLogger != undefined){
            Notifier.messageLogger.updateMessage(message);
        }else{
            $.writeln('Notifier error: NOT message logger!');
        }
    }

    static addErrors(error: string): void {
        Notifier.errorsColection.push(error);
    }

    static showErrors(): void {
        let errorMessage: string = '';
        let arrOfErrors: string [] = Notifier.errorsColection || [];

        if(arrOfErrors.length == 0) {
            alert('Not errors!', 'Notifier');
            return;
        }

        for (let i = 0; i < arrOfErrors.length; i++) {
            errorMessage += `${i + 1} -> ${arrOfErrors[i]}\n`
        }

        alert(errorMessage, 'Notifier', true);
    }
}