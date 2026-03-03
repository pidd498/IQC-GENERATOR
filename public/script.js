const API_ENDPOINT = "https://api-faa.my.id/faa/iqcv2";

// DOM
const loader = document.getElementById("loader");
const content = document.getElementById("content");

const generateBtn = document.getElementById("generateBtn");
const downloadBtn = document.getElementById("downloadBtn");
const resetBtn = document.getElementById("resetBtn");
const actionButtons = document.getElementById("actionButtons");

const messageInput = document.getElementById("messageText");
const timeInput = document.getElementById("time");
const batteryInput = document.getElementById("batteryPercentage");
const signalInput = document.getElementById("signalStrength");
const providerInput = document.getElementById("carrierName");

const preview = document.getElementById("preview");
const previewPlaceholder = document.querySelector(".preview-placeholder");

const templateBtns = document.querySelectorAll(".template-btn");

let currentImageUrl = null;

// INIT
window.addEventListener("load", () => {
    setTimeout(() => {
        loader.classList.add("fade-out");
        content.classList.remove("hidden");
        content.classList.add("show");
    }, 800);
});

// TEMPLATE
templateBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        messageInput.value = btn.dataset.text;
        messageInput.focus();
    });
});

// GENERATE
generateBtn.addEventListener("click", async () => {
    const params = {
        prompt: messageInput.value.trim(),
        jam: timeInput.value,
        batre: batteryInput.value,
        signal: signalInput.value,
        provider: providerInput.value.trim()
    };

    // VALIDASI FRONTEND (BIAR GA NEMBAK 400)
    if (!params.prompt) return alert("Pesan wajib diisi");
    if (!params.jam) return alert("Jam wajib diisi");
    if (params.batre === "" || params.batre < 0 || params.batre > 100)
        return alert("Batre harus 0 - 100");
    if (params.signal < 1 || params.signal > 4)
        return alert("Signal harus 1 - 4");
    if (!params.provider) return alert("Provider wajib diisi");

    generateBtn.disabled = true;
    generateBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Generating...`;

    try {
        const query = new URLSearchParams(params).toString();
        const url = `${API_ENDPOINT}?${query}`;

        const res = await fetch(url);
        if (!res.ok) {
            const errText = await res.text();
            console.error(errText);
            throw new Error("Gagal generate image");
        }

        const blob = await res.blob();

        if (currentImageUrl) URL.revokeObjectURL(currentImageUrl);
        currentImageUrl = URL.createObjectURL(blob);

        preview.src = currentImageUrl;
        preview.classList.add("show");
        previewPlaceholder.style.display = "none";

        actionButtons.classList.remove("hidden");
        setTimeout(() => actionButtons.classList.add("show"), 100);

    } catch (err) {
        console.error(err);
        alert("Error saat generate image");
    } finally {
        generateBtn.disabled = false;
        generateBtn.innerHTML = `<i class="fas fa-magic"></i> Generate Preview`;
    }
});

// DOWNLOAD
downloadBtn.addEventListener("click", () => {
    if (!currentImageUrl) return;
    const a = document.createElement("a");
    a.href = currentImageUrl;
    a.download = `iqc-${Date.now()}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
});

// RESET
resetBtn.addEventListener("click", () => {
    messageInput.value = "";
    timeInput.value = "11:26";
    batteryInput.value = "8";
    signalInput.value = "4";
    providerInput.value = "INDOSAT OOREDOO";

    preview.src = "";
    preview.classList.remove("show");
    previewPlaceholder.style.display = "block";

    actionButtons.classList.remove("show");
    setTimeout(() => actionButtons.classList.add("hidden"), 300);

    if (currentImageUrl) {
        URL.revokeObjectURL(currentImageUrl);
        currentImageUrl = null;
    }
});
