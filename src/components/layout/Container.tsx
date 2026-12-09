import type { ContainerProps } from "@/types/ui";

/** The page column: 1440px at most, with the gutter on both sides. */
export function Container({ children, className = "" }: ContainerProps) {
  return <div className={`mx-auto w-full max-w-page px-gutter ${className}`}>{children}</div>;
}
