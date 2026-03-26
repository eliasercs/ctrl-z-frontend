import { useFile } from "../context/FileContext"

export default function FileSelected() {

    const { file, setFile } = useFile()

    if (!file) return <div className="flex items-center justify-between p-3 border-2 border-black bg-white">
        <div className="flex items-center gap-3">
            <p className="font-body text-sm text-zinc-500">No hay ningún archivo seleccionado.</p>
        </div>
    </div> 

    const filename = file.name
    // obtener extensión del archivo
    const fileExtension = filename.split('.').pop() ?? ""
    const image = ["png", "jpg", "jpeg"]

    return <div className="flex items-center justify-between p-3 border-2 border-black bg-white">
        <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-zinc-400">
                {image.includes(fileExtension) ? "image" : "draft"}
            </span>
            <span
                className="font-body font-bold text-xs truncate max-w-[120px]">{filename}</span>
        </div>
        <button className="text-error hover:scale-110 transition-transform" onClick={() => {
            setFile(null)
        }}>
            <span className="material-symbols-outlined text-lg">close</span>
        </button>
    </div>
}