// Modify http response sample
// [CA]

function brook(hook) {
    hook.address(o => {
        if (!o.domainaddress) return
        if (o.domainaddress == "httpbun.com:443") {
            if (o.network == "udp") return { block: true }
            return { mitm: true, mitmprotocol: "https", mitmhandlebody: true }
        }
    });
    hook.httpresponse((request, response) => {
        if (request.url.startsWith("https://httpbun.com/get")) {
            delete response.headers["Alt-Svc"] // Avoid upgrading to http3 from http1 or http2
            delete response.headers["Content-Security-Policy"]
            delete response.headers["X-Powered-By"]
            response.headers["X-Brook"] = "brook.app"
            // response.body: null || string || Uint8Array
            // response.body == null
            // response.body == 'string'
            // response.body instanceof Uint8Array
            if (typeof response.body == 'string') {
                var j = JSON.parse(response.body)
                j.brook = "https://www.txthinking.com/brook.html"
                response.body = JSON.stringify(j)
                return response
            }
        }
    });
}


