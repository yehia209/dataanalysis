'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import { Input, TextArea } from '@/components/ui/input';
import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ExternalLink,
  MessageCircle,
  Send,
  CheckCircle,
  Globe,
  Music2,
  Facebook,
} from 'lucide-react';

const contactLinks = [
  { icon: Mail, href: 'mailto:yhyykhlf460@gmail.com', label: 'البريد الإلكتروني', value: 'yhyykhlf460@gmail.com' },
  { icon: Phone, href: 'tel:+201028056862', label: 'الهاتف', value: '+20 102 805 6862' },
  { icon: Github, href: 'https://github.com/yehia209', label: 'GitHub', value: '@yehia209' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/yehia-khalaf-5b98443a2', label: 'LinkedIn', value: 'Yehia Khalaf' },
  { icon: BarChart3, href: 'https://share.google/g2CAY2QwBOVRo54oq', label: 'Tableau', value: 'معرض الأعمال' },
  { icon: Music2, href: 'https://www.tiktok.com/@yehia11125', label: 'TikTok', value: '@yehia11125' },
  { icon: Facebook, href: 'https://www.facebook.com/share/1CARWCRiXg/', label: 'Facebook', value: 'Yehia Khalaf' },
];

function BarChart3({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="particle-bg min-h-screen py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-gradient">تواصل معنا</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            لديك سؤال؟ فكرة؟ مشروع؟ نحن هنا لمساعدتك
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <GlassCard glow className="p-8">
              <h2 className="text-2xl font-bold text-white mb-6">معلومات التواصل</h2>
              <div className="space-y-4">
                {contactLinks.map((link, i) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={i}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-3 rounded-xl glass hover:bg-white/10 transition-all group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-indigo-400 group-hover:text-indigo-300 transition-colors" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-200">{link.label}</p>
                        <p className="text-xs text-gray-400 truncate">{link.value}</p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-indigo-400 transition-colors" />
                    </a>
                  );
                })}
              </div>
            </GlassCard>

            <GlassCard className="p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <h3 className="font-bold text-white">رد سريع</h3>
                  <p className="text-sm text-gray-400">نرد على جميع الاستفسارات خلال 24 ساعة</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <GlassCard className="p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle className="w-20 h-20 text-green-400 mx-auto mb-6" />
                  <h3 className="text-2xl font-bold text-white mb-2">تم إرسال رسالتك!</h3>
                  <p className="text-gray-400 mb-6">سنرد عليك في أقرب وقت ممكن</p>
                  <Button variant="secondary" onClick={() => setSubmitted(false)}>
                    إرسال رسالة أخرى
                  </Button>
                </motion.div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-white mb-6">أرسل لنا رسالة</h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                      <Input label="الاسم" placeholder="اسمك الكامل" required />
                      <Input label="البريد الإلكتروني" type="email" placeholder="بريدك الإلكتروني" required dir="ltr" />
                    </div>
                    <Input label="الموضوع" placeholder="موضوع الرسالة" required />
                    <TextArea label="الرسالة" placeholder="اكتب رسالتك هنا..." required />
                    <Button type="submit" size="lg" className="w-full" glow rightIcon={<Send className="w-4 h-4" />}>
                      إرسال الرسالة
                    </Button>
                  </form>
                </>
              )}
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
}