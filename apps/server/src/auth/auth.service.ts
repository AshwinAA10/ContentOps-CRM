import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (user && (await bcrypt.compare(password, user.password))) {
      const { password: _, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: any) {
    const payload = { email: user.email, sub: user.id, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async register(registerDto: RegisterDto) {
    let { email, password, firstName, lastName, role, agencyId } = registerDto;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    if (!agencyId) {
      let agency = await this.prisma.agency.findFirst();
      if (!agency) {
        agency = await this.prisma.agency.create({
          data: {
            name: 'Default Agency',
            description: 'Auto-generated default agency',
            isActive: true,
          }
        });
      }
      agencyId = agency.id;
    }

    return this.prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        firstName,
        lastName,
        role,
        agencyId,
      },
    });
  }
}