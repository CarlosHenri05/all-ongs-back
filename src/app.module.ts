import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { OngsModule } from './ongs/ongs.module';

@Module({
  imports: [UsersModule, AuthModule, OngsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
