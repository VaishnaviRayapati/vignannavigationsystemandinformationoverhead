import { MapPin, Clock, Users, Navigation } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface LocationCardProps {
  name: string;
  blockName: string;
  description?: string;
  category: string;
  capacity?: number;
  amenities?: string[];
  onNavigate: () => void;
}

export const LocationCard = ({
  name,
  blockName,
  description,
  category,
  capacity,
  amenities,
  onNavigate,
}: LocationCardProps) => {
  const getCategoryColor = (cat: string) => {
    const colors: Record<string, string> = {
      academic: "bg-primary text-primary-foreground",
      facility: "bg-accent text-accent-foreground",
      amenity: "bg-secondary text-secondary-foreground",
      hostel: "bg-muted text-muted-foreground",
    };
    return colors[cat] || "bg-muted text-muted-foreground";
  };

  return (
    <Card className="group hover:shadow-glow transition-all duration-300 hover:scale-[1.02] border-border/50 animate-fade-in hover:border-primary/50">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1 flex-1">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary transition-transform duration-300 group-hover:scale-110" />
              <CardTitle className="text-xl transition-colors duration-300 group-hover:text-primary">{name}</CardTitle>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="outline" className={`${getCategoryColor(category)} transition-all duration-300 group-hover:shadow-soft`}>
                {category}
              </Badge>
              <span className="text-sm font-medium text-muted-foreground">{blockName}</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
        
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          {capacity && (
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{capacity} capacity</span>
            </div>
          )}
          {amenities && amenities.length > 0 && (
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{amenities.length} amenities</span>
            </div>
          )}
        </div>

        {amenities && amenities.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {amenities.slice(0, 3).map((amenity, idx) => (
              <Badge key={idx} variant="secondary" className="text-xs transition-all duration-300 hover:scale-110">
                {amenity}
              </Badge>
            ))}
            {amenities.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{amenities.length - 3} more
              </Badge>
            )}
          </div>
        )}

        <Button 
          onClick={onNavigate}
          variant="gradient"
          className="w-full"
        >
          <Navigation className="mr-2 h-4 w-4" />
          Get Directions
        </Button>
      </CardContent>
    </Card>
  );
};
