import React from "react";
import type { SkeletonBoxProps } from "../types";

/**
 * SkeletonBox
 * - width, height supports number (treated as px) or string (e.g. '50%', '2rem')
 * - rounded can be boolean (true => 6px) or number/string
 * - variant: "solid" (simple gray) or "shimmer" (animated)
 */

function toSize(value?: number | string) {
  if (value === undefined) return undefined;
  return typeof value === "number" ? `${value}px` : value;
}

const defaultRadius = "6px";

const SkeletonBox: React.FC<SkeletonBoxProps> = ({
  width = "100%",
  height = 16,
  rounded = true,
  className = "",
  variant = "shimmer",
  style,
  ...rest
}) => {
  const borderRadius =
    rounded === false
      ? "0px"
      : typeof rounded === "number"
      ? `${rounded}px`
      : typeof rounded === "string"
      ? rounded
      : defaultRadius;

  const styleObj: React.CSSProperties = {
    width: toSize(width),
    height: toSize(height),
    borderRadius,
    ...style,
  };

  // Provide both utility class and inline style so it's easy to work with Tailwind or plain CSS
  const classes = [
    "skeleton",
    variant === "shimmer" ? "shimmer" : "",
    className,
    // default neutral color class for tailwind users (optional)
    "bg-gray-200 dark:bg-gray-700"
  ]
    .filter(Boolean)
    .join(" ");

  return <div className={classes} style={styleObj} aria-hidden="true" {...rest} />;
};

export default SkeletonBox;
