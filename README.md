# 🟦 @ibrahim640/skeleton  
A lightweight, customizable Skeleton Loader for React & Next.js — with shimmer animation, avatar loader, multiline text loader, and full TypeScript support.

![Skeleton Loader Preview](https://dummyimage.com/600x200/ddd/000&text=Skeleton+Loader+Preview)

---

## 📦 Installation

Install using your preferred package manager:

```bash
npm install @ibrahim640/skeleton
# or
yarn add @ibrahim640/skeleton
# or
pnpm add @ibrahim640/skeleton

import "@ibrahim640/skeleton/dist/shimmer.css";


🚀 Quick Example (Recommended)

``
import { Skeleton } from "@ibrahim640/skeleton";
import "@ibrahim640/skeleton/dist/shimmer.css";

export default function LoadingCard() {
  return (
    <div className="card">
      <Skeleton avatar title paragraph lines={3} />
    </div>
  );
}
``

🔳 Single Skeleton Box

``
import { SkeletonBox } from "@ibrahim640/skeleton";

<SkeletonBox width={200} height={20} rounded={8} variant="shimmer" />;
``

🧩 Advanced Example (Full Layout)

``

import React from "react";
import { Skeleton, SkeletonBox } from "@ibrahim640/skeleton";
import "@ibrahim640/skeleton/dist/shimmer.css";

export default function ProfileLoader() {
  return 
    <div className="profile-card">
      <Skeleton avatar={{ size: 60 }} title lines={4} />
      
      <div style={{ marginTop: 20 }}>
        <SkeletonBox width="40%" height={18} />
        <SkeletonBox width="60%" height={18} style={{ marginTop: 10 }} />
      </div>
    </div>
  ;

``