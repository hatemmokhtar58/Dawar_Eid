import { useState, useEffect } from 'react'
import { getDistribution, saveDistribution } from '../../api/services'

const regions = [
    { id: 'all', name: 'جميع المناطق' },
    { id: 'central', name: 'المنطقة الوسطى' },
    { id: 'eastern', name: 'المنطقة الشرقية' },
    { id: 'western', name: 'المنطقة الغربية' },
    { id: 'northern', name: 'المنطقة الشمالية' },
    { id: 'southern', name: 'المنطقة الجنوبية' },
]

const getDistance = (coord1, coord2) => {
    if (!coord1 || !coord2 || !coord1.lat || !coord2.lat) return null
    const R = 6371
    const dLat = (coord2.lat - coord1.lat) * Math.PI / 180
    const dLon = (coord2.lng - coord1.lng) * Math.PI / 180
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(coord1.lat * Math.PI / 180) * Math.cos(coord2.lat * Math.PI / 180) * Math.sin(dLon / 2) ** 2
    return (R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(1)
}

export default function AdminDistribution() {
    const [branches, setBranches] = useState([])
    const [cafes, setCafes] = useState([])
    const [mapping, setMapping] = useState({})
    const [activeRegion, setActiveRegion] = useState('all')
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)

    useEffect(() => {
        getDistribution()
            .then(res => {
                const { branches: b, cafes: c } = res.data
                setBranches(b)
                setCafes(c)
                // Build mapping from loaded data
                const m = {}
                b.forEach(br => { m[br.id] = br.cafes.map(cafe => cafe.id) })
                setMapping(m)
            })
            .catch(console.error)
            .finally(() => setLoading(false))
    }, [])

    const toggle = (bId, cId) => setMapping(prev => {
        const cur = prev[bId] || []
        return { ...prev, [bId]: cur.includes(cId) ? cur.filter(id => id !== cId) : [...cur, cId] }
    })

    const handleSave = async () => {
        setSaving(true)
        try {
            await saveDistribution(mapping)
            alert('✅ تم حفظ التوزيع بنجاح')
        } catch (err) {
            alert('❌ حدث خطأ أثناء الحفظ')
        } finally {
            setSaving(false)
        }
    }

    const autoSuggest = (bId, branchCoords) => {
        if (!branchCoords?.lat) return alert('لا توجد إحداثيات لهذا الفرع')
        const nearbyCafeIds = cafes.filter(c => {
            const dist = getDistance(branchCoords, c)
            return dist !== null && dist < 15
        }).map(c => c.id)
        if (!nearbyCafeIds.length) return alert('لم يتم العثور على مقاهي ضمن 15 كم')
        setMapping(prev => ({ ...prev, [bId]: [...new Set([...(prev[bId] || []), ...nearbyCafeIds])] }))
    }

    const filteredCafes = activeRegion === 'all' ? cafes : cafes.filter(c => c.region === activeRegion)

    if (loading) return <div className="flex items-center justify-center h-64 text-slate-400 text-lg font-bold">جاري التحميل...</div>

    return (
        <div className="slide-up">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 mb-1 tracking-tight">النطاق الجغرافي للضيافة 🔄</h1>
                    <p className="text-slate-500 font-medium text-sm">تخصيص فروع المقاهي لكل فرع دوار</p>
                </div>
                <button onClick={handleSave} disabled={saving}
                    className="bg-orange-600 hover:bg-orange-700 text-white font-black px-6 py-3 rounded-xl shadow-md transition-colors disabled:opacity-50">
                    {saving ? '⏳ جاري الحفظ...' : '💾 حفظ التوزيع'}
                </button>
            </div>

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

            <div className="space-y-6">
                {branches.map(db => (
                    <div key={db.id} className="card-static overflow-hidden shadow-sm border border-slate-200">
                        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-orange-100/50 text-orange-600 flex items-center justify-center text-xl border border-orange-200">🏪</div>
                                <div>
                                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">نقاط البيع (دوار)</p>
                                    <h2 className="text-slate-900 font-black text-lg">{db.name}</h2>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <button onClick={() => autoSuggest(db.id, db)} className="flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white px-4 py-2.5 rounded-xl text-xs font-black transition-all">
                                    📍 تحديد أقرب المقاهي تلقائياً
                                </button>
                                <div className="bg-white border border-slate-200 px-4 py-2 rounded-xl shadow-sm flex items-center gap-3">
                                    <span className="text-slate-500 text-[10px] font-bold">نقاط الاسترداد</span>
                                    <span className="text-xl font-black text-orange-600 bg-orange-50 px-3 py-1 rounded-lg border border-orange-100">{(mapping[db.id] || []).length}</span>
                                </div>
                            </div>
                        </div>
                        <div className="p-6 bg-white">
                            {filteredCafes.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-10 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                                    <span className="text-4xl mb-3 opacity-50">📍</span>
                                    <p className="text-slate-500 font-bold text-sm">لا توجد مقاهي في {regions.find(r => r.id === activeRegion)?.name}</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                    {filteredCafes.map(c => {
                                        const sel = (mapping[db.id] || []).includes(c.id)
                                        const dist = getDistance({ lat: db.lat, lng: db.lng }, { lat: c.lat, lng: c.lng })
                                        const isVeryClose = dist !== null && dist < 5

                                        return (
                                            <button key={c.id} onClick={() => toggle(db.id, c.id)}
                                                className={`group flex items-start gap-3 p-4 rounded-xl border-2 text-right transition-all duration-300 ${sel ? 'bg-orange-50/30 border-orange-500 shadow-md -translate-y-0.5' : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'}`}>
                                                <div className={`mt-0.5 w-5 h-5 rounded flex-shrink-0 flex items-center justify-center border-2 transition-all ${sel ? 'bg-orange-500 border-orange-500 text-white scale-110' : 'bg-slate-50 border-slate-300'}`}>
                                                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-start justify-between gap-2">
                                                        <p className={`text-sm tracking-tight ${sel ? 'text-slate-900 font-black' : 'text-slate-700 font-bold'}`}>{c.name}</p>
                                                        {dist && <span className={`text-[10px] font-black px-1.5 py-0.5 rounded whitespace-nowrap ${isVeryClose ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-slate-100 text-slate-500'}`} dir="ltr">{dist} km</span>}
                                                    </div>
                                                     <p className={`text-[10px] mt-1 font-bold ${sel ? 'text-orange-600' : 'text-slate-500'}`}>{c.brand?.name || c.brand}</p>
                                                </div>
                                            </button>
                                        )
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
