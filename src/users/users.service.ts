import { Injectable, NotFoundException } from '@nestjs/common';
import { users } from './data';
// import { CreateUserDto, UpdateUserDto } from './dto';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';



@Injectable()
export class UsersService {

    private users = users;

    findAll() {
      return this.users;
    }
  
    findOne(id: number) {
      const user = this.users.find(u => u.id === id);
      if (!user) throw new NotFoundException('User not found');
      return user;
    }

    create(dto: CreateUserDto) {
        const id = Math.max(...this.users.map(u => u.id)) + 1;
        const newUser = { id, ...dto };
        this.users.push(newUser);
        return newUser;
      }
    
      update(id: number, dto: UpdateUserDto) {
        const user = this.findOne(id);
        Object.assign(user, dto);
        return user;
      }
    
      remove(id: number) {
        const index = this.users.findIndex(u => u.id === id);
        if (index === -1) throw new NotFoundException('User not found');
        const removed = this.users.splice(index, 1);
        return removed[0];
      }

      findManagedUsers(id: number) {
        const user = this.findOne(id);
        if (!user.roles.includes('ADMIN')) return [];
        const managedUsers = this.users.filter(u =>
          u.groups.some(g => user.groups.includes(g))
        );
        return managedUsers;
      }


}







