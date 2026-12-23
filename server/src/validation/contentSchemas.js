import { z } from 'zod';
import { CONTENT_SECTIONS } from '../models/Content.js';
export const sectionParamSchema = z.object({ section: z.enum(CONTENT_SECTIONS) });
const jsonValue = z.lazy(() => z.union([
  z.string().max(20000), z.number(), z.boolean(), z.null(),
  z.array(jsonValue).max(200),
  z.record(z.string().max(100), jsonValue),
]));
export const putContentSchema = z.object({
  data: z.union([z.record(z.string().max(100), jsonValue), z.array(jsonValue).max(200)]),
}).strict().refine((v) => JSON.stringify(v.data).length <= 100000, 'Content payload too large');
