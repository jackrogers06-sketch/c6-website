import { createFormHandler } from "@/lib/formHandler";
import { validateTalentApplication } from "@/lib/validation";

export const POST = createFormHandler("talent", validateTalentApplication);
