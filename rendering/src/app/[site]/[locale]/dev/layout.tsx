import type { ReactNode } from "react";

export const dynamic = "force-dynamic";

type DevLayoutProps = {
  children: ReactNode;
};

export default function DevLayout({ children }: DevLayoutProps) {
  return <div>{children}</div>;
}
