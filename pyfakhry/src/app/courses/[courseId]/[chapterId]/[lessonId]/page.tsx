'use client';
import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/data-display';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/store/auth-store';
import { ArrowLeft, CheckCircle, Clock, FileText, Code2, Lightbulb } from 'lucide-react';

const lessonMeta: Record<string, { title: string; objective: string; duration: string }> = {
  '01-what-is-data-analysis': { title: 'ما هو تحليل البيانات؟', objective: 'فهم مفهوم تحليل البيانات وأهميته', duration: '30 دقيقة' },
  '02-data-types-sources': { title: 'أنواع البيانات ومصادرها', objective: 'التعرف على أنواع البيانات المختلفة', duration: '30 دقيقة' },
  '01-critical-thinking': { title: 'التفكير النقدي', objective: 'تطوير مهارات التفكير النقدي للتحليل', duration: '30 دقيقة' },
  '02-business-context': { title: 'فهم السياق التجاري', objective: 'ربط تحليل البيانات بسياق الأعمال', duration: '30 دقيقة' },
  '01-why-clean-data': { title: 'لماذا ننظف البيانات؟', objective: 'فهم أهمية تنظيف البيانات', duration: '30 دقيقة' },
  '02-handling-missing-values': { title: 'التعامل مع القيم المفقودة', objective: 'معالجة القيم المفقودة', duration: '30 د' },
  '03-outliers-duplicates': { title: 'التكرارات والقيم الشاذة', objective: 'اكتشاف ومعالجة التكرارات', duration: '30 د' },
  '01-series-dataframes': { title: 'Series و DataFrames', objective: 'فهم هيكل بيانات Pandas', duration: '45 د' },
  '02-reading-writing': { title: 'قراءة وكتابة البيانات', objective: 'قراءة وكتابة البيانات من ملفات', duration: '45 د' },
  '01-groupby-basics': { title: 'أساسيات GroupBy', objective: 'فهم التجميع في Pandas', duration: '30 د' },
  '02-aggregations': { title: 'التجميعات المتقدمة', objective: 'تطبيق عمليات تجميع متقدمة', duration: '30 د' },
  '01-visualization-principles': { title: 'مبادئ التصور البياني', objective: 'فهم أساسيات التصور الفعال', duration: '45 د' },
  '02-matplotlib-seaborn': { title: 'Matplotlib و Seaborn', objective: 'إنشاء رسوم بيانية احترافية', duration: '45 د' },
  '01-dashboard-design': { title: 'مبادئ تصميم Dashboards', objective: 'تصميم لوحات بيانات فعالة', duration: '45 د' },
  '02-power-bi-tableau': { title: 'Power BI و Tableau', objective: 'استخدام أدوات BI', duration: '45 د' },
  '01-narrative-structure': { title: 'هيكلة السرد القصصي', objective: 'بناء سرد قصصي بالبيانات', duration: '30 د' },
  '02-visual-storytelling': { title: 'سرد القصص بصرياً', objective: 'تطبيق السرد البصري', duration: '30 د' },
};

