import z from "zod";

export const schema = z.object({
    name: z.string().trim().min(2, 'Atleast have 2 characters'),
    email: z.email(),
    password: z.string().trim().min(8, 'Minimum 8 characters'),
    mobile_no: z.string().min(10, 'Must have 10 digits').max(10, 'Should not exceed 10 digits')
});

export type OwnerRegSchema = z.infer<typeof schema>;