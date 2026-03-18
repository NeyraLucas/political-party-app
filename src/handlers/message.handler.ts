import { messageSchema, type MessageParsed } from "../schemas/websocket-message.schema";
import { partyService } from "../services/party-service";
import type { IWebSocketMessage, WebSocketResponse } from "../types";
import {
    createErrorResponse,
    createInvalidPayloadError,
    createPartyNotFoundError
} from "../utils/error-responses";

const handleAddParty = (payload: MessageParsed['payload']): WebSocketResponse => {
    if (!payload?.name || !payload?.color || !payload?.borderColor) {
        return createInvalidPayloadError();
    }

    const newParty = partyService.addParty(
        payload.name,
        payload.color,
        payload.borderColor
    )
    return {
        type: 'PARTY_ADDED',
        payload: newParty
    }
}

const handleGetParties = (): WebSocketResponse => {
    return {
        type: 'PARTIES_LIST',
        payload: partyService.getAll()
    }
}

const handleUpdateParty = (payload: MessageParsed['payload']): WebSocketResponse => {
    if (!payload?.id) {
        return createInvalidPayloadError();
    }

    const updatedParty = partyService.update(
        payload.id,
        {
            name: payload.name,
            borderColor: payload.borderColor,
            votes: payload.votes
        }
    )

    if (!updatedParty) {
        return createPartyNotFoundError(payload.id);
    }

    return {
        type: 'PARTY_UPDATED',
        payload: updatedParty
    }
}

const handleDeleteParty = (payload: MessageParsed['payload']): WebSocketResponse => {
    if (!payload?.id) {
        return createInvalidPayloadError();
    }

    const deleted = partyService.delete(payload.id);

    if (!deleted) {
        return createPartyNotFoundError(payload.id);
    }

    return {
        type: 'PARTY_DELETED',
        payload: deleted
    }
}

const handleIncrementVotes = (payload: MessageParsed['payload']): WebSocketResponse => {
    if (!payload?.id) {
        return createInvalidPayloadError();
    }

    const updatedParty = partyService.incrementVotes(payload.id);

    if (!updatedParty) {
        return createPartyNotFoundError(payload.id);
    }

    return {
        type: 'VOTES_UPDATED',
        payload: updatedParty
    }
}

const handleDecrementVotes = (payload: MessageParsed['payload']): WebSocketResponse => {
    if (!payload?.id) {
        return createInvalidPayloadError();
    }

    const updatedParty = partyService.decrementVotes(payload.id);

    if (!updatedParty) {
        return createPartyNotFoundError(payload.id);
    }

    return {
        type: 'VOTES_UPDATED',
        payload: updatedParty
    }
}

export const handleMessage = (message: string): WebSocketResponse => {

    try {
        const jsonData: IWebSocketMessage = JSON.parse(message);
        const parsedResult = messageSchema.safeParse(jsonData);

        if (!parsedResult.success) {
            console.log(parsedResult.error);
            const errorMessage = parsedResult.error.issues.map(issue => issue.message).join(', ');
            return createErrorResponse(`Validation error: ${errorMessage}`)
        }


        const { type, payload } = parsedResult.data;

        switch (type) {
            case 'ADD_PARTY':
                return handleAddParty(payload);

            case 'DECREMENT_VOTES':
                return handleDecrementVotes(payload);

            case 'DELETE_PARTY':
                return handleDeleteParty(payload);

            case 'GET_PARTIES':
                return handleGetParties();

            case 'INCREMENT_VOTES':
                return handleIncrementVotes(payload);

            case 'UPDATE_PARTY':
                return handleUpdateParty(payload);

            default:
                return createErrorResponse(`Unknown message type: ${type}`);
        }

    } catch (error) {
        return createErrorResponse('Invalid JSON');
    }

}