import type { Metadata } from "next";

// The admin screen is a mock-up with no sign-in and no saving. Keep it out of search results
// until it is replaced by a real, authenticated content workflow (see CONTENT-ARCHITECTURE.md).
export const metadata: Metadata = {
  title: "Admin (preview)",
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <p role="note" className="bg-soft-cream text-maroon text-sm text-center px-4 py-2 border-b border-stone-lighter">
        यह प्रशासन स्क्रीन केवल डिज़ाइन पूर्वावलोकन है। इसमें कोई बदलाव सहेजा नहीं जाता।
      </p>
      {children}
    </>
  );
}
