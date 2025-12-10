# Kernel IoT Monitor

System for monitoring agro-industrial sensors (IoT). Built with modern enterprise stack.

## Tech Stack
- **Framework:** NestJS (Node.js)
- **Database:** PostgreSQL
- **ORM:** TypeORM
- **Infrastructure:** Docker & Docker Compose
- **Documentation:** Swagger UI

## Features
- REST API for sensor data collection (Temperature, Humidity, Pressure).
- Automatic database schema synchronization.
- Warning system for critical sensor values.
- Interactive API documentation.

## How to run

1. Start Database:
   ```bash
   docker-compose up -d