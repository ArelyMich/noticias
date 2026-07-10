import prisma from "../config/prisma";

export class UserRepository {

    async findByEmail(email: string) {

        return prisma.user.findUnique({
            where: {
                email
            }
        });

    }

    async create(email: string, password: string) {

        return prisma.user.create({

            data: {
                email,
                password
            }

        });

    }

    async delete(id: number) {

        return prisma.user.delete({

            where: {
                id
            }

        });

    }

    async findById(id: number) {

        return prisma.user.findUnique({
            where: {
                id
            }
        });

    }

    async deleteById(id: number) {

        return prisma.user.delete({
            where: {
                id
            }
        });

    }

}