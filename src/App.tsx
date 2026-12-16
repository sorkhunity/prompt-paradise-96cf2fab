import OrganizationServices from "./components/OrganizationServices";
import React, { useState } from 'react';
import { Sparkles, BookOpen, Layers, Award, Terminal, ArrowRight, CheckCircle2, User, Lock, ExternalLink, Menu, X, Shield, Star, Play, Compass, DollarSign, MessageSquare } from 'lucide-react';
import userPhoto_9f406baddaaf688271e016_1 from "./assets/user-image-53c18408949f406baddaaf688271e016-1";

export default function App() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [educationLevel, setEducationLevel] = useState('دانش‌آموز دبیرستان');
  const [user, setUser] = useState<{ name: string; email: string; role: string } | null>(null);

  const [activeTab, setActiveTab] = useState<'home' | 'lessons' | 'prompts' | 'gallery' | 'pricing' | 'admin'>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Prompt Generator state
  const [rawPrompt, setRawPrompt] = useState('');
  const [category, setCategory] = useState('آموزشی');
  const [optimizedResult, setOptimizedResult] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Lessons state
  const [lessons, setLessons] = useState([
    { id: 1, title: 'آشنایی با جادوی کلمات کلیدی (Prompting 101)', duration: '۳ دقیقه', level: 'مبتدی', completed: true },
    { id: 2, title: 'تکنیک زنجیره فکر (Chain of Thought)', duration: '۵ دقیقه', level: 'متوسط', completed: false },
    { id: 3, title: 'ساخت پرامپت تصاویر خیره‌کننده (Midjourney & DALL-E)', duration: '۴ دقیقه', level: 'پیشرفته', completed: false }
  ]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'owner@promptparadise.ir') {
      setUser({ name: 'مدیر کل Prompt Paradise', email, role: 'owner' });
    } else {
      setUser({ name: name || 'کاربر گرامی', email, role: 'member' });
    }
    setAuthModalOpen(false);
  };

  const handleGoogleLogin = () => {
    setUser({ name: 'کاربر گوگل', email: 'user@gmail.com', role: 'member' });
    setAuthModalOpen(false);
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rawPrompt.trim()) return;
    setIsGenerating(true);
    setTimeout(() => {
      setOptimizedResult(`[دستور بهینه‌شده برای هوش مصنوعی]\nموضوع: ${category}\nمتن اصلی: "${rawPrompt}"\n\nپیشنهاد سیستم: لطفاً با دقت، ساختاریافته و با لحن تخصصی گام‌به‌گام پاسخ دهید. از مثال‌های عینی و جدول در صورت نیاز استفاده کنید.`);
      setIsGenerating(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#F9E8C9] text-[#201658] font-sans selection:bg-[#98ABEE] selection:text-white" dir="rtl">
      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-[#98ABEE] text-[#201658] shadow-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <img src={userPhoto_9f406baddaaf688271e016_1} alt="Image" className="h-10 w-10 rounded-xl shadow-inner object-contain" />
            <div>
              <span className="text-lg font-black tracking-tight">Prompt Paradise</span>
              <span className="block text-[10px] text-white/80">بهشت پرامپت‌نویسی هوش مصنوعی</span>
            </div>
          </div>

          <nav className="hidden items-center gap-6 md:flex">
            <button onClick={() => setActiveTab('home')} className={`text-sm font-medium transition hover:text-[#201658]/80 ${activeTab === 'home' ? 'border-b-2 border-white pb-1 font-bold' : ''}`}>صفحه اصلی</button>
            <button onClick={() => setActiveTab('prompts')} className={`text-sm font-medium transition hover:text-[#201658]/80 ${activeTab === 'prompts' ? 'border-b-2 border-white pb-1 font-bold' : ''}`}>مخزن پرامپت‌ها</button>
            <button onClick={() => setActiveTab('lessons')} className={`text-sm font-medium transition hover:text-[#201658]/80 ${activeTab === 'lessons' ? 'border-b-2 border-white pb-1 font-bold' : ''}`}>آموزش‌ها و ترفندها</button>
            <button onClick={() => setActiveTab('gallery')} className={`text-sm font-medium transition hover:text-[#201658]/80 ${activeTab === 'gallery' ? 'border-b-2 border-white pb-1 font-bold' : ''}`}>گالری آثار</button>
            <button onClick={() => setActiveTab('pricing')} className={`text-sm font-medium transition hover:text-[#201658]/80 ${activeTab === 'pricing' ? 'border-b-2 border-white pb-1 font-bold' : ''}`}>تعرفه‌ها و اشتراک</button>
          </nav>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => setActiveTab('admin')} 
              className="flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              <Shield className="h-4 w-4" />
              <span>پنل مدیریت</span>
            </button>

            {user ? (
              <div className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 text-sm font-medium">
                <User className="h-4 w-4" />
                <span>{user.name}</span>
                {user.role === 'owner' && <span className="rounded bg-[#98ABEE] px-1.5 py-0.5 text-[10px] text-[#201658] font-bold">مدیر کل</span>}
              </div>
            ) : (
              <button 
                onClick={() => { setAuthTab('login'); setAuthModalOpen(true); }}
                className="rounded-lg bg-[#201658] px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-[#201658]"
              >
                ورود / ثبت‌نام
              </button>
            )}

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              aria-label="منو"
              className="rounded-lg p-2 text-white md:hidden hover:bg-white/10"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Brand Theme Bar / Info requested by user */}
        <div className="bg-[#1D24CA] text-[#F9E8C9] py-1.5 px-4 text-center text-xs font-semibold flex flex-wrap items-center justify-center gap-6 shadow-inner">
          <span className="flex items-center gap-1.5"><span className="inline-block w-3 h-3 rounded-full bg-[#201658] border border-[#98ABEE]"></span>سرمه‌ای تیره	#201658</span>
          <span className="flex items-center gap-1.5"><span className="inline-block w-3 h-3 rounded-full bg-[#1D24CA] border border-[#F9E8C9]"></span>آبی پررنگ	#1D24CA</span>
          <span className="flex items-center gap-1.5"><span className="inline-block w-3 h-3 rounded-full bg-[#98ABEE]"></span>آبی روشن	#98ABEE</span>
          <span className="flex items-center gap-1.5"><span className="inline-block w-3 h-3 rounded-full bg-[#F9E8C9]"></span>کرم روشن	#F9E8C9</span>
        </div>
        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[#98ABEE] px-4 py-4 md:hidden space-y-3">
            <button onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }} className="block w-full text-right text-sm font-medium py-1">صفحه اصلی</button>
            <button onClick={() => { setActiveTab('prompts'); setMobileMenuOpen(false); }} className="block w-full text-right text-sm font-medium py-1">مخزن پرامپت‌ها</button>
            <button onClick={() => { setActiveTab('lessons'); setMobileMenuOpen(false); }} className="block w-full text-right text-sm font-medium py-1">آموزش‌ها و ترفندها</button>
            <button onClick={() => { setActiveTab('gallery'); setMobileMenuOpen(false); }} className="block w-full text-right text-sm font-medium py-1">گالری آثار</button>
            <button onClick={() => { setActiveTab('pricing'); setMobileMenuOpen(false); }} className="block w-full text-right text-sm font-medium py-1">تعرفه‌ها و اشتراک</button>
            <button onClick={() => { setActiveTab('admin'); setMobileMenuOpen(false); }} className="block w-full text-right text-sm font-medium py-1">پنل مدیریت</button>
          </div>
        )}
