/**
 * A deploy replaces every hashed chunk. A tab still holding the previous build requests a
 * URL that no longer exists, which surfaces as a ChunkLoadError rather than a route fault.
 *
 * Worth separating because the recovery differs: a stale build needs a reload, while
 * `reset()` would re-render the boundary and request the same dead chunk again.
 */
export function isStaleBuildError(error: { name?: string; message?: string }): boolean {
  if (error.name === "ChunkLoadError") return true;
  return /loading chunk [\w-]+ failed|failed to fetch dynamically imported module|error loading dynamically imported module/i
    .test(error.message ?? "");
}
