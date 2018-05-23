export interface IOptionsPagination {
    ACTIVE_DOCUMENT(): void;
    SHOW_PAGINATION(): void;    
    SELECT_START_PAGE(): void;
    CREATE_NEW_DOCUMENT(): void;
    WITHOUT_DIGITAL_ASSET(): void;
    DOWNLOAD_DIGITAL_ASSET(): void;

    getValues(): IOptionsPaginationValues;
}

export interface IOptionsPaginationValues {
    SelectPage?: string;
    ShowPagination?: boolean;        
    PaginationMode?: string;
    ActiveDocument?: boolean;
    SelectStartPage?: boolean;
    CreateNewDocument?: boolean;
    DownloadDigitalAsset?: boolean;
    WithoutDigitalAsset?: boolean;
}