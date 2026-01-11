import { z } from "zod";

export const createAthleteSchema = z.object({
  firstName: z.string().min(1, "First name is required").max(100),
  lastName: z.string().min(1, "Last name is required").max(100),
  primarySport: z.string().min(1, "Primary sport is required").max(50),
  positions: z.array(z.string()).default([]),
  dateOfBirth: z.string().datetime().optional().nullable(),
  bio: z.string().max(2000).optional().nullable(),
  profilePictureUrl: z.string().url().optional().nullable(),
  hometown: z.string().max(100).optional().nullable(),
  state: z.string().max(50).optional().nullable(),
  highSchool: z.string().max(100).optional().nullable(),
  college: z.string().max(100).optional().nullable(),
  graduationYear: z.number().int().min(2000).max(2040).optional().nullable(),
  heightInches: z.number().int().min(0).max(120).optional().nullable(),
  weight: z.number().int().min(0).max(500).optional().nullable(),
  phoneNumber: z.string().max(20).optional().nullable(),
  socialMediaLinks: z.array(z.string().url()).default([]),
  isPublic: z.boolean().default(true),
});

export const updateAthleteSchema = createAthleteSchema.partial();

export const updateRatingScoresSchema = z.object({
  performanceScore: z.number().min(0).max(100).optional(),
  physicalScore: z.number().min(0).max(100).optional(),
  academicScore: z.number().min(0).max(100).optional(),
  socialScore: z.number().min(0).max(100).optional(),
  evaluationScore: z.number().min(0).max(100).optional(),
});

export const searchAthletesSchema = z.object({
  sport: z.string().optional(),
  minStars: z.coerce.number().min(0).max(5).optional(),
  maxStars: z.coerce.number().min(0).max(5).optional(),
  state: z.string().optional(),
  graduationYear: z.coerce.number().int().optional(),
  q: z.string().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
});

export type CreateAthleteInput = z.infer<typeof createAthleteSchema>;
export type UpdateAthleteInput = z.infer<typeof updateAthleteSchema>;
export type UpdateRatingScoresInput = z.infer<typeof updateRatingScoresSchema>;
export type SearchAthletesInput = z.infer<typeof searchAthletesSchema>;
