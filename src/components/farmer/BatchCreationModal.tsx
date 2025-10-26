import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Camera, Upload, Mic } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface BatchCreationModalProps {
  open: boolean;
  onClose: () => void;
  farmerId: string;
  farmerName: string;
  fpoId: string;
  onBatchCreated: (batch: any) => void;
}

const milletTypes = ["Foxtail Millet", "Pearl Millet", "Finger Millet", "Little Millet", "Kodo Millet", "Barnyard Millet", "Proso Millet"];

export const BatchCreationModal = ({ open, onClose, farmerId, farmerName, fpoId, onBatchCreated }: BatchCreationModalProps) => {
  const { toast } = useToast();
  const [milletType, setMilletType] = useState("");
  const [weight, setWeight] = useState("");
  const [moisture, setMoisture] = useState("");
  const [notes, setNotes] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);
  const [voiceNote, setVoiceNote] = useState(false);

  const handleSubmit = () => {
    if (!milletType || !weight || !moisture) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const newBatch = {
      id: `B${Date.now()}`,
      farmerId,
      farmerName,
      fpoId,
      milletType,
      weight: parseFloat(weight),
      moisture: parseFloat(moisture),
      status: "pending",
      grade: null,
      pricePerKg: 0,
      qrCode: `QR-B${Date.now()}`,
      createdAt: new Date().toISOString(),
      photos: photos.length > 0 ? photos : ["https://images.unsplash.com/photo-1574943320219-553eb213f72d"],
      traceabilityLevel: 0,
      notes,
      hasVoiceNote: voiceNote
    };

    onBatchCreated(newBatch);
    
    toast({
      title: "Batch Created!",
      description: `Your ${milletType} batch (${weight}kg) has been submitted for FPO approval.`
    });

    // Reset form
    setMilletType("");
    setWeight("");
    setMoisture("");
    setNotes("");
    setPhotos([]);
    setVoiceNote(false);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Batch</DialogTitle>
          <DialogDescription>
            Add details about your millet harvest. FPO will review and approve.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <div>
            <Label>Millet Type *</Label>
            <Select value={milletType} onValueChange={setMilletType}>
              <SelectTrigger>
                <SelectValue placeholder="Select millet type" />
              </SelectTrigger>
              <SelectContent>
                {milletTypes.map(type => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Weight (kg) *</Label>
              <Input
                type="number"
                placeholder="e.g., 500"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                min="0"
                step="0.1"
              />
            </div>
            <div>
              <Label>Moisture (%) *</Label>
              <Input
                type="number"
                placeholder="e.g., 12"
                value={moisture}
                onChange={(e) => setMoisture(e.target.value)}
                min="0"
                max="100"
                step="0.1"
              />
            </div>
          </div>

          <div>
            <Label>Farm Notes (Optional)</Label>
            <Textarea
              placeholder="Tell buyers about your farm, organic practices, etc..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label>Photos (Optional)</Label>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={() => toast({ title: "Camera feature demo" })}>
                <Camera className="h-4 w-4 mr-2" />
                Take Photo
              </Button>
              <Button variant="outline" className="flex-1" onClick={() => toast({ title: "Upload feature demo" })}>
                <Upload className="h-4 w-4 mr-2" />
                Upload
              </Button>
            </div>
          </div>

          <div>
            <Button 
              variant={voiceNote ? "default" : "outline"} 
              className="w-full"
              onClick={() => {
                setVoiceNote(!voiceNote);
                toast({ title: voiceNote ? "Voice note removed" : "Voice note recorded (demo)" });
              }}
            >
              <Mic className="h-4 w-4 mr-2" />
              {voiceNote ? "Voice Note Recorded ✓" : "Record Voice Note"}
            </Button>
            <p className="text-xs text-muted-foreground mt-1">
              Tell buyers about your farm in your own words
            </p>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button onClick={handleSubmit} className="flex-1 gradient-primary text-primary-foreground">
            Submit for Approval
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
