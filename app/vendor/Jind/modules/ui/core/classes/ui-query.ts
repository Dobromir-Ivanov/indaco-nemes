import { IUiQuery } from '../interfaces/ui-query-interface';
class UiQuery {
    private repository: any = {};

    public addFromRepository(param: Object & any, element: any): void {
        // add id
        if(param.hasOwnProperty('id')){

            // contol if exist this id
            /*if(this.repository.hasOwnProperty(param.id)){
                $.writeln(`Impossible to add this ID(${param.id}), is already existing!`)
            }else{
                this.repository[param.id] = element;
            }*/
            this.repository[param.id] = element;
        }

        // add classe
        if(param.hasOwnProperty('classe')){

            // contol if exist this classe
            if (this.repository.hasOwnProperty(param.classe)) {
                this.repository[param.classe]. push(element);
            }else{
                this.repository[param.classe] = [element];
            }

            //this.repository[param.classe] = [element];
        }

    }
    
    // id or classe
    public get(param: any) : Object {
        let repository = this.repository;

        for (const key in param) {
            if(key == 'id' || key == 'classe'){
                if (repository.hasOwnProperty(param[key])) {
                    const element = repository[param[key]];
                    return element;
                }
            }
        }

        $.writeln('Not exist ' + param + ' from UiQuery repository.');
        return null;
    }
}

export let Query = new UiQuery();