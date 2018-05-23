export interface IQueryAddFromRepository{
    addFromRepository(param: Object & any, element: any): void;
}

export interface IUiQuery{
    get(param: {id?: string} & {classe?: string}) : any;
}
