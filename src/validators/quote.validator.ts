import { z } from "zod";

export const createQuoteSchema = z.object({
  customer: z
    .string()
    .min(1, "Customer is required"),

  project: z
    .string()
    .min(1, "Project is required"),

  estimatedValue: z
    .number()
    .positive("Estimated value must be greater than 0"),
});

export const updateStatusSchema = z.object({
  status: z.enum([
    "New",
    "In Review",
    "Needs Info",
    "Completed",
  ]),
});