// Layout Data Element
interface ILayoutDataElementLink {
    position: string;
    size: number;
}

 interface ILayoutDataElementEvent {
    type: string;
    properties: any[];
}

 interface IExternalElementBordersTypes {
    type: string;
    value: number;
}

 interface ILayoutDataElement {
    type:              string;
    newPage:           number | string;
    fillColor:         string | Color | any;
    link:              ILayoutDataElementLink;
    events:            ILayoutDataElementEvent[];
    bordersTypes:      IExternalElementBordersTypes;
    rotationAngle:     number;
    geometricBounds:   number [];
    appliedMasterPage: string;
}