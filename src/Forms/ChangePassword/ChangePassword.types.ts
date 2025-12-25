import z from "zod";

export const schema = z.object({
    old_password: z.string().trim().min(8, 'Minimum 8 characters'),
    new_password: z.string().trim().min(8, 'Minimum 8 characters')
});

export type ChangePasswordSchema = z.infer <typeof schema>;