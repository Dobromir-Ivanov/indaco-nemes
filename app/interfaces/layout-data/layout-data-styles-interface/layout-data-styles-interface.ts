// Layout Stile
interface ILayoutDataStylePparagraph {
    name:          string; //  = '';
    pointSize:     number; // = 8;
    fontStyle:     string; // = 'Regular';
    fillColor:     string; // = '0,0,0,100';
    appliedFont:   string; // = 'Arial';
    hyphenation:   number; // = 0;
    justification: string; // = 'left'; //  right, center, justifiedleft
}

 interface ILayoutDataStyleCell {
    name:                   string; // = '';
    appliedParagraphStyle:  string; // = '';
    
    verticalJustification:  string; // = 'middle'; // top, bottum
    // padding
    topInset:               number; // = 0;
    leftInset:              number; // = 0;
    rightInset:             number; // = 0;
    bottomInset:            number; // = 0;
    
    // border size
    topEdgeStrokeWeight:    number; // = 0;
    leftEdgeStrokeWeight:   number; // = 0;
    rightEdgeStrokeWeight:  number; // = 0;
    bottomEdgeStrokeWeight: number; // = 0;
    
    fillColor:              string; // = 0,0,0,85;
    // borders color
    bottomEdgeStrokeColor:  string; // = 0,0,0,85;
    topEdgeStrokeColor:     string; // = 0,0,0,85;
    leftEdgeStrokeColor:    string; // = 0,0,0,85;
    rightEdgeStrokeColor:   string; // = 0,0,0,85;
}

export interface ILayoutDataStyles {
    paragraphs: ILayoutDataStylePparagraph[];
    cells:  ILayoutDataStyleCell[];
}