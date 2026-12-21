function getGreeting() {
    return "Hello";
}

if (typeof document !== "undefined") {
    const heading = document.getElementById("greeting");

    if (heading) {
        heading.textContent = getGreeting();
    }
}

if (typeof module !== "undefined") {
    module.exports = { getGreeting };
}