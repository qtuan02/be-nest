import { CreateUserDto } from '../../src/modules/users/dto/create-user.dto';

export const mockUser: CreateUserDto = {
  email: 'test@example.com',
  name: 'Test User',
  password: 'Password123!',
};

export const mockUsers: CreateUserDto[] = [
  {
    email: 'user1@example.com',
    name: 'User One',
    password: 'Password123!',
  },
  {
    email: 'user2@example.com',
    name: 'User Two',
    password: 'Password123!',
  },
];
