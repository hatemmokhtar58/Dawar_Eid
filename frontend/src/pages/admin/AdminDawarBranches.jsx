import { useState } from 'react'
import CustomSelect from '../../components/CustomSelect'

// Dummy coordinate extraction
const extractCoordinates = (url) => {
    if (url && url.includes('maps')) {
        return {
            lat: 24.7136 + (Math.random() - 0.5) * 0.1,
            lng: 46.6753 + (Math.random() - 0.5) * 0.1
        }
    }
    return null
}

const regions = [
    { id: 'all', name: 'جميع المناطق' },
    { id: 'central', name: 'المنطقة الوسطى' },
    { id: 'eastern', name: 'المنطقة الشرقية' },
    { id: 'western', name: 'المنطقة الغربية' },
    { id: 'northern', name: 'المنطقة الشمالية' },
    { id: 'southern', name: 'المنطقة الجنوبية' },
]

const initialBranches = [
    { id: 1, name: 'فرع العليا', city: 'الرياض', region: 'central', active: true, mapsLink: 'https://maps.google.com/?q=24.69,46.68', coordinates: { lat: 24.69, lng: 46.68 } },
    { id: 2, name: 'فرع السليمانية', city: 'الرياض', region: 'central', active: true, mapsLink: '', coordinates: null },
    { id: 3, name: 'فرع الملقا', city: 'الرياض', region: 'central', active: true, mapsLink: 'https://maps.google.com/?q=24.80,46.60', coordinates: { lat: 24.80, lng: 46.60 } },
    { id: 4, name: 'فرع الروضة', city: 'الرياض', region: 'central', active: false, mapsLink: '', coordinates: null },
]

