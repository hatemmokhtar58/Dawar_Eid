import { useState, useEffect } from 'react'
import { getLogs } from '../../api/services'

export default function AdminLogs() {
    const [logs, setLogs] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [filter, setFilter] = useState('all')

    const fetchLogs = async () => {
        setLoading(true)
        try {
            const params = {}
            if (filter !== 'all') params.status = filter
            if (search.length >= 3) params.search = search
            const res = await getLogs(params)
            setLogs(res.data.data)
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchLogs()
    }, [filter])

    // Local filter for search (instant feedback while typing)
    const filtered = logs.filter(l => {
        if (!search) return true
        return l.phone?.includes(search) || l.cafe?.includes(search) || l.dawarBranch?.includes(search)
    })

    return (
        <div className="slide-up">
            <div className="mb-8">
                <h1 className="text-2xl font-black text-slate-900 mb-1 tracking-tight">سجلات العمليات 📋</h1>
                <p className="text-slate-500 font-medium text-sm">تتبع حركة أكواد الضيافة والإرسال المباشر لحظة بلحظة</p>
            </div>

            <div className="flex gap-4 mb-6 flex-wrap bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex-1 min-w-[250px] relative">
                    <span className="absolute right-4 top-3 text-slate-400 text-lg">🔍</span>
                    <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="بحث برقم الجوال، اسم الكافيه، أو فرع دوار..."
                        className="input-clean bg-slate-50 hover:bg-white focus:bg-white pl-4 pr-10 border-slate-200 shadow-inner py-3 text-sm font-medium" />
                </div>
                <div className="flex bg-slate-100 p-1.5 rounded-xl border border-slate-200 shadow-inner">
                    {[{ v: 'all', l: 'جميع العمليات' }, { v: 'sent', l: 'مُرسلة بانتظار العميل ⏳' }, { v: 'redeemed', l: 'مُكتملة (مُستبدلة) ✅' }].map(f => (
                        <button key={f.v} onClick={() => setFilter(f.v)}
                            className={`px-5 py-2.5 rounded-lg text-xs font-black transition-all duration-300 ${filter === f.v ? 'bg-white text-orange-600 shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-slate-200' : 'text-slate-500 hover:text-slate-800'}`}>{f.l}</button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
                {[{ t: 'إجمالي العمليات المفلترة', v: filtered.length, bg: 'bg-white', text: 'text-slate-800', border: 'border-slate-200', icon: '📋' },
                { t: 'عمليات استبدال ناجحة', v: filtered.filter(l => l.status === 'redeemed').length, bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', icon: '✅' },
                { t: 'عمليات بانتظار الاستبدال', v: filtered.filter(l => l.status === 'sent').length, bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-200', icon: '⏳' }
                ].map(s => (
                    <div key={s.t} className={`card-static px-6 py-5 flex items-center justify-between ${s.border} ${s.bg}`}>
                        <div>
                            <p className={`text-3xl font-black tracking-tighter ${s.text}`}>{s.v}</p>
                            <p className={`mt-1 font-bold text-xs opacity-80 ${s.text}`}>{s.t}</p>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-white/60 flex items-center justify-center text-2xl shadow-sm border border-black/5">{s.icon}</div>
                    </div>
                ))}
            </div>

            <div className="card-static overflow-hidden shadow-sm border border-slate-200">
                {loading ? (
                    <div className="p-12 text-center text-slate-400 font-black text-lg">جاري التحميل...</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-right">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-200 text-xs">
                                    <th className="px-6 py-4 text-slate-500 font-black uppercase tracking-wider whitespace-nowrap">رقم الجوال</th>
                                    <th className="px-6 py-4 text-slate-500 font-black uppercase tracking-wider whitespace-nowrap">وجهة الضيافة (الكافيه)</th>
                                    <th className="px-6 py-4 text-slate-500 font-black uppercase tracking-wider whitespace-nowrap">مصدر الكوبون (دوار)</th>
                                    <th className="px-6 py-4 text-slate-500 font-black uppercase tracking-wider whitespace-nowrap">وقت الإرسال</th>
                                    <th className="px-6 py-4 text-slate-500 font-black uppercase tracking-wider whitespace-nowrap">وقت الاسترداد</th>
                                    <th className="px-6 py-4 text-slate-500 font-black uppercase tracking-wider whitespace-nowrap">الحالة</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 bg-white">
                                {filtered.length === 0 ? (
                                    <tr><td colSpan={6} className="px-6 py-12 text-center text-slate-400 font-black text-lg">لا توجد سجلات</td></tr>
                                ) : filtered.map((l, i) => (
                                    <tr key={i} className="hover:bg-slate-50/80 transition-colors">
                                        <td className="px-6 py-4 text-slate-900 font-mono font-black text-sm tracking-wider">{l.phone}</td>
                                        <td className="px-6 py-4 text-slate-800 font-bold text-sm">{l.cafe}</td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center gap-1.5 bg-slate-100 border border-slate-200 px-2 py-1 rounded-lg text-slate-600 font-bold text-xs">{l.dawarBranch}</span>
                                        </td>
                                        <td className="px-6 py-4 text-slate-500 font-bold text-xs" dir="ltr">{l.sentAt}</td>
                                        <td className="px-6 py-4 font-bold text-xs" dir="ltr">
                                            {l.redeemedAt ? <span className="text-emerald-600">{l.redeemedAt}</span> : <span className="text-slate-300 font-normal">— لا يوجد —</span>}
                                        </td>
                                        <td className="px-6 py-4"><span className={`${l.status === 'redeemed' ? 'badge-success' : 'badge-warning'} px-3 py-1 text-xs`}>{l.status === 'redeemed' ? '✅ مُستبدل' : '⏳ مُرسل'}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    )
}
