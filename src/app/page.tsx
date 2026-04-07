"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LayoutDashboard, Users, MessageSquare, Settings, Bell, 
  Stethoscope, Pill, UtensilsCrossed, Clock, CheckCircle, Download, Activity
} from "lucide-react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

type Industry = "clinic" | "pharmacy" | "restaurant";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<Industry>("clinic");

  const views = {
    clinic: {
      title: "بيانات العيادة",
      icon: Stethoscope,
      metrics: [
         { label: "الحجوزات المكتملة", value: "142", trend: "+12%", icon: CheckCircle },
         { label: "إجمالي المحادثات", value: "854", trend: "+5%", icon: MessageSquare },
         { label: "ساعات العمل الموفرة", value: "48 ساعة", trend: "+20%", icon: Clock },
      ],
      chartData: [
        { name: 'السبت', value: 20 },
        { name: 'الأحد', value: 35 },
        { name: 'الإثنين', value: 45 },
        { name: 'الثلاثاء', value: 30 },
        { name: 'الأربعاء', value: 55 },
        { name: 'الخميس', value: 40 },
        { name: 'الجمعة', value: 15 },
      ],
      tableHeaders: ["اسم المريض", "رقم الهاتف", "نوع الكشف", "الموعد"],
      tableData: [
        ["أحمد محمد", "010xxxxxx", "كشف أسنان", "اليوم 4:00 م"],
        ["سارة محمود", "011xxxxxx", "استشارة", "غداً 2:30 م"],
        ["عمر خالد", "012xxxxxx", "تنظيف أسنان", "الخميس 5:00 م"],
        ["مريم يوسف", "010xxxxxx", "متابعة", "السبت 1:00 م"],
      ]
    },
    pharmacy: {
      title: "بيانات الصيدلية",
      icon: Pill,
      metrics: [
         { label: "الطلبات المستلمة", value: "320", trend: "+24%", icon: CheckCircle },
         { label: "الاستفسارات الدوائية", value: "1,204", trend: "+15%", icon: MessageSquare },
         { label: "توفير وقت الرد", value: "85 ساعة", trend: "+30%", icon: Clock },
      ],
      chartData: [
        { name: 'السبت', value: 100 },
        { name: 'الأحد', value: 150 },
        { name: 'الإثنين', value: 120 },
        { name: 'الثلاثاء', value: 180 },
        { name: 'الأربعاء', value: 200 },
        { name: 'الخميس', value: 170 },
        { name: 'الجمعة', value: 250 },
      ],
      tableHeaders: ["اسم العميل", "رقم الهاتف", "الطلب / روشتة", "العنوان"],
      tableData: [
        ["طارق سعيد", "015xxxxxx", "قطرة جفاف العين", "التجمع الخامس"],
        ["نورا علي", "010xxxxxx", "فيتامين سي + مسكن", "المعادي"],
        ["محمد حسن", "011xxxxxx", "روشتة ملحقة (صورة)", "مدينة نصر"],
      ]
    },
    restaurant: {
      title: "بيانات المطعم",
      icon: UtensilsCrossed,
      metrics: [
         { label: "الطلبات (Delivery)", value: "540", trend: "+40%", icon: CheckCircle },
         { label: "حجوزات الطاولات", value: "75", trend: "+10%", icon: Users },
         { label: "إجمالي المحادثات", value: "2,100", trend: "+5%", icon: MessageSquare },
      ],
      chartData: [
        { name: 'السبت', value: 300 },
        { name: 'الأحد', value: 200 },
        { name: 'الإثنين', value: 150 },
        { name: 'الثلاثاء', value: 180 },
        { name: 'الأربعاء', value: 220 },
        { name: 'الخميس', value: 400 },
        { name: 'الجمعة', value: 550 },
      ],
      tableHeaders: ["العميل", "رقم الهاتف", "الطلب", "الاستلام"],
      tableData: [
        ["ياسين أحمد", "010xxxxxx", "2 بيتزا مارجريتا + كولا", "توصيل (الدقي)"],
        ["هدى مصطفى", "012xxxxxx", "حجز طاولة لـ 4 أشخاص", "صالة (اليوم 8م)"],
        ["كريم جمال", "011xxxxxx", "1 برجر ميكس + بطاطس", "توصيل (الزمالك)"],
        ["لينا محمود", "015xxxxxx", "حجز طاولة لـ 2", "صالة (الخميس 7م)"],
      ]
    }
  };

  const currentView = views[activeTab];

  const handleExportCSV = () => {
    const BOM = "\uFEFF";
    const headerRow = currentView.tableHeaders.join(",") + ",حالة الطلب";
    const dataRows = currentView.tableData.map(row => {
      const safeRow = row.map(val => `"${val}"`).join(",");
      return safeRow + ',"منجز ألياً"';
    }).join("\n");
    const csvContent = BOM + headerRow + "\n" + dataRows;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `intellibot_data_${activeTab}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-row-reverse h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-card hidden md:flex flex-col p-6 z-20">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-lg bg-foreground flex items-center justify-center text-background">
            <LayoutDashboard className="w-5 h-5" />
          </div>
          <h1 className="font-extrabold text-xl tracking-tight font-sans text-foreground">IntelliBot</h1>
        </div>

        <nav className="flex-1 space-y-2 mt-4">
          <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-3">الصناعات</p>
          {(Object.keys(views) as Industry[]).map((key) => {
            const Icon = views[key].icon;
            const isActive = activeTab === key;
            return (
              <button 
                key={key}
                onClick={() => setActiveTab(key)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-semibold ${
                  isActive ? 'bg-zinc-100 text-zinc-900 border border-zinc-200/60 shadow-sm' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{views[key].title}</span>
              </button>
            )
          })}
        </nav>

        <div className="mt-auto border-t border-border pt-6">
          <div className="flex items-center gap-3">
             <div className="w-9 h-9 rounded-full bg-muted border border-border flex items-center justify-center text-foreground text-xs font-bold">AG</div>
             <div>
               <p className="text-sm font-bold text-foreground">حساب الوكالة</p>
               <p className="text-xs text-muted-foreground">مدير النظام</p>
             </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-y-auto relative bg-[#fafafa]">
        {/* Header */}
        <header className="h-20 border-b border-border bg-card flex items-center justify-between px-8 sticky top-0 z-10">
           <div className="flex items-center gap-4">
             <h2 className="text-xl font-bold text-foreground">{currentView.title}</h2>
             <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-bold flex items-center gap-2">
               <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
               البوت يعمل بنجاح
             </span>
           </div>
           
           <div className="flex items-center gap-3">
             <button className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition">
               <Bell className="w-4 h-4" />
             </button>
             <button className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition">
               <Settings className="w-4 h-4" />
             </button>
           </div>
        </header>

        {/* Dashboard Body */}
        <div className="p-8">
           <AnimatePresence mode="wait">
             <motion.div
               key={activeTab}
               initial={{ opacity: 0, y: 5 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -5 }}
               transition={{ duration: 0.2 }}
               className="space-y-6 max-w-7xl mx-auto"
             >
                {/* Metric Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {currentView.metrics.map((metric, i) => (
                    <div key={i} className="card-glass p-5">
                       <div className="flex justify-between items-start mb-3">
                         <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-foreground">
                           <metric.icon className="w-5 h-5" />
                         </div>
                         <span className="text-primary bg-primary/5 border border-primary/10 px-2 py-0.5 rounded text-[11px] font-bold">
                           {metric.trend}
                         </span>
                       </div>
                       <p className="text-muted-foreground text-xs font-semibold mb-1">{metric.label}</p>
                       <h3 className="text-2xl font-black text-foreground tracking-tight">{metric.value}</h3>
                    </div>
                  ))}
                </div>

                {/* Main Setup: Chart & Side info */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="col-span-1 lg:col-span-2 card-glass p-6 h-[400px] flex flex-col">
                     <div className="flex items-center gap-2 mb-6">
                       <Activity className="w-5 h-5 text-muted-foreground" />
                       <h3 className="text-base font-bold text-foreground">معدل المحادثات والمبيعات</h3>
                     </div>
                     <div className="flex-1 w-full" dir="ltr">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={currentView.chartData}>
                            <defs>
                              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.15}/>
                                <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                            <XAxis 
                              dataKey="name" 
                              stroke="var(--muted-foreground)" 
                              fontSize={11}
                              tickLine={false}
                              axisLine={false}
                              dy={10}
                            />
                            <YAxis 
                              stroke="var(--muted-foreground)"
                              fontSize={11}
                              tickLine={false}
                              axisLine={false}
                              dx={-10}
                            />
                            <Tooltip 
                              contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                              itemStyle={{ color: 'var(--foreground)', fontWeight: 'bold' }}
                            />
                            <Area 
                              type="monotone" 
                              dataKey="value" 
                              stroke="currentColor" 
                              strokeWidth={3}
                              className="text-foreground"
                              fill="url(#colorValue)" 
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                     </div>
                  </div>

                  <div className="col-span-1 card-glass p-6">
                     <h3 className="text-base font-bold text-foreground mb-6 mt-1">جودة الأتمتة</h3>
                     <div className="space-y-6">
                        <div className="border-b border-border pb-5">
                           <p className="text-xs text-muted-foreground font-semibold mb-1">الطلبات المنجزة بالذكاء الاصطناعي بالكامل</p>
                           <p className="text-3xl font-black text-foreground">92%</p>
                        </div>
                        <div className="border-b border-border pb-5">
                           <p className="text-xs text-muted-foreground font-semibold mb-1">التحويل السريع للموظف البشري</p>
                           <p className="text-3xl font-black text-muted-foreground">8%</p>
                        </div>
                        <div>
                           <p className="text-xs text-muted-foreground font-semibold mb-1">متوسط زمن الاستجابة</p>
                           <p className="text-3xl font-black text-foreground">1.2 ثانية</p>
                        </div>
                     </div>
                  </div>
                </div>

                {/* Data Table */}
                <div className="card-glass overflow-hidden">
                   <div className="flex items-center justify-between p-5 border-b border-border bg-card">
                     <h3 className="text-base font-bold text-foreground">قاعدة بيانات المحادثات والأوامر</h3>
                     
                     <button 
                       onClick={handleExportCSV}
                       className="text-xs font-bold text-background bg-foreground hover:bg-zinc-800 transition-colors px-4 py-2 rounded-md shadow flex items-center gap-2"
                     >
                       <Download className="w-3.5 h-3.5" />
                       تصدير Excel
                     </button>
                   </div>
                   <div className="overflow-x-auto">
                     <table className="w-full text-right bg-card">
                       <thead className="bg-muted/50 border-b border-border">
                          <tr>
                            {currentView.tableHeaders.map((header, idx) => (
                              <th key={idx} className="p-4 text-xs font-bold text-muted-foreground">{header}</th>
                            ))}
                            <th className="p-4 text-xs font-bold text-muted-foreground w-[120px]">الإجراء</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-border">
                          {currentView.tableData.map((row, idx) => (
                            <tr key={idx} className="hover:bg-muted/30 transition-colors duration-150">
                              {row.map((cell, cidx) => (
                                <td key={cidx} className="p-4 text-sm font-medium text-foreground">{cell}</td>
                              ))}
                              <td className="p-4">
                                <span className="inline-flex items-center px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 text-[10px] font-bold">
                                  تم بنجاح
                                </span>
                              </td>
                            </tr>
                          ))}
                       </tbody>
                     </table>
                   </div>
                </div>

             </motion.div>
           </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
