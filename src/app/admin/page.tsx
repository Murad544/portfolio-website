import type { Metadata } from "next";
import { DesktopShell } from "@/modules/desktop";
import { readPortfolio } from "@/shared/server/storage";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "REGEDIT_ADMIN — MURAD-OS 98",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const portfolio = await readPortfolio();
  return <DesktopShell initialPortfolio={portfolio} adminMode />;
}
