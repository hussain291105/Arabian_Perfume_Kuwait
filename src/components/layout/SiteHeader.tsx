"use client";

import { usePathname } from "next/navigation";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";

export default function SiteHeader() {
  const pathname = usePathname();

  if (pathname === "/account") {
    return null;
  }

  return (
    <>
      <AnnouncementBar />
      <Navbar />
    </>
  );
}
