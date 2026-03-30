export default function WelcomeMessage() {
    return <div
        className="bg-white border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
            <span className="material-symbols-outlined text-9xl" data-icon="waving_hand">waving_hand</span>
        </div>
        <div className="flex justify-between items-start mb-10">
            <div>
                <h3 className="text-3xl font-black uppercase tracking-tighter">Welcome Messages</h3>
                <p className="text-neutral-600 font-medium">Automate greetings for new architectural units.
                </p>
            </div>
            <div className="flex items-center gap-3">
                <span
                    className="text-xs font-black uppercase tracking-widest text-neutral-500">Enable</span>
                <button className="w-16 h-8 bg-black border-2 border-black flex items-center px-1">
                    <div
                        className="w-6 h-6 bg-white border-2 border-black translate-x-8 transition-transform">
                    </div>
                </button>
            </div>
        </div>
        <div className="space-y-8 relative z-10">
            <div className="space-y-3">
                <label className="block text-sm font-black uppercase tracking-widest">Select Welcome
                    Channel</label>
                <div className="relative">
                    <select
                        className="w-full border-4 border-black p-4 font-bold appearance-none focus:ring-0 focus:border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                        <option>#general</option>
                        <option>#welcome-hall</option>
                        <option>#new-members</option>
                        <option>#arrivals</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                        <span className="material-symbols-outlined font-black"
                            data-icon="expand_more">expand_more</span>
                    </div>
                </div>
            </div>
            <div className="space-y-3">
                <div className="flex justify-between items-end">
                    <label className="block text-sm font-black uppercase tracking-widest">Welcome Message
                        Template</label>
                    <div className="flex gap-2">
                        <span
                            className="text-[10px] bg-neutral-200 px-2 py-0.5 font-bold border border-black uppercase">Markdown
                            Enabled</span>
                        <span
                            className="text-[10px] bg-neutral-200 px-2 py-0.5 font-bold border border-black uppercase">Preview</span>
                    </div>
                </div>
                <div className="relative">
                    <textarea
                        className="w-full border-4 border-black p-6 font-mono text-sm focus:ring-0 focus:border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] placeholder:text-neutral-400"
                        placeholder="¡Hola, {user}! Bienvenido a {server_name}. Lee {rules} para empezar."
                        rows={8}
                    ></textarea>
                    <div className="mt-4 flex flex-wrap gap-2">
                        <button
                            className="bg-neutral-100 border border-black px-2 py-1 text-[10px] font-bold uppercase hover:bg-black hover:text-white transition-colors">user</button>
                        <button
                            className="bg-neutral-100 border border-black px-2 py-1 text-[10px] font-bold uppercase hover:bg-black hover:text-white transition-colors">server_name</button>
                        <button
                            className="bg-neutral-100 border border-black px-2 py-1 text-[10px] font-bold uppercase hover:bg-black hover:text-white transition-colors">member_count</button>
                        <button
                            className="bg-neutral-100 border border-black px-2 py-1 text-[10px] font-bold uppercase hover:bg-black hover:text-white transition-colors">channel_mention</button>
                    </div>
                </div>
            </div>
            <div className="pt-6 border-t-4 border-black flex justify-end gap-4">
                <button
                    className="px-8 py-3 font-black uppercase border-4 border-black hover:bg-neutral-100 transition-colors">Discard</button>
                <button
                    className="px-10 py-3 bg-black text-white font-black uppercase border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all">Save
                    Changes</button>
            </div>
        </div>
    </div>
}