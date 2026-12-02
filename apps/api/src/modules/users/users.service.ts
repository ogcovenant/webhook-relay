import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User } from './entities/user.entity.js';

export interface CreateUserInput {
  firstname: string;
  lastname?: string | null;
  email: string;
  passwordHash: string;
}

export type SafeUser =  Omit<User, 'passwordHash'>;

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  private normalizeEmail(email: string): string {
    return email.trim().toLowerCase();
  }

  private toSafeUser(user: User): SafeUser {
    const { passwordHash: _passwordHash, ...safeUser } = user;
    return safeUser;
  }

  async create(input: CreateUserInput): Promise<SafeUser> {
    const email = this.normalizeEmail(input.email);

    const existing = await this.userRepository.findOne({ where: { email } });
    if (existing) {
      throw new ConflictException('A user with this email already exists');
    }

    const user = this.userRepository.create({
      firstname: input.firstname.trim(),
      lastname: input.lastname?.trim() ?? null,
      email,
      passwordHash: input.passwordHash,
    });

    const saved = await this.userRepository.save(user);
    return this.toSafeUser(saved);
  }

  async findAll(): Promise<User[]> {
    return this.userRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: string): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User with not found`);
    }
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { email: this.normalizeEmail(email) },
    });
  }

  async findByEmailWithPassword(email: string): Promise<User | null> {
    return this.userRepository
      .createQueryBuilder('user')
      .addSelect('user.passwordHash')
      .where('user.email = :email', { email: this.normalizeEmail(email) })
      .getOne();
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<SafeUser> {
    const user = await this.findById(id);

    if (updateUserDto.email !== undefined) {
      const normalizedEmail = this.normalizeEmail(updateUserDto.email);
      if (normalizedEmail !== user.email) {
        const existing = await this.userRepository.findOne({
          where: { email: normalizedEmail },
        });
        if (existing) {
          throw new ConflictException('A user with this email already exists');
        }
        user.email = normalizedEmail;
      }
    }

    if (updateUserDto.firstname !== undefined) {
      user.firstname = updateUserDto.firstname.trim();
    }

    if (updateUserDto.lastname !== undefined) {
      user.lastname = updateUserDto.lastname.trim();
    }

    const saved = await this.userRepository.save(user);
    return this.toSafeUser(saved);
  }

  async updateLastLogin(id: string): Promise<void> {
    await this.userRepository.update({ id }, { lastLoginAt: new Date() });
  }

  async markEmailVerified(id: string): Promise<void> {
    await this.userRepository.update({ id }, { isEmailVerified: true });
  }

  async remove(id: string): Promise<void> {
    const user = await this.findById(id);
    await this.userRepository.remove(user);
  }
}
