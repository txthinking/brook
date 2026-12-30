// Redirect www.google.cn to www.google.com
// [CA]

function brook(hook) {
    hook.dnsquery(o => {
        if (o.domain == "www.google.cn") {
            return {} // return a {} to interrupt next module checking, let it to fake dns
        }
    })
    hook.address(o => {
        if (!o.domainaddress) return
        if (o.network == "tcp" && o.domainaddress == "www.google.cn:80") {
            return { mitm: true, mitmprotocol: "http" }
        }
        if (o.domainaddress == "www.google.cn:443") {
            if (o.network == "udp") return { block: true }
            return { mitm: true, mitmprotocol: "https" }
        }
    });
    hook.httprequest(request => {
        if (request.url.startsWith("http://www.google.cn/")) {
            return {
                status: 302,
                headers: {
                    "Location": request.url.replace('http://www.google.cn/', 'https://www.google.com/'),
                },
            }
        }
        if (request.url.startsWith("https://www.google.cn/")) {
            return {
                status: 302,
                headers: {
                    "Location": request.url.replace('https://www.google.cn/', 'https://www.google.com/'),
                },
            }
        }
    });
}

