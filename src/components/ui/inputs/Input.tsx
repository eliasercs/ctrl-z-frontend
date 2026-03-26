type Props = {
    val?: string;
    borderSize?: number;
    borderColor?: "black" | "red" | "blue";
    placeholder?: string;
    type: "text" | "password" | "email" | "number";
    paddingSize?: number;
    textSize?: "sm" | "md" | "lg" | "xl";
    onChange?: (e: any) => void;
};

export default function Input({
    val,
    borderSize = 4,
    borderColor = "black",
    placeholder,
    type,
    paddingSize = 5,
    textSize = "xl",
    onChange,
}: Props) {
    // 🎨 Mapas estáticos (Tailwind-safe)
    const borderColorMap = {
        black: "border-black",
        red: "border-red-500",
        blue: "border-blue-500",
    };

    const textSizeMap = {
        sm: "text-sm",
        md: "text-md",
        lg: "text-lg",
        xl: "text-xl",
    };

    return (
        <input
            type={type}
            value={val}
            onChange={onChange}
            placeholder={placeholder}
            style={{
                borderWidth: `${borderSize}px`,
                padding: `${paddingSize * 0.25}rem`,
            }}
            className={`
        w-full
        bg-surface-container-lowest
        border
        ${borderColorMap[borderColor]}
        ${textSizeMap[textSize]}
        font-body
        placeholder:text-outline-variant
        focus:outline-none focus:ring-0
        neubrutalism-shadow
        transition-all
        focus:-translate-x-1 
        focus:-translate-y-1 
        focus:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]
      `}
        />
    );
}