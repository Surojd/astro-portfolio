import { defineCollection, z } from 'astro:content';

const projectsCollection = defineCollection({
	schema: ({ image }) =>
		z.object({
			inProgress: z.boolean(),
			title: z.string(),
			seotitle: z.string(),
			image: image(),
			description: z.string(),
			tags: z.array(z.string()),
			link: z.string().optional(),
			img_alt: z.string().optional(),
			role: z.string().optional(),
			dates: z.string().optional(),
			outcome: z.string().optional(),
		}),
});

const blogCollection = defineCollection({
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		author: z.string().default('Suroj Dangol'),
		excerpt: z.string(),
		tags: z.array(z.string()).default([]),
		image: z.string().optional(),
		readingTime: z.number().optional(),
	}),
});

export const collections = {
	projects: projectsCollection,
	blog: blogCollection,
};
