import type { ReactNode } from "react";

import { BrandIcon } from "./icons";
import dashboardIcon from "../assets/dashboard.svg";
import fileIcon from "../assets/file.svg";
import logoutIcon from "../assets/logout.svg";
import questionIcon from "../assets/question.svg";
import settingsIcon from "../assets/settings.svg";
import transactionIcon from "../assets/transaction.svg";
import walletIcon from "../assets/wallet.svg";
import type { Tab } from "../types";

type SidebarLayoutProps = {
  activeTab: Tab;
  onChangeTab: (tab: Tab) => void;
  onSignOut: () => void;
  children: ReactNode;
};

type NavItem = {
  label: string;
  tab: Tab | null;
  icon: ReactNode;
};

function NavIcon({ children }: { children: ReactNode }) {
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#cfe8b7] bg-white text-[#2c2f31]">
      {children}
    </span>
  );
}

export function SidebarLayout({
  activeTab,
  onChangeTab,
  onSignOut,
  children,
}: SidebarLayoutProps) {
  const navItems: NavItem[] = [
    {
      label: "Dashboard",
      tab: "home",
      icon: <img src={dashboardIcon} alt="" className="h-4 w-4" />,
    },
    {
      label: "Transactions",
      tab: "transactions",
      icon: <img src={transactionIcon} alt="" className="h-4 w-4" />,
    },
    {
      label: "Wallets",
      tab: null,
      icon: <img src={walletIcon} alt="" className="h-4 w-4" />,
    },
    {
      label: "Reports",
      tab: "reports",
      icon: <img src={fileIcon} alt="" className="h-4 w-4" />,
    },
    {
      label: "Settings",
      tab: "settings",
      icon: <img src={settingsIcon} alt="" className="h-4 w-4" />,
    },
  ];

  return (
    <div
      className="flex min-h-screen w-full bg-white"
      style={{
        fontFamily:
          '"Lexend Deca", "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
      }}
    >
      <aside className="flex w-[240px] flex-col justify-between border-r border-[#e5efda] bg-[#f2ffe7] px-6 py-6">
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-[0_10px_20px_-12px_rgba(60,120,90,0.35)]">
              <BrandIcon />
            </div>
            <div>
              <p className="text-lg font-semibold text-[#1f2d1a]">Cassy</p>
            </div>
          </div>

          <nav className="space-y-3">
            {navItems.map((item) => {
              const isActive = item.tab === activeTab;
              const isDisabled = item.tab === null;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => (item.tab ? onChangeTab(item.tab) : undefined)}
                  className={`flex w-full items-center gap-3 rounded-full px-3 py-2 text-left text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#cfff9d] text-[#255b15] shadow-[0_12px_25px_-16px_rgba(78,140,60,0.6)]"
                      : "text-[#2c2f31] hover:bg-white/70"
                  } ${isDisabled ? "cursor-default opacity-60" : "cursor-pointer"}`}
                >
                  <NavIcon>{item.icon}</NavIcon>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-4">
          <button
            type="button"
            className="flex items-center gap-3 text-sm font-semibold text-[#2c2f31]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#cfe8b7] bg-white">
              <img src={questionIcon} alt="" className="h-4 w-4" />
            </span>
            Help
          </button>
          <button
            type="button"
            onClick={onSignOut}
            className="flex items-center gap-3 text-sm font-semibold text-[#2c2f31]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#cfe8b7] bg-white">
              <img src={logoutIcon} alt="" className="h-4 w-4" />
            </span>
            Log out
          </button>
        </div>
      </aside>

      <main className="flex-1 min-h-screen">{children}</main>
    </div>
  );
}
