import re
import tldextract

def extract_features(url):

    features = []

    # URL Length
    features.append(len(url))

    # Has HTTPS
    features.append(1 if "https" in url else 0)

    # Has @ symbol
    features.append(1 if "@" in url else 0)

    # Dot count
    features.append(url.count("."))

    # Hyphen count
    features.append(url.count("-"))

    # Suspicious words
    suspicious = ['login', 'verify', 'update', 'bank']

    features.append(
        1 if any(word in url.lower() for word in suspicious) else 0
    )

    # Number of subdomains
    domain = tldextract.extract(url)
    features.append(len(domain.subdomain))

    return features