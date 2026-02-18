"use client";
// Top bar with user menu and logout

import Link from "next/link";
import { signOut } from "next-auth/react";

interface NavbarProps {
  user?: { email?: string | null } | null;
}

export function Navbar({ user }: NavbarProps) {
  return (
    <header className="border-b bg-card px-6 py-3 flex items-center justify-between">
      <span className="text-sm text-muted-foreground">
        {user?.email ?? "Guest"}
      </span>
      <div className="flex items-center gap-4">
        <Link href="/profile" className="text-sm font-medium hover:underline">
          Profile
        </Link>
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: "/" })}
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          Sign out
        </button>
      </div>
    </header>
  );
}
