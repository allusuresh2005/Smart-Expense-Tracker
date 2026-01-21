"use server";

import { addExpense } from "./data";
import { revalidatePath } from "next/cache";
import { ExpenseFormSchema, type FormState } from "@/lib/schemas";

export async function createExpenseAction(formData: FormData): Promise<FormState> {
    const rawFormData = Object.fromEntries(formData.entries());
    const validatedFields = ExpenseFormSchema.safeParse(rawFormData);
    
    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Validation failed. Please check your input.",
        };
    }

    try {
        await addExpense({
            ...validatedFields.data,
            date: validatedFields.data.date.toISOString(),
        });
        revalidatePath('/');
        return { message: "Expense added successfully!" };
    } catch (e) {
        return {
            message: "An unexpected error occurred while adding the expense.",
        };
    }
}
