import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Products Natthachai Store",
  description: "A modern Next.js product showcase with API",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geist.className} min-h-screen flex flex-col`}
        style={{
          backgroundImage: "url('/bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* overlay ทำให้ตัวหนังสืออ่านง่าย */}
        <div className="fixed inset-0 bg-black/30 -z-10"></div>

        {/* Navbar */}
        <header className="sticky top-0 z-50 backdrop-blur-md bg-white/40 border-b border-white/30">
          <div className="max-w-7xl mx-auto px-6">
            <Navbar />
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-10">
          <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-xl border border-white/40 p-8">
            {children}
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-black/70 backdrop-blur-md text-gray-200 mt-16">
          <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
            <div>
              <h2 className="text-xl font-semibold text-white mb-3">
                Products Natthachai Store
              </h2>
              <p className="text-sm text-gray-300">
                นาย นัฏฐชัย สมพงษ์ 6740011033 <br />
                สาขาวิชาเทคโนโลยีสารสนเทศ <br />
                คณะวิทยาศาสตร์และเทคโนโลยีอุตสหกรรม <br />
                มหาวิทยาลัยสงขลานครินทร์ วิทยาเขตสุราษฎร์ธานี
              </p>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-3">Navigation</h3>
              <ul className="space-y-2 text-sm">
                <li className="hover:text-white cursor-pointer">Home</li>
                <li className="hover:text-white cursor-pointer">Products</li>
                <li className="hover:text-white cursor-pointer">About</li>
                <li className="hover:text-white cursor-pointer">Contact</li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-3">Social</h3>
              <div className="flex gap-4 text-sm">
                <span className="hover:text-white cursor-pointer">
                  Facebook
                </span>
                <span className="hover:text-white cursor-pointer">
                  Instagram
                </span>
                <span className="hover:text-white cursor-pointer">Github</span>
              </div>
            </div>
          </div>

          <div className="border-t border-white/20 text-center text-sm py-4 text-gray-300">
            © {new Date().getFullYear()} Products Natthachai Store.
          </div>
        </footer>
      </body>
    </html>
  );
}
