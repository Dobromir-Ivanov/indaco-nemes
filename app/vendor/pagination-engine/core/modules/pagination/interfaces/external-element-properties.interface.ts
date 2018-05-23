interface IExternalElementEvent {
    type: string;
    properties: any[];
}

interface IElementExternalLink {
    position: string;
    size: number;
}

interface IExternalElementEventConcatOnNextPage {
    type: string;
    properties: {
            goToX: number;
            goToY: number;
            headerRows: number;
            limitY: number;
        }
}


interface IExternalElementProperties {
    type: string;
    newPage: number | string;
    fillColor: string | Color | any;
    geometricBounds: number [];
    appliedMasterPage: string;
    link: IElementExternalLink;
    events: IExternalElementEvent[];
    rotationAngle: number;
    bordersTypes: {
        type: string;
        value: number;
    };
}