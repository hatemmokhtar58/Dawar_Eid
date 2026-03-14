import { useState, useRef, useEffect } from 'react';

export default function CustomSelect({ options, value, onChange, placeholder, icon }) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Find the currently selected option
    const selectedOption = options.find(opt => opt.value === value);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full flex items-center justify-between input-clean bg-white shadow-sm py-2.5 px-4 text-sm font-bold text-slate-700 transition-all ${isOpen ? 'border-orange-500 ring-4 ring-orange-500/10' : 'hover:border-slate-300'
                    }`}
            >
                <div className="flex items-center gap-2">
                    {icon && <span className="text-orange-500">{icon}</span>}
                    <span className={selectedOption ? 'text-slate-900' : 'text-slate-400'}>
                        {selectedOption ? selectedOption.label : placeholder}
                    </span>
                </div>
                <div className={`p-1 rounded-md transition-colors ${isOpen ? 'bg-orange-50 text-orange-600' : 'text-slate-400 bg-slate-50'}`}>
                    <svg
                        className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="absolute z-50 w-full mt-2 bg-white/95 backdrop-blur-xl border border-slate-200/80 rounded-2xl shadow-[0_12px_40px_-10px_rgba(0,0,0,0.15)] overflow-hidden transform-gpu origin-top transition-all" style={{ animation: 'openDropdown 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards' }}>
                    <ul className="max-h-60 overflow-y-auto p-2 space-y-1 hide-scrollbar">
                        {options.map((option) => (
                            <li key={option.value}>
                                <button
                                    type="button"
                                    onClick={() => {
                                        onChange(option.value);
                                        setIsOpen(false);
                                    }}
                                    className={`w-full text-right px-4 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-between group ${value === option.value
                                            ? 'bg-orange-50 text-orange-700 shadow-sm border border-orange-100/50'
                                            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent'
                                        }`}
                                >
                                    <span className="relative z-10">{option.label}</span>
                                    {value === option.value && (
                                        <svg className="w-4 h-4 text-orange-500 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    )}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            <style>{`
              @keyframes openDropdown {
                from { opacity: 0; transform: translateY(-10px) scale(0.98); }
                to { opacity: 1; transform: translateY(0) scale(1); }
              }
            `}</style>
        </div>
    );
}
