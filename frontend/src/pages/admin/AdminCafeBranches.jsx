import { useState, useEffect } from 'react'
import CustomSelect from '../../components/CustomSelect'
import { getCafes, getCafeBrands, createCafe, updateCafe, deleteCafe } from '../../api/services'

const regions = [
    { id: 'all', name: 'جميع المناطق' },
    { id: 'central', name: 'المنطقة الوسطى' },
    { id: 'eastern', name: 'المنطقة الشرقية' },
    { id: 'western', name: 'المنطقة الغربية' },
    { id: 'northern', name: 'المنطقة الشمالية' },
    { id: 'southern', name: 'المنطقة الجنوبية' },
]

const emptyForm = { name: '', cafe_brand_id: '', region: 'central', address: '', is_active: true }

export default function AdminCafeBranches() {
    const [cafes, setCafes] = useState([])
    const [brands, setBrands] = useState([])
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [form, setForm] = useState(emptyForm)
    const [saving, setSaving] = useState(false)
    const [activeRegion, setActiveRegion] = useState('all')

    const loadData = async () => {
        setLoading(true)
        try {
            const [cafesRes, brandsRes] = await Promise.all([getCafes(), getCafeBrands()])
            setCafes(cafesRes.data.data)
            setBrands(brandsRes.data.data)
        } catch (e) { console.error(e) }
        finally { setLoading(false) }
    }

    useEffect(() => { loadData() }, [])

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!form.name || !form.cafe_brand_id) return
        setSaving(true)
        try {
            await createCafe({ ...form, cups: Number(form.cups) })
            setForm(emptyForm)
            setShowForm(false)
            await loadData()
        } catch (e) { alert(e.message) }
        finally { setSaving(false) }
    }

    const handleToggle = async (cafe) => {
        try {
            await updateCafe(cafe.id, { is_active: !cafe.is_active })
            await loadData()
        } catch (e) { alert(e.message) }
    }

    const handleDelete = async (id) => {
        if (!confirm('تأكيد حذف الكافيه؟')) return
        try {
            await deleteCafe(id)
            await loadData()
        } catch (e) { alert(e.message) }
    }

    const filteredCafes = activeRegion === 'all'
        ? cafes
        : cafes.filter(c => c.region === activeRegion)

    const sorted = [...filteredCafes]

    return (
        <div className="slide-up">
            <div className="flex items-end justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 mb-1 tracking-tight">فروع المقاهي ☕</h1>
                    <p className="text-slate-500 font-medium text-sm">أماكن تنفيذ واسترداد الضيافة — مرتبة حسب طاقة الأكواب</p>
                </div>
                <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm py-2.5 px-6 shadow-orange-500/30">+ تسجيل فرع مقهى</button>
            </div>

            {/* Region Filter */}
            <div className="bg-white/60 backdrop-blur-xl p-2 rounded-2xl border border-slate-200/60 shadow-sm mb-8 max-w-4xl mx-auto flex items-center justify-between overflow-hidden">
                <div className="flex items-center gap-3 px-4 border-l border-slate-200/80">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 text-white flex items-center justify-center text-lg">🗺️</div>
                    <div>
                        <p className="text-slate-900 font-black text-sm">تصفية العرض</p>
                        <p className="text-slate-500 font-bold text-[10px] uppercase tracking-widest mt-0.5">حسب المنطقة الجغرافية</p>
                    </div>
                </div>
                <div className="flex-1 flex items-center justify-end gap-1.5 px-2 overflow-x-auto pb-1">
                    {regions.map(r => (
                        <button key={r.id} onClick={() => setActiveRegion(r.id)}
                            className={`px-5 py-3 rounded-xl text-xs font-black transition-all duration-300 whitespace-nowrap ${activeRegion === r.id ? 'text-orange-600 bg-white border border-orange-100 shadow-sm scale-105' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'}`}>
                            {r.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Add Form */}
            {showForm && (
                <form onSubmit={handleSubmit} className="card-static p-6 mb-6 space-y-4 border-orange-200 bg-orange-50/50 shadow-inner">
                    <div className="flex items-center gap-2 border-b border-orange-200 pb-3">
                        <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center text-lg">☕</div>
                        <h2 className="text-slate-900 font-black text-lg">بيانات الفرع الجديد</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div>
                            <label className="text-slate-700 text-xs block mb-1.5 font-bold">اسم الفرع</label>
                            <input type="text" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                                className="input-clean bg-white shadow-sm py-2.5 text-sm" placeholder="مثال: فرع النرجس" required />
                        </div>
                        <div className="relative z-20">
                            <label className="text-slate-700 text-xs block mb-1.5 font-bold">العلامة التجارية</label>
                            <CustomSelect
                                value={form.cafe_brand_id}
                                onChange={val => setForm(p => ({ ...p, cafe_brand_id: val }))}
                                options={brands.map(b => ({ label: b.name, value: b.id }))}
                                placeholder="-- اختر العلامة --"
                            />
                        </div>
                        <div className="relative z-10">
                            <label className="text-slate-700 text-xs block mb-1.5 font-bold">المنطقة</label>
                            <CustomSelect
                                value={form.region}
                                onChange={val => setForm(p => ({ ...p, region: val }))}
                                options={regions.filter(r => r.id !== 'all').map(r => ({ label: r.name, value: r.id }))}
                                placeholder="-- اختر المنطقة --"
                            />
                        </div>
                        <div>
                            <label className="text-slate-700 text-xs block mb-1.5 font-bold">العنوان</label>
                            <input type="text" value={form.address} onChange={e => setForm(p => ({ ...p, address: e.target.value }))}
                                className="input-clean bg-white shadow-sm py-2.5 text-sm" placeholder="الحي / الشارع" />
                        </div>
                    </div>
                    <div className="flex gap-3 pt-3 border-t border-orange-100">
                        <button type="submit" disabled={saving} className="btn-primary text-sm py-2 px-6">{saving ? 'جاري الحفظ...' : 'حفظ الفرع'}</button>
                        <button type="button" onClick={() => setShowForm(false)} className="text-slate-500 px-6 py-2 rounded-xl hover:bg-white text-sm font-bold bg-slate-100 border border-slate-200">إلغاء</button>
                    </div>
                </form>
            )}

            <div className="card-static overflow-hidden shadow-sm border border-slate-200">
                {loading ? (
                    <div className="p-10 text-center text-slate-400 font-black">جاري التحميل...</div>
                ) : (
                    <table className="w-full text-right">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200 text-xs">
                                <th className="px-6 py-4 text-slate-500 font-black uppercase tracking-wider">موقع الفرع</th>
                                <th className="px-6 py-4 text-slate-500 font-black uppercase tracking-wider">العلامة التجارية</th>
                                <th className="px-6 py-4 text-slate-500 font-black uppercase tracking-wider text-center">الحالة</th>
                                <th className="px-6 py-4 text-slate-500 font-black uppercase tracking-wider text-center w-28">إجراءات</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 bg-white">
                            {sorted.length === 0 ? (
                                <tr><td colSpan={4} className="px-6 py-10 text-center text-slate-400 font-black text-sm">لا توجد مقاهي</td></tr>
                            ) : sorted.map((c) => {
                                return (
                                    <tr key={c.id} className="hover:bg-slate-50/80 transition-colors group">
                                        <td className="px-6 py-4 text-slate-900 font-black text-sm">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center text-lg border border-orange-100">☕</div>
                                                <div>
                                                    <p>{c.name}</p>
                                                    <p className="text-[10px] text-slate-400 font-bold mt-0.5">{regions.find(r => r.id === c.region)?.name}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="inline-flex items-center gap-1.5 bg-slate-100 border border-slate-200 px-2 py-1 rounded-lg">
                                                <span className="text-slate-700 font-bold text-xs">{c.brand?.name || c.brand}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <button onClick={() => handleToggle(c)}
                                                className={`cursor-pointer transition-transform hover:scale-105 ${c.is_active ? 'badge-success px-3 py-1 text-xs' : 'badge-danger px-3 py-1 text-xs'}`}>
                                                {c.is_active ? '🟢 تعمل' : '🔴 متوقفة'}
                                            </button>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <button onClick={() => handleDelete(c.id)}
                                                className="text-red-500 hover:text-white hover:bg-red-500 px-3 py-1.5 rounded-lg text-xs font-bold opacity-0 group-hover:opacity-100 transition-all shadow-sm border border-red-100 hover:border-red-500">
                                                حذف
                                            </button>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    )
}
