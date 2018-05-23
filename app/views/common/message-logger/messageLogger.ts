import { IMessageLogger } from './message-logger-interface';

export class MessageLogger implements IMessageLogger {

    private id: string = 'message_logger';    
    private message: string = '';
    private width: number = null;
    private _timeDuration: number = 3000;

    //static ID: number = 0;

    //private readonly default_text_width: number = 300;

    constructor (){}
    
    updateMessage(message: string): void{
        let staticText = q.get({id: this.id});
        staticText.text = message;

        if (this._timeDuration > 0) {
            setTimeout(() => {
                staticText.text = '';
            }, this._timeDuration);
        }

    };

    setWidth(value: number): void {
        this.width = value;
    }
    
    setTimeDuration(v : number) {
        this._timeDuration = v;
    }
    
    

    // UI
    render(): void{
        if(this.width != null){
            _.statictext({id: this.id, text: '', minimumSize:{height:10, width:this.width}})
        }else{
            $.writeln('Set width to MessageLogger!')
        }
    }
}