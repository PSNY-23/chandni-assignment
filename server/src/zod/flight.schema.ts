import { z } from "zod";

export const searchQuerySchema = z.object({
  type: z.string(),
  className: z.string(),
  ADT: z.string(),
  CHD: z.string(),
  INF: z.string(),
  noOfSegments: z.string(),
  origin: z.string().min(1),
  originCountry: z.string().min(1),
  destination: z.string().min(1),
  destinationCountry: z.string().min(1),
  departureDate: z.string().min(1),
  returnDate: z.string().optional(),
});

export type SearchQuery = z.infer<typeof searchQuerySchema>;
