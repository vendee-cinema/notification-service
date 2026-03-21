import { Injectable } from '@nestjs/common'
import { compile, TemplateDelegate } from 'handlebars'
import path from 'path'

import { readFile } from 'fs/promises'

@Injectable()
export class TemplateService {
	private cache = new Map<string, TemplateDelegate>()

	public async render(templateName: string, context?: Record<string, any>) {
		if (!this.cache.has(templateName)) {
			const templatePath = path.join(
				__dirname,
				'templates',
				`${templateName}.hbs`
			)
			const file = await readFile(templatePath, 'utf-8')
			this.cache.set(templateName, compile(file))
		}
		const template = this.cache.get(templateName)
		return template(context)
	}
}
