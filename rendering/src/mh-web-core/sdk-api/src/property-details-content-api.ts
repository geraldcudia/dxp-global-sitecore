import { getPropertyById } from "./generated/content/properties/properties";
import type { PropertyDetail } from "./generated/content/models/propertyDetail";

export type { PropertyDetail };

type FetchPropertyDetailsContentInput = {
  propertyId: string;
  acceptLanguage?: string;
  authorization?: string;
  signal?: AbortSignal;
};

type GetPropertyByIdResponse = Awaited<ReturnType<typeof getPropertyById>>;

type GetPropertyByIdSuccess = Extract<
  GetPropertyByIdResponse,
  {
    status: 200;
    data: {
      data: {
        property: PropertyDetail;
      };
    };
  }
>;

function isGetByIdSuccess(
  response: GetPropertyByIdResponse,
): response is GetPropertyByIdSuccess {
  return response.status === 200 && response.data?.data?.property != null;
}

/**
 * Server-safe fetch for the content property-details endpoint
 * (`/content/v1/properties/{propertyId}`). Returns the raw `PropertyDetail`
 * payload so callers can map it to UI-kit container props.
 */
export async function fetchPropertyDetailsContent(
  input: FetchPropertyDetailsContentInput,
): Promise<PropertyDetail> {
  const { propertyId, acceptLanguage, authorization, signal } = input;

  const response = await getPropertyById(propertyId, {
    headers: {
      ...(acceptLanguage ? { "accept-language": acceptLanguage } : {}),
      ...(authorization ? { authorization } : {}),
    },
    signal,
  });

  if (!isGetByIdSuccess(response)) {
    throw new Error("Invalid property details response");
  }

  return response.data.data.property;
}