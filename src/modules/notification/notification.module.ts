import { Module } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'

import { getTwilioConfig } from '@/config/factories'
import { MailModule } from '@/infrastructure/mail'
import { SmsModule } from '@/infrastructure/sms'

import { NotificationController } from './notification.controller'
import { NotificationService } from './notification.service'

@Module({
	imports: [
		MailModule,
		SmsModule.registerAsync({
			useFactory: getTwilioConfig,
			inject: [ConfigService]
		})
	],
	controllers: [NotificationController],
	providers: [NotificationService]
})
export class NotificationModule {}
