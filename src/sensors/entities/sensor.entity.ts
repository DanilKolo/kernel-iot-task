import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity()
export class Sensor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string; // Назва, наприклад "Датчик поля №5"

  @Column()
  type: string; // Тип: "temperature", "humidity"

  @Column('float')
  value: number; // Показник (наприклад 24.5)

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  lastUpdated: Date; // Коли прийшли дані
}
