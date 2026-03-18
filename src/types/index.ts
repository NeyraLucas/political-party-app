export interface IPoliticalParty {
    id: string;
    name: string;
    color: string;
    votes: number;
    borderColor: string;
}

export interface IWebSocketMessage {
    type: MessageType;
    payload: unknown;
}

export type MessageType =
    | 'GET_PARTIES'
    | 'ADD_PARTY'
    | 'UPDATE_PARTY'
    | 'DELETE_PARTY'
    | 'INCREMENT_VOTES'
    | 'DECREMENT_VOTES';

export interface IWebSocketData {
    clientId: string;
}

export interface WebSocketResponse {
    type: ResponseType;
    payload: unknown;
}

export type ResponseType =
    | 'PARTIES_LIST'
    | 'PARTY_ADDED'
    | 'PARTY_UPDATED'
    | 'PARTY_DELETED'
    | 'VOTES_UPDATED'
    | 'ERROR';