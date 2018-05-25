export interface IUser {
    isConnected: boolean;
    projects: IUserProject[];

    //getProjectsName(): string[];
}

export interface IUserProject {
    id: number;
    name: string;
    created_at: string;
    linked_file: string;
}