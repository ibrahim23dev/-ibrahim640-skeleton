export type Size = number | string;

export interface SkeletonBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: Size;
  height?: Size;
  rounded?: boolean | number | string;
  className?: string;
  variant?: "solid" | "shimmer";
}
