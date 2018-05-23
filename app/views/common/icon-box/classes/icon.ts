export class Icon {
    public stateOn: string;
    public stateOf: string;
    public state: string;

    constructor(public id: string, path: {stateOn: string, stateOf: string}){
        this.stateOn = path.stateOn;
        this.stateOf = path.stateOf;

        // set default state
        this.state = this.stateOf;
    }

    public changeState: any = {
        to: {
            ON: ()=>{
                this.state = this.stateOn;
            },
            OF: ()=>{
                this.state = this.stateOf;
            }
        }
    }
}
