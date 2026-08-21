import "./globals.css";
import StoreProvider from "@/store/StoreProvider";
import Navbar from "@/components/layout/Navbar";
import BottomNav from "@/components/layout/BottomNav";
import InterestsHydrator from "@/components/layout/InterestsHydrator";
import AmbientOrbs from "@/components/layout/AmbientOrbs";
import PageTransition from "@/components/layout/PageTransition";

export const metadata = {
  title: "3D Bharat | Investor Dashboard",
  description: "Interactive investor & corporate dashboard — frontend-only, fully simulated backend.",
};

// Runs synchronously before any paint — reads localStorage and sets the
// `dark` class on <html> so there is zero flash of unstyled light content
// on hard refresh when the user had dark mode enabled.
const themeScript = `(function(){try{var s=localStorage.getItem('3dbharat_dark_mode');var p=window.matchMedia('(prefers-color-scheme: dark)').matches;if(s==='true'||(s===null&&p)){document.documentElement.classList.add('dark')}}catch(e){}})()`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* eslint-disable-next-line react/no-danger */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-glow-brand"
        >
          Skip to main content
        </a>
        <StoreProvider>
          <InterestsHydrator />
          <AmbientOrbs />
          <Navbar />
          <main id="main-content" className="mx-auto max-w-7xl px-4 py-6 pb-24 sm:px-6 lg:px-8 md:pb-6">
            <PageTransition>{children}</PageTransition>
          </main>
          <BottomNav />
        </StoreProvider>
      </body>
    </html>
  );
}
