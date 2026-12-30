// Block google secure DNS to avoid Fake DNS does not work

function brook(hook) {
    hook.dnsquery(o => {
        if (o.domain == "dns.google") {
            return { block: true }
        }
    });
    hook.address(o => {
        if (!o.ipaddress) return
        if (false ||
            o.ipaddress == "8.8.8.8:853" ||
            o.ipaddress == "8.8.8.8:443" ||
            o.ipaddress == "8.8.4.4:853" ||
            o.ipaddress == "8.8.4.4:443" ||
            o.ipaddress == "[2001:4860:4860::8888]:853" ||
            o.ipaddress == "[2001:4860:4860::8888]:443" ||
            o.ipaddress == "[2001:4860:4860::8844]:853" ||
            o.ipaddress == "[2001:4860:4860::8844]:443" ||
            false) {
            return { block: true }
        }
    });
}

