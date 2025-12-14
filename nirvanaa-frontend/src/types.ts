export interface Case {
    id: string;
    caseNumber: string;
    caseTitle: string;
    nextHearingDate: string;
    lawyerConfirmation: boolean;
    witnessConfirmation: boolean;
    documentStatus: "READY" | "PENDING" | "MISSING";
    readinessStatus: "READY" | "PARTIAL" | "NOT_READY";
    computedScore: number;
    // Extended fields
    status?: "SCHEDULED" | "OPEN" | "CLOSED";
    category?: string;
    courtType?: string;
    assignedLawyerName?: string;
    hearingTime?: string; // from CaseDetails
    createdAt: string;
    updatedAt: string;
    documents?: CaseDocument[];
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: "JUDGE" | "LAWYER" | "STAFF";
}

export interface Hearing {
    id: string;
    caseTitle: string;
    caseNumber: string;
    type: string;
    date: string;
    time: string;
    endTime: string;
    location: string;
    priority: "URGENT" | "HIGH" | "MEDIUM" | "LOW";
    status: string;
    judge: string;
    description?: string;
    plaintiff?: string;
    defendant?: string;
    attorneys?: string[];
    documents?: string[];
}

export interface Contact {
    id: string;
    name: string;
    role: string;
    type: string;
    email: string;
    phone?: string;
    location?: string;
    organization?: string;
    notes?: string;
}

export interface CaseDocument {
    id: string;
    fileName: string;
    mimeType: string;
    size: number;
    updatedAt: string;
    status: "VERIFIED" | "REJECTED" | "PENDING";
    checklistItem: string;
    isReady?: boolean;
    fileUrl?: string; // Optional
}
