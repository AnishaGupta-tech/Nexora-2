import { useState, useCallback } from 'react';
import * as dummyData from '@/lib/dummy-data';

export function useDummyData() {
  const [isLoading, setIsLoading] = useState(false);

  const simulateApiCall = useCallback(async (delay = 1000) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, delay));
    setIsLoading(false);
  }, []);

  const simulateWalletConnection = useCallback(async () => {
    await simulateApiCall(2000);
    return {
      success: true,
      address: "0x1234567890abcdef1234567890abcdef12345678",
    };
  }, [simulateApiCall]);



// const simulateInvoiceProcessing = useCallback(async (file: File) => {
//   setIsLoading(true); // start loading
//   try {
//     const formData = new FormData();
//     formData.append("image", file); // match FastAPI param name

//     const res = await fetch("http://localhost:8000/extract-invoice", {
//       method: "POST",
//       body: formData,
//     });

//     if (!res.ok) {
//       throw new Error(`API Error: ${res.status} ${res.statusText}`);
//     }

//     const data = await res.json();

//     return {
//       success: true,
//       analysis: {
//         amount: data.invoice_details.total_amount,
//         dueDate: data.invoice_details.date,
//         credibilityScore: 85, // placeholder, replace with real value later
//         loanEligibility: data.invoice_details.total_amount * 0.6,
//         invoiceNumber: data.invoice_details.invoice_number,
//         client: data.invoice_details.client,
//         paymentTerms: data.invoice_details.payment_terms,
//         industry: data.invoice_details.industry,
//       },
//     };
//   } catch (error) {
//     console.error("Invoice processing failed:", error);
//     return {
//       success: false,
//       analysis: null,
//     };
//   } finally {
//     setIsLoading(false); // end loading
//   }
// }, []);


const simulateInvoiceProcessing = useCallback(async (file: File) => {
  setIsLoading(true); // start loading
  try {
    const formData = new FormData();
    formData.append("image", file); // match FastAPI param name

    const res = await fetch("http://localhost:8000/extract-invoice", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      throw new Error(`API Error: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();

    // Return the full invoice details and total line items
    return {
      success: true,
      analysis: {
        invoiceNumber: data.invoice_details.invoice_number,
        client: data.invoice_details.client,
        date: data.invoice_details.date,
        paymentTerms: data.invoice_details.payment_terms,
        industry: data.invoice_details.industry,
        totalAmount: data.invoice_details.total_amount,
        currency: data.invoice_details.currency,
        lineItems: data.invoice_details.line_items,
        taxAmount: data.invoice_details.tax_amount,
        extraCharges: data.invoice_details.extra_charges,
        totalLineItems: data.total_line_items,

        // You can still keep placeholders or calculated fields if you want:
        credibilityScore: 85, // placeholder, replace later with real logic
        loanEligibility: data.invoice_details.total_amount * 0.6,
      },
    };
  } catch (error) {
    console.error("Invoice processing failed:", error);
    return {
      success: false,
      analysis: null,
    };
  } finally {
    setIsLoading(false); // end loading
  }
}, []);


  const simulateLoanApplication = useCallback(async (loanId: string) => {
    await simulateApiCall(2000);
    return {
      success: true,
      applicationId: `APP-${Date.now()}`,
      status: "submitted",
    };
  }, [simulateApiCall]);

  const simulateProductListing = useCallback(async (productData: any) => {
    await simulateApiCall(1500);
    return {
      success: true,
      productId: `PROD-${Date.now()}`,
    };
  }, [simulateApiCall]);

  const simulateMilestoneRelease = useCallback(async (milestoneId: number) => {
    await simulateApiCall(2500);
    return {
      success: true,
      transactionHash: `0x${Math.random().toString(16).substr(2, 40)}`,
    };
  }, [simulateApiCall]);

  const getRandomAIResponse = useCallback(() => {
    const responses = dummyData.dummyAIResponses;
    return responses[Math.floor(Math.random() * responses.length)];
  }, []);

  return {
    isLoading,
    businessProfile: dummyData.dummyBusinessProfile,
    loans: dummyData.dummyLoans,
    products: dummyData.dummyProducts,
    invoices: dummyData.dummyInvoices,
    badges: dummyData.dummyBadges,
    orders: dummyData.dummyOrders,
    customers: dummyData.dummyCustomers,
    expenses: dummyData.dummyExpenses,
    recentExpenses: dummyData.dummyRecentExpenses,
    learningProgress: dummyData.dummyLearningProgress,
    learningCourses: dummyData.dummyLearningCourses,
    escrowMilestones: dummyData.dummyEscrowMilestones,
    marketplaceProducts: dummyData.dummyMarketplaceProducts,
    buyerInquiries: dummyData.dummyBuyerInquiries,
    simulateApiCall,
    simulateWalletConnection,
    simulateInvoiceProcessing,
    simulateLoanApplication,
    simulateProductListing,
    simulateMilestoneRelease,
    getRandomAIResponse,
  };
}
