type Props = {
    bgColor?: string,
    textColor?: string,
    textSize?: string,
    fontColor?: string
    borderSize?: number,
    borderColor?: string,
    paddingYSize?: number,
    val: string,
    onClick?: (e: any) => void
}

export default function Button({ bgColor, textColor, textSize, fontColor, borderSize, borderColor, paddingYSize, val, onClick }: Props) {
    const bC = bgColor ? bgColor : "primary";
    const tC = textColor ? textColor : `on-${bC}`;
    const tS = textSize ? textSize : "xl";
    const fC = fontColor ? fontColor : "black";
    const pYS = paddingYSize ? `${paddingYSize}` : "6";
    const bS = borderSize ? `${borderSize}px` : "4px";
    const bCol = borderColor ? borderColor : "black";

    return <button
        className={`w-full bg-${bC} text-${tC} font-headline font-${fC} text-${tS} uppercase tracking-widest py-${pYS} border-[${bS}] border-${bCol} neubrutalism-shadow-lg hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 transition-all active:translate-x-2 active:translate-y-2 active:shadow-none`}
        onClick={onClick}>

        {val}
    </button>
}