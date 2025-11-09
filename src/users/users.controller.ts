import { Controller, Get, Post, Patch, Delete, Param, Body, UseGuards, Headers } from '@nestjs/common';
import { UsersService } from './users.service';
// import { CreateUserDto, UpdateUserDto } from './dto';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

import { PermissionsGuard } from './permissions.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(PermissionsGuard('CREATE'))
  @Post()
  create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto);
  }

  @UseGuards(PermissionsGuard('VIEW'))
  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @UseGuards(PermissionsGuard('EDIT'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.usersService.update(+id, dto);
  }

  @UseGuards(PermissionsGuard('DELETE'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }

  @UseGuards(PermissionsGuard('VIEW'))
  @Get('managed/:id')
  findManaged(@Param('id') id: string) {
    return this.usersService.findManagedUsers(+id);
  }
}
