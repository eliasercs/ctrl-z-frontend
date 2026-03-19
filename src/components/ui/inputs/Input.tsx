type Props = {
    val?: any,
    borderSize?: number,
    borderColor?: string,
    placeholder?: string,
    type: string,
    paddingSize?: number,
    textSize?: string,
    onChange?: (e: any) => void
}

export default function Input({ val, borderSize, borderColor, placeholder, type, paddingSize, textSize, onChange }: Props) {
    const bS = borderSize ? `${borderSize}px` : "4px";
    const bC = borderColor ? borderColor : "black";
    const pS = paddingSize ? `${paddingSize}` : "5";
    const tS = textSize ? textSize : "xl";

    return <input
        className={`w-full bg-surface-container-lowest border-[${bS}] border-${bC} p-${pS} font-body text-${tS} placeholder:text-outline-variant focus:outline-none focus:ring-0 neubrutalism-shadow transition-all focus:-translate-x-1 focus:-translate-y-1 focus:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]`}
        placeholder={placeholder} type={type} value={val} onChange={onChange} />
}