import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // Import นี้
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { Product } from './entities/product.entity'; // Import Entity

@Module({
  imports: [TypeOrmModule.forFeature([Product])], // จดทะเบียน Entity ตรงนี้
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}
