//  Bypass 大陆和内网 IP
//  因为大部分应用请求都是 domainaddress，只有少量会直接请求 ipaddress，此模块仅处理后者

function brook(hook) {
    hook.address(o => {
        if (!o.ipaddress) return
        var r = helper.splithostport(o.ipaddress)
        var s = helper.country(r.host)
        if (s == "CN" || s == "ZZ") {
            return { bypass: true }
        }
    })
}

