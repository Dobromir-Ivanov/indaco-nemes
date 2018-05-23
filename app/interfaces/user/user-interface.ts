export interface IUser {
    isConnected: boolean;
    projects: IUserProject[];

    //getProjectsName(): string[];
}

export interface IUserProject {
    id: number;
    name: string;
    creationData: string;
}