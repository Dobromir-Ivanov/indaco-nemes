import { ILayoutDataElementImage } from "./layout-data-element-image-interface";

// Layout Content Element - Rectngle 
export interface ILayoutDataElementRectngle {
    geometricBounds: number[];
    fillColor: string | Color;
    image: ILayoutDataElementImage;
}