from flask import Flask, render_template, request
import joblib

app = Flask(__name__)

# Load ML model
model = joblib.load("model.pkl")


# Feature Extraction
def extract_features(url):

    features = []

    # 1 URL Length
    features.append(len(url))

    # 2 Valid URL
    features.append(1 if "." in url else 0)

    # 3 @ Symbol
    features.append(1 if "@" in url else 0)

    # 4 Sensitive Words Count
    suspicious = ['login', 'verify', 'bank', 'secure', 'update']

    sensitive_count = sum(
        word in url.lower()
        for word in suspicious
    )

    features.append(sensitive_count)

    # 5 Path Length
    features.append(len(url.split("/")))

    # 6 HTTPS
    features.append(1 if "https" in url else 0)

    # 7 Dot Count
    features.append(url.count("."))

    # 8 Hyphen Count
    features.append(url.count("-"))

    # 9 &
    features.append(url.count("&"))

    # 10 |
    features.append(url.count("|"))

    # 11 www
    features.append(url.count("www"))

    # 12 .com
    features.append(url.count(".com"))

    # 13 _
    features.append(url.count("_"))

    return features


@app.route("/", methods=["GET", "POST"])
def home():

    result = ""

    if request.method == "POST":

        url = request.form["url"].lower()

        features = extract_features(url)

        # Trusted Domains
        trusted_domains = [
            "google.com",
            "github.com",
            "amazon.com",
            "microsoft.com",
            "openai.com",
            "facebook.com",
            "youtube.com",
            "linkedin.com",
            "wikipedia.org",
            "apple.com",
            "netflix.com"
        ]

        # Suspicious Keywords
        suspicious_words = [
            "login",
            "verify",
            "secure",
            "update",
            "bank",
            "bonus",
            "free",
            "gift"
        ]

        # Rule 1 → Trusted
        if any(domain in url for domain in trusted_domains):

            result = "✅ Legitimate Website"

        # Rule 2 → Obvious phishing
        elif any(word in url for word in suspicious_words) and "-" in url:

            result = "⚠️ Phishing Website Detected"

        else:

            # ML Prediction
            prediction = model.predict([features])

            if prediction[0] == 1:

                result = "⚠️ Phishing Website Detected"

            else:

                result = "✅ Legitimate Website"

    return render_template("index.html", result=result)


if __name__ == "__main__":
    app.run(debug=True)