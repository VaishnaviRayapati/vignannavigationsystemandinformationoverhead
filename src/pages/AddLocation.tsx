import { Header } from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Plus, MapPin } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const AddLocation = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [category, setCategory] = useState("");
  const queryClient = useQueryClient();

  const addLocationMutation = useMutation({
    mutationFn: async (locationData: any) => {
      const { data, error } = await supabase
        .from("locations")
        .insert([locationData])
        .select();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["locations"] });
      toast.success("Location added successfully!");
      setName("");
      setDescription("");
      setLatitude("");
      setLongitude("");
      setCategory("");
    },
    onError: (error) => {
      toast.error("Failed to add location: " + error.message);
    },
  });

  const handleAddLocation = async () => {
    if (!name.trim() || !latitude || !longitude) {
      toast.error("Please fill in all required fields");
      return;
    }

    const lat = parseFloat(latitude);
    const lng = parseFloat(longitude);

    if (isNaN(lat) || isNaN(lng)) {
      toast.error("Invalid coordinates");
      return;
    }

    await addLocationMutation.mutateAsync({
      name,
      description: description || null,
      latitude: lat,
      longitude: lng,
      category: category || "general",
      block_name: category || "General",
    });
  };

  return (
    <div className="min-h-screen pt-16 bg-gradient-subtle">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Add Location
            </h1>
            <p className="text-xl text-muted-foreground">
              Add new locations to the campus map
            </p>
          </div>

          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-primary" />
                New Location
              </CardTitle>
              <CardDescription>
                Enter the details of the new campus location
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Location Name *
                </label>
                <Input
                  placeholder="e.g., Central Library"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Description
                </label>
                <Textarea
                  placeholder="Brief description of the location..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="min-h-[100px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Latitude *
                  </label>
                  <Input
                    type="number"
                    step="any"
                    placeholder="16.2333746"
                    value={latitude}
                    onChange={(e) => setLatitude(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Longitude *
                  </label>
                  <Input
                    type="number"
                    step="any"
                    placeholder="80.5509079"
                    value={longitude}
                    onChange={(e) => setLongitude(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Category
                </label>
                <Input
                  placeholder="e.g., Academic, Hostel, Amenity"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                />
              </div>

              <Button
                onClick={handleAddLocation}
                disabled={addLocationMutation.isPending}
                className="w-full"
              >
                {addLocationMutation.isPending ? "Adding..." : "Add Location"}
                <MapPin className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="text-sm">How to get coordinates</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <p>1. Open Google Maps</p>
              <p>2. Right-click on the location</p>
              <p>3. Click on the coordinates to copy them</p>
              <p>4. Paste them in the Latitude and Longitude fields above</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AddLocation;