</header>

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-12">
        {activeTab === 'home' && (
          <>
            {/* HERO SECTION */}
            <section className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#98ABEE]/10 px-3 py-1 text-xs font-semibold text-[#201658]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>جادوی پرامپت‌نویسی برای یادگیری و خلق اثر</span>
                </div>
                <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-[#201658] leading-tight">
                  با <span className="text-[#98ABEE]">Prompt Paradise</span> زبان هوش مصنوعی را به سادگی بیاموزید
                </h1>
                <p className="text-base text-neutral-600 leading-relaxed">
                  مجموعه‌ای بی‌نظیر از پرامپت‌های بهینه‌شده آموزشی، ترفندهای کاربردی هوش مصنوعی و گالری الهام‌بخش برای دانش‌آموزان، معلمان و هنرمندان عزیز.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <button 
                    onClick={() => setActiveTab('prompts')}
                    className="flex items-center gap-2 rounded-xl bg-[#201658] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#201658]"
                  >
                    <span>شروع پرامپت‌نویسی</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => setActiveTab('lessons')}
                    className="flex items-center gap-2 rounded-xl bg-white border border-neutral-300 px-6 py-3.5 text-sm font-bold text-[#201658] shadow-sm transition hover:bg-neutral-50"
                  >
                    <BookOpen className="h-4 w-4 text-[#98ABEE]" />
                    <span>مشاهده دوره‌های آموزشی</span>
                  </button>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-2xl shadow-xl bg-white border border-neutral-200">
                <img 
                  src="/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg" 
                  alt="آموزش و پرامپت‌نویسی" 
                  className="h-72 w-full object-cover sm:h-96"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#201658]/80 via-transparent to-transparent flex items-end p-6">
                  <div className="text-white space-y-1">
                    <span className="text-xs bg-[#98ABEE] px-2.5 py-1 rounded-full font-bold">محیط یادگیری تعاملی</span>
                    <h3 className="text-lg font-bold">تسلط بر هوش مصنوعی با مثال‌های واقعی</h3>
                  </div>
                </div>
              </div>
            </section>

            {/* INTERACTIVE PROMPT OPTIMIZER WIDGET */}
            <section className="rounded-2xl bg-white p-6 shadow-md border border-neutral-200 space-y-6">
              <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-[#98ABEE]/10 p-2.5 text-[#201658]">
                    <Terminal className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#201658]">بهینه‌ساز زنده پرامپت</h2>
                    <p className="text-xs text-neutral-500">متن ساده خود را وارد کنید تا به یک دستور حرفه‌ای برای ChatGPT یا Claude تبدیل شود.</p>
                  </div>
                </div>
                <span className="hidden sm:inline-block text-xs bg-[#F9E8C9] text-[#201658] font-bold px-3 py-1 rounded-full">نسخه هوشمند v2.5</span>
              </div>

              <form onSubmit={handleGenerate} className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div>
                    <label htmlFor="raw-prompt-input" className="block text-sm font-bold text-[#201658] mb-1">متن یا درخواست ساده شما:</label>
                    <textarea 
                      id="raw-prompt-input"
                      rows={4}
                      value={rawPrompt}
                      onChange={(e) => setRawPrompt(e.target.value)}
                      placeholder="مثلاً: یک انشای کوتاه درباره اهمیت کتابخوانی بنویس..."
                      className="w-full rounded-xl border border-neutral-300 p-3 text-sm focus:border-[#98ABEE] focus:outline-none focus:ring-1 focus:ring-[#98ABEE]"
                      required
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <label htmlFor="category-select" className="block text-sm font-bold text-[#201658] mb-1">دسته‌بندی موضوعی:</label>
                      <select 
                        id="category-select"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full rounded-xl border border-neutral-300 p-2.5 text-sm focus:border-[#98ABEE] focus:outline-none"
                      >
                        <option value="آموزشی">آموزشی و درسی</option>
                        <option value="برنامه‌نویسی">برنامه‌نویسی و کد</option>
                        <option value="هنری و تصویر">هنری و تصویرسازی</option>
                        <option value="خلاقیت و نویسندگی">نویسندگی خلاق</option>
                      </select>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    disabled={isGenerating}
                    className="w-full rounded-xl bg-[#201658] py-3 text-sm font-bold text-white transition hover:bg-[#201658] disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isGenerating ? (
                      <>
                        <Sparkles className="h-4 w-4 animate-spin" />
                        <span>در حال ساخت دستور حرفه‌ای…</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        <span>بهینه‌سازی فوری پرامپت</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-col justify-between rounded-xl bg-neutral-50 p-4 border border-neutral-200">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-neutral-600">نتیجه پرامپت استاندارد:</span>
                      {optimizedResult && (
                        <button 
                          type="button" 
                          onClick={() => navigator.clipboard.writeText(optimizedResult)}
                          className="text-xs text-[#98ABEE] font-semibold hover:underline"
                        >
                          کپی متن
                        </button>
                      )}
                    </div>
                    <div className="rounded-lg bg-white p-3 text-sm text-[#201658] border border-neutral-200 min-h-[140px] whitespace-pre-line font-mono">
                      {optimizedResult || 'دستور خروجی شما پس از کلیک روی دکمه بهینه‌سازی اینجا نمایش داده می‌شود...'}
                    </div>
                  </div>
                  <p className="text-[11px] text-neutral-400 mt-3 text-center">
                    💡 نکته: پرامپت‌های ساختاریافته دقت پاسخ هوش مصنوعی را تا ۷۰٪ افزایش می‌دهند.
                  </p>
                </div>
              </form>
            </section>
          </>
        )}

        {activeTab === 'prompts' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-[#201658]">مخزن پرامپت‌های تخصصی</h2>
                <p className="text-sm text-neutral-600">صدها پرامپت آزمایش‌شده برای یادگیری، برنامه‌نویسی و طراحی.</p>
              </div>
              <div className="flex items-center gap-2">
                <input 
                  type="text" 
                  placeholder="جستجو در پرامپت‌ها..." 
                  className="rounded-xl border border-neutral-300 px-4 py-2 text-sm focus:outline-none focus:border-[#98ABEE]"
                />
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                { title: 'خلاصه ساز هوشمند کتاب و مقالات', category: 'آموزشی', likes: 124, text: 'لطفاً این متن طولانی را بخوان و نکات کلیدی را به زبان ساده خلاصه کن.' },
                { title: 'تولید کدهای پایتون با کامنت فارسی', category: 'برنامه‌نویسی', likes: 98, text: 'کد پایتون برای تحلیل آماری با کتابخانه Pandas بنویس و خط به خط کامنت فارسی بگذار.' },
                { title: 'استوری‌برد انیمیشن جیبیلی', category: 'هنری', likes: 215, text: 'سناریوی تصویری انیمه با نورپردازی سینمایی و رنگ‌های گرم...' },
                { title: 'تحلیل مسائل فیزیک دبیرستان گام‌به‌گام', category: 'آموزشی', likes: 76, text: 'مسئله فیزیک را به همراه فرمول‌بندی و استدلال منطقی حل کن.' }
              ].map((p, i) => (
                <div key={i} className="rounded-2xl bg-white p-6 shadow-sm border border-neutral-200 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="rounded-full bg-[#98ABEE]/10 px-3 py-1 text-xs font-bold text-[#201658]">{p.category}</span>
                    <h3 className="text-lg font-bold text-[#201658]">{p.title}</h3>
                    <p className="text-sm text-neutral-600 line-clamp-2">{p.text}</p>
                  </div>
                  <div className="flex items-center justify-between border-t border-neutral-100 pt-4">
                    <span className="text-xs text-neutral-500 flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 text-[#98ABEE] fill-[#98ABEE]" />
                      {p.likes} پسند
                    </span>
                    <button 
                      onClick={() => alert('پرامپت با موفقیت کپی شد!')}
                      className="rounded-lg bg-[#201658] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#201658]"
                    >
                      کپی دستور
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'lessons' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-black text-[#201658]">دوره‌ها و ترفندهای پرامپت‌نویسی</h2>
              <p className="text-sm text-neutral-600">ویدیوهای آموزشی کوتاه برای تسلط بر تکنیک‌های پیشرفته.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {lessons.map((l) => (
                <div key={l.id} className="rounded-2xl bg-white p-6 shadow-sm border border-neutral-200 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="rounded bg-neutral-100 px-2.5 py-1 text-xs font-bold text-neutral-700">{l.level}</span>
                      <span className="text-xs text-neutral-500">{l.duration}</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#201658]">{l.title}</h3>
                    <div className="aspect-video w-full rounded-xl bg-[#201658] flex items-center justify-center relative overflow-hidden group cursor-pointer">
                      <img 
                        src="/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg" 
                        alt="آموزش" 
                        className="h-full w-full object-cover opacity-60 group-hover:scale-105 transition duration-300"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="rounded-full bg-[#98ABEE] p-3 text-[#201658] shadow-lg">
                          <Play className="h-6 w-6 fill-white" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => {
                      setLessons(lessons.map(x => x.id === l.id ? { ...x, completed: !x.completed } : x));
                    }}
                    className={`w-full rounded-xl py-2.5 text-sm font-bold transition flex items-center justify-center gap-2 ${l.completed ? 'bg-[#F9E8C9] text-[#201658]' : 'bg-[#98ABEE] text-[#201658] hover:bg-[#98ABEE]'}`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{l.completed ? 'تکمیل شده (تغییر وضعیت)' : 'علامت‌گذاری به عنوان تکمیل'}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'gallery' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-black text-[#201658]">گالری الهام‌بخش آثار هوش مصنوعی</h2>
              <p className="text-sm text-neutral-600">تصاویر خارق‌العاده خلق شده با پرامپت‌های دقیق در Prompt Paradise.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {[
                { title: 'شهر آینده در میان ابرها', prompt: 'Cyberpunk floating city in the clouds, neon lights...', img: '/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg' },
                { title: 'آزمایشگاه جادویی دانش‌آموز مخترع', prompt: 'A curious student in a glowing sci-fi laboratory...', img: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg' },
                { title: 'استودیوی گیمینگ و پرامپت‌نویسی', prompt: 'Futuristic gaming setup with multiple monitors...', img: '/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg' }
              ].map((item, i) => (
                <div key={i} className="group overflow-hidden rounded-2xl bg-white shadow-sm border border-neutral-200">
                  <div className="relative aspect-video overflow-hidden">
                    <img src={item.img} alt={item.title} className="h-full w-full object-cover group-hover:scale-105 transition duration-300" />
                  </div>
                  <div className="p-4 space-y-2">
                    <h3 className="font-bold text-[#201658]">{item.title}</h3>
                    <p className="text-xs text-neutral-500 font-mono bg-neutral-50 p-2 rounded border border-neutral-100">{item.prompt}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'pricing' && (
          <div className="space-y-8 max-w-5xl mx-auto">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-black text-[#201658]">تعرفه‌ها و اشتراک‌های Prompt Paradise</h2>
              <p className="text-sm text-neutral-600">مناسب برای دانش‌آموزان، پژوهشگران و علاقه‌مندان به هوش مصنوعی.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl bg-white p-6 shadow-sm border border-neutral-200 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-bold text-neutral-700">پایه</span>
                  <h3 className="text-xl font-bold">رایگان</h3>
                  <p className="text-2xl font-black">۰ <span className="text-xs font-normal text-neutral-500">تومان</span></p>
                  <ul className="space-y-2.5 text-sm text-neutral-600">
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#98ABEE]" /> دسترسی به ۵۰ پرامپت عمومی</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#98ABEE]" /> دوره‌های مقدماتی</li>
                  </ul>
                </div>
                <button onClick={() => { setAuthTab('register'); setAuthModalOpen(true); }} className="w-full rounded-xl bg-neutral-100 py-3 text-sm font-bold text-[#201658] hover:bg-neutral-200">شروع رایگان</button>
              </div>

              <div className="relative rounded-2xl bg-[#201658] text-white p-6 shadow-xl border-2 border-[#98ABEE] flex flex-col justify-between space-y-6">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#98ABEE] px-3 py-1 text-[11px] font-bold">پیشنهاد ویژه</div>
                <div className="space-y-4">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white">دانش‌آموزی / دانشجویی</span>
                  <h3 className="text-xl font-bold">پلن پیشرفته</h3>
                  <p className="text-2xl font-black">۹۹,۰۰۰ <span className="text-xs font-normal text-white/80">تومان / ماهانه</span></p>
                  <ul className="space-y-2.5 text-sm text-white/80">
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#98ABEE]" /> دسترسی کامل به مخزن پرامپت</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#98ABEE]" /> دوره‌های ویدیویی کامل</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#98ABEE]" /> بهینه‌ساز نامحدود پرامپت</li>
                  </ul>
                </div>
                <button onClick={() => { setAuthTab('register'); setAuthModalOpen(true); }} className="w-full rounded-xl bg-[#98ABEE] py-3 text-sm font-bold text-[#201658] hover:bg-[#98ABEE]">خرید اشتراک پیشرفته</button>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-sm border border-neutral-200 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="rounded-full bg-[#F9E8C9] px-3 py-1 text-xs font-bold text-[#201658]">ویژه</span>
                  <h3 className="text-xl font-bold">VIP سالانه</h3>
                  <p className="text-2xl font-black">۷۹0,000 <span className="text-xs font-normal text-neutral-500">تومان / سالانه</span></p>
                  <ul className="space-y-2.5 text-sm text-neutral-600">
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#98ABEE]" /> تمام امکانات پلن پیشرفته</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#98ABEE]" /> پشتیبانی اختصاصی هوش مصنوعی</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#98ABEE]" /> وبینارهای ماهانه</li>
                  </ul>
                </div>
                <button onClick={() => { setAuthTab('register'); setAuthModalOpen(true); }} className="w-full rounded-xl bg-[#201658] py-3 text-sm font-bold text-white hover:bg-[#201658]">خرید اشتراک VIP</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'admin' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
              <div>
                <h2 className="text-2xl font-black text-[#201658]">پنل مدیریت سیستم Prompt Paradise</h2>
                <p className="text-sm text-neutral-600">مدیریت کاربران، محتوا و درخواست‌های اشتراک.</p>
              </div>
              <span className="rounded-lg bg-[#98ABEE] px-3 py-1 text-xs font-bold text-[#201658]">دسترسی مدیر</span>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl bg-white p-6 shadow-sm border border-neutral-200 space-y-2">
                <span className="text-xs text-neutral-500 font-bold">کل کاربران</span>
                <p className="text-3xl font-black text-[#201658]">۱,۲۸۴</p>
                <span className="text-xs text-[#98ABEE] font-semibold">+۱۲٪ نسبت به هفته قبل</span>
              </div>
              <div className="rounded-2xl bg-white p-6 shadow-sm border border-neutral-200 space-y-2">
                <span className="text-xs text-neutral-500 font-bold">پرامپت‌های ثبت‌شده</span>
                <p className="text-3xl font-black text-[#201658]">۳۴۲</p>
                <span className="text-xs text-[#98ABEE] font-semibold">فعال در مخزن</span>
              </div>
              <div className="rounded-2xl bg-white p-6 shadow-sm border border-neutral-200 space-y-2">
                <span className="text-xs text-neutral-500 font-bold">درآمد ماهانه</span>
                <p className="text-3xl font-black text-[#201658]">۱۲.۴ م</p>
                <span className="text-xs text-[#98ABEE] font-semibold">تومان</span>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm border border-neutral-200 space-y-4">
              <h3 className="text-lg font-bold text-[#201658]">آخرین کاربران ثبت‌نام کرده</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-right text-sm">
                  <thead className="bg-neutral-50 text-neutral-500 border-b border-neutral-200">
                    <tr>
                      <th className="p-3">نام کاربر</th>
                      <th className="p-3">ایمیل</th>
                      <th className="p-3">نقش</th>
                      <th className="p-3">وضعیت</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    <tr>
                      <td className="p-3 font-medium">مدیر کل Prompt Paradise</td>
                      <td className="p-3 text-neutral-500">owner@promptparadise.ir</td>
                      <td className="p-3"><span className="rounded bg-[#F9E8C9] text-[#201658] px-2 py-0.5 text-xs font-bold">مدیر</span></td>
                      <td className="p-3"><span className="rounded bg-[#F9E8C9] text-[#201658] px-2 py-0.5 text-xs font-bold">فعال</span></td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium">سارا رضایی</td>
                      <td className="p-3 text-neutral-500">sara@gmail.com</td>
                      <td className="p-3"><span className="rounded bg-neutral-100 text-[#201658] px-2 py-0.5 text-xs font-bold">عضو</span></td>
                      <td className="p-3"><span className="rounded bg-[#F9E8C9] text-[#201658] px-2 py-0.5 text-xs font-bold">فعال</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="mt-16 bg-[#201658] text-white py-12 border-t border-[#201658]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#98ABEE]" />
              <span className="text-lg font-bold">Prompt Paradise</span>
            </div>
            <p className="text-sm text-neutral-400">بهترین مرجع آموزش پرامپت‌نویسی و هوش مصنوعی برای دانش‌آموزان و پژوهشگران فارسی‌زبان.</p>
          </div>
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-neutral-300">دسترسی سریع</h4>
            <div className="flex flex-col space-y-2 text-sm text-neutral-400">
              <button onClick={() => setActiveTab('prompts')} className="text-right hover:text-white">مخزن پرامپت‌ها</button>
              <button onClick={() => setActiveTab('lessons')} className="text-right hover:text-white">دوره‌های آموزشی</button>
              <button onClick={() => setActiveTab('pricing')} className="text-right hover:text-white">تعرفه‌ها و اشتراک</button>
            </div>
          </div>
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-neutral-300">پشتیبانی و تماس</h4>
            <p className="text-sm text-neutral-400">سوالی دارید؟ از طریق بخش پشتیبانی درون‌برنامه با ما در ارتباط باشید.</p>
            <div className="inline-block rounded-lg bg-[#98ABEE] px-4 py-2 text-xs font-bold text-[#201658]">ارسال تیکت پشتیبانی</div>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 mt-8 pt-6 border-t border-[#201658] text-center text-xs text-neutral-500">
          Prompt Paradise — تمام حقوق محفوظ است © ۱۴۰۳
        </div>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 px-4 pt-4">
          <OrganizationServices business={"Prompt Paradise"} />
        </div>
      </footer>

      {/* AUTH MODAL */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setAuthModalOpen(false)}>
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl space-y-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
              <h3 className="text-lg font-bold text-[#201658]">
                {authTab === 'login' ? 'ورود به حساب کاربری' : 'ثبت‌نام در Prompt Paradise'}
              </h3>
              <button onClick={() => setAuthModalOpen(false)} className="rounded-lg p-1 text-neutral-400 hover:bg-neutral-100">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex rounded-xl bg-neutral-100 p-1">
              <button 
                onClick={() => setAuthTab('login')}
                className={`flex-1 rounded-lg py-2 text-xs font-bold transition ${authTab === 'login' ? 'bg-white text-[#201658] shadow-sm' : 'text-neutral-500'}`}
              >
                ورود
              </button>
              <button 
                onClick={() => setAuthTab('register')}
                className={`flex-1 rounded-lg py-2 text-xs font-bold transition ${authTab === 'register' ? 'bg-white text-[#201658] shadow-sm' : 'text-neutral-500'}`}
              >
                ثبت‌نام
              </button>
            </div>

            <button 
              onClick={handleGoogleLogin}
              type="button"
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#98ABEE] bg-white py-3 text-sm font-medium text-[#201658] shadow-sm transition hover:bg-neutral-50"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24">
                <path fill="#F9E8C9" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
                <path fill="#98ABEE" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/>
                <path fill="#98ABEE" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/>
                <path fill="#F9E8C9" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
              </svg>
              <span>ورود با حساب گوگل</span>
            </button>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-neutral-200"></div>
              <span className="flex-shrink mx-4 text-xs text-neutral-400">یا</span>
              <div className="flex-grow border-t border-neutral-200"></div>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              {authTab === 'register' && (
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-neutral-700" htmlFor="reg-name">نام و نام خانوادگی</label>
                  <input 
                    id="reg-name"
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="مثلاً علی رضایی" 
                    className="w-full rounded-xl border border-neutral-300 p-2.5 text-sm focus:border-[#98ABEE] focus:outline-none"
                    required 
                  />
                </div>
              )}

              <div className="space-y-1">
                <label className="block text-xs font-bold text-neutral-700" htmlFor="auth-email">ایمیل</label>
                <input 
                  id="auth-email"
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com" 
                  className="w-full rounded-xl border border-neutral-300 p-2.5 text-sm focus:border-[#98ABEE] focus:outline-none"
                  required 
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-neutral-700" htmlFor="auth-pass">رمز عبور</label>
                <input 
                  id="auth-pass"
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="w-full rounded-xl border border-neutral-300 p-2.5 text-sm focus:border-[#98ABEE] focus:outline-none"
                  required 
                />
              </div>

              {authTab === 'register' && (
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-neutral-700" htmlFor="reg-edu">سطح تحصیلی / هدف یادگیری</label>
                  <select 
                    id="reg-edu"
                    value={educationLevel}
                    onChange={(e) => setEducationLevel(e.target.value)}
                    className="w-full rounded-xl border border-neutral-300 p-2.5 text-sm focus:border-[#98ABEE] focus:outline-none"
                  >
                    <option value="دانش‌آموز دبیرستان">دانش‌آموز دبیرستان</option>
                    <option value="دانشجو">دانشجو</option>
                    <option value="معلم و مدرس">معلم و مدرس</option>
                    <option value="علاقه‌مند آزاد">علاقه‌مند آزاد</option>
                  </select>
                </div>
              )}

              <button 
                type="submit"
                className="w-full rounded-xl bg-[#98ABEE] py-3 text-sm font-bold text-[#201658] shadow-sm transition hover:bg-[#98ABEE]"
              >
                {authTab === 'login' ? 'ورود به حساب' : 'تکمیل ثبت‌نام'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
