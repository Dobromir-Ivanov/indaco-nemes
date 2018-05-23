class AuthService {
    public projectConnection: boolean = false;
    public validateProjectApiKey: boolean = false;
    
    projectIsConnected(): boolean {
        return this.projectConnection;
    }

    projectApiKeyIsValid(): boolean {
        return this.validateProjectApiKey;
    }
}