// 移除豆瓣 app v7.66.0 开屏广告
// [CA]

function brook(hook) {
    hook.address(o => {
        if (!o.domainaddress) return
        if (o.domainaddress == "api.douban.com:443") {
            if (o.network == "udp") return { block: true }
            return { mitm: true, mitmprotocol: "https" }
        }
    });
    hook.mitmaddress(o => {
        if (!o.domainaddress) return
        if (o.domainaddress == "api.douban.com:443") {
            return { bypass: true, ipaddressfrombypassdns: "AorAAAA" }
        }
    });
    hook.httprequest(request => {
        if (request.url.startsWith("https://api.douban.com/")) {
            if (request.url.indexOf('/app_ads') != -1 || request.url.indexOf('/common_ads') != -1) {
                return { status: 503 }
            }
        }
    });
}


