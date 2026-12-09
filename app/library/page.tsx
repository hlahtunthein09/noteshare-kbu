import { Library } from "@/components/library";
export default function LibraryPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) { return <Library searchParams={searchParams} />; }
