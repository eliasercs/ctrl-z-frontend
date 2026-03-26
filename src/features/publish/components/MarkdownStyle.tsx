type Props = {
    onClick?: () => void;
    symbol: string;
}

export default function MarkdownStyle({ onClick, symbol }: Props) {
    return <button
        onClick={() => onClick && onClick()}
        className="p-2 hover:bg-black hover:text-white transition-colors border border-transparent hover:border-black">
        <span className="material-symbols-outlined text-xl">{symbol}</span>
    </button>
}