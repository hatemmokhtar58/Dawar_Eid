import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { checkCoupon, redeemCoupon } from '../api/services'

export default function CafeCashierPage() {
    const navigate = useNavigate()
    const [phone, setPhone] = useState('')
    const [status, setStatus] = useState(null)
    const [couponData, setCouponData] = useState(null)
    const [brand, setBrand] = useState(null)

    useEffect(() => {
        const saved = localStorage.getItem('brand')
        if (saved) {
            setBrand(JSON.parse(saved))
        } else {
            navigate('/login')
        }
    }, [navigate])

    const handleSearch = async (e) => {
        e.preventDefault()
        if (phone.length < 9) return
        setStatus('loading')
        setCouponData(null)

        try {
            const res = await checkCoupon(phone)
            setCouponData(res.data.coupon)
            setStatus(res.data.status)
        } catch (err) {
            if (err.response?.status === 404) {
                setStatus('not_found')
            } else {
                setStatus('error')
            }
        }
    }

    const handleConfirm = async () => {
        setStatus('loading')
        try {
            await redeemCoupon(phone)
            setStatus('confirmed')
        } catch (err) {
            const msg = err.response?.data?.message || 'حدث خطأ'
            alert(msg)
            setStatus('available')
        }
    }

    const handleReset = () => { setPhone(''); setStatus(null); setCouponData(null) }

    const handleLogout = () => {
        localStorage.clear()
        navigate('/login')
    }

    return (
        <div className="bg-clean min-h-screen flex flex-col">
            <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between z-10 shadow-sm">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center text-xl">☕</div>
                    <div>
                        <p className="text-orange-600 text-[10px] font-black uppercase tracking-wider">كاشير المقهى</p>
                        <h1 className="text-slate-900 font-black text-sm">{brand?.name || '...'}</h1>
                    </div>
                </div>
                <button onClick={handleLogout} className="text-slate-500 hover:text-slate-800 text-sm transition-colors px-3 py-1.5 rounded-lg hover:bg-slate-100 font-medium">خروج</button>
            </header>

            <main className="flex-1 flex items-center justify-center p-4">
                <div className="w-full max-w-sm space-y-4">
                    <div className="card-static p-6 slide-up">
                        <div className="text-center mb-6">
                            <h2 className="text-slate-900 font-black text-xl mb-1">استبدال الكوبون</h2>
                            <p className="text-slate-500 text-xs">أدخل رقم جوال العميل للتحقق</p>
                        </div>
                        <form onSubmit={handleSearch} className="space-y-3">
                            <div className="flex gap-2">
                                <input type="tel" value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
                                    placeholder="05XXXXXXXX" maxLength={10}
                                    className="input-clean text-center text-lg tracking-widest font-bold flex-1" required />
                                <button type="submit" disabled={phone.length < 9 || status === 'loading'}
                                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-xl text-white shadow-md hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0">
                                    {status === 'loading' ? <span className="animate-spin">⏳</span> : '🔍'}
                                </button>
                            </div>
                            {status && <button type="button" onClick={handleReset} className="w-full text-slate-400 hover:text-slate-600 text-xs transition-colors underline font-medium">بحث جديد</button>}
                        </form>
                    </div>

                    {status === 'available' && (
                        <div className="card-static p-6 slide-up border-emerald-500" style={{ borderWidth: '2px' }}>
                            <div className="flex items-center gap-3 mb-5">
                                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl">✅</div>
                                <div><p className="text-emerald-700 font-black text-lg">كوبون متاح</p><p className="text-slate-500 text-xs font-medium">صالح للاستبدال الآن</p></div>
                            </div>
                            <div className="space-y-2 mb-6">
                                {[['الكافيه', couponData?.cafe], ['فرع دوار', couponData?.dawarBranch], ['تاريخ الإصدار', couponData?.sentAt]].map(([k, v]) => (
                                    <div key={k} className="flex justify-between bg-slate-50 rounded-lg px-4 py-2.5 border border-slate-100 text-sm">
                                        <span className="text-slate-500">{k}</span><span className="text-slate-800 font-bold">{v}</span>
                                    </div>
                                ))}
                            </div>
                            <button onClick={handleConfirm} className="w-full py-3.5 rounded-xl bg-emerald-600 text-white font-bold text-lg hover:bg-emerald-700 transition-colors shadow-md shadow-emerald-600/20">
                                ✅ تأكيد الاستبدال
                            </button>
                        </div>
                    )}

                    {status === 'confirmed' && (
                        <div className="card-static p-6 slide-up text-center border-emerald-500" style={{ borderWidth: '2px' }}>
                            <div className="text-5xl mb-3 animate-bounce">🎉</div>
                            <p className="text-emerald-700 font-black text-xl mb-1">تم الاستبدال!</p>
                            <p className="text-slate-500 text-sm">تم استهلاك الكوبون بنجاح</p>
                        </div>
                    )}

                    {status === 'used' && (
                        <div className="card-static p-6 slide-up border-orange-400" style={{ borderWidth: '2px' }}>
                            <div className="flex items-center gap-3 mb-4">
                                <span className="text-3xl">⚠️</span>
                                <div><p className="text-orange-700 font-black text-lg">مُستخدم مسبقاً</p><p className="text-slate-500 text-xs">لا يمكن الاستبدال مجدداً</p></div>
                            </div>
                            <div className="bg-orange-50 rounded-lg px-4 py-3 border border-orange-100 text-sm flex justify-between">
                                <span className="text-orange-800">تاريخ الاستخدام</span><span className="text-orange-700 font-black">{couponData?.usedAt}</span>
                            </div>
                        </div>
                    )}

                    {status === 'expired' && (
                        <div className="card-static p-6 slide-up text-center border-slate-400" style={{ borderWidth: '2px' }}>
                            <div className="text-4xl mb-2">⏰</div>
                            <p className="text-slate-600 font-black text-lg">انتهت الصلاحية</p>
                            <p className="text-slate-500 text-xs mt-1">انتهت صلاحية الكوبون</p>
                        </div>
                    )}

                    {status === 'not_found' && (
                        <div className="card-static p-6 slide-up text-center border-red-300" style={{ borderWidth: '2px' }}>
                            <div className="text-4xl mb-2">❌</div>
                            <p className="text-red-600 font-black text-lg">غير موجود</p>
                            <p className="text-slate-500 text-xs mt-1">لا يوجد كوبون مرتبط بهذا الرقم</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}
