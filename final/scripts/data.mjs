export async function loadMethods() {
    const source = new URL("../data/methods.json", import.meta.url);
    const response = await fetch(source);

    if (!response.ok) {
        throw new Error(`Method request returned HTTP ${response.status}.`);
    }

    const methods = await response.json();
    if (!Array.isArray(methods)) {
        throw new TypeError("Study methods must be a JSON array.");
    }

    return methods;
}
