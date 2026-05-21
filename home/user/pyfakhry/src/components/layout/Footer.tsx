'use client';

import Link from 'next/link';
import { BarChart3, Github, Linkedin, Mail, Globe, Youtube, Facebook } from 'lucide-react';

const footerLinks = {
  المنصة: [
    { href: '/courses', label: 'الكورسات' },
    { href: '/projects', label: 'المشاريع' },
    { href: '/about', label: 'عن المنصة' },
    { href: '/contact', label: 'تواصل معنا' },
  ],
  الموارد: [
    { href: '/dashboard/student', label: 'لوحة التعلم' },
    { href: '/courses', label: 'مسارات التعلم' },
    { href: '/projects', label: 'المشاريع العملية' },
  ],
  'الدعم الفني': [
    { href: '/contact', label: 'اتصل بنا' },
    { href: '/about', label: 'عن المؤسس' },
  ],
};

const socialLinks = [
  { href: 'https://github.com/yehia209', icon: Github, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/yehia-khalaf-5b98443a2', icon: Linkedin, label: 'LinkedIn' },
  { href: 'https://www.tiktok.com/@yehia11125', icon: Youtube, label: 'TikTok' },
  { href: 'https://www.facebook.com/share/1CARWCRiXg/', icon: Facebook, label: 'Facebook' },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-16 pb-8">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/2 to-purple-500/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gradient">PyFakhry</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              منصة تعلم تحليل البيانات التفاعلية. حوّل نفسك إلى محلل بيانات حقيقي من خلال التعلم التفاعلي والتفكير العملي.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl glass hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-indigo-300 transition-all"
                    aria-label={link.label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
              <a
                href="mailto:yhyykhlf460@gmail.com"
                className="w-10 h-10 rounded-xl glass hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-indigo-300 transition-all"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-bold text-white mb-4">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-indigo-300 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} PyFakhry. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
              سياسة الخصوصية
            </Link>
            <Link href="/about" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
              الشروط والأحكام
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}