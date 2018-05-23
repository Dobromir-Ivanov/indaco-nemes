interface IPropertiesEventConcatOnNextPage {
    goToX: number;
    goToY: number;
    headerRows: number;
    limitY: number;
}

interface IElementEvent {
    isMatch(nameEvent: string): boolean;
    attach(element: any, properties: any): void;
}


interface IPropertiesEventMoveToNextPage {
    goToX: number;
    goToY: number;
    limitY: number;
}