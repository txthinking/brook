// Bypass Apple with AorAAAA, but proxy PUSH

function brook(hook) {
    const apple_domains = new Set([
        "apple-cloudkit.com",
        "apple-dns.net",
        "apple-livephotoskit.com",
        "apple-mapkit.com",
        "apple.com",
        "appleschoolcontent.com",
        "apzones.com",
        "axm-usercontent-apple.com",
        "cdn-apple.com",
        "icloud-content.com",
        "icloud.com",
        "itunes.com",
        "mzstatic.com",
        "networking.apple",
        "safebrowsing.apple",

        "digicert.com",
        "edgesuite.net",
        "vertexsmb.com",
        "edgekey.net",
        "akamaiedge.net",

        "ks-cdn.com",
        "ksyuncdn.com",
        "ioshost.qtlcdn.com",
    ])
    const apple_push_cidrs = [
        "17.249.0.0/16",
        "17.252.0.0/16",
        "17.57.144.0/22",
        "17.188.128.0/18",
        "17.188.20.0/23",
        "2620:149:a44::/48",
        "2403:300:a42::/48",
        "2403:300:a51::/48",
        "2a01:b740:a42::/48",
    ]
    const apple_cidrs = [
        "17.0.0.0/8",
        "2403:300::/32",
        "2620:149::/32",
        "2a01:b740::/32",
    ]
    hook.address(o => {
        if (o.domainaddress) {
            var r = helper.splithostport(o.domainaddress)
            if (r.host == "push.apple.com" || r.host.endsWith(".push.apple.com")) return
            if (helper.indomainset(r.host, apple_domains)) {
                return { ipaddressfrombypassdns: "AorAAAA", bypass: true }
            }
        }
        if (o.ipaddress) {
            var r = helper.splithostport(o.ipaddress)
            for (var i = 0; i < apple_push_cidrs.length; i++) {
                if (helper.cidrcontainsip(apple_push_cidrs[i], r.host)) {
                    return
                }
            }
            for (var i = 0; i < apple_cidrs.length; i++) {
                if (helper.cidrcontainsip(apple_cidrs[i], r.host)) {
                    return { bypass: true }
                }
            }
        }
    });
}

