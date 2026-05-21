'use client';
import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import { Input, TextArea } from '@/components/ui/input';
import { useState } from 'react';
import { Mail, Phone, Globe, ExternalLink, Send, CheckCircle, Music2, MessageCircle } from 'lucide-react';

const contactLinks = [
  { icon: Mail, href: 'mailto:yhyykhlf460@gmail.com', label: 'البريد الإلكتروني', value: 'yhyykhlf460@gmail.com' },
  { icon: Phone, href: 'tel:+201028056862', label: 'الهاتف', value: '+20 102 805 6862' },
  { icon: Globe, href: 'https://github.com/yehia209', label: 'GitHub', value: '@yehia209' },
  { icon: ExternalLink, href: 'https://www.linkedin.com/in/yehia-khalaf-5b98443a2', label: 'LinkedIn', value: 'Yehia Khalaf' },
  { icon: Music2, href: 'https://www.tiktok.com/@yehia11125', label: 'TikTok', value: '@yehia11125' },
  { icon: MessageCircle, href: 'https://www.facebook.com/share/1CARWCRiXg/', label: 'Facebook', value: 'Yehia Khalaf' },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };

  return (
    <div className="particle-bg min-h-screen py-24">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4"><span className="text-gradient">تواصل معنا</span></h1>
          <p className="text-xl text-gray-400">لديك سؤال؟ نحن هنا لمساعدتك</p>
        </motion.div>
        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <GlassCard glow className="p-8">
              <h2 className="text-2xl font-bold text-white mb-6">معلومات التواصل</h2>
              <div className="space-y-4">{contactLinks.map(link => {
                const Icon = link.icon; return (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-4 p-3 rounded-xl glass hover:bg-white/10 transition-all group">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center"><Icon className="w-5 h-5 text-indigo-400" /></div>
                  <div><p className="text-sm font-medium text-gray-200">{link.label}</p><p className="text-xs text-gray-400">{link.value}</p></div>
                </a>
              );})}</div>
            </GlassCard>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>
            <GlassCard className="p-8">
              {submitted ? (
                <div className="text-center py-12"><CheckCircle className="w-20 h-20 text-green-400 mx-auto mb-6" /><h3 className="text-2xl font-bold text-white mb-2">تم الإرسال!</h3><Button variant="secondary" onClick={() => setSubmitted(false)}>إرسال أخرى</Button></div>
              ) : (
                <><h2 className="text-2xl font-bold text-white mb-6">أرسل رسالة</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4"><Input label="الاسم" required /><Input label="البريد" type="email" required dir="ltr" /></div>
                  <Input label="الموضوع" required /><TextArea label="الرسالة" required />
                  <Button type="submit" size="lg" className="w-full" glow rightIcon={<Send className="w-4 h-4" />}>إرسال</Button>
                </form></>
              )}
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
