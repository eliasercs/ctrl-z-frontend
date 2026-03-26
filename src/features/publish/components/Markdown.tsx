import { useRef, useState } from "react"
import MarkdownStyle from "./MarkdownStyle";

export default function Markdown() {

    const [charCount, setCharCount] = useState(0)
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);

    const handleFormat = (before: string, after: string = before) => {
        const textarea = textareaRef.current
        if (!textarea) return
        const start = textarea.selectionStart
        const end = textarea.selectionEnd
        const text = textarea.value

        const selected = text.substring(start, end)

        const replacement = before + selected + after;

        textarea.value =
            text.substring(0, start) +
            replacement +
            text.substring(end);

        textarea.selectionStart = start + before.length;
        textarea.selectionEnd = end + before.length;

        textarea.focus();
    }

    function applyQuote(before : string = ">") {
        const textarea = textareaRef.current
        if (!textarea) return
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const text = textarea.value;

        const selected = text.substring(start, end);

        const modified = selected
            .split("\n")
            .map(line => `${before} ${line}`)
            .join("\n");

        textarea.value =
            text.substring(0, start) +
            modified +
            text.substring(end);
    }

    function countCharacters() {
        const textarea = textareaRef.current
        if (!textarea) return 0
        setCharCount(textarea.value.length)
    }

    return <div className="bg-white border-4 border-black neo-shadow overflow-hidden">
        <div
            className="bg-surface-container-high border-b-2 border-black p-3 flex items-center justify-between">
            <div className="flex items-center gap-1">
                <MarkdownStyle onClick={() => handleFormat("# ", "")} symbol="format_h1" />
                <MarkdownStyle onClick={() => handleFormat("## ", "")} symbol="format_h2" />
                <MarkdownStyle onClick={() => handleFormat("### ", "")} symbol="format_h3" />   
                <MarkdownStyle onClick={() => handleFormat("**")} symbol="format_bold" /> 
                <MarkdownStyle onClick={() => handleFormat("*")} symbol="format_italic" /> 
                <MarkdownStyle onClick={() => handleFormat("__")} symbol="format_underlined" />
                <MarkdownStyle onClick={() => handleFormat("~~")} symbol="format_strikethrough" />
                <MarkdownStyle onClick={() => handleFormat("||")} symbol="visibility_off" />
                <MarkdownStyle onClick={() => handleFormat("`")} symbol="code" />
                <MarkdownStyle onClick={() => handleFormat("```")} symbol="data_object" />
                <MarkdownStyle onClick={() => handleFormat("[Texto del enlace](",")")} symbol="link" /> 
                <div className="w-px h-6 bg-black mx-2"></div>
                <MarkdownStyle onClick={() => handleFormat(">","")} symbol="format_quote" />
                <MarkdownStyle onClick={() => applyQuote("*")} symbol="format_list_bulleted" />
            </div>
            <div className="flex items-center gap-2">
                <span className="font-label text-[10px] uppercase font-bold text-zinc-400">Formato Markdown</span>
            </div>
        </div>
        <textarea
            ref={textareaRef}
            onChange={countCharacters}
            className="w-full h-80 p-6 font-body text-lg focus:outline-none resize-none bg-surface-container-lowest"
            placeholder="Escribe aquí tu mensaje de difusión... Usa **negrita** para resaltar texto o bloques `code` para mostrar sintaxis."></textarea>
        <div
            className="bg-surface-container-low border-t-2 border-black p-4 flex justify-between items-center">
            <span className="font-label text-xs font-bold text-zinc-500">{2000 - charCount} carácteres restantes</span>
            <div className="flex gap-4">
                <button
                    className="px-6 py-2 border-2 border-black font-headline font-bold text-sm uppercase neo-shadow hover:neo-shadow-active bg-white">
                    Visualizar texto
                </button>
            </div>
        </div>
    </div>
}