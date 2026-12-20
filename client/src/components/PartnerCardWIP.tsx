import { CaretDoubleDown } from "phosphor-solid-js"
import { JSX } from "solid-js"

interface CardProps {
    img: string
    children?: JSX.Element
    extra_classes?: string
    size?: "featured" | "large" | "medium" | "small" | "compact"
    color?: string
    name?: string
    link?: string 
}

export default function PartnerCard(props: CardProps) {
    const sizes = {
        featured: "h-36 max-w-[20rem]",
        large: "h-32 max-w-[18rem]",
        medium: "h-28 max-w-[16rem]",
        small: "h-24 max-w-[14rem]",
        compact: "h-20 max-w-[12rem]",
    }

    return (
        <div 
        class={"flex flex-row items-center rounded-lg p-2 border border-zinc-200 bg-white shadow transition " + sizes[props.size ?? "medium"] + (props.extra_classes ? " " + props.extra_classes : "")}
        >
            {props.img !== undefined && (
                <img src={props.img} class={"object-contain h-full max-w-full"}></img>
            )}
            {
                props.children !== undefined ? (<div class="p-5">{props.children}</div>) : null
            }
            <span class="tooltiptext">{props.name}</span>
            {
                props.link && (
                <a href={props.link} class="px-2">
                    <CaretDoubleDown size={32} weight="bold" class="text-[rgb(var(--tertiary-color))] -rotate-90" />
                </a>)
            }
            
        </div>
    )
}
