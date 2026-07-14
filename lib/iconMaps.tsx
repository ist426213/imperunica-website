import { Home, Building2, Waves, Car, Layers, Brush } from "lucide-react";

export const iconMap: Record<string, React.ReactNode> = {
  Home: <Home size={16} />,
  Building2: <Building2 size={16} />,
  Waves: <Waves size={16} />,
  Car: <Car size={16} />,
  Layers: <Layers size={16} />,
  Brush: <Brush size={16} />,
};

export function getIcon(iconName: string): React.ReactNode | null {
  return iconMap[iconName] || null;
}