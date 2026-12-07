import { Exclude } from 'class-transformer';
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  email: string;

  @Exclude() // Tự động ẩn trường này khi serialize ra JSON
  @Column()
  password: string;

  @Exclude() // Ẩn luôn cả refresh token nếu có
  @Column({ nullable: true })
  hashedRefreshToken?: string;

  @Column({ nullable: true })
  departmentId: number;

  @Column({ nullable: true })
  avatarUrl: string;
}