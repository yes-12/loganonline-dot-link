import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const posts = defineCollection({
	loader: glob({ pattern: '*.md', base: './posts' }),
	schema: z.object({
		title: z.string().trim().min(1).max(59),
		date: z.date(),
		summary: z.string().trim().min(1).max(154),
	}),
});

export const collections = { posts };
