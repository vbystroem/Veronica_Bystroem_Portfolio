export function slugify(text: string): string {
	return text
		.toString()
		.normalize('NFD') // split an accented letter into the base letter and the accent
		.replace(/[\u0300-\u036f]/g, '') // remove all previously split accents
		.toLowerCase()
		.trim()
		.replace(/\s+/g, '-')
		.replace(/[^\w-]+/g, '')
		.replace(/--+/g, '-');
}
