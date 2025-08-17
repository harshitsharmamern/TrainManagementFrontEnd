export interface Complaint {
    id: string;
    customerName: string;
    submissionDate: string;
    category: string;
    status: string;
    assignedTo: string;
    actions: ComplaintAction[];
  }
  
  export interface ComplaintAction {
    timestamp: string;
    detail: string;
    resolution?: string;
  }
  