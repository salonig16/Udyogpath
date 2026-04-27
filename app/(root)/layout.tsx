import Link from "next/link";
import Image from "next/image";
import { ReactNode } from "react";
import { redirect } from "next/navigation";

import { isAuthenticated } from "@/lib/actions/auth.action";

interface LayoutProps {
  children: ReactNode;
  pathname?: string; // optional to know current path
}

const Layout = async ({ children, pathname }: LayoutProps) => {
  // Skip auth check for /sign-up
  if (pathname !== "/sign-up") {
    const isUserAuthenticated = await isAuthenticated();
    if (!isUserAuthenticated) redirect("/sign-in");
  }

  return (
    <div className="root-layout">
      <nav>
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.svg" alt="MockMate Logo" width={38} height={32} />
          <h2 className="text-primary-100">Udyogpath</h2>
        </Link>
      </nav>

      {children}
    </div>
  );
};

export default Layout;
