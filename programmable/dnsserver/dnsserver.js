// example for dnsserver/dohserver/dnsserveroverbrook

function brook(hook) {
    // [the hook.config only need write in one module]
    hook.config({
        // define more dns servers, if you want to route some dst to server other than default
        dnsservers: {
            google4: "8.8.8.8:53",
            google6: "[2001:4860:4860::8888]:53",
            cloudflare4: "1.1.1.1:53",
        },
        // define more doh servers, if you want to route some dst to server other than default
        dohservers: {
            google4: "https://dns.google/dns-query?address=8.8.8.8%3A443",
            google6: "https://dns.google/dns-query?address=%5B2001%3A4860%3A4860%3A%3A8888%5D%3A443",
            cloudflare4: "https://one.one.one.one/dns-query?address=1.1.1.1%3A443",
        },
    });
    hook.dnsquery(o => {
        if (o.domain == "360.cn") {
            return { block: true }
        }
        if (o.domain == "360.com" && o.type == "A") {
            return { ip: "1.2.3.4" }
        }
        if (o.domain == "www.txthinking.com") {
            return { dohserverkey: "cloudflare4" }
        }
    });
}

