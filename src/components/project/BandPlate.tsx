import type { Project } from "@/projects/types";

/**
 * Paints a project's travelling plate in its own colour, so its contents can fade out and the next page's fade in
 * without the page showing through. Hoisted and deduped by href, since several views of a project emit the same rule.
 */
export function BandPlate({ project }: { project: Project }) {
  return (
    <style href={`band-plate-${project.slug}`} precedence="default">
      {`::view-transition-image-pair(band-${project.slug}){background-color:${project.theme.bg}}`}
    </style>
  );
}
