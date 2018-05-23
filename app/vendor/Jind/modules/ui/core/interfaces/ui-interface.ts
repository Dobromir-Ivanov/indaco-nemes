export interface IIndificationParam {
    id?: string;
    classe?: string;
}

export interface IAddElements {
    //add(elements: IContentElements & IPrimaryElements[]): void;
    add([]: any): void;
}

interface IWindow extends IIndificationParam {
    type: string;
    title: string;
}
 
interface IPrimaryElements {
    image?(params: IIndificationParam & any): void;
    button?(params: IIndificationParam & any): void;    
    listbox?(params: IIndificationParam & any): void;
    treeview?(params: IIndificationParam & any): void;    
    checkbox?(params: IIndificationParam & any): void;    
    edittext?(params: IIndificationParam & any): void;
    statictext?(params: IIndificationParam & any): void;
    iconbutton?(params: IIndificationParam & any): void;    
    radiobutton?(params: IIndificationParam & any): void;
    progressbar?(params: IIndificationParam & any): void;
    dropdownlist?(params: IIndificationParam & any): void;
}

interface IContentElements {

    panel?(params: IIndificationParam & any): IAddElements;
    group?(params: IIndificationParam & any): IAddElements;
    scrollbar?(params: any): IAddElements;
}

export interface IWindowElements extends IContentElements, IPrimaryElements{}


export interface UiInterface extends IWindowElements{
    window(params: IWindow): IAddElements;
}
