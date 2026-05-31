window.addEventListener("load", function () {

    const url = window.location.href.toLowerCase();

    let riskScore = 0;

    const suspiciousWords = [
        "login",
        "verify",
        "bank",
        "secure",
        "update",
        "gift",
        "bonus",
        "free",
        "wallet",
        "crypto",
        "password"
    ];

    suspiciousWords.forEach(word => {
        if (url.includes(word)) {
            riskScore += 2;
        }
    });

    if (url.includes("trycloudflare.com")) {
        riskScore += 10;
    }

    if (url.includes("@")) {
        riskScore += 5;
    }

    if (url.length > 80) {
        riskScore += 2;
    }

    const dots = (url.match(/\./g) || []).length;

    if (dots > 4) {
        riskScore += 2;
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
            riskScore += 3;
        }
    });

    if (riskScore >= 5) {

        alert(
            "⚠️ PHISHING WARNING!\n\nThis website appears suspicious.\nProceed carefully."
        );

        const banner = document.createElement("div");

        banner.innerHTML =
            "⚠️ PHISHING WEBSITE DETECTED - PROCEED WITH CAUTION";

        banner.style.position = "fixed";
        banner.style.top = "0";
        banner.style.left = "0";
        banner.style.width = "100%";
        banner.style.background = "#d32f2f";
        banner.style.color = "white";
        banner.style.padding = "15px";
        banner.style.textAlign = "center";
        banner.style.fontSize = "18px";
        banner.style.fontWeight = "bold";
        banner.style.zIndex = "999999999";

        document.body.prepend(banner);
    }

});