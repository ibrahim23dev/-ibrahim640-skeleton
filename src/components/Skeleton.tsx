import React from "react";
import SkeletonBox from "./SkeletonBox";

export interface SkeletonProps {
  lines?: number;
  gap?: number | string;
  avatar?: boolean | { size?: number | string; rounded?: boolean | number | string };
  title?: boolean;
  paragraph?: boolean;
  className?: string;
  variant?: "solid" | "shimmer";
}

const Skeleton: React.FC<SkeletonProps> = ({
  lines = 3,
  gap = 8,
  avatar = false,
  title = true,
  paragraph = true,
  className = "",
  variant = "shimmer",
}) => {
  const gapStyle = typeof gap === "number" ? `${gap}px` : gap;

  return (
    <div className={`skeleton-group ${className}`} style={{ display: "flex", gap: gapStyle, alignItems: "flex-start" }}>
      {/* Avatar */}
      {avatar ? (
        <div style={{ flex: "0 0 auto" }}>
          {typeof avatar === "boolean" ? (
            <SkeletonBox width={48} height={48} rounded="50%" variant={variant} />
          ) : (
            <SkeletonBox width={avatar.size ?? 48} height={avatar.size ?? 48} rounded={avatar.rounded ?? "50%"} variant={variant} />
          )}
        </div>
      ) : null}

      {/* Content lines */}
      <div style={{ flex: 1 }}>
        {title ? <SkeletonBox width="60%" height={18} rounded={4} className="mb-2" variant={variant} /> : null}

        {paragraph ? (
          <>
            {Array.from({ length: lines }).map((_, i) => (
              <SkeletonBox
                key={i}
                height={12}
                rounded={3}
                style={{ marginBottom: i === lines - 1 ? 0 : gapStyle }}
                variant={variant}
              />
            ))}
          </>
        ) : null}
      </div>
    </div>
  );
};

export default Skeleton;
