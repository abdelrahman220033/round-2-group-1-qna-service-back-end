import { Controller, UseGuards, Get } from '@nestjs/common';
import { RolesGuard } from '../guards/roles.guard';

@UseGuards(RolesGuard)
@Controller('admin')
export class AdminController {
  @Get('dashboard')
  getAdminData() {
    return { message: 'Welcome Admin' };
  }
}