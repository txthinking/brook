// example for server/wsserver/wssserver/quicserver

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
        // define more brooklink, if you want to route some dst to server other than default
        brooklinks: {
            company: "brook://server?name=company&password=hello&server=1.2.3.4%3A5",
        },
    });
    hook.address(o => {
        var r = helper.splithostport(o.fromipaddress)
        var s = helper.country(r.host)
        if (s == "VA") {
            return { block: true }
        }

        if (o.user) {
            if (o.user == "336") {
                return { block: true }
            }
        }

        helper.println(helper.tag("hello")) // --tag hello:world

        if (o.ipaddress) {
            var r = helper.splithostport(o.ipaddress)
            var s = helper.country(r.host)
            if (s == "ZZ") {
                return { block: true }
            }
            if (o.network == "tcp" && o.ipaddress == "8.8.8.8:53") {
                return { address: "1.1.1.1:53" }
            }
        }
        if (o.domainaddress) {
            var r = helper.splithostport(o.domainaddress)
            if (r.host == "localhost" || r.host.indexOf("speedtest") != -1) {
                return { block: true }
            }
            if (o.domainaddress == "httpbun.com:443") {
                return { address: "153.52.255.68:443" }
            }
            if (o.domainaddress == "httpbun.com:443") {
                return { ipaddressfromdohserverkey: "cloudflare4", aoraaaa: "A" }
            }
            if (o.network == "tcp" && o.domainaddress == "httpbun.com:443") {
                return { brooklinkkey: "company" }
            }
            if (o.domainaddress == "httpbun.com:443") {
                return { ipaddressfromdohserverkey: "cloudflare4", aoraaaa: "AorAAAA", brooklinkkey: "company" }
            }
            if (o.domainaddress == "httpbun.com:443") {
                return { speedlimit: 500000 }
            }
            if (o.domainaddress == "httpbun.com:443") {
                return { speedlimit: 500000, brooklinkkey: "company" }
            }
            if (o.domainaddress == "httpbun.com:443") {
                return { speedlimit: 500000, dialwith: "192.168.2.194" }
            }
        }
    });
}

