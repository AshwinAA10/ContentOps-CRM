import { JwtService } from '@nestjs/jwt';
import { ExecutionContext } from '@nestjs/common';
export declare class JwtAuthGuard {
    private jwtService;
    constructor(jwtService: JwtService);
    canActivate(context: ExecutionContext): boolean;
    private extractTokenFromHeader;
}
