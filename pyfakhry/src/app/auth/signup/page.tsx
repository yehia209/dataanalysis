'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAuthStore } from '@/store/auth-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { GlassCard } from '@/components/ui/glass-card';
import { Alert } from '@/components/ui/data-display';
import { Mail, Lock, User, ArrowLeft, BarChart3, CheckCircle } from 'lucide-react';

export default function SignupPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const router = useRouter();
  const { signUp, isLoading } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!fullName || !email || !password) { setError('يرجى ملء جميع الحقول'); return; }
    if (password.length < 6) { setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل'); return; }
    if (password !== confirmPassword) { setError('كلمات المرور غير متطابقة'); return; }
    const result = await signUp(email, password, fullName);
    if (result.error) setError(result.error);
    else { setSuccess(true); setTimeout(() => router.push('/auth/login'), 3000); }
  };

  if (success) return (
    <div className="min-h-[90vh] flex items-center justify-center py-20">
      <GlassCard className="p-10 text-center max-w-md mx-auto">
        <CheckCircle className="w-20 h-20 text-green-400 mx-auto mb-6" />
        <h2 className="text-2xl font-bold text-white mb-2">تم إنشاء الحساب!</h2>
        <p className="text-gray-400 mb-6">تم إرسال رابط تأكيد إلى بريدك الإلكتروني.</p>
        <Link href="/auth/login"><Button>تسجيل الدخول</Button></Link>
      </GlassCard>
    </div>
  );

  return (
    <div className="min-h-[90vh] flex items-center justify-center py-20">
      <div className="w-full max-w-md mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <GlassCard className="p-8 md:p-10">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-4"><BarChart3 className="w-8 h-8 text-white" /></div>
              <h1 className="text-2xl font-bold text-white">إنشاء حساب جديد</h1>
              <p className="text-gray-400 mt-1">ابدأ رحلتك في تحليل البيانات</p>
            </div>
            {error && <div className="mb-6"><Alert variant="error">{error}</Alert></div>}
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input label="الاسم الكامل" type="text" placeholder="أدخل اسمك الكامل" value={fullName} onChange={(e) => setFullName(e.target.value)} icon={<User className="w-4 h-4" />} />
              <Input label="البريد الإلكتروني" type="email" placeholder="أدخل بريدك الإلكتروني" value={email} onChange={(e) => setEmail(e.target.value)} icon={<Mail className="w-4 h-4" />} dir="ltr" />
              <Input label="كلمة المرور" type="password" placeholder="6 أحرف على الأقل" value={password} onChange={(e) => setPassword(e.target.value)} icon={<Lock className="w-4 h-4" />} dir="ltr" />
              <Input label="تأكيد كلمة المرور" type="password" placeholder="أعد إدخال كلمة المرور" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} icon={<Lock className="w-4 h-4" />} dir="ltr" />
              <Button type="submit" className="w-full" size="lg" isLoading={isLoading} glow>إنشاء الحساب</Button>
            </form>
            <div className="mt-6 text-center">
              <p className="text-gray-400 text-sm">لديك حساب بالفعل؟ <Link href="/auth/login" className="text-indigo-400 hover:text-indigo-300 font-medium">تسجيل الدخول</Link></p>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
