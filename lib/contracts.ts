/** Shared foundation contracts. Database policies remain authoritative. */
export const MATERIALS_BUCKET = "learning-materials";
export const MAX_FILE_BYTES = 5 * 1024 * 1024;
export const ORIGINAL_MIME_TYPES = {
  pdf: "application/pdf",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
} as const;
export type FileType = keyof typeof ORIGINAL_MIME_TYPES;
export type StudyYear = 1 | 2 | 3 | 4;
export type Semester = 1 | 2;

export function validStudentId(value: unknown): value is string {
  return typeof value === "string" && value.length === 12 && /^(2[0-9]|30)[0-9]{10}$/.test(value);
}

export function canPreview(fileType: string): boolean {
  return fileType === "pdf";
}

export function safeFilename(value: string): string {
  const basename = value.split(/[\\/]/).pop() ?? "";
  const cleaned = basename.replace(/[\u0000-\u001f\u007f"<>:|?*]/g, "").replace(/^\.+|[. ]+$/g, "").trim();
  return cleaned.slice(0, 180) || "download";
}

/** Basic signature checks only: not package validation or malware safety. */
export function validateOriginal(file: { name: string; type: string; size: number }, bytes: Uint8Array): FileType {
  const extension = file.name.split(".").pop()?.toLowerCase();
  if (extension !== "pdf" && extension !== "docx" && extension !== "xlsx") throw new Error("Use a PDF, DOCX or XLSX original.");
  if (file.type !== ORIGINAL_MIME_TYPES[extension]) throw new Error("File type does not match its extension.");
  if (!Number.isInteger(file.size) || file.size <= 0 || file.size > MAX_FILE_BYTES || bytes.byteLength !== file.size) throw new Error("File must contain between 1 and 5,242,880 bytes.");
  const text = new TextDecoder("latin1").decode(bytes);
  if (extension === "pdf") {
    if (!text.startsWith("%PDF-") || !text.slice(-1024).includes("%%EOF")) throw new Error("Invalid PDF signature.");
  } else {
    const entry = extension === "docx" ? "word/document.xml" : "xl/workbook.xml";
    if (bytes[0] !== 0x50 || bytes[1] !== 0x4b || bytes[2] !== 3 || bytes[3] !== 4 || !text.includes("[Content_Types].xml") || !text.includes(entry)) throw new Error("Invalid Office package signature.");
  }
  return extension;
}

export type MemberState =
  | { status: "guest"; eligible: false; admin: false }
  | { status: "incomplete"; userId: string; eligible: false; admin: false }
  | { status: "member"; userId: string; eligible: true; admin: boolean }
  | { status: "unavailable"; eligible: false; admin: false };

export interface CatalogFilters {
  majorId?: string;
  year?: StudyYear;
  semester?: Semester;
  subjectId?: string;
  q?: string;
}

/** Public projection deliberately omits storage_path, uploaded_by and identities. */
export type CatalogDocument = {
  id: string;
  offering_id: string;
  title: string;
  description: string | null;
  file_type: FileType;
  size_bytes: number;
  created_at: string;
  major_id: string;
  major_name: string;
  study_year: StudyYear;
  semester: Semester;
  subject_id: string;
  subject_code: string;
  subject_name: string;
}

// Reserved Pass 1 interfaces; no implementations or placeholder success flows.
export interface PublishDocumentInput { offeringId: string; title: string; description?: string }
export interface OriginalDocument { bytes: Blob; filename: string; fileType: FileType }
