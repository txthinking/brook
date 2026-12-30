// Handle websocket, request message, response message
// [CA]

function brook(hook) {
    hook.address(o => {
        // During my debugging, Chrome's DNS cache prevented me got domainaddress here, so I hardcoded its escape IP address.
        if (o.domainaddress == "echo.websocket.org:443" || o.ipaddress == "[2a09:8280:1::37:b5c3]:443") {
            if (o.network == "udp") return { block: true }
            return { mitm: true, mitmprotocol: "https", mitmhandlebody: true }
        }
    });
    hook.websocketrequest(request => {
        if (request.url == "https://echo.websocket.org/") {
            // if you want to break the websocket request, just set request.method to empty string:
            // request.method = ""
            // return request

            // otherwise, do nothing
        }
    });
    hook.websocketrequestmessage((request, message) => {
        if (request.url == "https://echo.websocket.org/") {
            if (message.type == "text") {
                message.message += ":hello:"
                return message
            }
        }
    });
    hook.websocketresponsemessage((request, message) => {
        if (request.url == "https://echo.websocket.org/") {
            if (message.type == "text") {
                message.message += ":world:"
                return message
            }
        }
    });
}


