window.addEventListener("load", () => {

    const url = window.location.href.toLowerCase();

    let riskScore = 0;

    // High Risk
    if (url.includes("trycloudflare.com")) {
        riskScore = 100;
    }

    const suspiciousWords = [
        "login",
        "signin",
        "verify",
        "bank",
        "secure",
        "update",
        "password",
        "account",
        "payment",
        "wallet",
        "crypto"
    ];

    suspiciousWords.forEach(word => {
        if (url.includes(word)) {
            riskScore += 15;
        }
    });

    if (url.length > 75) {
        riskScore += 10;
    }

    if (url.includes("@")) {
        riskScore += 30;
    }

    const badTlds = [
        ".ru",
        ".tk",
        ".xyz",
        ".top",
        ".click"
    ];

    badTlds.forEach(tld => {
        if (url.includes(tld)) {
            riskScore += 25;
        }
    });

    if (riskScore > 100) {
        riskScore = 100;
    }

    // Show popup only if suspicious
    if (riskScore >= 30) {

        const overlay = document.createElement("div");

        overlay.innerHTML = `
        <div style="
            position:fixed;
            top:0;
            left:0;
            width:100%;
            height:100%;
            background:rgba(0,0,0,0.75);
            z-index:999999999;
            display:flex;
            justify-content:center;
            align-items:center;
        ">

            <div style="
                width:450px;
                background:white;
                border-radius:15px;
                padding:30px;
                text-align:center;
                font-family:Arial,sans-serif;
                box-shadow:0 0 25px rgba(0,0,0,0.4);
            ">

                <h1 style="
                    color:#dc2626;
                    margin-bottom:20px;
                ">
                    🚨 PHISHING WARNING
                </h1>

                <h2 style="
                    color:#111827;
                    margin-bottom:15px;
                ">
                    Risk Score: ${riskScore}%
                </h2>

                <p style="
                    color:#374151;
                    font-size:16px;
                    margin-bottom:25px;
                ">
                    This website appears suspicious.
                    Proceed carefully.
                </p>

                <button id="leaveSiteBtn"
                style="
                    background:#dc2626;
                    color:white;
                    border:none;
                    padding:12px 20px;
                    border-radius:8px;
                    margin-right:10px;
                    cursor:pointer;
                    font-size:15px;
                ">
                    Leave Site
                </button>

                <button id="continueBtn"
                style="
                    background:#2563eb;
                    color:white;
                    border:none;
                    padding:12px 20px;
                    border-radius:8px;
                    cursor:pointer;
                    font-size:15px;
                ">
                    Continue Anyway
                </button>

            </div>

        </div>
        `;

        document.body.appendChild(overlay);

        document
            .getElementById("continueBtn")
            .addEventListener("click", () => {
                overlay.remove();
            });

        document
            .getElementById("leaveSiteBtn")
            .addEventListener("click", () => {
                window.location.href = "https://google.com";
            });
    }

});