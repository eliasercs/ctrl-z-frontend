import { FileProvider } from "../context/FileContext";
import FileSelected from "./FileSelected";
import Markdown from "./Markdown";
import UploadBox from "./UploadBox";

export default function Content() {
    return <div className="p-10 space-y-10 max-w-6xl mx-auto w-full">
        <div className="space-y-2">
            <h2 className="font-headline font-black text-6xl uppercase tracking-tighter text-black">Publicador de mensajes</h2>
            <p className="font-body text-zinc-600 max-w-2xl text-lg">Envía notificaciones y actualizaciones en formato de texto enriquecido directamente a los canales de tu servidor de Discord con una segmentación precisa.</p>
        </div>
        <div className="grid grid-cols-12 gap-8 items-start">
            <div className="col-span-12 lg:col-span-8 space-y-8">
                <div className="bg-white border-4 border-black p-6 neo-shadow">
                    <label
                        className="font-label font-bold uppercase text-xs mb-3 block tracking-widest text-zinc-500">Canal de destino</label>
                    <div className="relative group">
                        <button
                            className="w-full flex items-center justify-between bg-surface-container-low border-2 border-black p-4 font-headline font-bold text-lg neo-shadow group-hover:neo-shadow-active transition-all">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined">tag</span>
                                <span>Selecciona un canal de texto</span>
                            </div>
                            <span className="material-symbols-outlined">expand_more</span>
                        </button>
                        <div
                            className="hidden group-hover:block absolute top-full left-0 right-0 bg-white border-2 border-black mt-1 z-20 neo-shadow">
                            <div
                                className="p-3 hover:bg-black hover:text-white flex items-center gap-3 cursor-pointer transition-colors">
                                <span className="material-symbols-outlined text-sm">tag</span>
                                <span className="font-body font-semibold">#general-chat</span>
                            </div>
                            <div
                                className="p-3 hover:bg-black hover:text-white flex items-center gap-3 cursor-pointer transition-colors">
                                <span className="material-symbols-outlined text-sm">lock</span>
                                <span className="font-body font-semibold">#admin-only</span>
                            </div>
                            <div
                                className="p-3 hover:bg-black hover:text-white flex items-center gap-3 cursor-pointer transition-colors">
                                <span className="material-symbols-outlined text-sm">tag</span>
                                <span className="font-body font-semibold">#patch-notes</span>
                            </div>
                        </div>
                    </div>
                </div>
                <Markdown />
            </div>
            <div className="col-span-12 lg:col-span-4 space-y-8">
                <FileProvider>
                    <div className="bg-white border-4 border-black p-6 neo-shadow">
                        <label
                            className="font-label font-bold uppercase text-xs mb-3 block tracking-widest text-zinc-500">Archivos adjuntos</label>
                        <UploadBox />
                        <div className="mt-6 space-y-3">
                            <FileSelected />
                        </div>
                    </div>
                </FileProvider>

                <div className="bg-white border-4 border-black p-6 neo-shadow space-y-4">
                    <label
                        className="font-label font-bold uppercase text-xs mb-1 block tracking-widest text-zinc-500">Programación</label>
                    <div className="flex flex-col gap-3">
                        <label className="flex items-center gap-3 cursor-pointer group">
                            <input className="hidden" name="sched" type="radio" />
                            <div
                                className="w-6 h-6 border-2 border-black bg-white flex items-center justify-center group-hover:bg-zinc-100">
                                <div className="w-3 h-3 bg-black"></div>
                            </div>
                            <span className="font-body font-bold text-sm">Enviar de inmediato</span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer group opacity-50">
                            <input className="hidden" name="sched" type="radio" />
                            <div
                                className="w-6 h-6 border-2 border-black bg-white flex items-center justify-center group-hover:bg-zinc-100">
                                <div className="w-3 h-3 bg-black hidden"></div>
                            </div>
                            <span className="font-body font-bold text-sm">Programar para más tarde</span>
                        </label>
                    </div>
                </div>
                <button
                    className="w-full py-8 steel-gradient text-white border-4 border-black font-headline font-black text-2xl uppercase tracking-tighter neo-shadow-lg hover:neo-shadow transition-all group">
                    <span className="flex items-center justify-center gap-4">
                        Enviar mensaje
                        <span
                            className="material-symbols-outlined text-3xl group-hover:translate-x-2 transition-transform">rocket_launch</span>
                    </span>
                </button>
            </div>
        </div>
    </div>
}