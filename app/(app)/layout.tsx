import { StoreProvider } from "@/lib/store";
import Sidebar from "@/components/Sidebar";
import ThemeApplier from "@/components/ThemeApplier";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <ThemeApplier />
      <div className="flex min-h-screen bg-bg">
        <Sidebar />
        <div className="flex-1 min-w-0">{children}</div>
      </div>
    </StoreProvider>
  );
}
