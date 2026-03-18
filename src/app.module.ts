import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'

import configuration from './config/configuration'
import { MailModule } from './infrastructure/mail'
import { RmqModule } from './infrastructure/rmq'
import { NotificationModule } from './modules/notification'

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			envFilePath: [
				`.env.${process.env.NODE_ENV}.local`,
				`.env.${process.env.NODE_ENV}`,
				'.env'
			],
			load: [configuration],
			expandVariables: true
		}),
		RmqModule,
		NotificationModule,
		MailModule
	]
})
export class AppModule {}
