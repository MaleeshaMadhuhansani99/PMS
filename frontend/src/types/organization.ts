export interface Organization {
  id: string
  organizationName: string
  address: string
  province: string
  country: string
  employeeCount: string
  createdAt: string
  updatedAt: string
}

export interface CreateOrganizationRequest {
  name: string;
  address: string;
  province: string;
  country: string;
  employeeCount: number;
}

export interface CreateOrganizationResponse {
  message: string;
  organizationId: string;
}

export interface OrganizationState {
  loading: boolean;
  success: boolean;
  error: string | null;
  organizationId: string | null;
}


