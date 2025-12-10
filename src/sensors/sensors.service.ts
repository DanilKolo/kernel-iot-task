import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateSensorDto } from './dto/create-sensor.dto';
import { UpdateSensorDto } from './dto/update-sensor.dto';
import { Sensor } from './entities/sensor.entity';

@Injectable()
export class SensorsService {
  constructor(
    @InjectRepository(Sensor)
    private sensorsRepository: Repository<Sensor>,
  ) {}

  // Створити запис (з бізнес-логікою Kernel)
  async create(createSensorDto: CreateSensorDto) {
    const newSensor = this.sensorsRepository.create(createSensorDto);
    return this.sensorsRepository.save(newSensor);
  }

  // Отримати всі
  findAll() {
    return this.sensorsRepository.find();
  }

  // Отримати один
  findOne(id: number) {
    return this.sensorsRepository.findOneBy({ id });
  }

  update(id: number, updateSensorDto: UpdateSensorDto) {
    return this.sensorsRepository.update(id, updateSensorDto);
  }

  remove(id: number) {
    return this.sensorsRepository.delete(id);
  }
}