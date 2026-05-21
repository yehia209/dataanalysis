'use client';
import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/glass-card';
import Link from 'next/link';
import { BarChart3, Globe, ExternalLink, Mail, BookOpen, Brain, Target, Lightbulb, Quote, Database, TrendingUp } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="particle-bg min-h-screen py-24">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-6 animate-float"><BarChart3 className="w-12 h-12 text-white" /></div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4"><span className="text-gradient">عن PyFakhry</span></h1>
          <p className="text-xl text-gray-400">منصة تعلم تحليل البيانات التفاعلية الأولى بالعربية</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
          <GlassCard glow className="p-8 md:p-12 text-center">
            <Quote className="w-12 h-12 text-indigo-400 mx-auto mb-4" />
            <p className="text-xl md:text-2xl text-white leading-relaxed">&ldquo;نؤمن أن تحليل البيانات ليس مجرد مهارة تقنية، بل هو طريقة تفكير.&rdquo;</p>
          </GlassCard>
        </motion.div>
        <motion.div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center"><span className="text-gradient">ما الذي يميزنا؟</span></h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[{icon: Target, t:'تعلم تفاعلي', d:'لست مشاهد. أنت من يحلل ويطبق'},{icon: Lightbulb, t:'تفكير عملي', d:'نتجاوز الأكواد لفهم السياق التجاري'},{icon: BookOpen, t:'محتوى عربي', d:'شروحات بالعربية مع المصطلحات الإنجليزية'}].map(item => {
              const Icon = item.icon; return (
              <GlassCard key={item.t}><div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center mb-4"><Icon className="w-6 h-6 text-indigo-400" /></div><h3 className="text-lg font-bold text-white mb-2">{item.t}</h3><p className="text-sm text-gray-400">{item.d}</p></GlassCard>
            );})}
          </div>
        </motion.div>
        <motion.div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center"><span className="text-gradient">المؤسس</span></h2>
          <GlassCard className="p-8 md:p-10">
            <div className="flex flex-col md:flex-row items-start gap-8">
              <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-5xl font-bold text-white flex-shrink-0">YK</div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-1">Yehia Khalaf</h3>
                <p className="text-indigo-400 font-medium mb-4">محلل بيانات و مطور</p>
                <p className="text-gray-300 leading-relaxed mb-4">طالب حاسوب وذكاء اصطناعي ومحلل بيانات بخبرة في Power BI, Tableau, SQL, Excel, Python.</p>
                <div className="flex flex-wrap gap-3 mb-4">
                  {[{icon: Database, l:'Python & SQL'},{icon: TrendingUp, l:'Power BI & Tableau'},{icon: BarChart3, l:'Business Intelligence'}].map(s => { const Icon = s.icon; return <span key={s.l} className="flex items-center gap-2 px-3 py-1.5 rounded-lg glass text-sm text-indigo-300"><Icon className="w-3.5 h-3.5" />{s.l}</span>;})}
                </div>
                <div className="flex gap-3">
                  <a href="https://github.com/yehia209" target="_blank" className="flex items-center gap-2 px-4 py-2 rounded-xl glass hover:bg-white/10 text-sm text-gray-300"><Globe className="w-4 h-4" />GitHub</a>
                  <a href="https://www.linkedin.com/in/yehia-khalaf-5b98443a2" target="_blank" className="flex items-center gap-2 px-4 py-2 rounded-xl glass hover:bg-white/10 text-sm text-gray-300"><ExternalLink className="w-4 h-4" />LinkedIn</a>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