export default function LessonPage() {
  const params = useParams();
  const lessonId = params.lessonId as string;
  const courseId = params.courseId as string;
  const lesson = lessonMeta[lessonId];
  const { user } = useAuthStore();
  const [completed, setCompleted] = useState(false);

  if (!lesson) return (
    <div className="min-h-screen flex justify-center py-24"><GlassCard className="p-8 text-center"><h2 className="text-2xl font-bold text-white mb-4">الدرس غير موجود</h2><Link href={`/courses/${courseId}`}><Button>العودة</Button></Link></GlassCard></div>
  );

  const Content = getLessonContent(lessonId);
  return (
    <div className="particle-bg min-h-screen py-24">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mb-8">
          <Link href={`/courses/${courseId}`} className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white"><ArrowLeft className="w-4 h-4" />العودة للكورس</Link>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <GlassCard glow className="p-8 mb-8">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <Badge variant="gradient" className="mb-3"><FileText className="w-3 h-3" /> درس</Badge>
                <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">{lesson.title}</h1>
                <p className="text-gray-400">{lesson.objective}</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500 flex-shrink-0"><Clock className="w-4 h-4" />{lesson.duration}</div>
            </div>
            {completed ? (
              <div className="flex items-center gap-2 text-green-400"><CheckCircle className="w-5 h-5" /><span className="text-sm font-medium">تم الإكمال ✓</span></div>
            ) : (
              <Button onClick={() => setCompleted(true)} size="sm" leftIcon={<CheckCircle className="w-4 h-4" />}>وضع كمكتمل</Button>
            )}
          </GlassCard>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <GlassCard className="p-8 md:p-10">
            <div className="mdx-content"><Content /></div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}

// ============================================================================
// LESSON CONTENT COMPONENTS
// ============================================================================

function getLessonContent(id: string): React.FC {
  const map: Record<string, React.FC> = {
    '01-what-is-data-analysis': L1,
    '02-data-types-sources': L2,
    '01-critical-thinking': L3,
    '02-business-context': L4,
    '01-why-clean-data': L5,
    '02-handling-missing-values': L6,
    '03-outliers-duplicates': L7,
    '01-series-dataframes': L8,
    '02-reading-writing': L9,
    '01-groupby-basics': L10,
    '02-aggregations': L11,
    '01-visualization-principles': L12,
    '02-matplotlib-seaborn': L13,
    '01-dashboard-design': L14,
    '02-power-bi-tableau': L15,
    '01-narrative-structure': L16,
    '02-visual-storytelling': L17,
  };
  return map[id] || (() => <p>محتوى الدرس قيد التجهيز...</p>);
}

function Box({ children, title }: { children: React.ReactNode; title?: string }) {
  return <div className="glass p-6 rounded-2xl my-6 border border-indigo-500/20">
    {title && <h4 className="text-indigo-300 font-bold mb-3 flex items-center gap-2"><Lightbulb className="w-5 h-5" />{title}</h4>}
    <div className="text-gray-300">{children}</div>
  </div>;
}

function CodeBlock({ code }: { code: string }) {
  return <pre className="bg-gray-900 rounded-xl p-4 overflow-x-auto mb-6"><code className="text-sm text-green-400">{code}</code></pre>;
}

// L1: What is Data Analysis
const L1: React.FC = () => (
  <>
    <h1>ما هو تحليل البيانات؟</h1>
    <Box title="🎯 الهدف من هذا الدرس"><p>فهم مفهوم تحليل البيانات، أهميته في عالم الأعمال، والمراحل الأساسية لأي مشروع تحليلي.</p></Box>
    <h2>المقدمة: لماذا تحليل البيانات؟</h2>
    <p>في عالم اليوم، البيانات هي النفط الجديد (Data is the new oil). لكن النفط الخام لا قيمة له بدون تكرير. تحليل البيانات (Data Analysis) هو عملية <strong>فحص وتنظيف وتحويل ونمذجة البيانات</strong> بهدف اكتشاف معلومات مفيدة ودعم اتخاذ القرارات.</p>
    
    <Box title="المصطلحات الإنجليزية الأساسية">
      <div className="grid grid-cols-2 gap-2 text-sm">{[['Data Analysis','تحليل البيانات'],['Raw Data','بيانات خام'],['Insights','رؤى'],['EDA','تحليل استكشافي'],['KPI','مؤشر أداء رئيسي'],['Business Intelligence','ذكاء الأعمال']].map(([e,a]) => (
        <div key={e} className="flex gap-2 p-2 rounded-lg bg-white/5"><span className="text-indigo-300 font-mono">{e}</span><span className="text-gray-400">—</span><span>{a}</span></div>
      ))}</div>
    </Box>

    <h2>📊 مثال واقعي: Netflix</h2>
    <p>كيف توصي Netflix بالأفلام المناسبة لك؟ تجمع Netflix بيانات عن كل مستخدم: ماذا تشاهد، متى، كم من الوقت. هذه البيانات تمر بعملية تحليل معقدة تشمل جمع البيانات ← تنظيف ← تحليل ← توصيات مخصصة.</p>

    <CodeBlock code={`import pandas as pd
# تحليل مبيعات بسيط
data = {'product': ['Laptop','Phone','Tablet'], 'price': [1200,800,450], 'quantity': [10,25,15]}
df = pd.DataFrame(data)
df['total_sales'] = df['price'] * df['quantity']
print(df.groupby('product')['total_sales'].sum())
# Phone حققت أعلى مبيعات رغم أن سعر Laptop أعلى`} />

    <Box title="💡 البصيرة التحليلية"><p>المنتج الأغلى ليس دائماً الأكثر ربحية. التحليل يكشف أن Phone حققت أعلى مبيعات إجمالية ($42,500) بسبب الكميات الكبيرة المباعة.</p></Box>
    
    <Box title="✍️ تمرين سريع"><p>فكر في مشكلة يومية. كيف يمكن للبيانات أن تساعد في حلها؟ مثال: تتبع ساعات النوم واستهلاك الكافيين لتحسين جودة النوم.</p></Box>

    <div className="glass p-6 rounded-2xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 mt-8">
      <h4 className="font-bold text-white mb-2">📚 ملخص الدرس</h4>
      <ul className="space-y-1 text-sm text-gray-300">
        <li>✅ تحليل البيانات هو تحويل البيانات الخام إلى رؤى قابلة للتنفيذ</li>
        <li>✅ المراحل: جمع ← تنظيف ← تحليل ← تصور ← قرار</li>
        <li>✅ 80% من عمل المحلل تنظيف البيانات وليس التحليل</li>
        <li>✅ الهدف: دعم اتخاذ القرارات المبنية على البيانات</li>
      </ul>
    </div>
  </>
);

// L2: Data Types & Sources
const L2: React.FC = () => (
  <>
    <h1>أنواع البيانات ومصادرها</h1>
    <Box title="🎯 الهدف"><p>التعرف على أنواع البيانات ومصادر جمعها في عالم الأعمال.</p></Box>
    <div className="grid md:grid-cols-2 gap-4 my-6">
      {[
        {t:'🔢 رقمية (Numerical)',desc:'أرقام للعمليات الحسابية',c:'border-blue-500/20'},
        {t:'🏷️ فئوية (Categorical)',desc:'تصنيفات ومجموعات',c:'border-green-500/20'},
        {t:'📝 نصية (Text)',desc:'نصوص وكلمات تحتاج NLP',c:'border-purple-500/20'},
        {t:'⏰ زمنية (Time Series)',desc:'مرتبطة بالوقت',c:'border-yellow-500/20'},
      ].map(d => <div key={d.t} className={`glass p-4 rounded-xl ${d.c}`}><h4 className="text-white font-bold">{d.t}</h4><p className="text-sm text-gray-400">{d.desc}</p></div>)}
    </div>

    <CodeBlock code={`import pandas as pd
data = {
  'customer_id': [101,102,103], 'age_group': ['Youth','Adult','Senior'],
  'purchase_amount': [250.5, 189.0, 450.75], 'product_category': ['Electronics','Clothing','Books']
}
df = pd.DataFrame(data)
print(df.dtypes)
print(df['product_category'].unique())`} />

    <h2>مصادر البيانات</h2>
    {[['قواعد البيانات','SQL, PostgreSQL'],['ملفات','CSV, Excel, JSON'],['APIs','Google, Twitter APIs'],['Web Scraping','استخراج من المواقع']].map(([s,d]) => (
      <div key={s} className="flex gap-3 p-3 rounded-xl glass mb-2"><div className="w-2 h-2 rounded-full bg-indigo-400 mt-2" /><div><p className="text-sm font-medium text-white">{s}</p><p className="text-xs text-gray-400">{d}</p></div></div>
    ))}
  </>
);

// L3: Critical Thinking
const L3: React.FC = () => (
  <>
    <h1>التفكير النقدي في تحليل البيانات</h1>
    <Box title="🎯 الهدف"><p>تطوير مهارات التفكير النقدي لطرح الأسئلة الصحيحة قبل التحليل.</p></Box>
    <p>أكبر خطأ لمحلل مبتدئ: البدء بكتابة الكود قبل فهم المشكلة. التفكير النقدي يعني <strong>طرح الأسئلة الصحيحة قبل البحث عن الإجابات</strong>.</p>
    <Box title="🔑 الأسئلة الخمسة"><div className="space-y-2">{['لماذا نحتاج هذا التحليل؟','ما المشكلة التي نحلها؟','من الجمهور المستهدف؟','كيف نقيس النجاح؟','متى نحتاج النتائج؟'].map(q => (
      <div key={q} className="flex gap-2 p-2 rounded-lg bg-white/5"><span className="text-purple-300 font-bold">?</span><span>{q}</span></div>
    ))}</div></Box>
    <CodeBlock code={`# نهج خاطئ - بدأ الكود فوراً
import pandas as pd
df = pd.read_csv('sales.csv')
df.describe()

# نهج صحيح - أسئلة نقدية أولاً:
# 1. ما الفترة المقارنة؟ (YoY? QoQ?)
# 2. أي المنتجات في decline؟
# 3. أي المناطق متأثرة؟
# 4. هل هناك عوامل خارجية؟`} />
  </>
);

// L4: Business Context
const L4: React.FC = () => (
  <>
    <h1>فهم السياق التجاري</h1>
    <Box title="🎯 الهدف"><p>ربط تحليل البيانات بالأهداف الاستراتيجية للشركة.</p></Box>
    <p>المحلل الناجح لا يفهم الأرقام فقط — بل يفهم <strong>العمل</strong> الذي يقف وراءها.</p>
    <h2>مثال: Uber وتحليل البيانات</h2>
    <p>عندما حلل محللو Uber البيانات، سألوا: أوقات الذروة؟ مناطق نقص العرض؟ كيف يؤثر السعر على الطلب؟ هذه الأسئلة أدت إلى <strong>Surge Pricing</strong> — التسعير الديناميكي.</p>
    <Box title="💡 بصيرة"><p>فهم السياق التجاري يفرق بين محلل بيانات و Senior BI Analyst. الأول يعرض الأرقام، والثاني يربطها بقرارات استراتيجية.</p></Box>
  </>
);

// L5: Data Cleaning
const L5: React.FC = () => (
  <>
    <h1>لماذا ننظف البيانات؟</h1>
    <Box title="🎯 الهدف"><p>فهم أهمية تنظيف البيانات وتأثيره على جودة التحليل.</p></Box>
    <p>"Garbage In, Garbage Out" — إذا كانت بياناتك غير نظيفة، نتائج تحليلك غير موثوقة. 80% من وقت المحلل يذهب لتنظيف البيانات.</p>
    <h2>أكثر المشاكل شيوعاً</h2>
    {[['قيم مفقودة','تؤدي لتحيز في النتائج'],['بيانات مكررة','تضخيم الأرقام'],['قيم شاذة','تؤثر على المتوسط'],['تنسيق غير موحد','صعوبة المقارنة']].map(([p,i]) => (
      <div key={p} className="glass p-3 rounded-xl mb-2"><p className="text-sm font-medium text-white">{p}</p><p className="text-xs text-gray-400">{i}</p></div>
    ))}
    <CodeBlock code={`import pandas as pd
df = pd.read_csv('sales.csv')
print("Missing values:\\n", df.isnull().sum())
print("\\nDuplicates:", df.duplicated().sum())`} />
  </>
);

// L6: Missing Values
const L6: React.FC = () => (
  <>
    <h1>التعامل مع القيم المفقودة</h1>
    <Box title="🎯 الهدف"><p>تعلّم استراتيجيات التعامل مع القيم المفقودة (NaN/Null).</p></Box>
    <div className="space-y-4 my-4">
      <div className="glass p-4 rounded-xl"><h4 className="text-indigo-300 font-bold">1. الحذف (Deletion)</h4><p className="text-sm text-gray-400">حذف الصفوف ذات القيم المفقودة. مناسب لنسبة قليلة (&lt;5%).</p><CodeBlock code="df.dropna(inplace=True)" /></div>
      <div className="glass p-4 rounded-xl"><h4 className="text-indigo-300 font-bold">2. التعبئة (Imputation)</h4><p className="text-sm text-gray-400">تعبئة بقيمة بديلة (متوسط، وسيط).</p><CodeBlock code="df['age'].fillna(df['age'].mean(), inplace=True)" /></div>
      <div className="glass p-4 rounded-xl"><h4 className="text-indigo-300 font-bold">3. التعبئة المتقدمة</h4><p className="text-sm text-gray-400">تعبئة بالقيمة السابقة. مناسب للبيانات الزمنية.</p><CodeBlock code="df['sales'].ffill(inplace=True)  # Forward fill" /></div>
    </div>
  </>
);

// L7: Outliers & Duplicates
const L7: React.FC = () => (
  <>
    <h1>التكرارات والقيم الشاذة</h1>
    <Box title="🎯 الهدف"><p>اكتشاف ومعالجة التكرارات والقيم الشاذة.</p></Box>
    <CodeBlock code={`import pandas as pd
import numpy as np
df = pd.DataFrame({'id': [1,2,2,3,4], 'value': [100,200,200,300,400]})
print("Duplicates:\\n", df[df.duplicated()])

# اكتشاف Outliers باستخدام IQR
Q1, Q3 = df['value'].quantile([0.25, 0.75])
IQR = Q3 - Q1
lower, upper = Q1 - 1.5*IQR, Q3 + 1.5*IQR
outliers = df[(df['value'] < lower) | (df['value'] > upper)]
print("Outliers:", len(outliers))`} />
  </>
);

// L8: Series & DataFrames
const L8: React.FC = () => (
  <>
    <h1>Series و DataFrames</h1>
    <Box title="🎯 الهدف"><p>فهم هيكل بيانات Series و DataFrame في Pandas.</p></Box>
    <div className="grid md:grid-cols-2 gap-4 my-4">
      <div className="glass p-5 rounded-xl border border-blue-500/20"><h4 className="text-blue-300 font-bold mb-2">Series</h4><p className="text-sm text-gray-400">مصفوفة أحادية البعد (1D)</p><CodeBlock code="s = pd.Series([10, 20, 30, 40])" /></div>
      <div className="glass p-5 rounded-xl border border-purple-500/20"><h4 className="text-purple-300 font-bold mb-2">DataFrame</h4><p className="text-sm text-gray-400">جدول ثنائي الأبعاد (2D)</p><CodeBlock code="df = pd.DataFrame({'A':[1,2,3],'B':[4,5,6]})" /></div>
    </div>
    <CodeBlock code={`import pandas as pd
temps = pd.Series([22,25,28,30,27], index=['Mon','Tue','Wed','Thu','Fri'])
print("Average:", temps.mean())

sales = pd.DataFrame({'product':['Phone','Laptop'],'price':[800,1500],'quantity':[50,20]})
print(sales.shape)  # (2, 3)`} />
  </>
);

// L9: Reading & Writing
const L9: React.FC = () => (
  <>
    <h1>قراءة وكتابة البيانات</h1>
    <Box title="🎯 الهدف"><p>تعلّم قراءة وكتابة البيانات من ملفات مختلفة.</p></Box>
    <CodeBlock code={`import pandas as pd
df_csv = pd.read_csv('sales.csv')        # CSV
df_excel = pd.read_excel('report.xlsx')  # Excel
df_json = pd.read_json('data.json')      # JSON
df_sql = pd.read_sql('SELECT * FROM sales', connection)  # SQL

print(df_csv.head())
print(df_csv.info())
print(df_csv.describe())

df_csv.to_csv('cleaned_sales.csv', index=False)`} />
  </>
);

// L10: GroupBy Basics
const L10: React.FC = () => (
  <>
    <h1>أساسيات GroupBy</h1>
    <Box title="🎯 الهدف"><p>فهم التجميع في Pandas لتقسيم البيانات حسب الفئات.</p></Box>
    <CodeBlock code={`import pandas as pd
data = {'region': ['North','South','North','South','East'],
        'sales': [1000,1500,800,2000,1200]}
df = pd.DataFrame(data)

print(df.groupby('region')['sales'].sum())
# East: 1200, North: 1800, South: 3500`} />
    <Box title="💡 بصيرة"><p>على Amazon، تجميع المبيعات حسب الفئة يكشف أي قطاع يحقق أعلى إيراد، مما يوجه استراتيجية التسويق والتخزين.</p></Box>
  </>
);

// L11: Advanced Aggregations
const L11: React.FC = () => (
  <>
    <h1>التجميعات المتقدمة</h1>
    <Box title="🎯 الهدف"><p>تطبيق تجميعات متقدمة باستخدام agg() و transform().</p></Box>
    <CodeBlock code={`import pandas as pd, numpy as np
df = pd.DataFrame({'cat':['A','A','B','B'],'sales':[100,200,300,400],'profit':[30,50,80,100]})

# Multiple aggregations
result = df.groupby('cat').agg({'sales':['sum','mean','std'],'profit':'sum'})
print(result)

# Transform: add percentage within group
df['pct'] = df.groupby('cat')['sales'].transform(lambda x: x/x.sum()*100)`} />
  </>
);

// L12: Visualization Principles
const L12: React.FC = () => (
  <>
    <h1>مبادئ التصور البياني</h1>
    <Box title="🎯 الهدف"><p>فهم مبادئ Edward Tufte في تصور البيانات.</p></Box>
    <div className="space-y-3 my-4">
      <div className="glass p-3 rounded-xl"><span className="text-indigo-400 font-bold">1.</span><p className="text-sm font-medium text-white">Data-Ink Ratio</p><p className="text-xs text-gray-400">أقصى معلومات بأقل حبر</p></div>
      <div className="glass p-3 rounded-xl"><span className="text-indigo-400 font-bold">2.</span><p className="text-sm font-medium text-white">Lie Factor</p><p className="text-xs text-gray-400">لا تشوه البيانات</p></div>
      <div className="glass p-3 rounded-xl"><span className="text-indigo-400 font-bold">3.</span><p className="text-sm font-medium text-white">Chart Junk</p><p className="text-xs text-gray-400">تجنب الزخرفة غير الضرورية</p></div>
    </div>
  </>
);

// L13: Matplotlib & Seaborn
const L13: React.FC = () => (
  <>
    <h1>Matplotlib و Seaborn</h1>
    <Box title="🎯 الهدف"><p>إنشاء رسوم بيانية احترافية.</p></Box>
    <CodeBlock code={`import matplotlib.pyplot as plt
import seaborn as sns
import pandas as pd, numpy as np

data = pd.DataFrame({
  'sales': np.random.normal(1000, 200, 100),
  'region': np.random.choice(['North','South','East'], 100)
})

# Matplotlib
plt.figure(figsize=(10,6))
plt.plot(data['sales'].cumsum(), color='indigo')
plt.title('Cumulative Sales')

# Seaborn
plt.figure(figsize=(10,6))
sns.boxplot(data=data, x='region', y='sales')`} />
  </>
);

// L14: Dashboard Design
const L14: React.FC = () => (
  <>
    <h1>مبادئ تصميم Dashboards</h1>
    <Box title="🎯 الهدف"><p>تصميم لوحات بيانات فعالة توصل الرؤى بسرعة.</p></Box>
    <div className="grid md:grid-cols-2 gap-4 my-4">
      <div className="glass p-4 rounded-xl"><h4 className="text-indigo-300 font-bold text-sm">🎯 وضوح الهدف</h4><p className="text-xs text-gray-400">كل Dashboard يجيب على سؤال واحد</p></div>
      <div className="glass p-4 rounded-xl"><h4 className="text-indigo-300 font-bold text-sm">📐 التسلسل الهرمي</h4><p className="text-xs text-gray-400">الأهم في الأعلى (KPI Cards)</p></div>
      <div className="glass p-4 rounded-xl"><h4 className="text-indigo-300 font-bold text-sm">🎨 التبسيط</h4><p className="text-xs text-gray-400">أقل من 7 عناصر بصرية</p></div>
      <div className="glass p-4 rounded-xl"><h4 className="text-indigo-300 font-bold text-sm">🔄 التفاعلية</h4><p className="text-xs text-gray-400">Drill Down في البيانات</p></div>
    </div>
  </>
);

// L15: Power BI & Tableau
const L15: React.FC = () => (
  <>
    <h1>Power BI و Tableau</h1>
    <Box title="🎯 الهدف"><p>فهم أدوات Business Intelligence الرائدة.</p></Box>
    <div className="grid md:grid-cols-2 gap-4 my-4">
      <div className="glass p-5 rounded-xl border border-yellow-500/20"><h4 className="text-yellow-300 font-bold">📊 Power BI</h4><ul className="text-xs text-gray-400 space-y-1"><li>✓ تكامل مع Excel</li><li>✓ DAX Formulas</li><li>✓ الأكثر طلباً في السوق العربي</li></ul></div>
      <div className="glass p-5 rounded-xl border border-blue-500/20"><h4 className="text-blue-300 font-bold">📈 Tableau</h4><ul className="text-xs text-gray-400 space-y-1"><li>✓ تصور بياني متقدم</li><li>✓ سحب وإفلات</li><li>✓ تحليل استكشافي</li></ul></div>
    </div>
  </>
);

// L16: Narrative Structure
const L16: React.FC = () => (
  <>
    <h1>هيكلة السرد القصصي</h1>
    <Box title="🎯 الهدف"><p>بناء سرد قصصي فعال يحول الأرقام إلى قصة مقنعة.</p></Box>
    <div className="space-y-4 my-4">
      <div className="glass p-4 rounded-xl border-r-4 border-blue-500"><h4 className="text-blue-300 font-bold">1. البداية (Context)</h4><p className="text-sm text-gray-400">حدد السياق والمشكلة</p></div>
      <div className="glass p-4 rounded-xl border-r-4 border-indigo-500"><h4 className="text-indigo-300 font-bold">2. الصراع (Conflict)</h4><p className="text-sm text-gray-400">اعرض البيانات والتحدي</p></div>
      <div className="glass p-4 rounded-xl border-r-4 border-purple-500"><h4 className="text-purple-300 font-bold">3. الحل (Resolution)</h4><p className="text-sm text-gray-400">قدم الرؤى والتوصيات</p></div>
    </div>
    <h2>مثال: Airbnb في COVID-19</h2>
    <p>السياق: انخفاض حجوزات 80%. البيانات: تحليل التأثير حسب المنطقة. الرؤية: ارتفاع الطلب على الإقامات الطويلة في الريف. التوصية: إطلاق "Work from Anywhere".</p>
  </>
);

// L17: Visual Storytelling
const L17: React.FC = () => (
  <>
    <h1>سرد القصص بصرياً</h1>
    <Box title="🎯 الهدف"><p>تطبيق تقنيات السرد البصري بالبيانات.</p></Box>
    <div className="grid md:grid-cols-3 gap-4 my-4">
      <div className="glass p-4 rounded-xl text-center"><p className="text-2xl mb-1">🎬</p><h4 className="text-indigo-300 font-bold text-sm">التسلسل الزمني</h4><p className="text-xs text-gray-400">أظهر التطور عبر الزمن</p></div>
      <div className="glass p-4 rounded-xl text-center"><p className="text-2xl mb-1">🔍</p><h4 className="text-indigo-300 font-bold text-sm">التعمق (Drill Down)</h4><p className="text-xs text-gray-400">من الكلي للجزئي</p></div>
      <div className="glass p-4 rounded-xl text-center"><p className="text-2xl mb-1">⚖️</p><h4 className="text-indigo-300 font-bold text-sm">المقارنة</h4><p className="text-xs text-gray-400">قبل/بعد، بجانب المنافس</p></div>
    </div>
    <Box title="💡 البصيرة النهائية"><p>أقوى العروض التحليلية تجمع بين: البيانات الصحيحة (Data) + السرد المقنع (Narrative) + التصور الجذاب (Visuals).</p></Box>
    <div className="glass p-6 rounded-2xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 mt-8">
      <h4 className="font-bold text-white mb-2">📚 ملخص مسار سرد القصص</h4>
      <ul className="space-y-1 text-sm text-gray-300">
        <li>✅ القصة التحليلية: سياق ← صراع ← حل ← Call to Action</li>
        <li>✅ كل تصور يخدم هدفاً واحداً في القصة</li>
        <li>✅ اجعل البيانات تقود القصة، وليس العكس</li>
        <li>✅ اختِمع بـ Call to Action واضح</li>
      </ul>
    </div>
  </>
);
