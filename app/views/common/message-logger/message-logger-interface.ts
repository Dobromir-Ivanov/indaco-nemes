export interface IMessageLogger {
    render(): void;
    setWidth(value: number): void;
    setTimeDuration(time: number): void;
    updateMessage(message: string): void;
}

