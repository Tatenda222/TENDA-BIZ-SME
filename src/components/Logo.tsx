import { Zap } from "lucide-react";

interface LogoProps {
  variant?: "default" | "icon-only";
  className?: string;
}

const Logo = ({ variant = "default", className = "" }: LogoProps) => {
  if (variant === "icon-only") {
    return (
      <div className={`bg-primary rounded-xl p-2 ${className}`}>
        <Zap className="h-6 w-6 text-primary-foreground fill-current" />
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="bg-primary rounded-xl p-2">
        <Zap className="h-6 w-6 text-primary-foreground fill-current" />
      </div>
      <div className="flex flex-col">
        <div className="flex items-baseline gap-1">
          <span className="text-xl font-extrabold text-foreground">Tenda</span>
          <span className="text-xl font-bold text-primary">Biz</span>
        </div>
      </div>
    </div>
  );
};

export default Logo;
