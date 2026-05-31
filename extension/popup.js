document.addEventListener("DOMContentLoaded", () => {

    chrome.tabs.query(
    {
        active: true,
        currentWindow: true
    },
    (tabs) => {

        const url = tabs[0].url.toLowerCase();

        document.getElementById("url").innerText = url;

        let riskScore = 0;

        if(url.includes("trycloudflare.com")){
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
            if(url.includes(word)){
                riskScore += 15;
            }
        });

        if(url.length > 75){
            riskScore += 10;
        }

        if(url.includes("@")){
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
            if(url.includes(tld)){
                riskScore += 25;
            }
        });

        if(riskScore > 100){
            riskScore = 100;
        }

        const result =
            document.getElementById("result");

        if(riskScore >= 30){

            result.innerHTML =
            `⚠️ PHISHING WEBSITE DETECTED<br><br>
            Risk Score: ${riskScore}%`;

            result.style.background =
            "#7f1d1d";

            result.style.color =
            "#ffffff";

        }else{

            result.innerHTML =
            `✅ SAFE WEBSITE<br><br>
            Risk Score: ${riskScore}%`;

            result.style.background =
            "#14532d";

            result.style.color =
            "#ffffff";
        }

    });

});