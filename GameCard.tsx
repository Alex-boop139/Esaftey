import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface GameCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  path: string;
  color: string;
}

export const GameCard = ({ title, description, icon: Icon, path, color }: GameCardProps) => {
  return (
    <Link to={path} className="group">
      <Card className="h-full transition-all duration-300 hover:scale-106 hover:shadow-[0_0_30px_hsl(var(--cyber-glow)/0.4)] border-border/60 bg-card/60 backdrop-blur-sm overflow-hidden">
        <div className="absolute inset-0 bg-gradient-glow opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <CardHeader className="relative">
          <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-4 ${color} shadow-glow`}>
            <Icon className="w-8 h-8 text-background" />
          </div>
          <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
            {title}
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            {description}
          </CardDescription>
        </CardHeader>
        <CardContent className="relative">
          <div className="text-sm font-medium text-accent group-hover:translate-x-2 transition-transform duration-300 inline-flex items-center gap-2">
            Play Now
            <span className="text-lg">→</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
