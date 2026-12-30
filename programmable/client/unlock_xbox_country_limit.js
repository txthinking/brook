// Unlock Xbox country limit
// [CA]

function brook(hook) {
    hook.address(o => {
        if (!o.domainaddress) return
        if (o.domainaddress == "www.xbox.com:443" || o.domainaddress == "xgpuweb.gssv-play-prod.xboxlive.com:443") {
            if (o.network == "udp") return { block: true }
            return { mitm: true, mitmprotocol: "https" }
        }
    });
    hook.httprequest(request => {
        if (request.url.startsWith("https://www.xbox.com/") || request.url.startsWith("https://xgpuweb.gssv-play-prod.xboxlive.com/")) {
            request.headers["X-Forwarded-For"] = "4.2.2.2" // Any country IP you want
            return request
        }
    });
    hook.httpresponse((request, response) => {
        if (request.url.startsWith("https://www.xbox.com/") || request.url.startsWith("https://xgpuweb.gssv-play-prod.xboxlive.com/")) {
            delete response.headers["Alt-Svc"] // Avoid upgrading to http3 from http1 or http2
            return response
        }
    });
}

