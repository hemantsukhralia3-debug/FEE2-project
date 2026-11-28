(async () => {
    const res = await fetch('http://127.0.0.1:8000/api/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: "Tell me a quick fact about FastAPI", skill: "general" })
    });

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let output = "";

    while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        output += chunk;
        console.clear();
        console.log(output); // Updates live in console log
    }
})();