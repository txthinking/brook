// Bypass WeChat app
// macOS 需要开启 App Mode

function brook(hook) {
    hook.dnsquery(o => {
        if (!o.appid) return
        if (helper.os == "darwin") {
            if (o.appid.startsWith('com.tencent.') || o.appid.startsWith('tencent.')) {
                return { bypass: true }
            }
        }
        if (helper.os == "windows") {
            if (o.appid.indexOf('Tencent') != -1 || o.appid.indexOf('WeChat') != -1) {
                return { bypass: true }
            }
        }
    });
    hook.address(o => {
        if (!o.appid) return
        if (helper.os == "darwin") {
            if (o.appid.startsWith('com.tencent.') || o.appid.startsWith('tencent.')) {
                if (o.ipaddress) {
                    return { bypass: true }
                }
                // app's dns query may sent by another app or system service, so we catch domainaddress and give it A
                if (o.domainaddress) {
                    return { bypass: true, ipaddressfrombypassdns: "AorAAAA" }
                }
            }
        }
        if (helper.os == "windows") {
            if (o.appid.indexOf('Tencent') != -1 || o.appid.indexOf('WeChat') != -1) {
                if (o.ipaddress) {
                    return { bypass: true }
                }
                // app's dns query may sent by another app or system service, so we catch domainaddress and give it A
                if (o.domainaddress) {
                    return { bypass: true, ipaddressfrombypassdns: "AorAAAA" }
                }
            }
        }
    });
}


