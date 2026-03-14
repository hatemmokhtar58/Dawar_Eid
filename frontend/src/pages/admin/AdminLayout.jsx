import { NavLink, Outlet, useNavigate } from 'react-router-dom'

const navItems = [
    { to: '/admin', label: 'الرئيسية', icon: '📊', end: true },
    { to: '/admin/dawar-branches', label: 'فروع دوار', icon: '🏪' },
    { to: '/admin/cafe-brands', label: 'العلامات التجارية', icon: '🏷️' },
    { to: '/admin/cafe-branches', label: 'فروع المقاهي', icon: '☕' },
    { to: '/admin/distribution', label: 'التوزيع', icon: '🔄' },
    { to: '/admin/logs', label: 'السجلات', icon: '📋' },
]

export default function AdminLayout() {
    const navigate = useNavigate()
    return (
        <div className="min-h-screen flex bg-[#f8fafc]">
            {/* Dark Premium Sidebar with Animation */}
            <aside className="slide-sidebar w-64 fixed top-0 right-0 h-full flex flex-col z-20 bg-[#0f172a] border-l border-slate-800 shadow-[rgba(0,0,0,0.2)_0px_20px_30px]">

                {/* Logo Area */}
                <div className="p-6 border-b border-slate-800/80">
                    <div className="flex items-center gap-3">
                        <div className="w-16 h-16 bg-white rounded-xl shadow-lg shadow-orange-500/20 border border-orange-100 flex items-center justify-center overflow-hidden hover:scale-110 hover:rotate-3 transition-transform duration-500 cursor-default p-0.5">
                            <img src="/assets/Logo.webp" alt="دوار السعادة" className="w-full h-full object-contain drop-shadow-sm" />
                        </div>
                        <div>
                            <p className="text-white font-black text-base tracking-wide">دوار السعادة</p>
                            <p className="text-orange-400 text-[10px] font-black uppercase tracking-widest mt-0.5">لوحة تحكم الإدارة</p>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-3 space-y-1 mt-4 overflow-y-auto overflow-x-hidden">
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest px-4 mb-3 fade-in-item" style={{ animationDelay: '0.1s' }}>القائمة الرئيسية</p>
                    {navItems.map((item, index) => (
                        <NavLink key={item.to} to={item.to} end={item.end}
                            style={{ animationDelay: `${0.15 + (index * 0.05)}s` }}
                            className={({ isActive }) =>
                                `fade-in-item flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all duration-300 relative overflow-hidden group hover:-translate-x-1 ${isActive
                                    ? 'bg-gradient-to-l from-orange-500/10 to-transparent text-white border-r-4 border-orange-500 shadow-[inset_-4px_0_10px_rgba(249,115,22,0.1)]'
                                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border-r-4 border-transparent'
                                }`}>

                            {/* Active Item Shine Effect */}
                            {({ isActive }) => (
                                <>
                                    {isActive && <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />}
                                    <span className={`text-lg transition-transform duration-300 ${!isActive ? 'group-hover:scale-110 group-hover:text-orange-400' : ''}`}>{item.icon}</span>
                                    <span className="text-[13px] relative z-10">{item.label}</span>
                                </>
                            )}
                        </NavLink>
                    ))}
                    <style>{`@keyframes shimmer { 100% { transform: translateX(100%) } }`}</style>
                </nav>

                {/* Footer Area */}
                <div className="p-5 border-t border-slate-800/80 bg-slate-900/50 fade-in-item" style={{ animationDelay: '0.5s' }}>
                    <div className="flex items-center gap-2 px-2 mb-3">
                        <div className="pulse-dot" style={{ width: '8px', height: '8px' }} />
                        <div>
                            <p className="text-xs font-bold text-slate-300">النظام متصل</p>
                            <p className="text-[10px] text-slate-500 font-medium tracking-wide">تعمل جميع الخدمات</p>
                        </div>
                    </div>
                    <button onClick={() => navigate('/login')}
                        className="w-full flex items-center justify-center gap-2 px-3 py-3 rounded-xl text-[13px] font-bold text-slate-400 bg-slate-800 hover:bg-red-500/10 hover:text-red-400 transition-all border border-slate-700/50 hover:border-red-500/30 hover:-translate-y-0.5">
                        <span className="group-hover:scale-110 transition-transform text-sm">🚪</span><span>تسجيل الخروج</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 mr-64">
                <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-10 shadow-sm slide-up">
                    <h2 className="text-lg font-black text-slate-800">مرحباً بك في لوحة التحكم 👋</h2>
                    <div className="flex items-center gap-3 hover:scale-105 transition-transform cursor-pointer">
                        <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200 shadow-inner">مدير النظام</span>
                    </div>
                </header>
                <main className="p-8 max-w-[1400px] mx-auto min-h-[calc(100vh-4rem)]">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}
