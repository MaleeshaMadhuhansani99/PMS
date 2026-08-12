import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { randomUUID } from 'crypto';
import { CreateOrganizationDto } from './dto/create-organization.dto';

@Injectable()
export class OrganizationsService {
  constructor(private prisma: PrismaService) {}

  async create(createOrganizationDto: CreateOrganizationDto) {
    const {
      name,
      address,
      province,
      employeeCount,
      adminEmail,
    } = createOrganizationDto;

    const existingInvitation =
      await this.prisma.invitation.findFirst({
        where: {
          email: adminEmail,
          isUsed: false,
        },
      });

    if (existingInvitation) {
      throw new BadRequestException(
        'An invitation already exists for this email',
      );
    }

    const organization =
      await this.prisma.organization.create({
        data: {
          name,
          address,
          province,
          employeeCount,
        },
      });

    const token = randomUUID();

    await this.prisma.invitation.create({
      data: {
        email: adminEmail,
        token,
        role: 'ADMIN',
        organizationId: organization.id,
        expiresAt: new Date(
          Date.now() + 24 * 60 * 60 * 1000,
        ),
      },
    });

    return {
      message: 'Organization created successfully',
      organizationId: organization.id,
    };
  }
}