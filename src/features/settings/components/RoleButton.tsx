export default function RoleButton() {
    return <div
        className="px-3 py-1 bg-white border-2 border-black font-bold text-xs uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1">
        Administrador
        <button className="text-error hover:scale-110 transition-transform" onClick={() => {

        }}>
            <span className="material-symbols-outlined text-md">close</span>
        </button>
    </div>
}