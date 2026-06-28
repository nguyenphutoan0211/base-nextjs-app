/* eslint-disable @next/next/no-page-custom-font */
"use client";
import { Suspense } from "react";
import "./globals.css";
import "@/assets/styles/style.scss";
import { ThemeProvider } from "@/contexts/ThemeContext";
import AntdThemeProvider from "@/components/AntdThemeProvider";
import NotiAuth from "@/components/popup/NotiAuth";
import Auth from "@/components/popup/Auth";
import Loading from "./loading";
import { ToastProvider } from "@/utils/toast-provider";
import AuthProvider from "@/components/AuthProvider";
import Header from "@/components/ui/Header";

// Extract metadata configuration for better maintainability
const SITE_METADATA = {
  title: "Toàn",
  description: "Toàn",
  url: "",
  thumbnail: "/thumbnail_logo.png",
  googleVerification: "",
};

// Use a separate function to generate metadata for better readability
const generateMetaTags = (metadata: typeof SITE_METADATA) => (
  <>
    <title>{metadata.title}</title>
    <meta name="description" content={metadata.description} />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1,maximum-scale=1 "
    />
    <link rel="icon" href="/src/app/favicon.ico" />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap"
      rel="stylesheet"
    />
    <link
      href="https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&display=swap"
      rel="stylesheet"
    />
    {/* Open Graph / Social Media Meta Tags */}
    <meta property="og:type" content="website" />
    <meta property="og:url" content={metadata.url} />
    <meta property="og:title" content={metadata.title} />
    <meta property="og:description" content={metadata.description} />
    <meta property="og:image" content={metadata.thumbnail} />

    {/* Zalo Meta Tags */}
    <meta property="zalo:site_name" content="FDM" />
    <meta property="zalo:description" content={metadata.description} />
    <meta property="zalo:image" content={metadata.thumbnail} />

    {/* Google Search Console Verification */}
    <meta
      name="google-site-verification"
      content={metadata.googleVerification}
    />
  </>
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>{generateMetaTags(SITE_METADATA)}</head>
      <body>
        <ThemeProvider>
          <AntdThemeProvider>
            <ToastProvider>
              {/* layout */}
              <div className="overflow-hidden h-screen">
                {/* sidebar */}
                <div className="relative">
                  <main className="bg-background">
                    <Loading />
                    <AuthProvider>
                      <div className="h-screen overflow-hidden flex flex-col">
                        {children}
                      </div>
                    </AuthProvider>
                  </main>
                </div>
              </div>
              {/* notification auth */}
              <NotiAuth />
              {/* popup auth */}
              <Suspense fallback={null}>
                <Auth />
              </Suspense>
            </ToastProvider>
          </AntdThemeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
