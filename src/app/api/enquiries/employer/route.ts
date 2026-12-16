import { createFormHandler } from "@/lib/formHandler";
import { validateEmployerEnquiry } from "@/lib/validation";

export const POST = createFormHandler("employer", validateEmployerEnquiry);
