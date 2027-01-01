import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | HikeQuest admin" },
  robots: { index: false, follow: false },
};

/** Deliberately does nothing but set metadata. The authorisation gate lives in
 *  the (dashboard) route group, so /admin/login and /admin/setup can render
 *  without it — otherwise signing in would require already being signed in. */
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <>{children}</>;
}
