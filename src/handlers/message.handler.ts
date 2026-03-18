import { partyService } from "../services/party-service";
import type { IWebSocketMessage, WebSocketResponse } from "../types";

export const createErrorResponse = (err: string): WebSocketResponse => {
    return {
        type: 'ERROR',
        payload: { error: err }
    }
}

const handleAddParty = (payload: any): WebSocketResponse => {
    if (!payload?.name || !payload?.color || !payload?.borderColor) {
        return createErrorResponse('Invalid payload');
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

const handleUpdateParty = (payload: any): WebSocketResponse => {
    if (!payload?.id) {
        return createErrorResponse('Invalid payload');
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
        return createErrorResponse('Party not found');
    }

    return {
        type: 'PARTY_UPDATED',
        payload: updatedParty
    }
}

const handleDeleteParty = (payload: any): WebSocketResponse => {
    if (!payload?.id) {
        return createErrorResponse('Invalid payload');
    }

    const deleted = partyService.delete(payload.id);

    if (!deleted) {
        return createErrorResponse(`Party with id ${payload.id} not found`);
    }

    return {
        type: 'PARTY_DELETED',
        payload: deleted
    }
}

const handleIncrementVotes = (payload: any): WebSocketResponse => {
    if (!payload?.id) {
        return createErrorResponse('Invalid payload');
    }

    const updatedParty = partyService.incrementVotes(payload.id);

    if (!updatedParty) {
        return createErrorResponse(`Party with id ${payload.id} not found`);
    }

    return {
        type: 'VOTES_UPDATED',
        payload: updatedParty
    }
}

const handleDecrementVotes = (payload: any): WebSocketResponse => {
    if (!payload?.id) {
        return createErrorResponse('Invalid payload');
    }

    const updatedParty = partyService.decrementVotes(payload.id);

    if (!updatedParty) {
        return createErrorResponse(`Party with id ${payload.id} not found`);
    }

    return {
        type: 'VOTES_UPDATED',
        payload: updatedParty
    }
}

export const handleMessage = (message: string): WebSocketResponse => {

    try {
        const jsonData: IWebSocketMessage = JSON.parse(message);
        console.log({ payload: jsonData });

        const { type, payload } = jsonData;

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