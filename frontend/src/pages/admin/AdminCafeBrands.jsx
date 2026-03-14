import { useState, useEffect } from 'react'
import { getCafeBrands, createCafeBrand, updateCafeBrand, deleteCafeBrand } from '../../api/services'

const emptyForm = { name: '', cups: 0 }

export default function AdminCafeBrands() {
    const [brands, setBrands] = useState([])
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [form, setForm] = useState(emptyForm)
    const [saving, setSaving] = useState(false)

    const load = async () => {
        setLoading(true)
        try {
            const res = await getCafeBrands()
            setBrands(res.data.data)
        } catch (e) { console.error(e) }
        finally { setLoading(false) }
    }

    useEffect(() => { load() }, [])

    const handleAdd = async (e) => {
        e.preventDefault()
        if (!form.name) return
        setSaving(true)
        try {
            await createCafeBrand({ name: form.name, cups: Number(form.cups) })
            setForm(emptyForm)
            setShowForm(false)
            await load()
        } catch (e) { alert(e.message) }
        finally { setSaving(false) }
    }

    const handleToggle = async (b) => {
        try {
            await updateCafeBrand(b.id, { is_active: !b.is_active })
            await load()
        } catch (e) { alert(e.message) }
    }

    const handleDelete = async (id) => {
        if (!confirm('تأكيد حذف العلامة التجارية؟')) return
        try {
            await deleteCafeBrand(id)
            await load()
        } catch (e) { alert(e.message) }
    }

    const totalCups = brands.reduce((s, b) => s + (b.cups || 0), 0)

    return (
        <div className="slide-up">
            <div className="flex items-end justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 mb-1 tracking-tight">شركاء الضيافة 🏷️</h1>
                    <p className="text-slate-500 font-medium text-sm">إدارة العلامات التجارية — مجموع أكواب الحملة: <span className="text-orange-600 font-black">{totalCups.toLocaleString()}</span> كوب</p>
                </div>
                <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm py-2.5 px-6">+ إدراج علامة تجارية</button>
            </div>

            {showForm && (
                <form onSubmit={handleAdd} className="card-static p-6 mb-6 space-y-4 border-orange-200 bg-orange-50/50 shadow-inner">
                    <div className="flex items-center gap-2 border-b border-orange-200 pb-3">
                        <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center text-lg">🏷️</div>
                        <h2 className="text-slate-900 font-black text-lg">إضافة شريك ضيافة جديد</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="text-slate-700 text-xs block mb-1.5 font-bold">الاسم الرسمي للكافيه</label>
                            <input type="text" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                                className="input-clean bg-white shadow-sm py-2.5 text-sm" placeholder="مثال: نخبة كافيه" required />
                        </div>
                        <div>
                            <label className="text-slate-700 text-xs block mb-1.5 font-bold text-orange-700">☕ عدد الأكواب الإجمالي للحملة</label>
                            <input type="number" min="0" value={form.cups} onChange={e => setForm(p => ({ ...p, cups: e.target.value }))}
                                className="input-clean bg-white shadow-sm py-2.5 text-center font-black text-orange-700 text-lg border-orange-200 focus:border-orange-500" placeholder="0" />
                            <p className="text-[10px] text-slate-400 mt-1 font-medium">إجمالي الأكواب على مدار الحملة الإعلانية بجميع الفروع</p>
                        </div>
                    </div>
                    <div className="flex gap-3 pt-3 border-t border-orange-100">
                        <button type="submit" disabled={saving} className="btn-primary text-sm py-2 px-6">{saving ? 'جاري الحفظ...' : 'موافقة وحفظ'}</button>
                        <button type="button" onClick={() => setShowForm(false)} className="text-slate-500 px-6 py-2 rounded-xl hover:bg-white text-sm font-bold bg-slate-100 border border-slate-200">تراجع</button>
                    </div>
                </form>
            )}

            {loading ? (
                <div className="p-10 text-center text-slate-400 font-black">جاري التحميل...</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {brands.map((b, i) => {
                        const pct = totalCups > 0 ? Math.round((b.cups / totalCups) * 100) : 0
                        return (
                            <div key={b.id} className="card-static p-6 flex flex-col justify-between group hover:border-orange-300 transition-all duration-300 relative overflow-hidden">
                                <div className={`absolute -right-5 -top-5 w-24 h-24 rounded-full opacity-[0.03] transition-transform group-hover:scale-150 ${i % 2 === 0 ? 'bg-orange-600' : 'bg-rose-600'}`} />

                                <div className="flex items-start justify-between mb-4 relative z-10">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-white shadow-md border border-slate-100 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">☕</div>
                                        <div>
                                            <h3 className="text-slate-900 font-black text-lg tracking-tighter">{b.name}</h3>
                                            <p className="text-slate-400 text-xs font-bold mt-0.5">{b.cafes_count || 0} فرع مسجّل</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Cups card */}
                                <div className="relative z-10 bg-orange-50 border border-orange-100 rounded-xl p-3 mb-3">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-orange-700 font-bold text-xs">☕ أكواب الحملة الإجمالية</span>
                                        <span className="text-orange-700 font-black text-xl">{(b.cups || 0).toLocaleString()}</span>
                                    </div>
                                    <div className="h-1.5 bg-orange-100 rounded-full overflow-hidden border border-orange-200">
                                        <div className="h-full bg-orange-500 rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
                                    </div>
                                    <p className="text-orange-600 text-[10px] font-bold mt-1 text-left" dir="ltr">{pct}% من إجمالي الحملة</p>
                                </div>

                                <div className="relative z-10 bg-slate-50 border border-slate-100 rounded-xl p-3 flex items-center justify-between mb-3">
                                    <span className="text-slate-500 font-bold text-xs">عمليات الاستبدال الكلية</span>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-xl font-black text-slate-800">{b.cafes_count > 0 ? '—' : '0'}</span>
                                        <span className="text-slate-400 text-[10px] font-bold">كوبون</span>
                                    </div>
                                </div>

                                <div className="relative z-10 flex items-center justify-between pt-3 border-t border-slate-100">
                                    <button onClick={() => handleToggle(b)} className={`cursor-pointer transition-all hover:scale-105 ${b.is_active ? 'badge-success px-3 py-1.5 font-black text-xs' : 'badge-danger px-3 py-1.5 font-black text-xs'}`}>
                                        {b.is_active ? '🟢 حساب نشط' : '🔴 حساب موقوف'}
                                    </button>
                                    <button onClick={() => handleDelete(b.id)} className="text-slate-400 hover:text-red-600 px-2 py-1.5 rounded-lg hover:bg-red-50 text-xs font-black transition-colors">إزالة الشريك</button>
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    )
}
