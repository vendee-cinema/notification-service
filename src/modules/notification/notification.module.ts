import { Module } from '@nestjs/common'

import { MailModule } from '@/infrastructure/mail'

import { NotificationController } from './notification.controller'
import { NotificationService } from './notification.service'

@Module({
	imports: [MailModule],
	controllers: [NotificationController],
	providers: [NotificationService]
})
export class NotificationModule {}
