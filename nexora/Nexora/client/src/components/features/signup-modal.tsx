import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { Wallet, CheckCircle, Loader2 } from 'lucide-react';
import { useDummyData } from '@/hooks/use-dummy-data';
import { useToast } from '@/hooks/use-toast';

interface SignupModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SignupModal({ open, onOpenChange }: SignupModalProps) {
  const [formData, setFormData] = useState({
    businessName: '',
    registrationNumber: '',
    businessType: '',
    email: '',
    gstNumber: '', // ✅ Added default so value is never undefined
  });
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { simulateWalletConnection } = useDummyData();
  const { toast } = useToast();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const connectWallet = async () => {
    setIsConnecting(true);
    try {
      const result = await simulateWalletConnection();
      if (result.success) {
        setWalletConnected(true);
        setWalletAddress(result.address);
        toast({
          title: "Wallet Connected!",
          description: "Your blockchain wallet has been successfully connected.",
        });
      }
    } catch (error) {
      toast({
        title: "Connection Failed",
        description: "Failed to connect wallet. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsConnecting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!walletConnected) {
      toast({
        title: "Wallet Required",
        description: "Please connect your wallet before proceeding.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate registration
      await new Promise(resolve => setTimeout(resolve, 2000));

      toast({
        title: "Registration Successful!",
        description: "Welcome to MSME Booster! Your account has been created.",
      });

      onOpenChange(false);
      // Reset form
      setFormData({
        businessName: '',
        registrationNumber: '',
        businessType: '',
        email: '',
        gstNumber: '',
      });
      setWalletConnected(false);
      setWalletAddress('');
    } catch (error) {
      toast({
        title: "Registration Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">MSME Registration</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="businessName">Business Name</Label>
            <Input
              id="businessName"
              placeholder="Enter your business name"
              value={formData.businessName}
              onChange={(e) => handleInputChange('businessName', e.target.value)}
              required
            />
          </div>

          <div>
            <Label htmlFor="registrationNumber">Registration Number</Label>
            <Input
              id="registrationNumber"
              placeholder="UDYAM-XX-00-0000000"
              value={formData.registrationNumber}
              onChange={(e) => handleInputChange('registrationNumber', e.target.value)}
              required
            />
          </div>

          <div>
            <Label htmlFor="businessType">Business Category</Label>
            <Select
              value={formData.businessType}
              onValueChange={(value) => handleInputChange('businessType', value)}
              required
            >
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="manufacturing">Manufacturing</SelectItem>
                <SelectItem value="trading">Trading</SelectItem>
                <SelectItem value="services">Services</SelectItem>
                <SelectItem value="retail">Retail</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              required
            />
          </div>

          <div>
            <Label htmlFor="gstNumber">GST Number</Label>
            <Input
              id="gstNumber"
              type="text"
              placeholder="Enter your GST number"
              value={formData.gstNumber}
              onChange={(e) => handleInputChange('gstNumber', e.target.value.toUpperCase())} // auto uppercase
              maxLength={15} // GSTIN is always 15 characters
              required
            />
          </div>

          <Card className="p-4 bg-orange-accent/10 border-orange-accent/30">
            <div className="flex items-center space-x-3 mb-3">
              <Wallet className="w-5 h-5 text-orange-accent" />
              <span className="font-medium">Connect Blockchain Wallet</span>
            </div>

            {!walletConnected ? (
              <Button
                type="button"
                onClick={connectWallet}
                disabled={isConnecting}
                className="w-full bg-gradient-to-r from-orange-accent to-teal-accent"
              >
                {isConnecting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Connecting...
                  </>
                ) : (
                  "Connect MetaMask Wallet"
                )}
              </Button>
            ) : (
              <div className="flex items-center space-x-2 text-sm text-green-accent">
                <CheckCircle className="w-4 h-4" />
                <span>
                  Wallet connected: {walletAddress.slice(0, 6)}...
                  {walletAddress.slice(-4)}
                </span>
              </div>
            )}
          </Card>

          <Button
            type="submit"
            disabled={isSubmitting || !walletConnected}
            className="w-full bg-gradient-to-r from-teal-accent to-green-accent"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Creating Account...
              </>
            ) : (
              "Register Business"
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
