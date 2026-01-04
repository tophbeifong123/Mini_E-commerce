import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity() // บอก TypeORM ว่านี่คือ table
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column('text') // ใช้ type text สำหรับคำยาวๆ
  description: string;

  @Column('decimal', { precision: 10, scale: 2 }) // เหมาะสำหรับราคา
  price: number;

  @Column({ default: true })
  isActive: boolean;
}
