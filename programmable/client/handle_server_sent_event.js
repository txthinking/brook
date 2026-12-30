// Handle SSE, stream message
// [CA]

function brook(hook) {
    hook.address(o => {
        // During my debugging, Chrome's DNS cache prevented me got domainaddress here, so I hardcoded its escape IP address.
        if (o.domainaddress == "echo.websocket.org:443" || o.ipaddress == "[2a09:8280:1::37:b5c3]:443") {
            if (o.network == "udp") return { block: true }
            return { mitm: true, mitmprotocol: "https", mitmhandlebody: true }
        }
    });
    hook.httpresponse((request, response) => {
        if (request.url == "https://echo.websocket.org/.sse") {
            if (response.headers["Content-Type"] == "text/event-stream") {
                // SSE the first time call script without body,
                // if you want to break the sse, just modify response and remove text/event-stream header
                // otherwise, do nothing
                if (!response.body) {
                    delete response.headers["Alt-Svc"] // Avoid upgrading to http3 from http1 or http2
                    return response
                }

                // SSE response will call script many times, each call only response.body different, and you can only edit response.body too
                // For example, the following stream,
                // it will be split into four body, four times call script, 
                // each contain the blank line, if you modify then body should contains the blank line too when you return
                /*
                : comment
                
                retry: 5000
                
                id: 101
                event: chat
                data: {"role": "assistant", "content": "你好"}
                
                id: 102
                data: 第一行文本
                data: 第二行文本
                
                */
                var l = response.body.split('\n')
                var data = l.find(v => v.startsWith('data:'))
                if (!data) return
                var id = l.find(v => v.startsWith('id:'))
                var event = l.find(v => v.startsWith('event:'))
                l = []
                if (id) l.push(id)
                if (event) l.push(event)
                l.push('data: hello')
                l.push('data: world')
                response.body = l.join('\n') + '\n\n'
                return response
            }
        }
    });
}


