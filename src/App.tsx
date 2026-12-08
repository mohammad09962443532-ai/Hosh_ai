import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUp, Check, ChevronDown, CircleHelp, KeyRound, Menu, MessageCircle, Plus, Send, Settings2, ShieldCheck, Sparkles, Trash2, X, Eye, EyeOff, LockKeyhole } from 'lucide-react';

type View = 'chat' | 'settings';
<<<<<<< HEAD
type ChatMessage = { role: 'user' | 'assistant'; content: string };
=======
>>>>>>> 39bd07b96b73034f90973ab032b00a3b090d9f36
const KEY_STORAGE = 'my_chat_openai_key';

function App() {
  const [view, setView] = useState<View>('chat');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [key, setKey] = useState(() => { try { return localStorage.getItem(KEY_STORAGE) || ''; } catch { return ''; } });
  const [keyInput, setKeyInput] = useState(() => { try { return localStorage.getItem(KEY_STORAGE) || ''; } catch { return ''; } });
  const [remember, setRemember] = useState(() => { try { return Boolean(localStorage.getItem(KEY_STORAGE)); } catch { return false; } });
  const [visible, setVisible] = useState(false);
  const [draft, setDraft] = useState('');
<<<<<<< HEAD
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [sending, setSending] = useState(false);
=======
>>>>>>> 39bd07b96b73034f90973ab032b00a3b090d9f36
  const [feedback, setFeedback] = useState('');
  const [keyFeedback, setKeyFeedback] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (view === 'chat') textareaRef.current?.focus();
  }, [view]);

  const openView = (next: View) => {
    setView(next);
    setSidebarOpen(false);
    setFeedback('');
    setKeyFeedback('');
    setConfirmDelete(false);
  };

  const saveKey = () => {
    const value = keyInput.trim();
    if (!value) {
      setKeyFeedback('کلید را وارد کنید تا بتوانید آن را نگه دارید.');
      return;
    }
    try {
      if (remember) localStorage.setItem(KEY_STORAGE, value);
      else localStorage.removeItem(KEY_STORAGE);
      setKey(value);
      setKeyInput(value);
      setKeyFeedback(remember ? 'کلید روی همین دستگاه ذخیره شد.' : 'کلید فقط تا زمانی که این صفحه باز است نگه داشته می‌شود.');
    } catch {
      setKeyFeedback('ذخیره روی دستگاه ممکن نشد. تنظیمات مرورگر را بررسی کنید.');
    }
  };

  const deleteKey = () => {
    try { localStorage.removeItem(KEY_STORAGE); } catch { /* storage may be unavailable */ }
    setKey('');
    setKeyInput('');
    setRemember(false);
    setVisible(false);
    setConfirmDelete(false);
    setKeyFeedback('کلید از این دستگاه پاک شد.');
  };

