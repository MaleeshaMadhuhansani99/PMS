import { Body, Controller, Post } from '@nestjs/common';
import { OrganizationsService } from './organizations.service';
import { CreateOrganizationDto } from './dto/create-organization.dto';

@Controller('organizations')
export class OrganizationsController {
  constructor(
    private readonly organizationsService: OrganizationsService,
  ) {}

  
  @Post('create')
  create(
    @Body() createOrganizationDto: CreateOrganizationDto,
  ) {
    return this.organizationsService.create(
      createOrganizationDto,
    );
  }
}