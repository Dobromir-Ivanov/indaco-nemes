interface IExternalTextFrame extends IExternalElementProperties {
    fillColor: string;
    paragraphs: IExternalParagraphs [];
}

interface IExternalParagraphs {
    contents: string;
    fontFormatting: string;
    appliedParagraphStyle: string;
}