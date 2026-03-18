import { partyService } from "../services/party-service";
import type { IWebSocketMessage, WebSocketResponse } from "../types";

export const createErrorResponse = (err: string): WebSocketResponse => {
    return {
        type: 'ERROR',
        payload: { error: err }
    }
}

const handleAddParty = (payload: unknown): WebSocketResponse => {
    return {
        type: 'PARTY_ADDED',
        payload: {
            party: payload
        }
    }
}

const handleGetParties = (): WebSocketResponse => {
    return {
        type: 'PARTIES_LIST',
        payload: partyService.getAll()
    }
}

const handleUpdateParty = (payload: unknown): WebSocketResponse => {
    return {
        type: 'PARTY_UPDATED',
        payload: {
            party: payload
        }
    }
}

const handleDeleteParty = (payload: unknown): WebSocketResponse => {
    return {
        type: 'PARTY_DELETED',
        payload: {
            party: payload
        }
    }
}

const handleIncrementVotes = (payload: unknown): WebSocketResponse => {
    return {
        type: 'VOTES_UPDATED',
        payload: {
            party: payload
        }
    }
}

const handleDecrementVotes = (payload: unknown): WebSocketResponse => {
    return {
        type: 'VOTES_UPDATED',
        payload: {
            party: payload
        }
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