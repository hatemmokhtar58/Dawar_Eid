import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { sendCoupon, getDawarBranches } from '../api/services'

export default function DawarCashierPage() {
    const navigate = useNavigate()
    const [phone, setPhone] = useState('')
    const [status, setStatus] = useState(null)
    const [resultCafe, setResultCafe] = useState(null)
    const [errorMsg, setErrorMsg] = useState('')

    // Branch selection state
    const [branches, setBranches] = useState([])
    const [selectedBranch, setSelectedBranch] = useState(null)
    const [loadingBranches, setLoadingBranches] = useState(true)

    useEffect(() => {
        getDawarBranches()
            .then(res => {
                const list = res.data.data || res.data
                setBranches(Array.isArray(list) ? list : [])
            })
            .catch(() => navigate('/login'))
            .finally(() => setLoadingBranches(false))
    }, [navigate])

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (phone.length < 9 || !selectedBranch) return
        setStatus('loading')
        setErrorMsg('')

        try {
            const res = await sendCoupon(phone, selectedBranch.id)
            const { coupon } = res.data
            setResultCafe({ name: coupon.cafe_name, branch: coupon.branch_name })
            setStatus('success')
        } catch (err) {
            setErrorMsg(err.response?.data?.message || 'حدث خطأ، حاول مجدداً')
            setStatus('error')
        }
    }

    const handleReset = () => { setPhone(''); setStatus(null); setResultCafe(null); setErrorMsg('') }

    const handleLogout = () => {
        localStorage.clear()
        navigate('/login')
    }

    // ── Branch Selector Screen ───────────────────────────────────
    if (!selectedBranch) {
        return (
            <div className="bg-clean min-h-screen flex flex-col">
                <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between z-10 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center overflow-hidden p-1">
                            <img src="/assets/Logo.webp" alt="دوار السعادة" className="w-full h-full object-contain" />
                        </div>
                        <div>
                            <p className="text-orange-600 text-[10px] font-black uppercase tracking-wider">دوار السعادة</p>
                            <h1 className="text-slate-900 font-black text-sm">اختر فرعك</h1>
                        </div>
                    </div>
                    <button onClick={handleLogout} className="text-slate-500 hover:text-slate-800 text-sm transition-colors px-3 py-1.5 rounded-lg hover:bg-slate-100 font-medium">خروج</button>
                </header>

                <main className="flex-1 flex items-center justify-center p-4">
                    <div className="w-full max-w-sm slide-up">
                        <div className="card-static p-6">
                            <h2 className="text-slate-900 font-black text-xl mb-1 text-center">أنت في أي فرع؟</h2>
                            <p className="text-slate-500 text-sm text-center mb-6">اختر الفرع الذي تعمل فيه اليوم</p>

                            {loadingBranches ? (
                                <div className="text-center text-slate-400 py-8">⏳ جاري التحميل...</div>
                            ) : (
                                <div className="space-y-3">
                                    {branches.map((b, i) => (
                                        <button
                                            key={b.id}
                                            onClick={() => setSelectedBranch(b)}
                                            className="w-full flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200 hover:border-orange-400 hover:shadow-md transition-all duration-200 group"
                                            style={{ animationDelay: `${i * 0.05}s` }}
                                        >
                                            <div className="w-11 h-11 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center text-xl flex-shrink-0 group-hover:scale-110 transition-transform">
                                                🏪
                                            </div>
                                            <div className="text-right">
                                                <p className="text-slate-900 font-bold">{b.name}</p>
                                                <p className="text-slate-400 text-xs">{b.city || 'الرياض'}</p>
                                            </div>
                                            <span className="mr-auto text-slate-300 group-hover:text-orange-500 group-hover:-translate-x-1 transition-all text-lg">←</span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </main>
            </div>
        )
    }

    // ── Coupon Send Screen ───────────────────────────────────────
    return (
        <div className="bg-clean min-h-screen flex flex-col">
            <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between z-10 shadow-sm">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center overflow-hidden p-1">
                        <img src="/assets/Logo.webp" alt="دوار السعادة" className="w-full h-full object-contain" />
                    </div>
                    <div>
                        <p className="text-orange-600 text-[10px] font-black uppercase tracking-wider">دوار السعادة</p>
                        <h1 className="text-slate-900 font-black text-sm">{selectedBranch.name}</h1>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => { setSelectedBranch(null); handleReset() }}
                        className="text-xs text-slate-500 hover:text-orange-600 px-3 py-1.5 rounded-lg hover:bg-orange-50 transition-colors font-medium border border-slate-200"
                    >
                        تغيير الفرع
                    </button>
                    <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-1">
                        <div className="pulse-dot" />
                        <span className="text-emerald-700 text-xs font-bold">متصل</span>
                    </div>
                    <button onClick={handleLogout} className="text-slate-500 hover:text-slate-800 text-sm transition-colors px-3 py-1.5 rounded-lg hover:bg-slate-100 font-medium">خروج</button>
                </div>
            </header>

            <main className="flex-1 flex items-center justify-center p-4">
                <div className="w-full max-w-sm">
                    {status !== 'success' ? (
                        <div className="card-static p-7 slide-up">
                            <div className="text-center mb-7">
                                <div className="w-16 h-16 mx-auto rounded-2xl bg-orange-50 border border-orange-100 text-orange-600 flex items-center justify-center text-3xl mb-4">☕</div>
                                <h2 className="text-slate-900 font-black text-2xl mb-1">إرسال ضيافة</h2>
                                <p className="text-slate-500 text-sm">أدخل رقم جوال العميل بعد البيع</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <input type="tel" value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
                                        placeholder="05XXXXXXXX" maxLength={10}
                                        className="input-clean text-center text-2xl tracking-[0.3em] font-bold py-4" required disabled={status === 'loading'} />
                                    <div className="flex justify-center gap-1.5 mt-4">
                                        {Array.from({ length: 10 }).map((_, i) => (
                                            <div key={i} className={`h-1.5 rounded-full transition-all duration-200 ${i < phone.length ? 'bg-orange-500 w-4' : 'bg-slate-200 w-2'}`} />
                                        ))}
                                    </div>
                                </div>

                                {errorMsg && (
                                    <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-600 text-sm text-center font-medium">
                                        ⚠️ {errorMsg}
                                    </div>
                                )}

                                <button type="submit" disabled={phone.length < 9 || status === 'loading'} className="btn-primary w-full text-lg py-3.5">
                                    {status === 'loading'
                                        ? <span className="flex items-center justify-center gap-2"><span className="animate-spin">⏳</span> جاري الإرسال...</span>
                                        : <span className="flex items-center justify-center gap-2">إرسال الكوبون ✉️</span>}
                                </button>
                            </form>
                        </div>
                    ) : (
                        <div className="card-static p-7 slide-up" style={{ border: '2px solid #10b981' }}>
                            <div className="text-center mb-6">
                                <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-3xl mb-4 animate-bounce">✨</div>
                                <h2 className="text-2xl font-black text-slate-900 mb-1">تم الإرسال!</h2>
                                <p className="text-slate-500 text-sm">تم إرسال الكوبون عبر رسالة واتساب</p>
                            </div>
                            <div className="space-y-3 mb-8">
                                {[
                                    ['الكافيه المُعيَّن', resultCafe?.name, 'text-orange-600 font-black text-base'],
                                    ['الفرع', resultCafe?.branch, 'text-slate-700 font-bold'],
                                    ['رقم العميل', phone, 'text-slate-700 font-mono font-bold tracking-widest']
                                ].map(([k, v, cls]) => (
                                    <div key={k} className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-3 border border-slate-100">
                                        <span className="text-slate-500 text-sm">{k}</span>
                                        <span className={cls}>{v}</span>
                                    </div>
                                ))}
                            </div>
                            <button onClick={handleReset} className="btn-primary w-full text-lg py-3.5">عميل جديد</button>
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}
