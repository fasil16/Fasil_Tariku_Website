/** Pure class-name joiner safe for both Server and Client Components. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
