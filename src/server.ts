import { SERVER_CONFIG } from "./config/server-config";
import indexHtml from "../public/index.html";
import { generateUuid } from "./utils/generate-uuid";
import type { IWebSocketData } from "./types";
import { handleMessage } from "./handlers/message.handler";

export const createServer = () => {
    return Bun.serve<IWebSocketData>({
        port: SERVER_CONFIG.port,
        routes: {
            '/': indexHtml
        },
        fetch(req, server) {
            const clientId = generateUuid();

            const upgraded = server.upgrade(req, {
                data: {
                    clientId,
                }
            });

            if (upgraded) {
                return;
            }
            return new Response("Upgrade failed", { status: 500 });
        },
        websocket: {
            message(ws, message: string) {
                const response = handleMessage(message);
                const responseString = JSON.stringify(response);

                if (response.type === 'ERROR') {
                    ws.send(responseString);
                    return;
                }

                if (response.type === 'PARTIES_LIST') {
                    ws.send(responseString);
                    return;
                }

                ws.send(responseString);
                ws.publish(SERVER_CONFIG.defaultChannelName, responseString);
            },
            open(ws) {
                console.log("Client connected", ws.data.clientId);
                console.log(ws.data);

            }, // a socket is opened
            close(ws, code, message) {
                console.log("Client disconnected", ws.data.clientId);
                ws.unsubscribe(SERVER_CONFIG.defaultChannelName)
            }, // a socket is closed
            drain(ws) { }, // the socket is ready to receive more data
        },
    })
}