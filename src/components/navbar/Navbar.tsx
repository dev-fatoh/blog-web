"use client";
import styles from "./navbar.module.css";
import Links from "./links/Links";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LinksType } from "@/types/type";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "@/components/ui/theme-provider";
import { useAuth } from "@/context/AuthContext";
import { useLogout } from "@/hooks/useAuth";
import Image from "next/image";
import { useToast } from "../ui/toaster";

const baseLinks: LinksType[] = [
  { title: "Home page", path: "/" },
  { title: "Blog", path: "/blog" },
];

const authLinks: LinksType[] = [
  { title: "Sign up", path: "/signup" },
  { title: "Sign in", path: "/login" },
];
const signedInLinks: LinksType[] = [{ title: "Profile", path: "/profile" }];

export default function Navbar() {
  const { user, loading, refreshUser } = useAuth();
  const logoutMutation = useLogout();
  const [open, setOpen] = useState<boolean>(false);
  const { theme, toggleTheme } = useTheme();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const { toast } = useToast();

  const imagFullBack = user?.img ?? "/noavatar.png";

  // Hide auth links until the session is known (prevents flicker).
  const links: LinksType[] = !loading
    ? user
      ? [...baseLinks, ...signedInLinks]
      : [...baseLinks, ...authLinks]
    : baseLinks;

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: async () => {
        await refreshUser();
        toast({
          id: "loged-out",
          type: "success",
          title: "logout",
          description: "you are logged out.",
        });
        setOpen(false);
      },
    });
  };

  useEffect(() => {
    if (!open) return;

    // Lock background scroll while the drawer is open.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move focus into the drawer.
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      // Trap focus within the drawer.
      const focusable = drawerRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!focusable || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    const menuButton = menuButtonRef.current;
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      menuButton?.focus();
    };
  }, [open]);

  const logoutButton = (
    <button className={styles.logoutButton} onClick={handleLogout} disabled={logoutMutation.isPending}>
      {logoutMutation.isPending ? "Logging out…" : "Logout"}
    </button>
  );

  const userBadge = user && (
    <div className={styles.userBadge}>
      <span className={styles.userName} title={user.email}>
        {user.name}
      </span>
      <Image className={styles.avatar} src={imagFullBack} alt="user avatar" width={20} height={20} />
    </div>
  );

  return (
    <div className={styles.container}>
      <Link href="/" className={styles.logo}>
        <Image src="/apple-icon.png" alt="logo image" width={40} height={40} />
      </Link>
      <div className={styles.links}>
        {links.map((link: LinksType) => (
          <Links path={link.path} title={link.title} key={link.title} />
        ))}
        {!loading && user && logoutButton}
        {!loading && user && userBadge}
      </div>
      {!loading && user && (
        <span className={styles.mobileUserName} title={user.email}>
          {user.name}
        </span>
      )}
      <button
        className={styles.themeToggle}
        onClick={toggleTheme}
        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      >
        {theme === "dark" ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
      </button>
      {open && (
        <div
          ref={drawerRef}
          id="mobile-navigation"
          className={styles.mobileLinks}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className={styles.close_btn}>
            <button ref={closeButtonRef} aria-label="Close menu" onClick={() => setOpen(false)}>
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          {links.map((link: LinksType) => (
            <button
              key={link.title}
              onClick={() => setOpen(false)}
              style={{ background: "transparent", border: "none", display: "block" }}
            >
              <Links path={link.path} title={link.title} key={link.title} />
            </button>
          ))}
          {!loading && user && logoutButton}
        </div>
      )}
      <button
        ref={menuButtonRef}
        className={styles.menuButton}
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
      >
        <Menu size={20} aria-hidden="true" />
      </button>
    </div>
  );
}
