// just like hosts

function brook(hook) {
    hook.dnsquery(o => {
        if (o.domain == "localdev.com") {
            // because I like listen ::1 not 127.0.0.1, so
            if (o.type == "A") return { block: true }
            if (o.type == "AAAA") return { ip: '::1' }
        }
    })
}


