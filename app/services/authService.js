var AuthService = /** @class */ (function () {
    function AuthService() {
        this.projectConnection = false;
        this.validateProjectApiKey = false;
    }
    AuthService.prototype.projectIsConnected = function () {
        return this.projectConnection;
    };
    AuthService.prototype.projectApiKeyIsValid = function () {
        return this.validateProjectApiKey;
    };
    return AuthService;
}());
