import "./globals.css";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { meta } from "../content/article";

const newsreader = Newsreader({
  subsets: ["vietnamese", "latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["vietnamese", "latin"],
  variable: "--font-sans",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: meta.title,
    template: `%s | ${meta.author}`,
  },
  description: meta.description,
  authors: [{ name: meta.author, url: meta.sourceUrl }],
  keywords: [
    "Dan Koe",
    "lạc lối ở tuổi 20",
    "trạng thái dòng chảy",
    "khởi nghiệp một người",
    "thương hiệu cá nhân",
    "bài tập 30 phút",
    "tìm hướng đi cuộc đời",
  ],
  openGraph: {
    type: "article",
    locale: "vi_VN",
    siteName: "Đọc chậm · Bản dịch tiếng Việt",
    title: meta.title,
    description: meta.description,
    authors: [meta.author],
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: meta.title }],
  },
  twitter: {
    card: "summary_large_image",
    creator: meta.handle,
    title: meta.title,
    description: meta.description,
    images: ["/og.png"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf7f2" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
  ],
};

// Áp dụng theme và cỡ chữ trước khi render để tránh nháy màn hình.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t;var s=localStorage.getItem('fontSize');if(s){document.documentElement.style.setProperty('--fs',s+'px')}}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="vi"
      className={`${newsreader.variable} ${plusJakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
