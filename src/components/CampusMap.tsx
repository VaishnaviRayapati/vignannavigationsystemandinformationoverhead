import { useEffect, useState } from "react";
import { MapPin, Navigation, Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { LocationCard } from "./LocationCard";

interface Location {
  id: string;
  name: string;
  block_name: string;
  description?: string;
  category: string;
  latitude: number;
  longitude: number;
  capacity?: number;
  amenities?: string[];
}

export const CampusMap = () => {
  const [locations, setLocations] = useState<Location[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {
      const { data, error } = await supabase
        .from("locations")
        .select("*")
        .order("block_name");

      if (error) throw error;
      setLocations(data || []);
    } catch (error: any) {
      toast.error("Failed to load locations");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleNavigate = (location: Location) => {
    toast.info("Getting directions...");
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude: userLat, longitude: userLng } = position.coords;
          const url = `https://www.google.com/maps/dir/${userLat},${userLng}/${location.latitude},${location.longitude}`;
          const newWindow = window.open(url, "_blank");
          
          if (newWindow) {
            toast.success(`Directions to ${location.name} opened!`);
          } else {
            toast.error("Please allow popups to open directions");
          }
        },
        (error) => {
          console.log("Geolocation error:", error);
          // Fallback: open location directly in Google Maps
          const url = `https://www.google.com/maps/search/?api=1&query=${location.latitude},${location.longitude}`;
          const newWindow = window.open(url, "_blank");
          
          if (newWindow) {
            toast.info(`Opening ${location.name} in Google Maps`);
          } else {
            toast.error("Please allow popups to open directions");
          }
        },
        {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 0
        }
      );
    } else {
      // Browser doesn't support geolocation
      const url = `https://www.google.com/maps/search/?api=1&query=${location.latitude},${location.longitude}`;
      const newWindow = window.open(url, "_blank");
      
      if (newWindow) {
        toast.info(`Opening ${location.name} in Google Maps`);
      } else {
        toast.error("Please allow popups to open directions");
      }
    }
  };

  const filteredLocations = locations.filter((loc) => {
    const matchesSearch =
      loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.block_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.description?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" || loc.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const categories = ["all", "academic", "facility", "amenity", "hostel"];

  return (
    <section id="map-section" className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Campus Locations
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore all campus locations and get instant directions
          </p>
        </div>

        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search locations, blocks, or facilities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 text-lg"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? "default" : "outline"}
                onClick={() => setSelectedCategory(cat)}
                className="capitalize"
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="h-64 animate-pulse bg-muted" />
            ))}
          </div>
        ) : filteredLocations.length === 0 ? (
          <div className="text-center py-12">
            <MapPin className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <p className="text-xl text-muted-foreground">No locations found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLocations.map((location) => (
              <LocationCard
                key={location.id}
                name={location.name}
                blockName={location.block_name}
                description={location.description}
                category={location.category}
                capacity={location.capacity}
                amenities={location.amenities}
                onNavigate={() => handleNavigate(location)}
              />
            ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <Card className="p-6 bg-gradient-primary text-white">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Navigation className="h-8 w-8" />
                <div className="text-left">
                  <h3 className="text-xl font-bold">Interactive Navigation</h3>
                  <p className="text-white/90">Click any location to get directions from your current position</p>
                </div>
              </div>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                {filteredLocations.length} Locations
              </Badge>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
