import { z } from "zod";

export const recordSchema = z.object({
  id: z.string(),
  file_no: z.string().min(1, "File number is required"),
  sec_no: z.string().min(1, "Section number is required"),
  subject: z.string().min(1, "Subject is required"),
  s_key: z.string().min(1, "S.Key is required"),
  name: z.string().min(1, "Name is required"),
  n_key: z.string().min(1, "N.Key is required"),
  year: z.string().min(1, "Year is required"),
  est_f_no: z.string().min(1, "EST.F.NO. is required"),
  drawer: z.string().min(1, "Drawer is required"),
  shelf: z.string().min(1, "Shelf is required"),
  sequence: z.string().optional(),
  created_at: z.date(),
});

export const insertRecordSchema = recordSchema.omit({
  id: true,
  created_at: true,
});

export const updateRecordSchema = recordSchema.omit({
  created_at: true,
});

export type Record = z.infer<typeof recordSchema>;
export type InsertRecord = z.infer<typeof insertRecordSchema>;
export type UpdateRecord = z.infer<typeof updateRecordSchema>;

export const searchFields = [
  { value: "file_no", label: "File Number" },
  { value: "sec_no", label: "Section Number" },
  { value: "subject", label: "Subject" },
  { value: "name", label: "Name" },
  { value: "n_key", label: "N.Key" },
  { value: "s_key", label: "S.Key" },
  { value: "est_f_no", label: "EST.F.NO." },
  { value: "year", label: "Year" },
  { value: "drawer", label: "Drawer" },
  { value: "shelf", label: "Shelf" },
  { value: "sequence", label: "Sequence" },
] as const;

export type SearchField = typeof searchFields[number]["value"];
