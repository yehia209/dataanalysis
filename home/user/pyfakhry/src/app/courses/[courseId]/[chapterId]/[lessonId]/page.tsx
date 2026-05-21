'use client';

import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/glass-card';
import { Badge, ProgressBar } from '@/components/ui/data-display';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/store/auth-store';
import { useProgress } from '@/hooks/use-progress';
import {
  ArrowLeft,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  BookOpen,
  Code2,
  Lightbulb,
  Target,
} from 'lucide-react';

// Lesson content map (simulating MDX for now - in production use next-mdx-remote)
const lessonContent: Record<string, { title: string; objective: string; duration: string }> = {
  '01-what-is-data-analysis': {
    title: 'ما هو تحليل البيانات؟',
    objective: 'فهم مفهوم تحليل البيانات وأهميته في عالم الأعمال',
    duration: '30 دقيقة',
  },
  '02-data-types-sources': {
    title: 'أنواع البيانات ومصادرها',
    objective: 'التعرف على أنواع البيانات المختلفة ومصادر جمعها',
    duration: '30 دقيقة',
  },
  '01-critical-thinking': {
    title: 'التفكير النقدي في تحليل البيانات',
    objective: 'تطوير مهارات التفكير النقدي اللازمة لتحليل البيانات',
    duration: '30 دقيقة',
  },
  '02-business-context': {
    title: 'فهم السياق التجاري',
    objective: 'فهم كيفية ربط تحليل البيانات بسياق الأعمال',
    duration: '30 دقيقة',
  },
  '01-why-clean-data': {
    title: 'لماذا ننظف البيانات؟',
    objective: 'فهم أهمية تنظيف البيانات وتأثيرها على جودة التحليل',
    duration: '30 دقيقة',
  },
  '02-handling-missing-values': {
    title: 'التعامل مع القيم المفقودة',
    objective: 'تعلّم طرق التعامل مع القيم المفقودة في البيانات',
    duration: '30 دقيقة',
  },
  '03-outliers-duplicates': {
    title: 'التعامل مع التكرارات والقيم الشاذة',
    objective: 'اكتشاف ومعالجة التكرارات والقيم الشاذة في البيانات',
    duration: '30 دقيقة',
  },
  '01-series-dataframes': {
    title: 'Series و DataFrames',
    objective: 'فهم هيكل بيانات Series و DataFrame في Pandas',
    duration: '45 دقيقة',
  },
  '02-reading-writing': {
    title: 'قراءة وكتابة البيانات',
    objective: 'تعلّم قراءة وكتابة البيانات من وإلى ملفات مختلفة',
    duration: '45 دقيقة',
  },
  '01-groupby-basics': {
    title: 'أساسيات GroupBy',
    objective: 'فهم عملية التجميع GroupBy في Pandas',
    duration: '30 دقيقة',
  },
  '02-aggregations': {
    title: 'التجميعات المتقدمة',
    objective: 'تطبيق عمليات تجميع متقدمة على البيانات المجمعة',
    duration: '30 دقيقة',
  },
  '01-visualization-principles': {
    title: 'مبادئ التصور البياني',
    objective: 'فهم المبادئ الأساسية لتصور البيانات بشكل فعال',
    duration: '45 دقيقة',
  },
  '02-matplotlib-seaborn': {
    title: 'Matplotlib و Seaborn',
    objective: 'إنشاء رسوم بيانية احترافية باستخدام Matplotlib و Seaborn',
    duration: '45 دقيقة',
  },
  '01-dashboard-design': {
    title: 'مبادئ تصميم Dashboards',
    objective: 'فهم مبادئ تصميم لوحات البيانات الفعالة',
    duration: '45 دقيقة',
  },
  '02-power-bi-tableau': {
    title: 'Power BI و Tableau',
    objective: 'تعلّم استخدام Power BI و Tableau لإنشاء تقارير تفاعلية',
    duration: '45 دقيقة',
  },
  '01-narrative-structure': {
    title: 'هيكلة السرد القصصي',
    objective: 'فهم كيفية بناء سرد قصصي فعال باستخدام البيانات',
    duration: '30 دقيقة',
  },
  '02-visual-storytelling': {
    title: 'سرد القصص بصرياً',
    objective: 'تطبيق تقنيات السرد البصري باستخدام البيانات والرسوم البيانية',
    duration: '30 دقيقة',
  },
};

// Lesson view counter tracking
const lessonViews: Record<string, number> = {};

