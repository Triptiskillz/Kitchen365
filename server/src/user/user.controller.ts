// src/user/user.controller.ts
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UserService } from './user.service';
// import { CreateUserDto } from './dto/create-user.dto'; // Not needed here, used in AuthController
// import { UpdateUserDto } from './dto/update-user.dto'; // Not needed as we don't have update user endpoint

@Controller('user') // You might want to remove this controller entirely if not exposing user details
export class UserController {
  constructor(private readonly userService: UserService) {}

  // We are not exposing user creation directly via /user endpoint; it's via /auth/register
  // @Post()
  // create(@Body() createUserDto: CreateUserDto) {
  //   return this.userService.create(createUserDto);
  // }

  // We are not exposing all users
  // @Get()
  // findAll() {
  //   return this.userService.findAll(); // This method does not exist in UserService
  // }

  // We are not exposing single user details by ID, only for internal JWT validation
  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.userService.findOne(+id); // This method does not exist in UserService
  // }

  // We are not exposing user updates
  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
  //   return this.userService.update(+id, updateUserDto); // This method does not exist in UserService
  // }

  // We are not exposing user deletion
  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.userService.remove(+id); // This method does not exist in UserService
  // }
}