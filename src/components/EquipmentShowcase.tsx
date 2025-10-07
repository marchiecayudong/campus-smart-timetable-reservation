import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Calendar, Clock, MapPin } from "lucide-react";
import projectorImg from "@/assets/equipment/projector.jpg";
import laptopImg from "@/assets/equipment/laptop.jpg";
import microscopeImg from "@/assets/equipment/microscope.jpg";
import cameraImg from "@/assets/equipment/camera.jpg";
import whiteboardImg from "@/assets/equipment/whiteboard.jpg";
import speakersImg from "@/assets/equipment/speakers.jpg";

const equipment = [
  {
    id: 1,
    name: "Projector",
    image: projectorImg,
    category: "Presentation",
    available: 12,
    description: "High-definition projectors for lectures and presentations",
  },
  {
    id: 2,
    name: "Laptop",
    image: laptopImg,
    category: "Computing",
    available: 25,
    description: "Modern laptops for student projects and coursework",
  },
  {
    id: 3,
    name: "Microscope",
    image: microscopeImg,
    category: "Laboratory",
    available: 8,
    description: "Advanced microscopes for science labs and research",
  },
  {
    id: 4,
    name: "Video Camera",
    image: cameraImg,
    category: "Media",
    available: 5,
    description: "Professional cameras for media and film projects",
  },
  {
    id: 5,
    name: "Smart Whiteboard",
    image: whiteboardImg,
    category: "Presentation",
    available: 6,
    description: "Interactive digital whiteboards for collaborative learning",
  },
  {
    id: 6,
    name: "Audio System",
    image: speakersImg,
    category: "Audio",
    available: 10,
    description: "Premium sound systems for events and presentations",
  },
];

const EquipmentShowcase = () => {
  const [selectedItem, setSelectedItem] = useState<typeof equipment[0] | null>(null);

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Reserve School
            <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent"> Equipment</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse and reserve essential campus equipment with just a few clicks
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {equipment.map((item) => (
            <Card 
              key={item.id}
              className="group overflow-hidden border-border hover:border-primary/50 transition-all duration-300 hover:shadow-elegant cursor-pointer"
              onClick={() => setSelectedItem(item)}
            >
              <div className="aspect-square overflow-hidden bg-secondary/50">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-foreground">{item.name}</h3>
                  <span className="text-sm px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                    {item.category}
                  </span>
                </div>
                <p className="text-muted-foreground text-sm">{item.description}</p>
                <div className="flex items-center gap-2 pt-2">
                  <div className="flex-1 flex items-center gap-2 text-sm text-muted-foreground">
                    <div className={`w-2 h-2 rounded-full ${item.available > 0 ? 'bg-green-500' : 'bg-red-500'}`} />
                    <span>{item.available} available</span>
                  </div>
                  <Button 
                    variant="default" 
                    size="sm"
                    className="group-hover:shadow-glow transition-all"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedItem(item);
                    }}
                  >
                    Reserve Now
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl">Reserve {selectedItem?.name}</DialogTitle>
            <DialogDescription>
              Fill in the details below to reserve this equipment
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="aspect-square rounded-lg overflow-hidden bg-secondary/50">
              <img 
                src={selectedItem?.image} 
                alt={selectedItem?.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-muted-foreground">
                <Calendar className="w-5 h-5 text-primary" />
                <span>Select reservation date</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Clock className="w-5 h-5 text-primary" />
                <span>Choose time slot</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary" />
                <span>Pickup location: Campus Equipment Center</span>
              </div>
            </div>
            <div className="pt-4 space-y-2">
              <Button className="w-full" size="lg">
                Confirm Reservation
              </Button>
              <Button 
                variant="outline" 
                className="w-full" 
                size="lg"
                onClick={() => setSelectedItem(null)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default EquipmentShowcase;
