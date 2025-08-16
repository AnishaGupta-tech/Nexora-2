import { useState, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CloudUpload, FileText, CheckCircle, Loader2, Bot } from 'lucide-react';
import { useDummyData } from '@/hooks/use-dummy-data';
import { useToast } from '@/hooks/use-toast';

interface InvoiceUploadModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function InvoiceUploadModal({ open, onOpenChange }: InvoiceUploadModalProps) {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [analysis, setAnalysis] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const { simulateInvoiceProcessing } = useDummyData();
  const { toast } = useToast();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      setAnalysis(null);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && (file.type === 'application/pdf' || file.type.startsWith('image/'))) {
      setUploadedFile(file);
      setAnalysis(null);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const processInvoice = async () => {
    if (!uploadedFile) return;

    setIsProcessing(true);
    setProcessingProgress(0);

    // Simulate processing progress
    const progressInterval = setInterval(() => {
      setProcessingProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 300);

    try {
      const result = await simulateInvoiceProcessing(uploadedFile);
      if (result.success) {
        setAnalysis(result.analysis);
        setProcessingProgress(100);
        toast({
          title: "Invoice Processed Successfully!",
          description: "AI analysis complete. Your loan eligibility has been updated.",
        });
      }
    } catch (error) {
      toast({
        title: "Processing Failed",
        description: "Failed to process invoice. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
      clearInterval(progressInterval);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Upload & Verify Invoice</DialogTitle>
        </DialogHeader>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-6">
            {/* Upload Area */}
            <Card
              className="border-2 border-dashed border-border hover:border-teal-accent transition-colors cursor-pointer p-8 text-center"
              onClick={() => fileInputRef.current?.click()}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
            >
              <CloudUpload className="w-12 h-12 text-teal-accent mx-auto mb-4" />
              <p className="text-lg mb-2">Drop your invoice here or click to upload</p>
              <p className="text-sm text-muted-foreground">Supports PDF, PNG, JPG up to 10MB</p>
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".pdf,.png,.jpg,.jpeg"
                onChange={handleFileSelect}
              />
            </Card>

            {/* Uploaded File */}
            {uploadedFile && (
              <Card className="p-4 bg-green-accent/20 border-green-accent">
                <div className="flex items-center space-x-3">
                  <FileText className="w-8 h-8 text-green-accent" />
                  <div>
                    <div className="font-semibold">{uploadedFile.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                    </div>
                  </div>
                  <CheckCircle className="w-6 h-6 text-green-accent ml-auto" />
                </div>
              </Card>
            )}

            {/* Processing Status */}
            {isProcessing && (
              <Card className="p-4">
                <div className="space-y-3">
                  <div className="flex items-center text-orange-accent">
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Processing invoice with AI...
                  </div>
                  <Progress value={processingProgress} className="w-full" />
                  <div className="text-sm text-muted-foreground">
                    Analyzing document structure, extracting data, and verifying authenticity...
                  </div>
                </div>
              </Card>
            )}

            <Button
              onClick={processInvoice}
              disabled={!uploadedFile || isProcessing}
              className="w-full bg-gradient-to-r from-teal-accent to-green-accent"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                "Process & Verify Invoice"
              )}
            </Button>
          </div>

          <div className="space-y-6">
            {/* AI Analysis Results */}
            {analysis && (
              <Card className="p-6 overflow-auto max-h-[70vh]">
                <div className="flex items-center space-x-2 mb-4">
                  <Bot className="w-5 h-5 text-teal-accent" />
                  <h4 className="text-lg font-semibold">AI Analysis Results</h4>
                </div>
                
                <div className="space-y-3 mb-6 text-sm">
                  <div className="flex justify-between"><strong>Invoice Number:</strong> <span>{analysis.invoiceNumber}</span></div>
                  <div className="flex justify-between"><strong>Client:</strong> <span>{analysis.client}</span></div>
                  <div className="flex justify-between"><strong>Date:</strong> <span>{analysis.date}</span></div>
                  <div className="flex justify-between"><strong>Payment Terms:</strong> <span>{analysis.paymentTerms}</span></div>
                  <div className="flex justify-between"><strong>Industry:</strong> <span>{analysis.industry}</span></div>
                  <div className="flex justify-between"><strong>Total Amount:</strong> <span>{formatCurrency(analysis.totalAmount)}</span></div>
                  <div className="flex justify-between"><strong>Currency:</strong> <span>{analysis.currency}</span></div>
                  <div className="flex justify-between"><strong>Tax Amount:</strong> <span>{formatCurrency(analysis.taxAmount || 0)}</span></div>
                  <div className="flex justify-between"><strong>Extra Charges:</strong> <span>{formatCurrency(analysis.extraCharges || 0)}</span></div>
                  <div className="flex justify-between"><strong>Total Line Items:</strong> <span>{analysis.totalLineItems}</span></div>
                </div>

                <div>
                  <h5 className="font-semibold mb-2">Line Items:</h5>
                  <table className="w-full text-sm border-collapse border border-gray-300">
                    <thead>
                      <tr>
                        <th className="border border-gray-300 p-2 text-left">Description</th>
                        <th className="border border-gray-300 p-2 text-right">Amount</th>
                      </tr>
                    </thead>
                    {/* <tbody>
                      {analysis.lineItems?.map((item: any, index: number) => (
                        <tr key={index} className="odd:bg-gray-50">
                          <td className="border border-gray-300 p-2">{item.description}</td>
                          <td className="border border-gray-300 p-2 text-right">{formatCurrency(item.amount)}</td>
                        </tr>
                      ))}
                    </tbody> */}
                    <tbody>
                    {analysis.lineItems?.map((item: any, index:number) => (
                      <tr key={index} className="odd:bg-gray-50">
                      <td className="border border-gray-300 p-2 text-black">{item.description}</td>
                      <td className="border border-gray-300 p-2 text-right text-black">{formatCurrency(item.amount)}</td>
                      </tr>
                    ))}
                    </tbody>

                  </table>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6 text-sm">
                  <div>
                    <div className="text-muted-foreground">Credibility Score</div>
                    <div className="font-bold text-orange-accent">{analysis.credibilityScore}/100</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Loan Eligibility</div>
                    <div className="font-bold text-green-accent">{formatCurrency(analysis.loanEligibility)}</div>
                  </div>
                </div>
              </Card>
            )}

            {/* Optional: you can keep your sample invoice details or remove */}
            {!analysis && (
              <Card className="p-6">
                <h4 className="text-lg font-semibold mb-4">Sample Invoice Analysis</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Invoice #</span>
                    <span>INV-2024-001</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Client</span>
                    <span>TechCorp Solutions</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Payment Terms</span>
                    <span>Net 30</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Industry</span>
                    <span>Technology</span>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}