import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserQueryDto } from './dto/user-query.dto';
import { UserEntity } from './entities/user.entity';
import { NotFoundException } from '../../shared/exceptions/not-found.exception';
import { PaginatedResult } from '../../shared/interfaces/paginated-result.interface';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async create(createUserDto: CreateUserDto): Promise<UserEntity> {
    return this.usersRepository.create(createUserDto);
  }

  async findAll(query: UserQueryDto): Promise<PaginatedResult<UserEntity>> {
    const page = query.page || 1;
    const limit = query.limit || 10;
    return this.usersRepository.findAll(page, limit);
  }

  async findOne(id: string): Promise<UserEntity> {
    const user = await this.usersRepository.findById(id);
    if (!user) {
      throw new NotFoundException('User', id);
    }
    return user;
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<UserEntity> {
    const user = await this.usersRepository.findById(id);
    if (!user) {
      throw new NotFoundException('User', id);
    }
    return this.usersRepository.update(id, updateUserDto);
  }

  async remove(id: string): Promise<void> {
    const user = await this.usersRepository.findById(id);
    if (!user) {
      throw new NotFoundException('User', id);
    }
    await this.usersRepository.delete(id);
  }
}