export default function AdminDawarBranches() {
    const [branches, setBranches] = useState(initialBranches)
    const [showForm, setShowForm] = useState(false)
    const [form, setForm] = useState({ name: '', city: '', region: 'central', mapsLink: '' })
    const [activeRegion, setActiveRegion] = useState('all')

    const toggleActive = (id) => setBranches(prev => prev.map(b => b.id === id ? { ...b, active: !b.active } : b))

    const handleAdd = (e) => {
        e.preventDefault();
        if (!form.name || !form.city || !form.region) return;

        const coords = form.mapsLink ? extractCoordinates(form.mapsLink) : null;

        setBranches(prev => [...prev, {
            id: Date.now(),
            name: form.name,
            city: form.city,
            region: form.region,
            mapsLink: form.mapsLink,
            coordinates: coords,
            active: true
        }]);

        setForm({ name: '', city: '', region: 'central', mapsLink: '' });
        setShowForm(false)
    }

    const handleDelete = (id) => setBranches(prev => prev.filter(b => b.id !== id))

    const filteredBranches = activeRegion === 'all'
        ? branches
        : branches.filter(b => b.region === activeRegion)

    return (
        <div className="slide-up">
            <div className="flex items-end justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 mb-1 tracking-tight">إدارة فروع دوار 🏪</h1>
                    <p className="text-slate-500 font-medium text-sm">التحكم في منافذ المبيعات وتصنيفهم حسب المنطقة الجغرافية</p>
                </div>
                <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm py-2.5 px-6 shadow-orange-500/30">+ إضافة فرع دوار جديد</button>
            </div>

            {/* Premium Segmented Region Filter */}
            <div className="bg-white/60 backdrop-blur-xl p-2 rounded-2xl border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] mb-8 max-w-4xl mx-auto flex items-center justify-between relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-50/50 via-transparent to-orange-50/50 opacity-50" />

                <div className="flex items-center gap-3 px-4 relative z-10 border-l border-slate-200/80">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 text-white flex items-center justify-center text-lg shadow-md border border-slate-700">🗺️</div>
                    <div>
                        <p className="text-slate-900 font-black text-sm tracking-tight">تصفية العرض</p>
                        <p className="text-slate-500 font-bold text-[10px] uppercase tracking-widest mt-0.5">حسب المنطقة الجغرافية</p>
                    </div>
                </div>

                <div className="flex-1 flex items-center justify-end gap-1.5 px-2 relative z-10 w-full overflow-x-auto pb-1 hide-scrollbar">
                    {regions.map(r => (
                        <button key={r.id} onClick={() => setActiveRegion(r.id)}
                            className={`relative px-5 py-3 rounded-xl text-xs font-black transition-all duration-500 overflow-hidden group whitespace-nowrap ${activeRegion === r.id
                                ? 'text-orange-600 shadow-[0_4px_15px_rgba(249,115,22,0.15)] bg-white border border-orange-100 scale-105'
                                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100/80 border border-transparent hover:border-slate-200/50'
                                }`}>
                            {activeRegion === r.id && <div className="absolute inset-0 bg-gradient-to-r from-orange-100/50 to-transparent opacity-50" />}
                            <span className="relative z-10">{r.name}</span>
                        </button>
                    ))}
                </div>
            </div>

            {showForm && (
                <form onSubmit={handleAdd} className="card-static p-6 mb-6 space-y-4 border-orange-200 bg-orange-50/50 shadow-inner">
                    <div className="flex items-center gap-2 border-b border-orange-200 pb-3">
                        <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center text-lg">✨</div>
                        <h2 className="text-slate-900 font-black text-lg">تسجيل فرع جديد</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div>
                            <label className="text-slate-700 text-xs block mb-1.5 font-bold">اسم الفرع</label>
                            <input type="text" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} className="input-clean bg-white shadow-sm py-2.5 text-sm" placeholder="مثال: فرع العليا" required />
                        </div>
                        <div>
                            <label className="text-slate-700 text-xs block mb-1.5 font-bold">المدينة</label>
                            <input type="text" value={form.city} onChange={e => setForm(p => ({ ...p, city: e.target.value }))} className="input-clean bg-white shadow-sm py-2.5 text-sm" placeholder="مثال: الرياض" required />
                        </div>
                        <div className="relative z-20">
                            <label className="text-slate-700 text-xs block mb-1.5 font-bold">المنطقة الجغرافية</label>
                            <CustomSelect
                                value={form.region}
                                onChange={val => setForm(p => ({ ...p, region: val }))}
                                options={regions.filter(r => r.id !== 'all').map(r => ({ label: r.name, value: r.id }))}
                                placeholder="-- اختر المنطقة --"
                            />
                        </div>
                        <div>
                            <label className="text-slate-700 text-xs block mb-1.5 font-bold text-orange-600">رابط الخريطة (Location)</label>
                            <input type="url" value={form.mapsLink} onChange={e => setForm(p => ({ ...p, mapsLink: e.target.value }))} className="input-clean bg-white shadow-sm py-2.5 text-left text-sm border-orange-200 focus:border-orange-500" dir="ltr" placeholder="https://maps.google.com/..." />
                        </div>
                    </div>
                    <div className="flex gap-3 pt-3 border-t border-orange-100">
                        <button type="submit" className="btn-primary text-sm py-2 px-6 bg-gradient-to-r from-orange-500 to-orange-600">حفظ الفرع الجديد</button>
                        <button type="button" onClick={() => setShowForm(false)} className="text-slate-500 hover:text-slate-800 px-6 py-2 rounded-xl hover:bg-white transition-colors text-sm font-bold bg-slate-100 border border-slate-200 shadow-sm">إلغاء الأمر</button>
                    </div>
                </form>
            )}

            <div className="card-static overflow-hidden shadow-sm border border-slate-200">
                <table className="w-full text-right">
                    <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-xs">
                            <th className="px-6 py-4 text-slate-500 font-black uppercase tracking-wider">اسم الفرع</th>
                            <th className="px-6 py-4 text-slate-500 font-black uppercase tracking-wider">المدينة</th>
                            <th className="px-6 py-4 text-slate-500 font-black uppercase tracking-wider text-center">الموقع الجغرافي (Map)</th>
                            <th className="px-6 py-4 text-slate-500 font-black uppercase tracking-wider text-center">حالة التشغيل</th>
                            <th className="px-6 py-4 text-slate-500 font-black uppercase tracking-wider w-32 text-center">إجراءات</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                        {filteredBranches.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="px-6 py-10 text-center text-slate-400 font-black text-sm">
                                    لا توجد فروع مسجلة في {regions.find(r => r.id === activeRegion)?.name}
                                </td>
                            </tr>
                        ) : filteredBranches.map(b => (
                            <tr key={b.id} className="hover:bg-slate-50/80 transition-colors group">
                                <td className="px-6 py-4 text-slate-900 font-black text-sm flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center text-lg shadow-inner border border-slate-200">📍</div>
                                    <div>
                                        <p>{b.name}</p>
                                        <p className="text-[10px] text-slate-400 font-bold mt-0.5">{regions.find(r => r.id === b.region)?.name}</p>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-600 font-bold text-sm">{b.city}</td>
                                <td className="px-6 py-4 text-center">
                                    {b.mapsLink ? (
                                        <div className="flex flex-col items-center gap-1">
                                            <a href={b.mapsLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-orange-600 bg-orange-50 hover:bg-orange-600 hover:text-white border border-orange-200 px-3 py-1 rounded-lg text-xs font-black transition-all">
                                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" /></svg>
                                                <span>تم التحديد</span>
                                            </a>
                                            {b.coordinates && <span className="text-[9px] text-slate-400 font-mono tracking-tighter" dir="ltr">{b.coordinates.lat.toFixed(2)}, {b.coordinates.lng.toFixed(2)}</span>}
                                        </div>
                                    ) : <span className="text-slate-400 text-[10px] font-bold bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">غير محدد</span>}
                                </td>
                                <td className="px-6 py-4 text-center">
                                    <button onClick={() => toggleActive(b.id)} className={`cursor-pointer transition-transform hover:scale-105 ${b.active ? 'badge-success px-3 py-1 text-xs' : 'badge-danger px-3 py-1 text-xs'}`}>
                                        {b.active ? '🟢 تعمـل' : '🔴 متوقفة'}
                                    </button>
                                </td>
                                <td className="px-6 py-4 text-center">
                                    <button onClick={() => handleDelete(b.id)} className="text-red-500 hover:text-white hover:bg-red-500 px-3 py-1.5 rounded-lg text-xs font-bold opacity-0 group-hover:opacity-100 transition-all shadow-sm border border-red-100 hover:border-red-500">حذف نهائي</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <style>{`
              .hide-scrollbar::-webkit-scrollbar { display: none; }
              .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>
        </div>
    )
}
