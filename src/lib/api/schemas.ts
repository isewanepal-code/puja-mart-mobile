import { z } from 'zod';

/** Shapes shared by every endpoint of the Puja Sanskar API. */

export const successEnvelopeSchema = z.object({
  success: z.literal(true),
  message: z.string().optional(),
  data: z.unknown(),
});

export const errorEnvelopeSchema = z.object({
  success: z.literal(false),
  message: z.string().optional(),
  error: z
    .object({
      code: z.string().optional(),
      details: z.unknown().optional(),
    })
    .optional(),
});

/** Money comes as a decimal string with VAT included, e.g. "1250.00". */
export const moneySchema = z.string();
export const nullableMoneySchema = z.string().nullable();

/** ISO timestamps stay strings; format them where they are shown. */
export const isoDateSchema = z.string();

export const paginationMetaSchema = z.object({
  page: z.number(),
  limit: z.number(),
  total: z.number(),
  totalPages: z.number(),
});

export type PaginationMeta = z.infer<typeof paginationMetaSchema>;

export const paginatedSchema = <T extends z.ZodType>(item: T) =>
  z.object({
    items: z.array(item),
    meta: paginationMetaSchema,
  });

export interface Paginated<T> {
  items: T[];
  meta: PaginationMeta;
}

export const imageSchema = z.object({
  url: z.string(),
  altText: z.string().nullable().optional(),
});
