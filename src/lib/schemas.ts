import { z } from "zod";

export const ExpenseFormSchema = z.object({
  amount: z.coerce.number({invalid_type_error: "Please enter a valid amount."}).positive({ message: "Amount must be greater than 0." }),
  categoryId: z.string().min(1, { message: "Please select a category." }),
  date: z.coerce.date({ required_error: "Please select a date." }),
  description: z.string().min(3, { message: "Description must be at least 3 characters." }).max(100, { message: "Description must be 100 characters or less." }),
});

export type FormState = {
    message: string;
    errors?: Record<string, string[] | undefined>;
};
