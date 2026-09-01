"use client";

import PageTransition from "@/components/motion/PageTransition";

export default function SiteTemplate({ children }) {
  return <PageTransition>{children}</PageTransition>;
}