<<<<<<< HEAD
  const submitQuestion = async () => {
    const question = draft.trim();
    if (!question || sending) return;
    if (!key.trim()) {
      setFeedback('ابتدا از بخش تنظیمات، کلید معتبر OpenAI را وارد و ذخیره کنید.');
      return;
    }
    const nextMessages: ChatMessage[] = [...messages, { role: 'user', content: question }];
    setMessages(nextMessages);
    setDraft('');
    setFeedback('');
    setSending(true);
    try {
      const response = await fetch('https://api.openai.com/v1/responses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${key.trim()}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          input: nextMessages.map((m) => `${m.role === 'user' ? 'کاربر' : 'دستیار'}: ${m.content}`).join('\\n'),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        const detail = data?.error?.message || `خطای سرور (${response.status})`;
        throw new Error(detail);
      }
      const answer = data.output_text || (data.output || [])
        .flatMap((item: any) => item.content || [])
        .filter((part: any) => part.type === 'output_text')
        .map((part: any) => part.text)
        .join('\\n').trim();
      if (!answer) throw new Error('پاسخی از سرویس دریافت نشد. دوباره تلاش کنید.');
      setMessages((current) => [...current, { role: 'assistant', content: answer }]);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'اتصال به سرویس هوش مصنوعی برقرار نشد.';
      setFeedback(`ارسال ناموفق بود: ${message}`);
    } finally {
      setSending(false);
      textareaRef.current?.focus();
    }
=======
  const submitQuestion = () => {
    if (!draft.trim()) return;
    setFeedback('در حال حاضر دریافت پاسخ هوشمند در این برنامه فعال نیست؛ پرسش شما ارسال نشد.');
>>>>>>> 39bd07b96b73034f90973ab032b00a3b090d9f36
  };

  const newChat = () => {
    setDraft('');
<<<<<<< HEAD
    setMessages([]);
=======
>>>>>>> 39bd07b96b73034f90973ab032b00a3b090d9f36
    setFeedback('');
    openView('chat');
    window.setTimeout(() => textareaRef.current?.focus(), 0);
  };

  return (
    <div className="min-h-dvh bg-[#faf9f7] text-[#24252a]" dir="rtl">
      {sidebarOpen && <button data-testid="sidebar-backdrop" aria-label="بستن فهرست" onClick={() => setSidebarOpen(false)} className="fixed inset-0 z-30 bg-[#18191c]/40 md:hidden" />}
      <aside className={`fixed inset-y-0 right-0 z-40 flex w-[min(82vw,290px)] flex-col border-l border-[#e9e7e3] bg-[#f4f3f0] transition-transform duration-200 md:translate-x-0 ${sidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between px-5 pb-5 pt-[max(24px,env(safe-area-inset-top))]">
          <button data-testid="home-brand" onClick={() => openView('chat')} className="flex items-center gap-2 rounded-xl text-lg font-extrabold text-[#24252a] transition hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6755d8]">
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#6755d8] text-white"><Sparkles size={19} strokeWidth={2.2} /></span>
            هم‌پرسه
          </button>
          <button data-testid="close-sidebar" onClick={() => setSidebarOpen(false)} aria-label="بستن فهرست" className="rounded-lg p-2 text-[#77767d] hover:bg-[#e9e7e3] md:hidden"><X size={21} /></button>
        </div>
        <div className="px-3">
          <button data-testid="new-chat" onClick={newChat} className="flex min-h-12 w-full items-center gap-3 rounded-xl border border-[#e2dfda] bg-white px-4 text-sm font-semibold shadow-sm transition hover:border-[#c9c1f5] hover:bg-[#fdfcff] focus-visible:outline-2 focus-visible:outline-[#6755d8]">
            <Plus size={19} className="text-[#6755d8]" /> گفت‌وگوی تازه
          </button>
        </div>
        <div className="mt-8 flex-1 overflow-y-auto px-5">
          <p className="text-xs font-bold text-[#8c8990]">گفت‌وگوهای شما</p>
          <div data-testid="empty-history" className="mt-6 rounded-2xl border border-dashed border-[#dcd9d3] px-4 py-7 text-center text-[#8a888e]">
            <MessageCircle size={25} className="mx-auto mb-3 text-[#aaa6b2]" strokeWidth={1.5} />
            <p className="text-sm leading-7">هنوز گفت‌وگویی ندارید.</p>
          </div>
        </div>
        <div className="border-t border-[#e4e1dc] px-3 pb-[max(18px,env(safe-area-inset-bottom))] pt-3">
          <button data-testid="sidebar-settings" onClick={() => openView('settings')} className={`flex min-h-12 w-full items-center gap-3 rounded-xl px-4 text-sm font-medium transition hover:bg-[#e8e5e1] ${view === 'settings' ? 'bg-[#eae6fc] text-[#5d4ac9]' : 'text-[#4c4b51]'}`}><Settings2 size={19} /> تنظیمات</button>
          <p className="px-4 pt-3 text-xs text-[#99969b]">یک فضای ساده برای سؤال‌های خوب</p>
        </div>
      </aside>

      <div className="min-h-dvh md:mr-[290px]">
        <header className="sticky top-0 z-20 flex min-h-[68px] items-center justify-between border-b border-[#efedea] bg-[#faf9f7]/95 px-4 backdrop-blur-md sm:px-7" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
          <div className="flex min-w-0 items-center gap-2">
            <button data-testid="open-sidebar" onClick={() => setSidebarOpen(true)} aria-label="باز کردن فهرست" className="flex size-11 items-center justify-center rounded-xl text-[#45434a] hover:bg-[#eeeae6] md:hidden"><Menu size={23} /></button>
            {view === 'settings' && <button data-testid="back-to-chat" onClick={() => openView('chat')} aria-label="بازگشت به گفتگو" className="flex size-10 items-center justify-center rounded-xl text-[#66646c] hover:bg-[#eeeae6]"><ArrowLeft size={20} className="rotate-180" /></button>}
            <div className="min-w-0">
              <h1 className="truncate text-base font-bold sm:text-lg">{view === 'chat' ? 'هم‌پرسه' : 'تنظیمات'}</h1>
              {view === 'chat' && <p className="text-xs text-[#89878e]">دستیار پرسش‌وپاسخ شما</p>}
            </div>
            {view === 'chat' && <ChevronDown size={16} className="text-[#aaa6ad]" />}
          </div>
          <button data-testid="header-settings" onClick={() => openView(view === 'settings' ? 'chat' : 'settings')} aria-label={view === 'settings' ? 'بازگشت به گفتگو' : 'تنظیمات'} className="flex size-11 items-center justify-center rounded-xl text-[#706c78] transition hover:bg-[#eeeae6] focus-visible:outline-2 focus-visible:outline-[#6755d8]">
            {view === 'settings' ? <X size={21} /> : <Settings2 size={21} />}
          </button>
        </header>

        {view === 'chat' ? (
          <main data-testid="chat-page" className="mx-auto flex min-h-[calc(100dvh-68px)] w-full max-w-4xl flex-col px-4 sm:px-6">
<<<<<<< HEAD
            {messages.length > 0 ? (
              <div className="flex-1 space-y-5 overflow-y-auto py-6" aria-live="polite">
                {messages.map((message, index) => (
                  <div key={index} className={`flex ${message.role === 'user' ? 'justify-start' : 'justify-end'}`}>
                    <div className={`max-w-[92%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-8 sm:max-w-[82%] sm:text-base ${message.role === 'user' ? 'bg-[#eeeafd] text-[#30295a]' : 'border border-[#eae8e5] bg-white text-[#29272d] shadow-sm'}`}>
                      {message.content}
                    </div>
                  </div>
                ))}
                {sending && <div className="text-sm text-[#89878e]">در حال دریافت پاسخ...</div>}
              </div>
            ) : (
=======
>>>>>>> 39bd07b96b73034f90973ab032b00a3b090d9f36
            <div className="flex flex-1 flex-col items-center justify-center pb-8 pt-12 text-center sm:pt-16">
              <div className="mb-6 flex size-[74px] items-center justify-center rounded-[24px] bg-[#eeeafd] text-[#6755d8] shadow-[0_12px_35px_rgba(103,85,216,0.13)]"><Sparkles size={32} strokeWidth={1.8} /></div>
              <h2 className="text-2xl font-extrabold tracking-normal sm:text-3xl">چی توی ذهنته؟</h2>
              <p className="mt-3 max-w-md text-sm leading-8 text-[#77747c] sm:text-base">سؤال‌هات رو بنویس، ایده‌هات رو پرورش بده و برای گفت‌وگو آماده شو.</p>
              <div className="mt-9 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  ['برای نوشتن', 'برای یک متن دوستانه ایده بده'],
                  ['برای یادگیری', 'یک موضوع پیچیده را ساده توضیح بده'],
                  ['برای برنامه‌ریزی', 'برای کارهای امروز برنامه بچین'],
                  ['برای خلاقیت', 'چند ایدهٔ تازه پیشنهاد بده'],
                ].map(([title, prompt], i) => (
                  <button data-testid={`suggestion-${i}`} key={title} onClick={() => { setDraft(prompt); setFeedback(''); textareaRef.current?.focus(); }} className="min-h-[78px] rounded-2xl border border-[#eae8e5] bg-white px-4 py-3 text-right shadow-[0_2px_12px_rgba(20,20,30,0.025)] transition hover:-translate-y-0.5 hover:border-[#cfc8f5] hover:shadow-md focus-visible:outline-2 focus-visible:outline-[#6755d8]">
                    <span className="block text-sm font-bold text-[#39383e]">{title}</span>
                    <span className="mt-1 block text-sm text-[#908d95]">{prompt}</span>
                  </button>
                ))}
              </div>
            </div>
<<<<<<< HEAD
            )}
=======
>>>>>>> 39bd07b96b73034f90973ab032b00a3b090d9f36
            <div className="sticky bottom-0 bg-[#faf9f7] pb-[max(18px,env(safe-area-inset-bottom))] pt-4">
              {feedback && <div data-testid="chat-feedback" role="status" className="mb-3 rounded-xl border border-[#e5ddfa] bg-[#f4f0ff] px-4 py-3 text-sm leading-7 text-[#5843b5]">{feedback}</div>}
              <div className="rounded-[23px] border border-[#dedbe3] bg-white p-2 shadow-[0_8px_35px_rgba(31,25,49,0.065)] focus-within:border-[#aa9ceb]">
                <label htmlFor="question" className="sr-only">پرسش شما</label>
                <textarea ref={textareaRef} id="question" data-testid="question-input" value={draft} onChange={(e) => { setDraft(e.target.value); setFeedback(''); }} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submitQuestion(); } }} placeholder="پیامت رو اینجا بنویس..." rows={2} className="max-h-44 min-h-[68px] w-full resize-none bg-transparent px-3 pt-3 text-sm leading-7 text-[#29272d] outline-none placeholder:text-[#a19da5] sm:text-base" />
                <div className="flex items-center justify-between px-2 pb-1">
                  <span data-testid="key-indicator" className="flex min-w-0 items-center gap-1.5 text-xs text-[#8b8791]"><KeyRound size={14} className="shrink-0" />{key ? 'کلید شخصی وارد شده' : 'کلید شخصی وارد نشده'}</span>
<<<<<<< HEAD
                  <button data-testid="send-question" onClick={submitQuestion} disabled={!draft.trim() || sending} aria-label="ارسال پرسش" className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#6755d8] text-white transition hover:bg-[#5946cb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6755d8] disabled:cursor-not-allowed disabled:bg-[#d5d0e9]"><ArrowUp size={20} strokeWidth={2.5} /></button>
                </div>
              </div>
              <p className="mt-2 text-center text-xs leading-6 text-[#96929a]">اتصال مستقیم به OpenAI؛ استفاده از API ممکن است هزینه داشته باشد.</p>
=======
                  <button data-testid="send-question" onClick={submitQuestion} disabled={!draft.trim()} aria-label="ارسال پرسش" className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#6755d8] text-white transition hover:bg-[#5946cb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6755d8] disabled:cursor-not-allowed disabled:bg-[#d5d0e9]"><ArrowUp size={20} strokeWidth={2.5} /></button>
                </div>
              </div>
              <p className="mt-2 text-center text-xs leading-6 text-[#96929a]">دریافت پاسخ هوشمند با اشتراک حرفه‌ای فعال می‌شود.</p>
>>>>>>> 39bd07b96b73034f90973ab032b00a3b090d9f36
            </div>
          </main>
        ) : (
          <main data-testid="settings-page" className="mx-auto w-full max-w-3xl px-4 pb-24 pt-8 sm:px-6 sm:pt-12">
            <div className="mb-8">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#eeeafd] px-3 py-1 text-xs font-bold text-[#6755d8]"><Settings2 size={14} /> فضای شخصی شما</div>
              <h2 className="text-2xl font-extrabold sm:text-3xl">تنظیمات برنامه</h2>
              <p className="mt-2 text-sm leading-7 text-[#77747c]">کلید شخصی خودت و شیوهٔ نگهداری آن را مدیریت کن.</p>
            </div>
            <section className="overflow-hidden rounded-[24px] border border-[#e9e6e3] bg-white shadow-[0_8px_30px_rgba(35,30,50,0.035)]">
              <div className="flex items-start gap-4 border-b border-[#f0edeb] p-5 sm:p-7">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#eeeafd] text-[#6755d8]"><KeyRound size={23} /></span>
<<<<<<< HEAD
                <div><h3 className="text-lg font-bold">کلید شخصی OpenAI</h3><p className="mt-1 text-sm leading-7 text-[#85818a]">کلید برای اتصال مستقیم این برنامه به سرویس OpenAI استفاده می‌شود. آن را با دیگران به اشتراک نگذارید.</p></div>
=======
                <div><h3 className="text-lg font-bold">کلید شخصی OpenAI</h3><p className="mt-1 text-sm leading-7 text-[#85818a]">کلید هر نفر فقط روی دستگاه خودش نگه داشته می‌شود و برای دیگران نمایش داده نمی‌شود.</p></div>
>>>>>>> 39bd07b96b73034f90973ab032b00a3b090d9f36
              </div>
              <div className="space-y-6 p-5 sm:p-7">
                <div>
                  <label htmlFor="api-key" className="mb-2 block text-sm font-semibold">کلید دسترسی</label>
                  <div className="flex min-w-0 items-center rounded-xl border border-[#dedbe3] bg-[#fcfbfa] focus-within:border-[#8e7feb] focus-within:ring-2 focus-within:ring-[#8e7feb]/15">
                    <KeyRound size={19} className="me-3 shrink-0 text-[#9b96a2]" />
                    <input id="api-key" data-testid="api-key-input" dir="ltr" type={visible ? 'text' : 'password'} autoComplete="off" spellCheck={false} value={keyInput} onChange={(e) => { setKeyInput(e.target.value); setKeyFeedback(''); }} placeholder="کلید خود را وارد کنید" className="min-w-0 flex-1 bg-transparent px-2 py-3.5 text-left text-sm outline-none placeholder:text-[#aaa5ae]" />
                    <button data-testid="toggle-key-visibility" type="button" onClick={() => setVisible(!visible)} aria-label={visible ? 'پنهان کردن کلید' : 'نمایش کلید'} className="flex size-11 shrink-0 items-center justify-center rounded-xl text-[#807b87] hover:bg-[#f0eef5]">{visible ? <EyeOff size={19} /> : <Eye size={19} />}</button>
                  </div>
                  <p data-testid="key-status" className="mt-2 flex items-center gap-1.5 text-xs leading-6 text-[#8a8590]">{key ? <><Check size={15} className="text-[#6755d8]" /> کلید وارد شده است؛ {(() => { try { return localStorage.getItem(KEY_STORAGE) ? 'روی این دستگاه ذخیره شده' : 'فقط برای این نوبت باز است'; } catch { return 'فقط برای این نوبت باز است'; } })()}</> : 'هنوز کلیدی وارد نشده است.'}</p>
                </div>
                <label htmlFor="remember-key" className="flex cursor-pointer items-start justify-between gap-4 rounded-2xl border border-[#eeeaf2] bg-[#faf9fd] p-4 sm:p-5">
                  <span className="flex min-w-0 items-start gap-3"><ShieldCheck size={21} className="mt-0.5 shrink-0 text-[#6755d8]" /><span><span className="block text-sm font-bold">کلید را روی این دستگاه نگه دار</span><span className="mt-1 block text-sm leading-7 text-[#88838e]">اگر روشن باشد، بعد از بستن و بازکردن برنامه هم کلید باقی می‌ماند.</span></span></span>
                  <span className={`relative mt-0.5 h-7 w-12 shrink-0 rounded-full transition-colors ${remember ? 'bg-[#6755d8]' : 'bg-[#d8d4dc]'}`}><span className={`absolute top-1 size-5 rounded-full bg-white shadow-sm transition-all ${remember ? 'right-1' : 'right-6'}`} /></span>
                  <input id="remember-key" data-testid="remember-key-toggle" type="checkbox" checked={remember} onChange={(e) => { setRemember(e.target.checked); setKeyFeedback('برای اعمال این تغییر، دکمهٔ ذخیره را بزنید.'); }} className="sr-only" />
                </label>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button data-testid="save-key" onClick={saveKey} className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#6755d8] px-6 text-sm font-bold text-white transition hover:bg-[#5946cb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6755d8]"><Check size={18} /> ذخیرهٔ تنظیمات</button>
                  {key && <button data-testid="delete-key" onClick={() => setConfirmDelete(true)} className="flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-medium text-[#9c4b58] transition hover:bg-[#fff1f2]"><Trash2 size={17} /> پاک کردن کلید</button>}
                </div>
                {keyFeedback && <p data-testid="key-feedback" role="status" className="rounded-xl bg-[#f4f0ff] px-4 py-3 text-sm leading-7 text-[#5843b5]">{keyFeedback}</p>}
                {confirmDelete && <div data-testid="delete-confirmation" className="rounded-xl border border-[#f5d5dc] bg-[#fff8f9] p-4"><p className="text-sm leading-7">کلید ذخیره‌شده از این دستگاه پاک شود؟</p><div className="mt-3 flex flex-wrap gap-2"><button data-testid="confirm-delete-key" onClick={deleteKey} className="min-h-11 rounded-lg bg-[#9c4b58] px-4 text-sm font-bold text-white hover:bg-[#873b48]">بله، پاک شود</button><button data-testid="cancel-delete-key" onClick={() => setConfirmDelete(false)} className="min-h-11 rounded-lg border border-[#e8dfe1] px-4 text-sm hover:bg-white">انصراف</button></div></div>}
              </div>
            </section>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex gap-3 rounded-2xl border border-[#e9e6e3] bg-white p-5"><LockKeyhole size={21} className="mt-0.5 shrink-0 text-[#6755d8]" /><div><h4 className="text-sm font-bold">حریم خصوصی</h4><p className="mt-1 text-sm leading-7 text-[#85818a]">روی دستگاه مشترک، گزینهٔ نگهداری کلید را خاموش بگذار. پاک‌کردن داده‌های برنامه یا مرورگر هم کلید را حذف می‌کند.</p></div></div>
<<<<<<< HEAD
              <div className="flex gap-3 rounded-2xl border border-[#e9e6e3] bg-white p-5"><CircleHelp size={21} className="mt-0.5 shrink-0 text-[#6755d8]" /><div><h4 className="text-sm font-bold">وضعیت گفت‌وگو</h4><p className="mt-1 text-sm leading-7 text-[#85818a]">موتور پاسخ‌گویی با مدل gpt-4o-mini فعال است. برای کارکرد آن، کلید معتبر و اعتبار API لازم است.</p></div></div>
=======
              <div className="flex gap-3 rounded-2xl border border-[#e9e6e3] bg-white p-5"><CircleHelp size={21} className="mt-0.5 shrink-0 text-[#6755d8]" /><div><h4 className="text-sm font-bold">وضعیت گفت‌وگو</h4><p className="mt-1 text-sm leading-7 text-[#85818a]">در حال حاضر کلید فقط نگهداری می‌شود؛ دریافت پاسخ هوشمند نیازمند اشتراک حرفه‌ای است.</p></div></div>
>>>>>>> 39bd07b96b73034f90973ab032b00a3b090d9f36
            </div>
            <button data-testid="return-to-chat" onClick={() => openView('chat')} className="mt-8 flex min-h-11 items-center gap-2 text-sm font-bold text-[#6755d8] hover:text-[#4e3bb4]"><Send size={17} /> بازگشت به گفت‌وگو <ArrowLeft size={16} /></button>
          </main>
        )}
      </div>
    </div>
  );
}

export default App;
