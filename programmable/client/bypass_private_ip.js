//  Bypass private IP

function brook(hook) {
    hook.address(o => {
        if (!o.ipaddress) return
        var r = helper.splithostport(o.ipaddress)
        // helper.country return country code, such as US. ZZ is private IP or other.
        var s = helper.country(r.host)
        if (s == "ZZ") {
            return { bypass: true }
        }
    })
}

