import type { PublishDocumentInput } from "../contracts";
export function parsePublishInput(input: PublishDocumentInput) {
  const title = input.title.trim();
  const description = input.description?.trim() || null;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(input.offeringId)) throw new Error("Select an existing subject offering.");
  if (!title || title.length > 200 || /[\u0000-\u001f\u007f]/.test(title)) throw new Error("Use a single-line title of 1–200 characters.");
  if (description && description.length > 2000) throw new Error("Keep the description within 2,000 characters.");
  return { offeringId: input.offeringId, title, description };
}
