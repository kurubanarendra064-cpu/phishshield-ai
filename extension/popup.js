chrome.tabs.query(
    {
        active:true,
        currentWindow:true
    },
    function(tabs){

        const url = tabs[0].url;

        document.getElementById("url").innerText = url;

        if(
            url.includes("login") ||
            url.includes("verify") ||
            url.includes("bank") ||
            url.includes("secure") ||
            url.includes("update")
        ){

            document.getElementById("result").innerHTML =
            "⚠️ Phishing Website";

        }else{

            document.getElementById("result").innerHTML =
            "✅ Safe Website";
        }

    }
);