"use server";

import { addExpense, deleteExpense } from "./data";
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

export async function deleteExpenseAction(expenseId: string) {
    if (!expenseId || typeof expenseId !== 'string') {
        return {
            message: "Invalid expense ID.",
        };
    }

    try {
        await deleteExpense(expenseId);
        revalidatePath('/');
        return { message: "Expense deleted successfully." };
    } catch (e) {
        return {
            message: "An unexpected error occurred while deleting the expense.",
        };
    }
}
