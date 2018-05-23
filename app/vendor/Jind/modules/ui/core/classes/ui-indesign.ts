import { IIndificationParam, IAddElements } from "../interfaces/ui-interface";
import { IQueryAddFromRepository } from '../interfaces/ui-query-interface';

export function UiIndesign(q: IQueryAddFromRepository): any{
    let UI_Elements: any = {};
    var PARENT: any = {};
    let registerWindows: any[] = [];

    let elementsPrimary: string[] = [
        'image',
        'button',
        'listbox',
        'edittext',
        'checkbox',
        'treeview',
        'iconbutton',
        'statictext',
        'radiobutton',
        'progressbar',
        'dropdownlist'
    ];

    let elementsContents: string[] = [
        'panel',
        'group',
        'window',
        'scrollbar'
    ];

    // Create Content Elements
    for (let i = 0; i < elementsContents.length; i++) {
        const type:string  = elementsContents[i];

        UI_Elements[type] = (params: any): IAddElements =>{

            if(type == 'window'){
                return createWindowElement(params);
            }else {
                return createContentElements(type, params);
            }
        }
    }

    // Create Primary Elements
    for (let i = 0; i < elementsPrimary.length; i++) {
        const type: string = elementsPrimary[i];

        UI_Elements[type] = (params: any)=>{
            createElement(type, params);
        }
    }

    // Create Window Element
    function createWindowElement(params: any) {
        PARENT = new Window(params.type, params.title);

        delete params.type;
        setProperties(PARENT, params);
        
        return {
            add: ()=>{
                PARENT.show();
            }
        }
    }

    // Create Content Elements
    function createContentElements(type: string, params: any) {
        let parent = PARENT;
        setContentParent(createContent(type, params));
        return {
            add: (elements: any[])=> {
                setContentParent(parent);
            }
        }
    }
    
    function createContent(type:string, params: any): any {
        let element = PARENT.add(type);
        setProperties(element, params);
        return element;
    }
    
    function setContentParent(parent:any): void {
        PARENT = parent;
    }
    
    function setProperties(element: any, params:any): void {
        if(params != null){
            q.addFromRepository(params, element);
            applayedParamsToElement(params, element);
        }
    }

    function applayedParamsToElement(params: any, element: any) {
        for (const key in params) {
            try {
                element[key] = params[key];
            } catch (error) {
                $.writeln(`error: param (${ key }) not applayed to element(${element}).`);
            }
        }
    }
    
    function createElement(type: string, params: any) {
        
        try {
            let element = PARENT.add(type, undefined, params.items);
            delete params.items;
            
            setProperties(element, params);
        } catch (error) {
            $.writeln(error);
        }
        
    }

    return UI_Elements;
}