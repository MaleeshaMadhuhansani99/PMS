import { CreateOrganizationRequest, CreateOrganizationResponse } from "../types/organization";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const createOrganizationApi = async (
  data: CreateOrganizationRequest
): Promise<CreateOrganizationResponse> => {
  const response = await fetch(`${API_URL}/organizations/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      Array.isArray(result.message)
        ? result.message.join(", ")
        : result.message || "Failed to create organization"
    );
  }

  return result;
};