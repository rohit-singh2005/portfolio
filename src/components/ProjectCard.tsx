import Link from "next/link";
import type { Project } from "@/lib/site";
import FolderTile, { tileClass } from "./Folder";

export default function ProjectCard({ p, index }: { p: Project; index: number }) {
  return (
    <Link href={`/projects/${p.slug}`} data-cursor="OPEN" className={tileClass}>
      <FolderTile p={p} index={index} />
    </Link>
  );
}
