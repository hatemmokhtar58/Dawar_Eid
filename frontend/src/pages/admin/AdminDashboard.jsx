import { useState, useEffect } from 'react'
import { getDashboardStats as getDashboard } from '../../api/services'

const colors = {
    blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-100', iconBg: 'bg-blue-500', shadow: 'shadow-blue-500/20' },
    emerald: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-100', iconBg: 'bg-emerald-500', shadow: 'shadow-emerald-500/20' },
    orange: { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-100', iconBg: 'bg-orange-600', shadow: 'shadow-orange-600/20' },
    purple: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-100', iconBg: 'bg-purple-500', shadow: 'shadow-purple-500/20' },
    amber: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-100', iconBg: 'bg-amber-500', shadow: 'shadow-amber-500/20' },
    rose: { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-100', iconBg: 'bg-rose-500', shadow: 'shadow-rose-500/20' },
}

export default function AdminDashboard() {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        getDashboard()
            .then(res => setData(res.data))
            .catch(console.error)
            .finally(() => setLoading(false))
    }, [])

    if (loading) return <div className="flex items-center justify-center h-64 text-slate-400 text-lg font-bold">جاري التحميل...</div>

    const stats = data ? [
        { label: 'إجمالي الكوبونات المُرسلة', value: data.stats.total_sent.toLocaleString(), icon: '📤', color: 'blue' },
        { label: 'الكوبونات المُستبدَلة', value: data.stats.total_redeemed.toLocaleString(), icon: '✅', color: 'emerald' },
        { label: 'بانتظار الاستبدال', value: data.stats.total_pending.toLocaleString(), icon: '⏳', color: 'orange' },
        { label: 'فروع دوار السعادة', value: data.stats.total_branches, icon: '🏪', color: 'purple' },
        { label: 'فروع المقاهي المعتمدة', value: data.stats.total_cafes, icon: '☕', color: 'rose' },
    ] : []

    const rate = data?.stats.redemption_rate ?? 0

    return (
        <div className="slide-up">
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 mb-1 tracking-tight">نظرة عامة</h1>
                    <p className="text-slate-500 font-medium text-sm">إحصائيات الأداء واستخدام الكوبونات</p>
                </div>
                <div className="bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm flex items-center gap-2">
                    <span className="text-lg">📅</span>
                    <span className="text-slate-700 font-bold text-sm">{new Date().toLocaleDateString('ar-SA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
                {stats.map((s, i) => {
                    const c = colors[s.color]
                    return (
                        <div key={s.label} className="card-static p-6 hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden group">
                            <div className={`absolute top-0 right-0 w-24 h-24 rounded-bl-full opacity-10 ${c.bg} transition-transform group-hover:scale-110`} />
                            <div className="flex items-start justify-between mb-4 relative z-10">
                                <div className={`w-12 h-12 rounded-xl ${c.iconBg} text-white flex items-center justify-center text-2xl shadow-lg ${c.shadow}`}>{s.icon}</div>
                                <div className="bg-slate-50 border border-slate-100 px-2 py-1 rounded-full text-[10px] font-bold text-slate-500">مباشر</div>
                            </div>
                            <div className="relative z-10">
                                <p className="text-3xl font-black text-slate-900 mb-1 tracking-tighter">{s.value}</p>
                                <p className="text-slate-500 font-bold text-sm">{s.label}</p>
                            </div>
                        </div>
                    )
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="card-static p-6 border border-emerald-100 bg-gradient-to-br from-white to-emerald-50">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-slate-900 font-black text-lg mb-0.5">معدل الاستبدال</p>
                            <p className="text-slate-600 text-xs font-medium">نسبة الكوبونات التي تم استهلاكها بنجاح</p>
                        </div>
                        <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-lg border border-emerald-200">📈</div>
                    </div>
                    <div className="flex items-end gap-2 mb-4">
                        <p className="text-4xl font-black text-emerald-600 tracking-tighter">{rate}%</p>
                        <p className="text-emerald-700 font-bold text-sm pb-1">نجاح</p>
                    </div>
                    <div className="h-4 bg-white rounded-full overflow-hidden p-0.5 shadow-inner border border-slate-200">
                        <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500 transition-all duration-1000"
                            style={{ width: `${rate}%` }} />
                    </div>
                </div>

                <div className="card-static overflow-hidden lg:col-span-2">
                    <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white">
                        <div>
                            <h2 className="text-slate-900 font-black text-lg mb-0.5">آخر العمليات المباشرة</h2>
                            <p className="text-slate-500 text-xs font-medium">سجل الإرسال والاستبدال</p>
                        </div>
                    </div>
                    <div className="divide-y divide-slate-50 bg-white p-1">
                        {(data?.recent_logs || []).map((log, i) => (
                            <div key={i} className="flex items-center justify-between px-5 py-3 rounded-xl hover:bg-slate-50 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-sm font-black text-slate-400">{i + 1}</div>
                                    <div>
                                        <p className="text-slate-900 font-black text-sm font-mono tracking-wide">{log.phone}</p>
                                        <div className="flex items-center gap-1 mt-0.5">
                                            <span className="text-slate-500 text-[10px] font-bold bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">{log.cafe}</span>
                                            <span className="text-slate-400 text-[10px] font-bold">—</span>
                                            <span className="text-slate-500 text-[10px] font-bold bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">{log.branch}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end gap-1.5">
                                    <span className={log.status === 'redeemed' ? 'badge-success text-xs px-2.5 py-0.5' : 'badge-warning text-xs px-2.5 py-0.5'}>
                                        {log.status === 'redeemed' ? '✅ مُستبدل الكوبون' : '⏳ كوبون مُرسل'}
                                    </span>
                                    <span className="text-slate-400 text-[10px] font-bold">{log.sent_at}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
