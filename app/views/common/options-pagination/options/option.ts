export class Option {
    id: any;
    constructor(id: any){
        this.id = id;
    }

    public setValue(atchObject: any){
        atchObject[this.id] = q.get({id: this.id});
    }
}