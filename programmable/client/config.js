// Optional config

function brook(hook) {
    // [the hook.config only need write in one module]
    hook.config({
        // define more brooklink, if you want to route some dst to server other than default
        brooklinks: {
            company: "brook://server?name=company&password=hello&server=1.2.3.4%3A5",
        },
    });
}
