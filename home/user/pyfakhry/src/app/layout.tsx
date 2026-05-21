import type { Metadata } from 'next';
import '@/styles/globals.css';
import { Providers } from '@/components/layout/Providers';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'PyFakhry - منصة تعلم تحليل البيانات التفاعلية',
  description: 'حوّل نفسك إلى محلل بيانات حقيقي من خلال التعلم التفاعلي والتفكير العملي في تحليل البيانات',
  keywords: ['تحليل البيانات', 'Python', 'تعلم', 'Data Analytics', 'BI', 'Business Intelligence'],
  authors: [{ name: 'Yehia Khalaf' }],
  openGraph: {
    title: 'PyFakhry - منصة تعلم تحليل البيانات التفاعلية',
    description: 'حوّل نفسك إلى محلل بيانات حقيقي',
    type: 'website',
    locale: 'ar_EG',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <body className="min-h-screen bg-[#0f0f19]">
        <Providers>
          <Navbar />
          <main className="min-h-screen pt-16">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}