import { IImageProperties } from "../element/element-interfaces";


export interface IRectngleProperties {
    geometricBounds: number[];
    fillColor: string | Color,
    image: IImageProperties
}