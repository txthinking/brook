// 小红书定制 IP 归属地
// Note: 需要通过 `config` 预先定一个 key 为 `beijing` 的 brook link

function brook(hook) {
    const xiaohongshu_domains = new Set([
        "fengkongcloud.com",
        "xhscdn.com",
        "xhscdn.net",
        "xiaohongshu.com",
    ])
    hook.address(o => {
        if (!o.domainaddress) return
        var r = helper.splithostport(o.domainaddress)
        if (helper.indomainset(r.host, xiaohongshu_domains)) {
            return { brooklinkkey: "beijing" }
        }
    });
}


