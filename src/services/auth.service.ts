import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { UserRepository } from '../repositories/user.repository';
import { IUser } from '../models/user.model';

export class AuthService {
    private userRepository: UserRepository;

    constructor() {
        this.userRepository = new UserRepository();
    }

    async register(data: any): Promise<{ user: IUser; token: string }> {
        const existingUser = await this.userRepository.findByEmail(data.email);
        if (existingUser) {
            throw { status: 400, message: 'User already exists' };
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(data.password, salt);

        const user = await this.userRepository.create({
            username: data.username,
            email: data.email,
            passwordHash
        });

        const token = this.generateToken(user._id as unknown as string);
        return { user, token };
    }

    async login(data: any): Promise<{ user: IUser; token: string }> {
        const user = await this.userRepository.findByEmail(data.email);
        if (!user) {
            throw { status: 401, message: 'Invalid credentials' };
        }

        const isMatch = await bcrypt.compare(data.password, user.passwordHash);
        if (!isMatch) {
            throw { status: 401, message: 'Invalid credentials' };
        }

        const token = this.generateToken(user._id as unknown as string);
        return { user, token };
    }

    private generateToken(userId: string): string {
        return jwt.sign({ id: userId }, process.env.JWT_SECRET || 'secret', {
            expiresIn: '1d',
        });
    }
}
