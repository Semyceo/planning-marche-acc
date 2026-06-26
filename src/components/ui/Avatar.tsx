import { cn } from "@/lib/utils";

interface AvatarProps {
  initials: string;
  colorClass?: string;
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-14 h-14 text-lg",
};

export function Avatar({ initials, colorClass = "from-primary-500 to-primary-700", size = "md" }: AvatarProps) {
  return (
    <div
      className={cn(
        "rounded-full bg-gradient-to-br flex items-center justify-center text-white font-semibold shrink-0",
        colorClass,
        sizes[size]
      )}
    >
      {initials}
    </div>
  );
}
