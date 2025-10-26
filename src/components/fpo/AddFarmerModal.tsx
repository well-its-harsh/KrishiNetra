import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

interface AddFarmerModalProps {
  open: boolean;
  onClose: () => void;
  fpoId: string;
  onFarmerAdded: (farmer: any) => void;
}

export const AddFarmerModal = ({ open, onClose, fpoId, onFarmerAdded }: AddFarmerModalProps) => {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    region: "",
    state: "",
    farmArea: "",
    gender: "Male"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.contact || !formData.region || !formData.state || !formData.farmArea) {
      toast.error("Please fill all required fields");
      return;
    }

    const newFarmer = {
      id: `F${String(Math.floor(Math.random() * 9000) + 1000)}`,
      farmerId: `F${String(Math.floor(Math.random() * 9000) + 1000)}`,
      name: formData.name,
      contact: formData.contact,
      region: formData.region,
      state: formData.state,
      farmArea: parseFloat(formData.farmArea),
      gender: formData.gender,
      fpoId: fpoId,
      joinedDate: new Date().toISOString(),
      photo: "https://images.unsplash.com/photo-1595956338498-f5c6e6e0a5c7?w=100&h=100&fit=crop"
    };

    onFarmerAdded(newFarmer);
    toast.success(`Farmer ${formData.name} added successfully!`);
    
    setFormData({
      name: "",
      contact: "",
      region: "",
      state: "",
      farmArea: "",
      gender: "Male"
    });
    
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Farmer</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div>
            <Label htmlFor="name">Farmer Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter farmer name"
              required
            />
          </div>

          <div>
            <Label htmlFor="contact">Contact Number *</Label>
            <Input
              id="contact"
              value={formData.contact}
              onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
              placeholder="+91 XXXXX XXXXX"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="region">Region *</Label>
              <Input
                id="region"
                value={formData.region}
                onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                placeholder="e.g., Mandya"
                required
              />
            </div>
            <div>
              <Label htmlFor="state">State *</Label>
              <Input
                id="state"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                placeholder="e.g., Karnataka"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="farmArea">Farm Area (acres) *</Label>
              <Input
                id="farmArea"
                type="number"
                step="0.1"
                value={formData.farmArea}
                onChange={(e) => setFormData({ ...formData, farmArea: e.target.value })}
                placeholder="e.g., 2.5"
                required
              />
            </div>
            <div>
              <Label htmlFor="gender">Gender</Label>
              <Select value={formData.gender} onValueChange={(value) => setFormData({ ...formData, gender: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1 gradient-primary">
              Add Farmer
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
