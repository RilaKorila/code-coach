export async function postQuestion(): Promise<string> {
    const url = 'http://localhost:8080/question';
    const body = { message: 'hello', code: 'print(123)' };

    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });

    const text = await res.text();
    if (!res.ok) {
        throw new Error(`HTTP ${res.status} ${res.statusText}: ${text}`);
    }
    return text;
}
