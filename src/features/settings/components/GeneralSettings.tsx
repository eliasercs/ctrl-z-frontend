export default function GeneralSettings() {
    return <div
        className="bg-surface-container-lowest border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <h3 className="text-xl font-extrabold uppercase mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined" data-icon="tune">tune</span>
            Core Config
        </h3>
        <div className="space-y-6">
            <div className="space-y-2">
                <label className="block text-xs font-black uppercase tracking-widest text-neutral-500">Bot
                    Prefix</label>
                <input
                    className="w-full border-4 border-black p-3 font-mono text-xl focus:ring-0 focus:border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                    type="text" value="!" />
            </div>
            <div className="space-y-2">
                <label className="block text-xs font-black uppercase tracking-widest text-neutral-500">Bot
                    Status</label>
                <div className="grid grid-cols-1 gap-2">
                    <button
                        className="flex items-center justify-between px-4 py-3 border-2 border-black bg-black text-white font-bold">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                            ONLINE
                        </div>
                        <span className="material-symbols-outlined text-sm" data-icon="check">check</span>
                    </button>
                    <button
                        className="flex items-center gap-2 px-4 py-3 border-2 border-black hover:bg-neutral-100 font-bold">
                        <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                        IDLE
                    </button>
                    <button
                        className="flex items-center gap-2 px-4 py-3 border-2 border-black hover:bg-neutral-100 font-bold">
                        <div className="w-3 h-3 rounded-full bg-error"></div>
                        DND
                    </button>
                </div>
            </div>
        </div>
    </div>
}