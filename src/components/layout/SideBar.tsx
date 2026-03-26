import Button from "../ui/buttons/Button";

export default function SideBar() {
    return (
        <aside className="flex flex-col h-screen sticky left-0 top-0 w-64 border-r-4 border-black bg-surface-container-low">
            <div className="p-6 border-b-4 border-black">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-black border-2 border-black flex items-center justify-center text-white">
                        <span
                            className="material-symbols-outlined"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                            architecture
                        </span>
                    </div>
                    <div>
                        <h1 className="font-headline font-black text-black text-lg tracking-tighter">ARCHITECT_V1</h1>
                        <p className="font-label text-[10px] uppercase text-zinc-500 flex items-center gap-1">
                            <span className="w-2 h-2 bg-green-500 rounded-full"></span> Online
                        </p>
                    </div>
                </div>
            </div>
            <nav className="flex-1 py-4">
                <a className="flex items-center gap-3 text-black m-2 p-3 border-2 border-transparent font-label font-medium uppercase text-xs hover:border-black hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-100" href="#">
                    <span className="material-symbols-outlined">dashboard</span>
                    Dashboard
                </a>
                <a className="flex items-center gap-3 bg-black text-white m-2 p-3 border-2 border-black font-label font-medium uppercase text-xs shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-100" href="#">
                    <span
                        className="material-symbols-outlined"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                        campaign
                    </span>
                    Publisher
                </a>
                <a className="flex items-center gap-3 text-black m-2 p-3 border-2 border-transparent font-label font-medium uppercase text-xs hover:border-black hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-100" href="#">
                    <span className="material-symbols-outlined">settings</span>
                    Settings
                </a>
                <a className="flex items-center gap-3 text-black m-2 p-3 border-2 border-transparent font-label font-medium uppercase text-xs hover:border-black hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-100" href="#">
                    <span className="material-symbols-outlined">description</span>
                    Logs
                </a>
            </nav>
            <div className="p-4 mt-auto">
                <a className="flex items-center gap-3 text-black mt-4 p-3 border-2 border-transparent font-label font-medium uppercase text-xs hover:text-error transition-all" href="#">
                    <span className="material-symbols-outlined">logout</span>
                    Logout
                </a>
            </div>
        </aside>
    );
}