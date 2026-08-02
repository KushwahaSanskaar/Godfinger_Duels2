import { Agent } from "../types";

type AgentCardState =
    | "default"
    | "banned"
    | "unavailable"
    | "p1"
    | "p2"
    | "mirror";

interface AgentCardProps {
    agent: Agent;
    banned?: boolean;
    unavailable?: boolean;
    selection?: "none" | "p1" | "p2" | "mirror" | "selected-p1" | "selected-p2";
    onClick?: () => void;
    onConfirm?: () => void;
    confirmLabel?: string;
    confirmColor?: string;
    size?: number;
}

export function AgentCard({
    agent,
    banned = false,
    unavailable = false,
    selection = "none",
    onClick,
    onConfirm,
    confirmLabel,
    confirmColor,
    size = 64,
}: AgentCardProps) {


    const imagePath = `/agents/${agent.id}.png`;

    const isGreyed = banned || unavailable;

    let borderClass = "border border-banned";
    let borderStyle: React.CSSProperties = {};

    switch (banned ? "none" : selection) {
        case "p1":
            borderClass = "border-4 border-p1";
            break;

        case "p2":
            borderClass = "border-4 border-p2";
            break;

        case "mirror":
            borderStyle = {
                borderTop: "4px solid #3A8EF6",
                borderLeft: "4px solid #3A8EF6",
                borderBottom: "4px solid #E63946",
                borderRight: "4px solid #E63946",
            };
            break;

        case "selected-p1":
            borderClass = "border-4 border-p1-alt2";
            break;

        case "selected-p2":
            borderClass = "border-4 border-p2-alt2";
            break;;
    }

    return (
        <div
            onClick={!isGreyed ? onClick : undefined}
            style={{ ...borderStyle, width: size, height: size }}
            className={`
                relative overflow-hidden flex-shrink-0
                ${borderClass}
                ${isGreyed ? "cursor-not-allowed" : "cursor-pointer"}
                `}
        >
            {/* Agent Images */}
            <div className="relative w-full h-full bg-unavailable">
                <img
                    src={imagePath}
                    alt={agent.name}
                    className={`
                                w-full h-full object-cover object-top hover:scale-105
                                ${isGreyed ? "grayscale" : ""}
                                transition-all duration-150
                            `}
                />
            </div>

            {/* Confirm Overlay */}
            {(() => { console.log("overlay check:", !!onConfirm, confirmLabel, confirmColor); return null; })()}
            {onConfirm && confirmLabel && (
                <div
                    className="absolute left-0 right-0 top-8 h-10 z-10 flex items-center justify-center py-1 cursor-pointer"
                    style={{ backgroundColor: confirmColor }}
                    onClick={(e) => { e.stopPropagation(); onConfirm(); }}
                >
                    <span className="text-white text-2xl font-pixel font-bold"
                        style={{
                            transform: "translateY(-2px)",
                            textShadow: confirmColor === "#3A8EF6"
                                ? "0.2rem 0 0 #1748A1, 0 0.2rem 0 #1748A1, 0.2rem 0.2rem 0 #1748A1"
                                : "0.2rem 0 0 #972934, 0 0.2rem 0 #972934, 0.2rem 0.2rem 0 #972934",
                            WebkitTextStroke: confirmColor === "#3A8EF6" ? "1px #77B2FF" : "1px #FF6C77"
                        }}>{confirmLabel}</span>
                </div>
            )}

            {/* Ban X Overlay */}
            {banned && (
                <svg
                    viewBox="0 0 100 100"
                    className="absolute inset-0 w-full h-full"
                >
                    <line x1="0" y1="0" x2="100" y2="100" stroke="#802027" strokeWidth="15" />
                    <line x1="100" y1="0" x2="0" y2="100" stroke="#802027" strokeWidth="15" />
                </svg>
            )}
        </div>
    )
}