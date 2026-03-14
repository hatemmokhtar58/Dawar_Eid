import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login as apiLogin } from '../api/services'

const roles = [
    { id: 'dawar', label: 'موظف فرع دوار', sub: 'كاشير المتجر', icon: '🏪', color: 'text-orange-600 bg-orange-50' },
    { id: 'cafe', label: 'كافيه / مقهى', sub: 'كاشير المقهى', icon: '☕', color: 'text-rose-600 bg-rose-50' },
    { id: 'admin', label: 'المشرف العام', sub: 'لوحة التحكم', icon: '⚙️', color: 'text-indigo-600 bg-indigo-50' },
]

export default function LoginPage() {
    const navigate = useNavigate()
    const [selectedRole, setSelectedRole] = useState(null)
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleLogin = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            const res = await apiLogin({ username, password })
            const { token, user, branch, brand } = res.data

            localStorage.setItem('token', token)
            localStorage.setItem('user', JSON.stringify(user))
            if (branch) localStorage.setItem('branch', JSON.stringify(branch))
            if (brand)  localStorage.setItem('brand',  JSON.stringify(brand))

            if (user.role === 'admin')      navigate('/admin')
            else if (user.role === 'dawar') navigate('/dawar')
            else                            navigate('/cafe')
        } catch (err) {
            setError(err.response?.data?.message || 'اسم المستخدم أو كلمة المرور غلط')
        } finally {
            setLoading(false)
        }
    }


    const role = roles.find(r => r.id === selectedRole)

    return (
        <div className="bg-clean min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-md relative z-10">
                {/* Logo */}
                <div className="text-center mb-8 slide-up">
                    <div className="inline-flex items-center justify-center w-32 h-32 rounded-3xl bg-white shadow-xl shadow-orange-500/20 border-2 border-orange-50 mb-6 p-0.5 overflow-hidden hover:scale-105 transition-transform duration-500">
                        <img src="/assets/Logo.webp" alt="دوار السعادة" className="w-full h-full object-contain drop-shadow-md" />
                    </div>
                    <h1 className="text-3xl font-black text-slate-900 mb-1">دوار السعادة</h1>
                    <p className="text-slate-500 text-sm font-medium">نظام إدارة كوبونات الضيافة</p>
                </div>

                <div className="card-static p-8 slide-up" style={{ animationDelay: '0.1s' }}>
                    {!selectedRole ? (
                        <>
                            <p className="text-center text-slate-500 text-sm mb-6 font-bold">اختر نوع الدخول</p>
                            <div className="space-y-3">
                                {roles.map((r, i) => (
                                    <button
                                        key={r.id}
                                        onClick={() => setSelectedRole(r.id)}
                                        className="w-full flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200 hover:border-orange-300 transition-all duration-300 group cursor-pointer hover:shadow-md"
                                        style={{ animationDelay: `${0.15 + i * 0.06}s` }}
                                    >
                                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300 ${r.color}`}>
                                            {r.icon}
                                        </div>
                                        <div className="text-right">
                                            <p className="text-slate-900 font-bold text-base">{r.label}</p>
                                            <p className="text-slate-500 text-xs">{r.sub}</p>
                                        </div>
                                        <span className="mr-auto text-slate-300 group-hover:text-orange-500 group-hover:-translate-x-1 transition-all text-lg">←</span>
                                    </button>
                                ))}
                            </div>
                        </>
                    ) : (
                        <div className="slide-up">
                            <button
                                onClick={() => { setSelectedRole(null); setError(''); setUsername(''); setPassword('') }}
                                className="flex items-center gap-2 text-slate-400 hover:text-orange-600 mb-5 transition-colors text-sm font-medium"
                            >
                                <span className="text-lg">→</span> <span>تغيير نوع الحساب</span>
                            </button>

                            <div className="flex items-center gap-3 mb-6 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${role?.color}`}>
                                    {role?.icon}
                                </div>
                                <div>
                                    <p className="text-slate-900 font-bold text-sm">{role?.label}</p>
                                    <p className="text-slate-500 text-xs">{role?.sub}</p>
                                </div>
                            </div>

                            <form onSubmit={handleLogin} className="space-y-4">
                                <div>
                                    <label className="block text-slate-700 text-sm mb-2 font-bold">اسم المستخدم</label>
                                    <input type="text" value={username} onChange={e => setUsername(e.target.value)}
                                        placeholder="أدخل اسم المستخدم" className="input-clean text-right" required />
                                </div>
                                <div>
                                    <label className="block text-slate-700 text-sm mb-2 font-bold">كلمة المرور</label>
                                    <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                                        placeholder="••••••••" className="input-clean text-right" required />
                                </div>

                                {error && (
                                    <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-600 text-sm slide-up">
                                        <span>⚠️</span> {error}
                                    </div>
                                )}

                                <button type="submit" disabled={loading} className="btn-primary w-full text-lg mt-2">
                                    {loading ? <span className="flex items-center justify-center gap-2"><span className="animate-spin">⏳</span> جاري التحقق...</span> : '🔐 دخول'}
                                </button>
                            </form>
                        </div>
                    )}
                </div>

                <p className="text-center text-slate-400 text-xs mt-8">© 2026 هوزن تك · دوار السعادة</p>
            </div>
        </div>
    )
}
