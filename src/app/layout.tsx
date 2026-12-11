import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Ramon Putro Prakoso — Mobile & Web Developer",
  description:
    "Personal portfolio of Ramon Putro Prakoso, a software developer building responsive cross-platform mobile apps with Flutter and modern web interfaces with JavaScript, HTML and CSS.",
  keywords: [
    "Ramon Putro Prakoso",
    "Mobile Developer",
    "Web Developer",
    "Flutter Developer",
    "Dart",
    "JavaScript",
    "Laravel",
    "PostgreSQL",
    "Supabase",
    "Portfolio",
  ],
  authors: [{ name: "Ramon Putro Prakoso" }],
  openGraph: {
    title: "Ramon Putro Prakoso — Mobile & Web Developer",
    description:
      "Flutter, Dart and JS/HTML/CSS developer focused on clean architecture, maintainable state management and user-centered interfaces.",
    type: "website",
    locale: "en_US",
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} min-h-screen flex flex-col antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
