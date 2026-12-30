// Ignore fake DNS for ChatGPT Advanced Voice

function brook(hook) {
    hook.dnsquery(o => {
        if (o.domain == "livekit.cloud" || o.domain.endsWith(".livekit.cloud")) {
            return { system: true }
        }
    });
}

