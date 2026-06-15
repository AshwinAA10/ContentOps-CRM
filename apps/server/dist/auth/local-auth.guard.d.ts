import { AuthService } from './auth.service';
declare const LocalAuthGuard_base: new (...args: any[]) => any;
export declare class LocalAuthGuard extends LocalAuthGuard_base {
    private authService;
    constructor(authService: AuthService);
    validate(email: string, password: string): Promise<any>;
}
export {};
