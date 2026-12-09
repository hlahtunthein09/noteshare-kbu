// Hand-maintained from the local foundation migration; not generated from or
// verified against a remote schema. Regenerate after the manual migration.
import type { CatalogDocument, FileType, Semester, StudyYear } from "../contracts";

export type Profile = { id: string; display_name: string; created_at: string };
export type StudentIdentity = { user_id: string; student_id: string; created_at: string };
export type Major = { id: string; code: string; name: string };
export type Subject = { id: string; code: string; name: string };
export type SubjectOffering = { id: string; major_id: string; subject_id: string; study_year: StudyYear; semester: Semester };
export type DocumentRow = {
  id: string; offering_id: string; title: string; description: string | null;
  original_filename: string; file_type: FileType; size_bytes: number;
  storage_path: string; published: boolean; uploaded_by: string;
  created_at: string; updated_at: string;
};
type ReadOnlyTable<Row> = { Row: Row; Insert: never; Update: never; Relationships: [] };
type DocumentInsert = Pick<DocumentRow, "offering_id" | "title" | "original_filename" | "file_type" | "size_bytes" | "storage_path" | "uploaded_by"> &
  Partial<Pick<DocumentRow, "id" | "description" | "published">>;

export type Database = {
  public: {
    Tables: {
      profiles: ReadOnlyTable<Profile>;
      student_identities: ReadOnlyTable<StudentIdentity>;
      majors: ReadOnlyTable<Major>;
      subjects: ReadOnlyTable<Subject>;
      subject_offerings: ReadOnlyTable<SubjectOffering>;
      saved_documents: {
        Row: { user_id: string; document_id: string; created_at: string };
        Insert: { user_id: string; document_id: string };
        Update: never;
        Relationships: [];
      };
      documents: {
        Row: DocumentRow;
        Insert: DocumentInsert;
        Update: Partial<Pick<DocumentRow, "offering_id" | "title" | "description" | "published">>;
        Relationships: [];
      };
    };
    Views: { catalog_documents: { Row: CatalogDocument; Relationships: [] } };
    Functions: {
      is_eligible_member: { Args: Record<string, never>; Returns: boolean };
      is_admin: { Args: Record<string, never>; Returns: boolean };
      get_original_document: {
        Args: { document_id_input: string };
        Returns: Pick<DocumentRow, "storage_path" | "original_filename" | "file_type" | "size_bytes">[];
      };
      activate_student_profile: {
        Args: { display_name_input: string; student_id_input: string };
        Returns: undefined;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
