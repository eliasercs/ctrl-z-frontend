import { useRef } from "react"
import { useFile } from "../context/FileContext"

export default function UploadBox() {

    const fileInputRef = useRef<HTMLInputElement | null>(null)

    const { setFile } = useFile()

    const handleFile = (file: File) => {
        setFile(file)
    }

    return <>
        <div
            onClick={() => fileInputRef.current?.click()}
            onDrop={(e) => {
                e.preventDefault()
                const file = e.dataTransfer.files[0]
                if (file) handleFile(file)
            }}
            onDragOver={(e) => e.preventDefault()}
            className="border-4 border-dashed border-black bg-surface-container-low p-8 flex flex-col items-center justify-center text-center group cursor-pointer hover:bg-surface-container-high transition-colors"
        >
            <span className="material-symbols-outlined text-5xl mb-4 group-hover:scale-110 transition-transform">
                cloud_upload
            </span>

            <p className="font-headline font-bold text-sm uppercase">
                Arrastra y suelta un archivo aquí
            </p>

            <p className="font-body text-xs text-zinc-500 mt-2">
                PNG, JPG o PDF inferior a 10MB
            </p>
        </div>

        {/* Input oculto */}
        <input
            ref={fileInputRef}
            type="file"
            accept=".png,.jpg,.jpeg,.pdf"
            className="hidden"
            onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) handleFile(file)
            }}
        />
    </>
}