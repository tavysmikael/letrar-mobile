import { z } from 'zod';

export const instructionSchema = z.object({
  id: z.string().regex(/^[a-z][a-z0-9-]+$/),
  role: z.enum(['instruction', 'question', 'hint', 'answer', 'feedback']),
  objective: z.string().trim().min(1),
  text: z.string().trim().min(1),
});
export const contentSchema = z
  .object({
    version: z.literal(1),
    locale: z.literal('pt-BR'),
    instructions: z.array(instructionSchema).min(1),
  })
  .superRefine((content, context) => {
    const ids = new Set<string>();
    content.instructions.forEach((instruction, index) => {
      if (ids.has(instruction.id))
        context.addIssue({
          code: 'custom',
          path: ['instructions', index, 'id'],
          message: 'Duplicate instruction ID',
        });
      ids.add(instruction.id);
    });
  });
export const audioAssetSchema = z.object({
  id: instructionSchema.shape.id,
  file: z.string().regex(/^assets\/audio\/[a-z][a-z0-9-]+\.wav$/),
  sha256: z.string().regex(/^[a-f0-9]{64}$/),
  contentHash: z.string().regex(/^[a-f0-9]{64}$/),
  durationSeconds: z.number().positive(),
  source: z
    .string()
    .trim()
    .min(1)
    .refine(
      (value) => !value.startsWith('REPLACE'),
      'Provide the actual source',
    ),
  license: z
    .string()
    .trim()
    .min(1)
    .refine(
      (value) => !value.startsWith('REPLACE'),
      'Provide the verified license',
    ),
  origin: z.enum(['human', 'generated']),
  provider: z.string().trim().min(1),
  review: z.discriminatedUnion('status', [
    z.object({ status: z.literal('draft') }),
    z.object({
      status: z.literal('approved'),
      reviewer: z.string().trim().min(1),
      date: z.iso.date(),
    }),
  ]),
});
export const audioManifestSchema = z
  .object({ version: z.literal(1), assets: z.array(audioAssetSchema) })
  .superRefine((manifest, context) => {
    const ids = new Set<string>();
    manifest.assets.forEach((asset, index) => {
      if (ids.has(asset.id))
        context.addIssue({
          code: 'custom',
          path: ['assets', index, 'id'],
          message: 'Duplicate audio ID',
        });
      ids.add(asset.id);
    });
  });
export type Instruction = z.infer<typeof instructionSchema>;
export type AudioAsset = z.infer<typeof audioAssetSchema>;
