import { User, Prisma } from '@prisma/client';
export interface UserRepository {
    create(data: Prisma.UserCreateInput): Promise<User>;
    findUnique(where: Prisma.UserWhereUniqueInput): Promise<User | null>;
    findFirst(where: Prisma.UserWhereInput): Promise<User | null>;
    findMany(params: {
        skip?: number;
        take?: number;
        cursor?: Prisma.UserWhereUniqueInput;
        where?: Prisma.UserWhereInput;
        orderBy?: Prisma.UserOrderByWithRelationInput;
    }): Promise<User[]>;
    update(params: {
        where: Prisma.UserWhereUniqueInput;
        data: Prisma.UserUpdateInput;
    }): Promise<User>;
    remove(where: Prisma.UserWhereUniqueInput): Promise<User>;
}
