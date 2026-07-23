import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// AD-2: each entry file is mirrored per language (`<groupId>.pt.md` / `<groupId>.en.md`).
// `groupId` pairs the two language versions of the same piece of content;
// `lang` marks which language a given file is.
// Note: the frontmatter key can't be named `slug` — Astro's glob loader treats a
// `slug` field as an id override, so both language mirrors would collide onto the
// same entry id and silently overwrite each other.
const langField = z.enum(['pt', 'en']);
const groupIdField = z.string().min(1);

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      groupId: groupIdField,
      lang: langField,
      title: z.string(),
      description: z.string(),
      stack: z.array(z.string()).min(1),
      links: z.object({
        repo: z.url().optional(),
        demo: z.url().optional(),
      }),
      image: image().optional(),
      order: z.number().int().optional(),
      date: z.coerce.date().optional(),
    }),
});

const skills = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/skills' }),
  schema: z.object({
    groupId: groupIdField,
    lang: langField,
    name: z.string(),
    category: z.string(),
    icon: z.string().optional(),
    order: z.number().int().optional(),
  }),
});

const about = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/about' }),
  schema: ({ image }) =>
    z.object({
      groupId: groupIdField.default('main'),
      lang: langField,
      name: z.string(),
      headline: z.string(),
      photo: image().optional(),
    }),
});

export const collections = { projects, skills, about };
