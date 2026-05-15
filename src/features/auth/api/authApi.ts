import { pinApiClient } from "../../../shared/api/clients";
import { VerifyPinRequest, VerifyPinResponse } from "../types/authTypes";

export async function verifyPin(
  payload: VerifyPinRequest,
): Promise<VerifyPinResponse> {
  const response = await pinApiClient.post<VerifyPinResponse>(
    "/verify-pin",
    payload,
  );

  return response.data;
}
