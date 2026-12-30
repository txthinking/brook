// Brook works with mitmproxy socks5 server

function brook(hook) {
    hook.address(o => {
        if (o.ipaddress && o.network == "udp") {
            return { block: true } // or { bypass: true } 
        }
        if (o.domainaddress && o.network == "udp") {
            return { block: true }
        }
    });
}

