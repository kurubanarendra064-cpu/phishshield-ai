# 🛡️ PhishShield AI

PhishShield AI is a phishing website detection system built using Python, Flask, Machine Learning, and a Chrome Extension. It helps users identify suspicious URLs and provides real-time phishing warnings.

## 🚀 Features

* Phishing URL Detection
* Risk Score Calculation
* Real-Time Warning Popups
* Chrome Extension Integration
* Flask Web Dashboard
* Machine Learning-Based Classification
* User-Friendly Interface

## 🛠️ Technologies Used

* Python
* Flask
* Scikit-learn
* HTML
* CSS
* JavaScript
* Git & GitHub

## 📂 Project Structure

```text
phishing-detector/
│
├── app.py
├── train.py
├── feature.py
├── phishing.csv
├── model.pkl
│
├── templates/
│   └── index.html
│
├── extension/
│   ├── manifest.json
│   ├── popup.html
│   ├── popup.css
│   ├── popup.js
│   └── content.js
│
└── README.md
```

## ⚙️ Installation

1. Clone the repository

```bash
git clone https://github.com/kurubanarendra064-cpu/phishshield-ai.git
```

2. Navigate to the project directory

```bash
cd phishshield-ai
```

3. Install dependencies

```bash
pip install flask pandas scikit-learn joblib
```

4. Run the application

```bash
python app.py
```

5. Open in browser

```text
http://127.0.0.1:5000
```

## 🔍 Chrome Extension

1. Open Chrome
2. Navigate to `chrome://extensions`
3. Enable Developer Mode
4. Click **Load Unpacked**
5. Select the `extension` folder

## 📊 Project Highlights

* Built a phishing detection model with approximately 91.5% accuracy.
* Developed a Chrome Extension for real-time URL analysis.
* Implemented risk scoring and phishing warning overlays.
* Integrated Machine Learning with a web application and browser extension.

## 👨‍💻 Author

**Narendra K**

GitHub: https://github.com/kurubanarendra064-cpu
