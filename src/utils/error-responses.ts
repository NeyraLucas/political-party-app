import type { WebSocketResponse } from "../types";

/**
 * Creates a standardized error response for WebSocket messages.
 * 
 * @param error - The error message to be returned in the payload.
 * @returns A WebSocketResponse object with type 'ERROR'.
 */
export const createErrorResponse = (error: string): WebSocketResponse => ({
    type: 'ERROR',
    payload: { error }
});

/**
 * Helper to create a "Party not found" error response.
 * 
 * @param id - The ID of the party that was not found.
 * @returns A standardized error response for a missing party.
 */
export const createPartyNotFoundError = (id: string): WebSocketResponse => 
    createErrorResponse(`Party with id ${id} not found`);

/**
 * Helper to create an "Invalid payload" error response.
 * 
 * @returns A standardized error response for invalid input data.
 */
export const createInvalidPayloadError = (): WebSocketResponse => 
    createErrorResponse('Invalid payload');
