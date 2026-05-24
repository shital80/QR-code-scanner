function onScanSuccess(decodedText, decodedResult) {
    document.getElementById("result").innerText = decodedText;

    const openBtn = document.getElementById("openLink");

    // Check if it's a URL
    if (decodedText.startsWith("http")) {
        openBtn.style.display = "inline-block";

        openBtn.onclick = function () {
            window.open(decodedText, "_blank");
        };
    } else {
        openBtn.style.display = "none";
    }
}

function onScanError(error) {
    // ignore errors
}

let html5QrcodeScanner = new Html5QrcodeScanner(
    "reader",
    { fps: 10, qrbox: 250 }
);

html5QrcodeScanner.render(onScanSuccess, onScanError);