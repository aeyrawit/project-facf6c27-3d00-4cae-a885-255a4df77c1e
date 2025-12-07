// Member & Family Types
export interface Member {
  id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  nationalId: string;
  passportNo?: string;
  dateOfBirth: string;
  relationship: 'SELF' | 'SPOUSE' | 'CHILD' | 'PARENT';
  familyGroupId: string;
  photoUrl?: string;
  status: 'ACTIVE' | 'INACTIVE' | 'TERMINATED';
  effectiveDate: string;
  terminationDate?: string;
}

export interface FamilyGroup {
  id: string;
  primaryMemberId: string;
  members: Member[];
}

// Benefit & Wallet Types
export interface BenefitPlan {
  id: string;
  name: string;
  description: string;
  planType: 'OPD' | 'IPD' | 'DENTAL' | 'MATERNITY' | 'WELLNESS';
  limits: BenefitLimit[];
  exclusions: string[];
  effectiveDate: string;
  expiryDate: string;
}

export interface BenefitLimit {
  id: string;
  limitType: 'PER_VISIT' | 'PER_YEAR' | 'PER_INCIDENT' | 'LIFETIME';
  amount: number;
  maxVisits?: number;
  geoSplit?: {
    bangkok: number;
    provincial: number;
  };
}

export interface Wallet {
  id: string;
  walletType: 'INDIVIDUAL' | 'SHARED';
  benefitType: 'OPD' | 'IPD' | 'DENTAL' | 'ALL';
  totalLimit: number;
  usedAmount: number;
  reservedAmount: number;
  availableBalance: number;
  memberIds: string[];
  policyYear: string;
}

// Claim Types
export type ClaimStatus = 
  | 'PRE_AUTH_PENDING'
  | 'PRE_AUTH_APPROVED'
  | 'PRE_AUTH_REJECTED'
  | 'CLAIM_SUBMITTED'
  | 'REQ_DOCS'
  | 'APPROVED'
  | 'REJECTED'
  | 'PAYMENT_PROCESSING'
  | 'PAID';

export interface Claim {
  id: string;
  claimNumber: string;
  memberId: string;
  memberName: string;
  claimType: 'OPD' | 'IPD' | 'REIMBURSEMENT';
  status: ClaimStatus;
  hospitalId?: string;
  hospitalName?: string;
  admissionDate?: string;
  dischargeDate?: string;
  diagnosis: string;
  icdCode: string;
  requestedAmount: number;
  approvedAmount?: number;
  paidAmount?: number;
  documents: ClaimDocument[];
  createdAt: string;
  updatedAt: string;
  slaDeadline?: string;
}

export interface ClaimDocument {
  id: string;
  fileName: string;
  fileType: 'PDF' | 'IMAGE';
  fileUrl: string;
  uploadedAt: string;
}

// Ledger Types
export interface LedgerEntry {
  id: string;
  walletId: string;
  claimId: string;
  transactionType: 'RESERVE' | 'COMMIT' | 'RELEASE' | 'ADJUSTMENT';
  amount: number;
  balanceBefore: number;
  balanceAfter: number;
  createdAt: string;
  createdBy: string;
  notes?: string;
}

// Hospital Types
export interface Hospital {
  id: string;
  code: string;
  name: string;
  province: string;
  zone: 'BANGKOK' | 'PROVINCIAL';
  tier: 'PREMIUM' | 'STANDARD';
  isNetworkHospital: boolean;
}

// Dashboard Stats Types
export interface DashboardStats {
  totalClaims: number;
  pendingClaims: number;
  approvedToday: number;
  totalPaidAmount: number;
  averageProcessingTime: string;
  slaBreaches: number;
}

// Notification Types
export interface Notification {
  id: string;
  type: 'PRE_AUTH' | 'CLAIM' | 'DOCUMENT' | 'SYSTEM';
  title: string;
  message: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}

// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'HOSPITAL' | 'BACKOFFICE' | 'HR' | 'EMPLOYEE';
  organizationId?: string;
  organizationName?: string;
  permissions: string[];
}
