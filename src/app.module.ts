import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'

import { RmqModule } from './infrastructure/rmq'
import { NotificationModule } from './modules/notification/notification.module'

@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true }),
		RmqModule,
		NotificationModule
	]
})
export class AppModule {}
