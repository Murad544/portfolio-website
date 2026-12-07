import { DesktopShell } from "@/modules/desktop";
import { readPortfolio } from "@/shared/server/storage";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const portfolio = await readPortfolio();
  return <DesktopShell initialPortfolio={portfolio} />;
}