export default function LessonPage() {
  const params = useParams();
  const courseId = params.courseId as string;
  const lessonId = params.lessonId as string;

  const lesson = lessonContent[lessonId];
  const { user } = useAuthStore();
  const { markLessonComplete } = useProgress(courseId);
  const [completed, setCompleted] = useState(false);
  const [loadingComplete, setLoadingComplete] = useState(false);

  // Track view
  useEffect(() => {
    if (lessonId) {
      lessonViews[lessonId] = (lessonViews[lessonId] || 0) + 1;
    }
  }, [lessonId]);

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <GlassCard className="p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">الدرس غير موجود</h2>
          <Link href={`/courses/${courseId}`}>
            <Button variant="secondary">العودة للكورس</Button>
          </Link>
        </GlassCard>
      </div>
    );
  }

  const handleComplete = async () => {
    setLoadingComplete(true);
    if (user) {
      await markLessonComplete(lessonId);
    }
    setCompleted(true);
    setLoadingComplete(false);
  };

  // Build the full content based on lesson ID
  const FullLessonContent = getLessonContent(lessonId);

  return (
    <div className="particle-bg min-h-screen py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            href={`/courses/${courseId}`}
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            العودة للكورس
          </Link>
        </motion.div>

        {/* Lesson Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <GlassCard glow className="p-8 mb-8">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <Badge variant="gradient" size="sm" className="mb-3">
                  <FileText className="w-3 h-3" />
                  درس
                </Badge>
                <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">{lesson.title}</h1>
                <p className="text-gray-400">{lesson.objective}</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500 flex-shrink-0">
                <Clock className="w-4 h-4" />
                {lesson.duration}
              </div>
            </div>

            <div className="flex items-center gap-4 mt-6 pt-4 border-t border-white/5">
              {completed ? (
                <div className="flex items-center gap-2 text-green-400">
                  <CheckCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">تم الإكمال</span>
                </div>
              ) : (
                <Button
                  onClick={handleComplete}
                  isLoading={loadingComplete}
                  size="sm"
                  leftIcon={<CheckCircle className="w-4 h-4" />}
                >
                  وضع كمكتمل
                </Button>
              )}
            </div>
          </GlassCard>
        </motion.div>

        {/* Lesson Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard className="p-8 md:p-10">
            <div className="mdx-content">
              <FullLessonContent />
            </div>
          </GlassCard>
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex items-center justify-between"
        >
          <Button variant="secondary" leftIcon={<ChevronRight className="w-4 h-4" />}>
            الدرس السابق
          </Button>
          <Button variant="secondary" rightIcon={<ChevronLeft className="w-4 h-4" />}>
            الدرس التالي
          </Button>
        </motion.div>
      </div>
    </div>
  );
}

// ============================================================================
// Lesson Content Components - REAL educational content
// ============================================================================

function getLessonContent(lessonId: string): React.FC {
  const components: Record<string, React.FC> = {
    '01-what-is-data-analysis': Lesson1WhatIsDataAnalysis,
    '02-data-types-sources': Lesson2DataTypesSources,
    '01-critical-thinking': Lesson3CriticalThinking,
    '02-business-context': Lesson4BusinessContext,
    '01-why-clean-data': Lesson5WhyCleanData,
    '02-handling-missing-values': Lesson6MissingValues,
    '03-outliers-duplicates': Lesson7OutliersDuplicates,
    '01-series-dataframes': Lesson8SeriesDataframes,
    '02-reading-writing': Lesson9ReadingWriting,
    '01-groupby-basics': Lesson10GroupByBasics,
    '02-aggregations': Lesson11Aggregations,
    '01-visualization-principles': Lesson12VisPrinciples,
    '02-matplotlib-seaborn': Lesson13MatplotlibSeaborn,
    '01-dashboard-design': Lesson14DashboardDesign,
    '02-power-bi-tableau': Lesson15PowerBITableau,
    '01-narrative-structure': Lesson16NarrativeStructure,
    '02-visual-storytelling': Lesson17VisualStorytelling,
  };
  return components[lessonId] || (() => <p className="text-gray-400">محتوى الدرس قيد التجهيز...</p>);
}

// ============================================================================
// LESSON 1: What is Data Analysis?
// ============================================================================

const Lesson1WhatIsDataAnalysis: React.FC = () => {
  return (
    <div>
      <h1>ما هو تحليل البيانات؟</h1>

      <div className="glass p-6 rounded-2xl mb-8 border-r-4 border-indigo-500">
        <h3 className="text-indigo-300 font-bold mb-2">🎯 الهدف من هذا الدرس</h3>
        <p className="text-gray-300">فهم مفهوم تحليل البيانات، أهميته في عالم الأعمال، والمراحل الأساسية التي يمر بها أي مشروع تحليلي.</p>
      </div>

      <h2>المقدمة: لماذا تحليل البيانات؟</h2>
      <p>
        في عالم اليوم، البيانات هي النفط الجديد (Data is the new oil). لكن النفط الخام لا قيمة له بدون تكرير.
        نفس الشيء مع البيانات — البيانات الخام (Raw Data) لا قيمة لها بدون تحليل.
      </p>
      <p>
        تحليل البيانات (Data Analysis) هو عملية <strong className="text-indigo-300">فحص وتنظيف وتحويل ونمذجة البيانات</strong> بهدف اكتشاف معلومات مفيدة،
        دعم اتخاذ القرارات، واستخلاص استنتاجات قابلة للتنفيذ (Actionable Insights).
      </p>

      <div className="bg-indigo-500/5 border border-indigo-500/20 rounded-xl p-6 my-6">
        <h4 className="text-indigo-300 font-bold mb-3 flex items-center gap-2">
          <Code2 className="w-5 h-5" />
          المصطلحات الإنجليزية الأساسية
        </h4>
        <div className="grid grid-cols-2 gap-3 text-sm">
          {[
            ['Data Analysis', 'تحليل البيانات'],
            ['Raw Data', 'بيانات خام'],
            ['Insights', 'رؤى'],
            ['Data-Driven Decision', 'قرار مبني على البيانات'],
            ['Data Wrangling', 'معالجة البيانات'],
            ['EDA (Exploratory Data Analysis)', 'تحليل استكشافي'],
            ['Business Intelligence', 'ذكاء الأعمال'],
            ['KPI (Key Performance Indicator)', 'مؤشر أداء رئيسي'],
          ].map(([en, ar]) => (
            <div key={en} className="flex items-center gap-2 p-2 rounded-lg bg-white/5">
              <span className="text-indigo-300 font-mono text-xs">{en}</span>
              <span className="text-gray-400">—</span>
              <span className="text-gray-300">{ar}</span>
            </div>
          ))}
        </div>
      </div>

      <h2>📊 مثال واقعي: Netflix</h2>
      <p>
        <strong className="text-purple-300">السيناريو:</strong> كيف توصي Netflix بالأفلام والمسلسلات المناسبة لك؟
      </p>
      <p>
        Netflix تجمع بيانات عن كل مستخدم: ماذا تشاهد، متى تشاهد، كم من الوقت تقضي في المشاهدة،
        هل توقف الفيلم في منتصفه؟ كل هذه البيانات تمر عبر عملية تحليل معقدة.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div className="glass p-4 rounded-xl">
          <p className="text-sm text-gray-400 mb-1">📥 الخطوة 1: جمع البيانات</p>
          <p className="text-sm text-gray-300">تسجيل كل تفاعل للمستخدم مع المنصة</p>
        </div>
        <div className="glass p-4 rounded-xl">
          <p className="text-sm text-gray-400 mb-1">🧹 الخطوة 2: تنظيف البيانات</p>
          <p className="text-sm text-gray-300">إزالة البيانات المكررة والمتضاربة</p>
        </div>
        <div className="glass p-4 rounded-xl">
          <p className="text-sm text-gray-400 mb-1">📈 الخطوة 3: التحليل</p>
          <p className="text-sm text-gray-300">استخدام خوارزميات التوصية (Recommendation Systems)</p>
        </div>
        <div className="glass p-4 rounded-xl">
          <p className="text-sm text-gray-400 mb-1">💡 الخطوة 4: الرؤى والقرارات</p>
          <p className="text-sm text-gray-300">عرض التوصيات المخصصة لكل مستخدم</p>
        </div>
      </div>

      <h2>💻 مثال Python بسيط</h2>
      <p>دعنا نرى مثالاً بسيطاً عن كيف نبدأ بتحليل البيانات باستخدام Python:</p>

      <pre className="bg-gray-900 rounded-xl p-4 overflow-x-auto">
        <code className="text-sm text-green-400">{`# Python Data Analysis - Simple Example
import pandas as pd
import numpy as np

# Create sample sales data
data = {
    'product': ['Laptop', 'Phone', 'Tablet', 'Laptop', 'Phone'],
    'price': [1200, 800, 450, 1300, 750],
    'quantity': [10, 25, 15, 8, 30],
    'region': ['North', 'South', 'North', 'South', 'North']
}

df = pd.DataFrame(data)
print("Raw Data:")
print(df)

# Calculate total sales
df['total_sales'] = df['price'] * df['quantity']
print("\\nTotal sales per product:")
print(df.groupby('product')['total_sales'].sum())

# Output:
# product
# Laptop    21200
# Phone     42500
# Tablet     6750`}</code>
      </pre>

      <div className="glass p-6 rounded-2xl my-6 border border-indigo-500/20">
        <h4 className="text-indigo-300 font-bold mb-2 flex items-center gap-2">
          <Lightbulb className="w-5 h-5" />
          البصيرة التحليلية (Business Insight)
        </h4>
        <p className="text-gray-300">
          لاحظ في المثال أعلاه: على الرغم من أن سعر Laptop أعلى، إلا أن Phone حققت أعلى مبيعات إجمالية
          ($42,500) بسبب الكميات الكبيرة المباعة. هذا يشير إلى أن استراتيجية التسعير والتسويق يجب أن تركز
          على المنتجات ذات الحجم الأعلى في المبيعات.
        </p>
      </div>

      <h2>🔄 Interactive Idea: حلقة التحليل</h2>
      <p>تحليل البيانات ليس عملية خطية — إنها حلقة مستمرة (Iterative Cycle):</p>
      <div className="flex flex-wrap gap-3 my-4">
        {['Ask Questions', 'Collect Data', 'Clean Data', 'Analyze', 'Visualize', 'Make Decisions'].map((step) => (
          <span key={step} className="px-4 py-2 rounded-xl glass text-sm text-indigo-300 border border-indigo-500/20">
            {step}
          </span>
        ))}
      </div>

      <h2>✍️ تمرين سريع</h2>
      <div className="glass p-6 rounded-2xl my-6 border border-purple-500/20">
        <p className="text-gray-300 mb-4">
          <strong>التحدي:</strong> فكر في مشكلة يومية تواجهها. كيف يمكن للبيانات أن تساعد في حلها؟
        </p>
        <p className="text-sm text-gray-400">
          مثال: "أريد تحسين نومي. يمكنني جمع بيانات عن عدد ساعات النوم، وقت النوم،
          استهلاك الكافيين، وممارسة الرياضة، ثم تحليل العلاقة بين هذه المتغيرات وجودة النوم."
        </p>
      </div>

      <div className="border-t border-white/10 pt-6 mt-8">
        <div className="glass p-6 rounded-2xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10">
          <h4 className="font-bold text-white mb-2">📚 ملخص الدرس</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>✅ تحليل البيانات هو عملية تحويل البيانات الخام إلى رؤى قابلة للتنفيذ</li>
            <li>✅ يمر تحليل البيانات بمراحل: جمع → تنظيف → تحليل → تصور → قرار</li>
            <li>✅ 80% من عمل المحلل هو تنظيف البيانات وليس التحليل نفسه</li>
            <li>✅ الهدف النهائي هو دعم اتخاذ القرارات المبنية على البيانات (Data-Driven Decisions)</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// LESSON 2: Data Types & Sources
// ============================================================================

const Lesson2DataTypesSources: React.FC = () => {
  return (
    <div>
      <h1>أنواع البيانات ومصادرها</h1>

      <div className="glass p-6 rounded-2xl mb-8 border-r-4 border-indigo-500">
        <h3 className="text-indigo-300 font-bold mb-2">🎯 الهدف من هذا الدرس</h3>
        <p className="text-gray-300">التعرف على أنواع البيانات المختلفة (رقمي - فئوي - نصي - زمني) ومصادر جمع البيانات في عالم الأعمال.</p>
      </div>

      <h2>أنواع البيانات (Data Types)</h2>
      <p>فهم أنواع البيانات هو أول خطوة في أي مشروع تحليلي. اختيار النوع الصحيح يحدد الأدوات والأساليب المناسبة للتحليل.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div className="glass p-5 rounded-xl border border-blue-500/20">
          <h4 className="text-blue-300 font-bold mb-2">🔢 البيانات الرقمية (Numerical)</h4>
          <p className="text-sm text-gray-400 mb-2">أرقام يمكن إجراء العمليات الحسابية عليها</p>
          <div className="text-xs text-gray-500">
            <p>• Continuous: 1.5, 3.14, 99.9 (الطول، الوزن، السعر)</p>
            <p>• Discrete: 1, 2, 3, 100 (عدد العملاء، عدد المنتجات)</p>
          </div>
        </div>
        <div className="glass p-5 rounded-xl border border-green-500/20">
          <h4 className="text-green-300 font-bold mb-2">🏷️ البيانات الفئوية (Categorical)</h4>
          <p className="text-sm text-gray-400 mb-2">تصنيفات ومجموعات</p>
          <div className="text-xs text-gray-500">
            <p>• Nominal: ذكر/أنثى، لون أحمر/أزرق</p>
            <p>• Ordinal: صغير/متوسط/كبير، 1-5 نجوم</p>
          </div>
        </div>
        <div className="glass p-5 rounded-xl border border-purple-500/20">
          <h4 className="text-purple-300 font-bold mb-2">📝 البيانات النصية (Text)</h4>
          <p className="text-sm text-gray-400 mb-2">نصوص وكلمات</p>
          <div className="text-xs text-gray-500">
            <p>• مراجعات العملاء، تغريدات، مقالات</p>
            <p>• تحتاج NLP للمعالجة والتحليل</p>
          </div>
        </div>
        <div className="glass p-5 rounded-xl border border-yellow-500/20">
          <h4 className="text-yellow-300 font-bold mb-2">⏰ البيانات الزمنية (Time Series)</h4>
          <p className="text-sm text-gray-400 mb-2">بيانات مرتبطة بالوقت</p>
          <div className="text-xs text-gray-500">
            <p>• مبيعات يومية، أسعار أسهم، درجات حرارة</p>
            <p>• تحليل الاتجاهات والمواسم</p>
          </div>
        </div>
      </div>

      <h2>📊 مثال واقعي: تحليل مبيعات متجر إلكتروني</h2>
      <p>لنفترض أنك تعمل كمحلل بيانات في متجر إلكتروني مثل Amazon. البيانات التي تتعامل معها يومياً:</p>

      <pre className="bg-gray-900 rounded-xl p-4 overflow-x-auto">
        <code className="text-sm text-green-400">{`# Analyzing data types in a real dataset
import pandas as pd

# Sample E-commerce data
data = {
    'customer_id': [101, 102, 103, 104, 105],          # Numerical (Discrete)
    'customer_name': ['Ali', 'Sara', 'Omar', 'Noor', 'Huda'],  # Text
    'gender': ['M', 'F', 'M', 'F', 'F'],               # Categorical (Nominal)
    'age_group': ['Youth', 'Adult', 'Senior', 'Adult', 'Youth'], # Categorical (Ordinal)
    'purchase_amount': [250.5, 189.0, 450.75, 89.99, 320.0],  # Numerical (Continuous)
    'purchase_date': ['2025-01-15', '2025-01-16', '2025-01-16', '2025-01-17', '2025-01-18'], # Time Series
    'product_category': ['Electronics', 'Clothing', 'Books', 'Food', 'Electronics'], # Categorical
    'review': ['Great product!', 'Good', 'Excellent read', 'Tasty', 'Love it!']  # Text
}

df = pd.DataFrame(data)
print("Data Types:")
print(df.dtypes)

# Understanding data types in pandas
print("\\nUnique categories in product_category:")
print(df['product_category'].unique())
# Output: ['Electronics' 'Clothing' 'Books' 'Food']`}</code>
      </pre>

      <div className="glass p-6 rounded-2xl my-6 border border-indigo-500/20">
        <h4 className="text-indigo-300 font-bold mb-2">💡 Business Insight</h4>
        <p className="text-gray-300">
          في المثال أعلاه، معرفة أن product_category هو متغير فئوي Categorical يخبرنا أننا
          سنستخدم التحليل حسب الفئات (GroupBy). وأن purchase_amount هو متغير رقمي مستمر،
          مما يعني أننا يمكننا حساب المتوسط، الوسيط، الانحراف المعياري.
          هذا الفهم الأساسي يحدد مسار التحليل بالكامل.
        </p>
      </div>

      <h2>مصادر البيانات (Data Sources)</h2>
      <p>البيانات تأتي من مصادر متعددة. كمحلل، يجب أن تكون قادراً على التعامل معها جميعاً:</p>

      <div className="space-y-3 my-4">
        {[
          ['قواعد البيانات (Databases)', 'SQL, PostgreSQL, MySQL — المصدر الأكثر شيوعاً'],
          ['ملفات (Files)', 'CSV, Excel, JSON, XML, Parquet'],
          ['APIs', 'REST APIs من Google, Twitter, Facebook'],
          ['Web Scraping', 'استخراج البيانات من مواقع الويب'],
          ['Sensors/IoT', 'بيانات من أجهزة الاستشعار وإنترنت الأشياء'],
          ['Logs', 'سجلات الخوادم والتطبيقات'],
        ].map(([source, desc]) => (
          <div key={source} className="flex items-start gap-3 p-3 rounded-xl glass">
            <div className="w-2 h-2 rounded-full bg-indigo-400 mt-2 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-white">{source}</p>
              <p className="text-xs text-gray-400">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <h2>✍️ تمرين سريع</h2>
      <div className="glass p-6 rounded-2xl my-6 border border-purple-500/20">
        <p className="text-gray-300 mb-2"><strong>صنّف أنواع البيانات التالية:</strong></p>
        <ol className="space-y-1 text-sm text-gray-400 list-decimal pr-5">
          <li>درجات الحرارة في القاهرة — ...</li>
          <li>فصيلة الدم (A, B, AB, O) — ...</li>
          <li>عدد زوار موقع في يوم — ...</li>
          <li>تقييم فيلم (1-10) — ...</li>
        </ol>
      </div>

      <div className="border-t border-white/10 pt-6 mt-8">
        <div className="glass p-6 rounded-2xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10">
          <h4 className="font-bold text-white mb-2">📚 ملخص الدرس</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>✅ البيانات تنقسم إلى: رقمية، فئوية، نصية، زمنية</li>
            <li>✅ كل نوع له أدوات وأساليب تحليل مختلفة</li>
            <li>✅ مصادر البيانات متعددة: SQL، CSV، APIs، Web Scraping</li>
            <li>✅ فهم نوع البيانات يحدد 50% من نجاح التحليل</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// LESSON 3: Critical Thinking
// ============================================================================

const Lesson3CriticalThinking: React.FC = () => {
  return (
    <div>
      <h1>التفكير النقدي في تحليل البيانات</h1>
      <div className="glass p-6 rounded-2xl mb-8 border-r-4 border-indigo-500">
        <h3 className="text-indigo-300 font-bold mb-2">🎯 الهدف من هذا الدرس</h3>
        <p className="text-gray-300">تطوير مهارات التفكير النقدي (Critical Thinking) اللازمة لطرح الأسئلة الصحيحة قبل البدء في أي تحليل.</p>
      </div>

      <h2>التفكير النقدي ≠ مجرد تحليل أرقام</h2>
      <p>أكبر خطأ يقع فيه محللو البيانات المبتدئون هو البدء في كتابة الكود مباشرة قبل فهم المشكلة.</p>
      <p>التفكير النقدي في تحليل البيانات يعني: <strong className="text-indigo-300">طرح الأسئلة الصحيحة قبل البحث عن الإجابات</strong>.</p>

      <div className="bg-indigo-500/5 border border-indigo-500/20 rounded-xl p-6 my-6">
        <h4 className="text-indigo-300 font-bold mb-3">🔑 الأسئلة الخمسة الأساسية (The 5 Whys)</h4>
        <div className="space-y-2">
          {[
            ['Why?', 'لماذا نحتاج هذا التحليل؟'],
            ['What?', 'ما المشكلة التي نحاول حلها؟'],
            ['Who?', 'من الجمهور المستهدف للتقرير؟'],
            ['How?', 'كيف سنقيس النجاح؟ (What is the KPI?)'],
            ['When?', 'متى نحتاج النتائج؟'],
          ].map(([en, ar]) => (
            <div key={en} className="flex items-center gap-2 p-2 rounded-lg bg-white/5">
              <span className="text-purple-300 font-bold">{en}</span>
              <span className="text-gray-400">—</span>
              <span className="text-gray-300">{ar}</span>
            </div>
          ))}
        </div>
      </div>

      <h2>📊 مثال واقعي: تحليل المبيعات</h2>
      <p>السيناريو: طلب منك مدير المبيعات تحليل انخفاض المبيعات هذا الربع.</p>

      <pre className="bg-gray-900 rounded-xl p-4 overflow-x-auto">
        <code className="text-sm text-green-400">{`# Bad approach - Start coding immediately
import pandas as pd
df = pd.read_csv('sales.csv')
df.describe()

# Good approach - Ask critical questions first:
# 1. What period are we comparing? (YoY? QoQ?)
# 2. Which products are declining?
# 3. Which regions are affected?
# 4. Are there external factors? (seasonality, competition)
# 5. What is the target KPI? (Revenue? Units? Margin?)`}</code>
      </pre>

      <div className="glass p-6 rounded-2xl my-6 border border-indigo-500/20">
        <h4 className="text-indigo-300 font-bold mb-2">💡 Business Insight</h4>
        <p className="text-gray-300">
          شركة Coca-Cola اكتشفت أن مبيعاتها تنخفض في الشتاء. بدلاً من إطلاق تخفيضات عشوائية،
          قام محللو البيانات بتحليل سلوك المستهلك واقترحوا حملات تسويقية تربط المشروبات
          بالمناسبات الشتوية (عشاء عائلي، حفلات). النتيجة: زيادة المبيعات بنسبة 15% في الشتاء.
        </p>
      </div>

      <h2>✍️ تمرين سريع: فكر كمحلل</h2>
      <div className="glass p-6 rounded-2xl my-6 border border-purple-500/20">
        <p className="text-gray-300 mb-2"><strong>التحدي:</strong> مدير شركة اتصالات يريد تحليل سبب زيادة شكاوى العملاء.</p>
        <p className="text-sm text-gray-400">اكتب 5 أسئلة نقدية يجب طرحها قبل بدء التحليل:</p>
      </div>

      <div className="border-t border-white/10 pt-6 mt-8">
        <div className="glass p-6 rounded-2xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10">
          <h4 className="font-bold text-white mb-2">📚 ملخص الدرس</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>✅ التفكير النقدي هو الخطوة الأولى والأهم في أي تحليل</li>
            <li>✅ اطرح الأسئلة الصحيحة قبل البحث عن الإجابات</li>
            <li>✅ افهم السياق التجاري (Business Context) قبل التحليل التقني</li>
            <li>✅ لا تبدأ بكتابة الكود قبل فهم المشكلة بالكامل</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// Remaining lessons
// ============================================================================

const Lesson4BusinessContext: React.FC = () => {
  return (
    <div>
      <h1>فهم السياق التجاري</h1>
      <div className="glass p-6 rounded-2xl mb-8 border-r-4 border-indigo-500">
        <h3 className="text-indigo-300 font-bold mb-2">🎯 الهدف من هذا الدرس</h3>
        <p className="text-gray-300">فهم كيفية ربط تحليل البيانات بسياق الأعمال والأهداف الاستراتيجية للشركة.</p>
      </div>
      <p>المحلل الناجح لا يفهم الأرقام فقط — بل يفهم <strong className="text-indigo-300">العمل (Business)</strong> الذي يقف وراءها.</p>
      <p>السياق التجاري (Business Context) هو فهم: كيف تعمل الشركة؟ ما هي أهدافها؟ من هم عملاؤها؟ ما هي التحديات التي تواجهها؟</p>

      <h2>مثال واقعي: Uber</h2>
      <p>عندما حلل محللو Uber البيانات، لم يكتفوا بمعرفة عدد الرحلات. بل سألوا:</p>
      <ul>
        <li>في أي أوقات الذروة يزيد الطلب؟ (Peak Demand Times)</li>
        <li>ما هي المناطق التي يقل فيها العرض؟ (Supply Gaps)</li>
        <li>كيف يؤثر السعر على الطلب؟ (Price Elasticity)</li>
        <li>ما هو معدل انتظار العميل المقبول؟ (Acceptable Wait Time)</li>
      </ul>
      <p>هذه الأسئلة أدت إلى تطوير <strong className="text-indigo-300">Surge Pricing</strong> — التسعير الديناميكي الذي يوازن بين العرض والطلب.</p>

      <div className="glass p-6 rounded-2xl my-6 border border-indigo-500/20">
        <h4 className="text-indigo-300 font-bold mb-2">💡 البصيرة التحليلية</h4>
        <p className="text-gray-300">فهم السياق التجاري هو ما يفرق بين محلل بيانات (Data Analyst) ومحلل أعمال أول (Senior BI Analyst). الأول يعرض الأرقام، والثاني يربطها بقرارات استراتيجية.</p>
      </div>
    </div>
  );
};

// ============================================================================
// Remaining lessons simplified for other IDs
// ============================================================================

const Lesson5WhyCleanData: React.FC = () => (
  <div>
    <h1>لماذا ننظف البيانات؟</h1>
    <div className="glass p-6 rounded-2xl mb-8 border-r-4 border-indigo-500">
      <h3 className="text-indigo-300 font-bold mb-2">🎯 الهدف من هذا الدرس</h3>
      <p className="text-gray-300">فهم أهمية تنظيف البيانات وتأثيرها المباشر على جودة التحليل ونتائجه.</p>
    </div>
    <p>"Garbage In, Garbage Out" — إذا كانت بياناتك غير نظيفة، فنتائج تحليلك غير موثوقة.</p>
    <p>80% من وقت محلل البيانات يذهب إلى تنظيف البيانات (Data Cleaning) وليس التحليل نفسه.</p>

    <h2>أكثر مشاكل البيانات شيوعاً</h2>
    <div className="space-y-3 my-4">
      {[
        ['قيم مفقودة (Missing Values)', 'خلايا فارغة في قاعدة البيانات', 'تؤدي إلى تحيز في النتائج'],
        ['بيانات مكررة (Duplicates)', 'نفس العميل مسجل مرتين', 'تضخيم الأرقام'],
        ['قيم شاذة (Outliers)', 'قيم غير طبيعية (راتب 10 مليون)', 'تؤثر على المتوسط'],
        ['تنسيق غير موحد (Inconsistent Formatting)', 'تاريخ بصيغ مختلفة', 'صعوبة المقارنة'],
      ].map(([problem, example, impact]) => (
        <div key={problem} className="glass p-3 rounded-xl">
          <p className="text-sm font-medium text-white">{problem}</p>
          <div className="flex items-center gap-4 text-xs text-gray-400 mt-1">
            <span>مثال: {example}</span>
            <span className="text-red-400">التأثير: {impact}</span>
          </div>
        </div>
      ))}
    </div>

    <pre className="bg-gray-900 rounded-xl p-4 overflow-x-auto">
      <code className="text-sm text-green-400">{`# Check for missing values in pandas
import pandas as pd

df = pd.read_csv('sales.csv')
print("Missing values per column:")
print(df.isnull().sum())

# Check for duplicates
print("\\nNumber of duplicates:", df.duplicated().sum())`}</code>
    </pre>
  </div>
);

const Lesson6MissingValues: React.FC = () => (
  <div>
    <h1>التعامل مع القيم المفقودة</h1>
    <div className="glass p-6 rounded-2xl mb-8 border-r-4 border-indigo-500">
      <h3 className="text-indigo-300 font-bold mb-2">🎯 الهدف من هذا الدرس</h3>
      <p className="text-gray-300">تعلّم استراتيجيات التعامل مع القيم المفقودة (Missing Values) في مجموعات البيانات.</p>
    </div>
    <p>القيم المفقودة (NaN/Null) هي أحد أكثر التحديات شيوعاً في تحليل البيانات.</p>

    <h2>استراتيجيات التعامل مع القيم المفقودة</h2>
    <div className="space-y-4 my-4">
      <div className="glass p-4 rounded-xl">
        <h4 className="text-indigo-300 font-bold">1. الحذف (Deletion)</h4>
        <p className="text-sm text-gray-400">حذف الصفوف أو الأعمدة ذات القيم المفقودة. مناسب عندما تكون النسبة قليلة (&lt;5%).</p>
        <pre className="bg-gray-900/50 rounded-lg p-3 mt-2 text-xs text-green-400">df.dropna(inplace=True)  # Delete rows with any missing value</pre>
      </div>
      <div className="glass p-4 rounded-xl">
        <h4 className="text-indigo-300 font-bold">2. التعبئة (Imputation)</h4>
        <p className="text-sm text-gray-400">تعبئة القيم المفقودة بقيمة بديلة (متوسط، وسيط، منوال).</p>
        <pre className="bg-gray-900/50 rounded-lg p-3 mt-2 text-xs text-green-400">df['age'].fillna(df['age'].mean(), inplace=True)  # Fill with mean</pre>
      </div>
      <div className="glass p-4 rounded-xl">
        <h4 className="text-indigo-300 font-bold">3. التعبئة المتقدمة (Forward/Backward Fill)</h4>
        <p className="text-sm text-gray-400">تعبئة بالقيمة السابقة أو التالية. مناسب للبيانات الزمنية.</p>
        <pre className="bg-gray-900/50 rounded-lg p-3 mt-2 text-xs text-green-400">df['sales'].ffill(inplace=True)  # Forward fill</pre>
      </div>
    </div>

    <div className="glass p-6 rounded-2xl my-6 border border-indigo-500/20">
      <h4 className="text-indigo-300 font-bold mb-2">💡 Business Insight</h4>
      <p className="text-gray-300">اختيار طريقة التعامل مع القيم المفقودة يؤثر على نتائج التحليل. في تقرير مالي، تعبئة الإيرادات المفقودة بالمتوسط قد تخفي مشاكل حقيقية في الأداء.</p>
    </div>
  </div>
);

const Lesson7OutliersDuplicates: React.FC = () => (
  <div>
    <h1>التعامل مع التكرارات والقيم الشاذة</h1>
    <div className="glass p-6 rounded-2xl mb-8 border-r-4 border-indigo-500">
      <h3 className="text-indigo-300 font-bold mb-2">🎯 الهدف من هذا الدرس</h3>
      <p className="text-gray-300">اكتشاف ومعالجة التكرارات (Duplicates) والقيم الشاذة (Outliers) في البيانات.</p>
    </div>
    <p>التكرارات تؤدي إلى تحيز في الإحصائيات. القيم الشاذة تؤثر على المتوسط والانحراف المعياري.</p>

    <pre className="bg-gray-900 rounded-xl p-4 overflow-x-auto">
      <code className="text-sm text-green-400">{`import pandas as pd
import numpy as np

# Detect duplicates
df = pd.DataFrame({
    'id': [1, 2, 2, 3, 4],
    'value': [100, 200, 200, 300, 400]
})
print("Duplicates:")
print(df[df.duplicated()])

# Detect outliers using IQR method
Q1 = df['value'].quantile(0.25)
Q3 = df['value'].quantile(0.75)
IQR = Q3 - Q1

lower_bound = Q1 - 1.5 * IQR
upper_bound = Q3 + 1.5 * IQR

outliers = df[(df['value'] < lower_bound) | (df['value'] > upper_bound)]
print("\\nOutliers:", len(outliers))`}</code>
    </pre>
  </div>
);

const Lesson8SeriesDataframes: React.FC = () => (
  <div>
    <h1>Series و DataFrames</h1>
    <div className="glass p-6 rounded-2xl mb-8 border-r-4 border-indigo-500">
      <h3 className="text-indigo-300 font-bold mb-2">🎯 الهدف من هذا الدرس</h3>
      <p className="text-gray-300">فهم هيكل بيانات Series و DataFrame في مكتبة Pandas وكيفية التعامل معها.</p>
    </div>
    <p>Pandas هي المكتبة الأساسية لتحليل البيانات في Python. تعتمد على هيكلين رئيسيين:</p>

    <div className="grid md:grid-cols-2 gap-4 my-6">
      <div className="glass p-5 rounded-xl border border-blue-500/20">
        <h4 className="text-blue-300 font-bold mb-2">Series</h4>
        <p className="text-sm text-gray-400 mb-2">مصفوفة أحادية البعد (1D Array) تشبه القائمة أو العمود في Excel</p>
        <pre className="bg-gray-900/50 rounded-lg p-3 text-xs text-green-400">s = pd.Series([10, 20, 30, 40])</pre>
      </div>
      <div className="glass p-5 rounded-xl border border-purple-500/20">
        <h4 className="text-purple-300 font-bold mb-2">DataFrame</h4>
        <p className="text-sm text-gray-400 mb-2">جدول ثنائي الأبعاد (2D Table) يشبه ورقة Excel كاملة</p>
        <pre className="bg-gray-900/50 rounded-lg p-3 text-xs text-green-400">df = pd.DataFrame({&#39;A&#39;: [1,2,3], &#39;B&#39;: [4,5,6]})</pre>
      </div>
    </div>

    <pre className="bg-gray-900 rounded-xl p-4 overflow-x-auto">
      <code className="text-sm text-green-400">{`import pandas as pd

# Create Series
temperatures = pd.Series([22, 25, 28, 30, 27], 
                         index=['Mon', 'Tue', 'Wed', 'Thu', 'Fri'])
print("Week temperatures:")
print(temperatures)
print("\\nAverage:", temperatures.mean())

# Create DataFrame
sales_df = pd.DataFrame({
    'product': ['Phone', 'Laptop', 'Tablet'],
    'price': [800, 1500, 400],
    'quantity': [50, 20, 35]
})
print("\\nSales DataFrame:")
print(sales_df)
print("\\nShape:", sales_df.shape)  # (3, 3)`}</code>
    </pre>
  </div>
);

const Lesson9ReadingWriting: React.FC = () => (
  <div>
    <h1>قراءة وكتابة البيانات</h1>
    <div className="glass p-6 rounded-2xl mb-8 border-r-4 border-indigo-500">
      <h3 className="text-indigo-300 font-bold mb-2">🎯 الهدف من هذا الدرس</h3>
      <p className="text-gray-300">تعلّم قراءة وكتابة البيانات من وإلى ملفات مختلفة باستخدام Pandas.</p>
    </div>
    <p>كمحلل بيانات، ستتعامل مع ملفات مختلفة يومياً. Pandas يجعل هذه المهمة سهلة:</p>

    <pre className="bg-gray-900 rounded-xl p-4 overflow-x-auto">
      <code className="text-sm text-green-400">{`import pandas as pd

# Reading data from various sources
df_csv = pd.read_csv('sales.csv')           # CSV files
df_excel = pd.read_excel('report.xlsx')      # Excel files
df_json = pd.read_json('data.json')          # JSON files
df_sql = pd.read_sql('SELECT * FROM sales', connection)  # SQL databases

# Quick exploration
print("First 5 rows:")
print(df_csv.head())
print("\\nData info:")
df_csv.info()
print("\\nSummary statistics:")
print(df_csv.describe())

# Writing data
df_csv.to_csv('cleaned_sales.csv', index=False)
df_csv.to_excel('report.xlsx', index=False)`}</code>
    </pre>
  </div>
);

const Lesson10GroupByBasics: React.FC = () => (
  <div>
    <h1>أساسيات GroupBy</h1>
    <div className="glass p-6 rounded-2xl mb-8 border-r-4 border-indigo-500">
      <h3 className="text-indigo-300 font-bold mb-2">🎯 الهدف من هذا الدرس</h3>
      <p className="text-gray-300">فهم عملية التجميع (GroupBy) في Pandas وكيفية تحليل البيانات حسب الفئات.</p>
    </div>
    <p>GroupBy هي عملية <strong className="text-indigo-300">تقسيم البيانات إلى مجموعات</strong> ثم تطبيق دالة على كل مجموعة. يشبه PivotTables في Excel.</p>

    <pre className="bg-gray-900 rounded-xl p-4 overflow-x-auto">
      <code className="text-sm text-green-400">{`import pandas as pd

# Sales data
data = {
    'region': ['North', 'South', 'North', 'South', 'East'],
    'product': ['A', 'A', 'B', 'B', 'A'],
    'sales': [1000, 1500, 800, 2000, 1200]
}
df = pd.DataFrame(data)

# Group by region and sum sales
print(df.groupby('region')['sales'].sum())
# Output:
# East     1200
# North    1800
# South    3500

# Group by multiple columns
print(df.groupby(['region', 'product'])['sales'].sum())`}</code>
    </pre>
    <div className="glass p-6 rounded-2xl my-6 border border-indigo-500/20">
      <h4 className="text-indigo-300 font-bold mb-2">💡 Business Insight</h4>
      <p className="text-gray-300">دعنا نطبق هذا على Amazon: تجميع المبيعات حسب الفئة (Electronics vs Clothing) يكشف أي قطاع يحقق أعلى إيراد. هذا يوجه استراتيجية التسويق والتخزين.</p>
    </div>
  </div>
);

const Lesson11Aggregations: React.FC = () => (
  <div>
    <h1>التجميعات المتقدمة</h1>
    <div className="glass p-6 rounded-2xl mb-8 border-r-4 border-indigo-500">
      <h3 className="text-indigo-300 font-bold mb-2">🎯 الهدف من هذا الدرس</h3>
      <p className="text-gray-300">تطبيق عمليات تجميع متقدمة على البيانات المجمعة مثل aggregate() و transform().</p>
    </div>

    <pre className="bg-gray-900 rounded-xl p-4 overflow-x-auto">
      <code className="text-sm text-green-400">{`import pandas as pd
import numpy as np

df = pd.DataFrame({
    'category': ['A', 'A', 'B', 'B', 'A', 'B'],
    'sales': [100, 200, 300, 400, 150, 250],
    'profit': [30, 50, 80, 100, 40, 60]
})

# Multiple aggregations at once
result = df.groupby('category').agg({
    'sales': ['sum', 'mean', 'std'],
    'profit': ['sum', 'mean']
})
print(result)

# Using transform to add a column
df['sales_pct'] = df.groupby('category')['sales'].transform(
    lambda x: x / x.sum() * 100
)
print("\\nSales percentage within category:")
print(df)`}</code>
    </pre>
  </div>
);

const Lesson12VisPrinciples: React.FC = () => (
  <div>
    <h1>مبادئ التصور البياني</h1>
    <div className="glass p-6 rounded-2xl mb-8 border-r-4 border-indigo-500">
      <h3 className="text-indigo-300 font-bold mb-2">🎯 الهدف من هذا الدرس</h3>
      <p className="text-gray-300">فهم المبادئ الأساسية لتصور البيانات بشكل فعال باستخدام أفضل الممارسات في Data Visualization.</p>
    </div>
    <p>"الصورة تساوي ألف كلمة" — في تحليل البيانات، الرسم البياني الجيد يختصر ساعات من الشرح.</p>

    <h2>مبادئ Edward Tufte في التصور البياني</h2>
    <div className="space-y-3 my-4">
      <div className="glass p-3 rounded-xl flex items-start gap-3">
        <span className="text-indigo-400 font-bold text-lg">1</span>
        <div>
          <p className="text-sm font-medium text-white">Data-Ink Ratio</p>
          <p className="text-xs text-gray-400">أقصى قدر من المعلومات بأقل قدر من الحبر. لا تزين — بل أوصل المعلومة.</p>
        </div>
      </div>
      <div className="glass p-3 rounded-xl flex items-start gap-3">
        <span className="text-indigo-400 font-bold text-lg">2</span>
        <div>
          <p className="text-sm font-medium text-white">Lie Factor</p>
          <p className="text-xs text-gray-400">لا تشوه البيانات. حجم الرسم يجب أن يتناسب مع القيمة الفعلية.</p>
        </div>
      </div>
      <div className="glass p-3 rounded-xl flex items-start gap-3">
        <span className="text-indigo-400 font-bold text-lg">3</span>
        <div>
          <p className="text-sm font-medium text-white">Chart Junk</p>
          <p className="text-xs text-gray-400">تجنب الزخرفة غير الضرورية (تأثيرات 3D، ألوان زائدة).</p>
        </div>
      </div>
    </div>

    <h2>اختيار الرسم البياني المناسب</h2>
    <div className="grid grid-cols-2 gap-3 my-4 text-sm">
      <div className="glass p-3 rounded-xl">
        <p className="text-blue-300 font-bold">📊 Bar Chart</p>
        <p className="text-gray-400">مقارنة بين فئات</p>
      </div>
      <div className="glass p-3 rounded-xl">
        <p className="text-green-300 font-bold">📈 Line Chart</p>
        <p className="text-gray-400">اتجاهات زمنية</p>
      </div>
      <div className="glass p-3 rounded-xl">
        <p className="text-purple-300 font-bold">🥧 Pie Chart</p>
        <p className="text-gray-400">توزيع نسبة (استخدم بحذر)</p>
      </div>
      <div className="glass p-3 rounded-xl">
        <p className="text-yellow-300 font-bold">🔵 Scatter Plot</p>
        <p className="text-gray-400">علاقة بين متغيرين</p>
      </div>
    </div>
  </div>
);

const Lesson13MatplotlibSeaborn: React.FC = () => (
  <div>
    <h1>Matplotlib و Seaborn</h1>
    <div className="glass p-6 rounded-2xl mb-8 border-r-4 border-indigo-500">
      <h3 className="text-indigo-300 font-bold mb-2">🎯 الهدف من هذا الدرس</h3>
      <p className="text-gray-300">إنشاء رسوم بيانية احترافية باستخدام Matplotlib و Seaborn في Python.</p>
    </div>
    <p>Matplotlib هي المكتبة الأساسية. Seaborn هي مكتبة مبنية عليها لتسهيل إنشاء رسوم جميلة.</p>

    <pre className="bg-gray-900 rounded-xl p-4 overflow-x-auto">
      <code className="text-sm text-green-400">{`import matplotlib.pyplot as plt
import seaborn as sns
import pandas as pd
import numpy as np

# Sample data
data = pd.DataFrame({
    'sales': np.random.normal(1000, 200, 100),
    'profit': np.random.normal(200, 50, 100),
    'region': np.random.choice(['North', 'South', 'East'], 100)
})

# Matplotlib basic
plt.figure(figsize=(10, 6))
plt.plot(data['sales'].cumsum(), color='indigo', linewidth=2)
plt.title('Cumulative Sales Trend')
plt.xlabel('Days')
plt.ylabel('Total Sales ($)')
plt.grid(alpha=0.3)

# Seaborn - more beautiful
plt.figure(figsize=(10, 6))
sns.boxplot(data=data, x='region', y='sales')
plt.title('Sales Distribution by Region')`}</code>
    </pre>
  </div>
);

const Lesson14DashboardDesign: React.FC = () => (
  <div>
    <h1>مبادئ تصميم Dashboards</h1>
    <div className="glass p-6 rounded-2xl mb-8 border-r-4 border-indigo-500">
      <h3 className="text-indigo-300 font-bold mb-2">🎯 الهدف من هذا الدرس</h3>
      <p className="text-gray-300">فهم مبادئ تصميم لوحات البيانات (Dashboards) الفعالة التي توصل الرؤى بسرعة.</p>
    </div>
    <p>Dashboard هو <strong className="text-indigo-300">عرض مرئي لأهم المقاييس (KPIs)</strong> في شاشة واحدة.</p>

    <h2>مبادئ تصميم Dashboard ناجح</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
      <div className="glass p-4 rounded-xl">
        <h4 className="text-indigo-300 font-bold text-sm">🎯 وضوح الهدف</h4>
        <p className="text-xs text-gray-400">كل Dashboard يجب أن يجيب على سؤال واحد محدد</p>
      </div>
      <div className="glass p-4 rounded-xl">
        <h4 className="text-indigo-300 font-bold text-sm">📐 التسلسل الهرمي</h4>
        <p className="text-xs text-gray-400">الأهم في الأعلى (KPI Cards)، ثم التفاصيل</p>
      </div>
      <div className="glass p-4 rounded-xl">
        <h4 className="text-indigo-300 font-bold text-sm">🎨 التبسيط</h4>
        <p className="text-xs text-gray-400">أقل من 7 عناصر بصرية في الشاشة الواحدة</p>
      </div>
      <div className="glass p-4 rounded-xl">
        <h4 className="text-indigo-300 font-bold text-sm">🔄 التفاعلية</h4>
        <p className="text-xs text-gray-400">ممكن للمستخدم التعمق (Drill Down) في البيانات</p>
      </div>
    </div>

    <h2>هيكل Dashboard نموذجي</h2>
    <div className="glass p-6 rounded-2xl my-6">
      <div className="grid grid-cols-4 gap-2 mb-2">
        {['إجمالي المبيعات', 'متوسط قيمة الطلب', 'عدد العملاء', 'معدل التحويل'].map((kpi) => (
          <div key={kpi} className="bg-indigo-500/20 rounded-lg p-2 text-center">
            <p className="text-xs text-gray-400">{kpi}</p>
            <p className="text-sm font-bold text-white">$XX,XXX</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="bg-purple-500/10 rounded-lg p-4 text-center text-sm text-gray-400">📈 خط الاتجاه</div>
        <div className="bg-purple-500/10 rounded-lg p-4 text-center text-sm text-gray-400">📊 توزيع حسب المنطقة</div>
      </div>
    </div>
  </div>
);

const Lesson15PowerBITableau: React.FC = () => (
  <div>
    <h1>Power BI و Tableau</h1>
    <div className="glass p-6 rounded-2xl mb-8 border-r-4 border-indigo-500">
      <h3 className="text-indigo-300 font-bold mb-2">🎯 الهدف من هذا الدرس</h3>
      <p className="text-gray-300">تعلّم أساسيات استخدام Power BI و Tableau لإنشاء تقارير تفاعلية ولوحات بيانات.</p>
    </div>
    <p>Power BI و Tableau هما أشهر أدوات Business Intelligence في سوق العمل.</p>

    <div className="grid md:grid-cols-2 gap-6 my-6">
      <div className="glass p-5 rounded-xl border border-yellow-500/20">
        <h4 className="text-yellow-300 font-bold mb-2">📊 Power BI (Microsoft)</h4>
        <ul className="text-xs text-gray-400 space-y-1">
          <li>✓ تكامل ممتاز مع Excel و Azure</li>
          <li>✓ DAX Formulas للتحليل المتقدم</li>
          <li>✓ أفضل للشركات المتوسطة والكبيرة</li>
          <li>✓ Power Query لتنظيف البيانات</li>
        </ul>
      </div>
      <div className="glass p-5 rounded-xl border border-blue-500/20">
        <h4 className="text-blue-300 font-bold mb-2">📈 Tableau</h4>
        <ul className="text-xs text-gray-400 space-y-1">
          <li>✓ أمهر في التصور البياني (Visualization)</li>
          <li>✓ سحب وإفلات سهل (Drag & Drop)</li>
          <li>✓ أفضل للتحليل الاستكشافي</li>
          <li>✓ Tableau Prep لتنظيف البيانات</li>
        </ul>
      </div>
    </div>

    <div className="glass p-6 rounded-2xl my-6 border border-indigo-500/20">
      <h4 className="text-indigo-300 font-bold mb-2">💡 Business Insight</h4>
      <p className="text-gray-300">في سوق العمل المصري والعربي، Power BI هو الأكثر طلباً بسبب انتشار Microsoft ecosystem. لكن المحلل المحترف يتقن كلتيهما.</p>
    </div>
  </div>
);

const Lesson16NarrativeStructure: React.FC = () => (
  <div>
    <h1>هيكلة السرد القصصي</h1>
    <div className="glass p-6 rounded-2xl mb-8 border-r-4 border-indigo-500">
      <h3 className="text-indigo-300 font-bold mb-2">🎯 الهدف من هذا الدرس</h3>
      <p className="text-gray-300">فهم كيفية بناء سرد قصصي فعال باستخدام البيانات — من المقدمة إلى الخاتمة.</p>
    </div>
    <p>Storytelling with Data هو فن <strong className="text-indigo-300">تحويل الأرقام إلى قصة مقنعة</strong> تدفع للعمل (Call to Action).</p>

    <h2>هيكل القصة التحليلية (Analytical Story Structure)</h2>
    <div className="space-y-4 my-6">
      <div className="glass p-4 rounded-xl border-r-4 border-blue-500">
        <h4 className="text-blue-300 font-bold">1. البداية (Context)</h4>
        <p className="text-sm text-gray-400">حدد السياق: من نحن؟ ما المشكلة؟ لماذا هذا التحليل مهم الآن؟</p>
      </div>
      <div className="glass p-4 rounded-xl border-r-4 border-indigo-500">
        <h4 className="text-indigo-300 font-bold">2. الصراع (Conflict)</h4>
        <p className="text-sm text-gray-400">اعرض البيانات: هذا ما يحدث. هذا هو التحدي. هذه هي الفجوة.</p>
      </div>
      <div className="glass p-4 rounded-xl border-r-4 border-purple-500">
        <h4 className="text-purple-300 font-bold">3. الحل (Resolution)</h4>
        <p className="text-sm text-gray-400">قدم الرؤى والتوصيات. ماذا نفعل الآن بناءً على هذه البيانات؟</p>
      </div>
    </div>

    <h2>مثال: Airbnb</h2>
    <p>تقرير تحليلي لـ Airbnb عن تأثير جائحة COVID-19 على الحجوزات:</p>
    <ul>
      <li><strong>السياق:</strong> انخفاض مفاجئ في الحجوزات بنسبة 80%</li>
      <li><strong>البيانات:</strong> تحليل تأثير الجائحة حسب المنطقة، نوع الإقامة، المدة</li>
      <li><strong>الرؤية:</strong> زيادة الطلب على الإقامات الطويلة في المناطق الريفية</li>
      <li><strong>التوصية:</strong> إطلاق حملة "Work from Anywhere" تستهدف العاملين عن بعد</li>
    </ul>
    <p>النتيجة: عودة الحجوزات للارتفاع بفضل هذه الاستراتيجية المبنية على البيانات.</p>

    <div className="glass p-6 rounded-2xl my-6 border border-indigo-500/20">
      <h4 className="text-indigo-300 font-bold mb-2">📋 قالب التقرير القصصي</h4>
      <pre className="text-xs text-gray-400">
        {`[Context] → ما الوضع الحالي؟
[Conflict] → ما البيانات التي تكشف المشكلة؟
[Resolution] → ماذا نفعل بناءً على هذه الرؤى؟
[Call to Action] → ما الخطوة التالية بالضبط؟`}
      </pre>
    </div>
  </div>
);

const Lesson17VisualStorytelling: React.FC = () => (
  <div>
    <h1>سرد القصص بصرياً</h1>
    <div className="glass p-6 rounded-2xl mb-8 border-r-4 border-indigo-500">
      <h3 className="text-indigo-300 font-bold mb-2">🎯 الهدف من هذا الدرس</h3>
      <p className="text-gray-300">تطبيق تقنيات السرد البصري باستخدام البيانات والرسوم البيانية المتسلسلة.</p>
    </div>
    <p>السرد البصري (Visual Storytelling) يعني استخدام <strong className="text-indigo-300">سلسلة من التصورات</strong> لبناء قصة، بدلاً من رسم بياني واحد.</p>

    <h2>تقنيات السرد البصري</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
      <div className="glass p-4 rounded-xl text-center">
        <p className="text-2xl mb-1">🎬</p>
        <h4 className="text-indigo-300 font-bold text-sm">التسلسل الزمني (Animation)</h4>
        <p className="text-xs text-gray-400">أظهر تطور البيانات عبر الزمن</p>
      </div>
      <div className="glass p-4 rounded-xl text-center">
        <p className="text-2xl mb-1">🔍</p>
        <h4 className="text-indigo-300 font-bold text-sm">التعمق (Drill Down)</h4>
        <p className="text-xs text-gray-400">من الكلي → الجزئي بالتفاعل</p>
      </div>
      <div className="glass p-4 rounded-xl text-center">
        <p className="text-2xl mb-1">⚖️</p>
        <h4 className="text-indigo-300 font-bold text-sm">المقارنة (Comparison)</h4>
        <p className="text-xs text-gray-400">قبل/بعد أو بجانب المنافس</p>
      </div>
    </div>

    <h2>مثال: تقرير مبيعات Starbucks</h2>
    <p>بدلاً من رسم بياني واحد يظهر إجمالي المبيعات، يمكن بناء قصة بصرية:</p>
    <ol className="space-y-2">
      <li className="glass p-3 rounded-xl"><strong className="text-indigo-300">Phase 1:</strong> 📈 أظهر نمو المبيعات الكلي (لجذب الانتباه)</li>
      <li className="glass p-3 rounded-xl"><strong className="text-indigo-300">Phase 2:</strong> 🗺️ أظهر الفروقات حسب المنطقة (لإظهار المشكلة)</li>
      <li className="glass p-3 rounded-xl"><strong className="text-indigo-300">Phase 3:</strong> ☕ أظهر المنتجات الأكثر مبيعاً (للتعمق)</li>
      <li className="glass p-3 rounded-xl"><strong className="text-indigo-300">Phase 4:</strong> 💡 اعرض التوصيات (للحل)</li>
    </ol>

    <div className="glass p-6 rounded-2xl my-6 border border-indigo-500/20">
      <h4 className="text-indigo-300 font-bold mb-2">💡 البصيرة النهائية</h4>
      <p className="text-gray-300">
        أقوى العروض التقديمية التحليلية هي التي تجمع بين ثلاثة عناصر: البيانات الصحيحة (Data) + 
        السرد المقنع (Narrative) + التصور الجذاب (Visuals). اجمع بينهم وستصبح محللاً لا يُنسى.
      </p>
    </div>

    <div className="border-t border-white/10 pt-6 mt-8">
      <div className="glass p-6 rounded-2xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10">
        <h4 className="font-bold text-white mb-2">📚 ملخص كورس سرد القصص بالبيانات</h4>
        <ul className="space-y-2 text-sm text-gray-300">
          <li>✅ القصة التحليلية تتكون من: سياق → صراع → حل</li>
          <li>✅ السرد البصري يستخدم سلسلة تصورات لبناء القصة</li>
          <li>✅ كل تصور يجب أن يخدم هدفاً واحداً في القصة</li>
          <li>✅ اجعل البيانات تقود القصة، وليس العكس</li>
          <li>✅ اختِتم دائماً بـ Call to Action واضح</li>
        </ul>
      </div>
    </div>
  </div>
);

// Export for the lesson completeness counter
export const getLessonCount = () => Object.keys(lessonContent).length;
export const getLessonTitle = (id: string) => lessonContent[id]?.title;