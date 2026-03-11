import * as React from "react"
import { cn } from "../../lib/utils"

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  fallback?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, src, alt, fallback, size = 'md', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative flex shrink-0 overflow-hidden rounded-full items-center justify-center bg-muted text-muted-foreground",
          {
            "h-6 w-6 text-xs": size === 'sm',
            "h-10 w-10 text-sm": size === 'md',
            "h-14 w-14 text-base": size === 'lg',
            "h-20 w-20 text-xl": size === 'xl',
          },
          className
        )}
        {...props}
      >
        {src ? (
          <img src={src} alt={alt || "Avatar"} className="object-cover h-full w-full" />
        ) : (
          <span className="font-medium uppercase">{fallback || "?"}</span>
        )}
      </div>
    )
  }
)
Avatar.displayName = "Avatar"

export { Avatar }
