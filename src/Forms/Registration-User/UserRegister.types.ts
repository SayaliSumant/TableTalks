import z from "zod";

export const schema = z.object({
    email: z.email(),
    password: z.string().min(8, 'Minimum 8 characters'),
    mobile_no: z.string().min(10, 'Must have 10 digits').max(10, 'Should not exceed 10 digits'),
    name: z.string().trim().min(2, 'Atleast have 2 characters'),
});

export type RegisterSchema = z.infer<typeof schema>;