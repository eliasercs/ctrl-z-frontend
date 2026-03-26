type Props = {
    bgColor?: "primary" | "red" | "blue";
    textColor?: "on-primary" | "white" | "black";
    textSize?: "sm" | "md" | "lg" | "xl" | "xs";
    fontWeight?: "light" | "normal" | "bold";
    borderColor?: "black" | "red" | "blue";
    borderSize?: number;
    paddingYSize?: number;
    val: string;
    onClick?: (e: any) => void;
};

export default function Button({
    bgColor = "primary",
    textColor,
    textSize = "xl",
    fontWeight = "bold",
    borderColor = "black",
    borderSize = 4,
    paddingYSize = 6,
    val,
    onClick,
}: Props) {
    // 🎨 Mapas estáticos (Tailwind-safe)
    const bgMap = {
        primary: "bg-primary",
        red: "bg-red-500",
        blue: "bg-blue-500",
    };

    const textColorMap = {
        "on-primary": "text-white",
        white: "text-white",
        black: "text-black",
    };

    const textSizeMap = {
        sm: "text-sm",
        md: "text-md",
        lg: "text-lg",
        xl: "text-xl",
        xs: "text-xs",
    };

    const fontWeightMap = {
        light: "font-light",
        normal: "font-normal",
        bold: "font-bold",
    };

    const borderColorMap = {
        black: "border-black",
        red: "border-red-500",
        blue: "border-blue-500",
    };

    // 🎯 lógica derivada
    const finalTextColor =
        textColor ?? (bgColor === "primary" ? "on-primary" : "black");

    return (
        <button
            onClick={onClick}
            style={{
                borderWidth: `${borderSize}px`,
                paddingTop: `${paddingYSize * 0.25}rem`,
                paddingBottom: `${paddingYSize * 0.25}rem`,
            }}
            className={`
        w-full h-full
        ${bgMap[bgColor]}
        ${textColorMap[finalTextColor]}
        ${textSizeMap[textSize]}
        ${fontWeightMap[fontWeight]}
        ${borderColorMap[borderColor]}
        border
        font-headline
        uppercase tracking-widest
        neubrutalism-shadow-lg
        hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
        hover:translate-x-1 hover:translate-y-1
        transition-all
        active:translate-x-2 active:translate-y-2
        active:shadow-none
      `}
        >
            {val}
        </button>
    );
}