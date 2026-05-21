'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/data-display';
import { Trophy, Award, Zap, Flame, BookOpen, Footprints, FolderKanban } from 'lucide-react';

const achievements = [
  { title: 'First Steps', desc: 'أكمل أول درس', icon: Footprints, earned: true, points: 10 },
  { title: 'Quick Learner', desc: 'أكمل 5 دروس', icon: Zap, earned: false, points: 50 },
  { title: 'Data Cleaner', desc: 'أكمل كورس تنظيف البيانات', icon: BookOpen, earned: true, points: 50 },
  { title: 'Dedicated Analyst', desc: 'أكمل 20 درس', icon: Award, earned: false, points: 200 },
  { title: 'Course Complete', desc: 'أكمل كورس كامل', icon: Trophy, earned: true, points: 100 },
  { title: 'Streak 7', desc: '7 أيام تعلم متتالية', icon: Flame, earned: false, points: 150 },
];

export default function AchievementsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">الإنجازات</h1>
        <p className="text-gray-400">اجمع النقاط واحصل على الشارات</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {achievements.map((achievement, i) => {
          const Icon = achievement.icon;
          return (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <GlassCard className={`text-center ${!achievement.earned ? 'opacity-50' : ''}`}>
                <div className={`w-14 h-14 rounded-2xl mx-auto mb-3 flex items-center justify-center ${
                  achievement.earned
                    ? 'bg-gradient-to-br from-yellow-500/20 to-orange-500/20'
                    : 'bg-white/5'
                }`}>
                  <Icon className={`w-7 h-7 ${achievement.earned ? 'text-yellow-400' : 'text-gray-500'}`} />
                </div>
                <h3 className="text-sm font-bold text-white">{achievement.title}</h3>
                <p className="text-xs text-gray-400 mb-2">{achievement.desc}</p>
                <Badge variant={achievement.earned ? 'success' : 'default'} size="sm">
                  {achievement.earned ? `+${achievement.points} نقطة` : 'قفل'}
                </Badge>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}