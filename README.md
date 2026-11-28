<!--
BEFORE YOU PUBLISH, REPLACE THESE 2 PLACEHOLDERS (search for YOUR-):
  1. YOUR-LINKEDIN-USERNAME  -> your real LinkedIn profile slug
  2. YOUR-EMAIL@example.com  -> your professional email
-->

<h1 align="center">Nur-A-Alam</h1>

<p align="center">
  <b>Data Scientist · Finance &amp; Marketing Analytics</b><br/>
  I turn messy business data into decisions: churn, forecasting, fraud and customer text.
</p>

<p align="center">
  <a href="https://www.linkedin.com/in/YOUR-LINKEDIN-USERNAME"><img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"/></a>
  <a href="mailto:YOUR-EMAIL@example.com"><img src="https://img.shields.io/badge/Email-Get%20in%20touch-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email"/></a>
  <img src="https://img.shields.io/badge/Open%20to-Remote%20Projects-2A52BE?style=for-the-badge" alt="Open to remote projects"/>
</p>

---

## 👋 About me

I combine **7+ years of research and statistical analysis** (including freelance work with international clients) with an **MBA in Marketing** and **part-qualified ACCA** (Association of Chartered Certified Accountants) training in finance. Today I apply that business sense to machine learning: every project below starts from a business question and ends with a recommendation, not just a score.

> **My rule:** a high score means nothing without a baseline, a business interpretation and honest limitations.

---

## 💼 How I can help

| If you need to... | I build | See it in action |
|---|---|---|
| **Keep more customers** | Churn prediction + customer lifetime value, with thresholds tuned for retention outreach | [Churn & CLV](https://github.com/NurMithu/Zephyr_Retail_Churn_CLV_Analysis) |
| **Forecast sales or demand** | Time-aware forecasting models + promotion impact analysis | [Sales Forecasting](https://github.com/NurMithu/sales-forecasting-rossmann) |
| **Catch fraud and risk** | Imbalanced-data classifiers + unsupervised anomaly detection | [Fraud Detection](https://github.com/NurMithu/fraud-detection) |
| **Understand customer feedback** | Text classification + complaint root-cause analysis | [Sentiment Analysis](https://github.com/NurMithu/sentiment-analysis) |

---

## 📊 Results at a glance

| Project | Headline result | Why it matters |
|---|---|---|
| 📉 **Churn & CLV** | **ROC AUC 0.789** | Threshold tuned for early-warning retention outreach |
| 📈 **Sales Forecasting** | **R² 0.926** · **~40% lower RMSPE** than the linear baseline | 1,115+ stores; **~39% average sales lift** linked to promotions |
| 🛡️ **Fraud Detection** | **85% precision @ 85% recall** | Fraud is under 1% of the data, so accuracy would be meaningless |
| 💬 **Sentiment Analysis** | **Macro F1 0.714** (**~39% above** the 0.513 baseline) | Shows *why* customers are unhappy, not only that they are |

---

## 🚀 Featured projects

### 📉 Customer Churn &amp; Lifetime Value
**Problem:** Which subscription customers are about to leave, and which ones are worth saving?
**Approach:** Logistic Regression for churn, Multiple Linear Regression for CLV, and a business-driven decision threshold instead of the default 0.5.
**Result:** ROC AUC 0.789 with a threshold designed for retention outreach.
**Stack:** `Python` `pandas` `scikit-learn` `statsmodels`
📂 [Code](https://github.com/NurMithu/Zephyr_Retail_Churn_CLV_Analysis)

### 📈 Retail Sales Forecasting &amp; Promotion Impact
**Problem:** Predict daily sales across 1,115+ stores and measure what promotions really do.
**Approach:** Linear Regression vs Random Forest vs XGBoost, evaluated on a **time-based holdout** to avoid leakage.
**Result:** XGBoost reached R² 0.926 and cut RMSPE by ~40% versus the linear baseline.
**Stack:** `Python` `XGBoost` `Random Forest` `Streamlit`
📂 [Code](https://github.com/NurMithu/sales-forecasting-rossmann) · 🚀 [Live demo](https://sales-forecasting-rossmann-2vkhappr8sgdidmbvkorvl.streamlit.app/)

### 🛡️ Credit Card Fraud Detection
**Problem:** Find rare fraudulent transactions (under 1% of the data) without drowning analysts in false alarms.
**Approach:** Imbalanced classification (SMOTE, tuned Random Forest, XGBoost) plus an autoencoder trained without fraud labels.
**Result:** 85% precision at 85% recall; the label-free autoencoder still caught 81% of fraud.
**Stack:** `scikit-learn` `XGBoost` `SMOTE` `Autoencoders` `Streamlit`
📂 [Code](https://github.com/NurMithu/fraud-detection) · 🚀 [Live demo](https://fraud-detection-ywooiuryujcxw7q2ss5hsy.streamlit.app/)

### 💬 Customer Sentiment Analysis
**Problem:** Turn thousands of customer comments into something a business can act on.
**Approach:** Rule-based baseline vs TF-IDF + trained classifiers, followed by complaint root-cause analysis.
**Result:** Macro F1 0.714, about 39% better than the 0.513 baseline.
**Stack:** `NLTK` `TF-IDF` `scikit-learn` `Streamlit`
📂 [Code](https://github.com/NurMithu/sentiment-analysis) · 🚀 [Live demo](https://sentiment-analysis-ytcvdn7yhftrexed7yoczj.streamlit.app/)

**More:** [credit-risk-benchmark](https://github.com/NurMithu/credit-risk-benchmark)

---

## 🎯 How I work

**Data → Exploration → Feature engineering → Modeling → Evaluation → Interpretation → Deployment → Limitations**

| Principle | What it means in practice |
|---|---|
| **Baseline first** | Every model has to beat something simple before it earns a place |
| **Right metric** | Precision/recall, macro F1 or RMSPE, never accuracy by default |
| **No leakage** | Time-based splits and careful feature design |
| **Business language** | Results end as recommendations, not just numbers |
| **Honest limitations** | Assumptions, bias and failure modes are written down |

---

## 🧰 Toolbox

| Area | Tools |
|---|---|
| **Language & data** | `Python` `SQL` `pandas` `NumPy` |
| **Modeling** | `scikit-learn` `XGBoost` `statsmodels` |
| **Imbalanced & anomaly work** | `SMOTE` `Autoencoders` |
| **NLP** | `NLTK` `TF-IDF` |
| **Delivery** | `Streamlit` `Git` `GitHub` |

---

## 🔭 Currently building

Recommendation system · Loan default prediction · Demand forecasting
**Next:** RAG application · MLOps pipeline · Real-time dashboard

---

## 🤝 Let's work together

I'm open to **remote data science, analytics and ML projects**. Based in Bangladesh (UTC+6), with flexible hours to overlap with UK, EU and US teams.

If you reach out, a short note on your **business question** and **the data you have** is the best way to start.

<p align="center">
  <a href="https://www.linkedin.com/in/YOUR-LINKEDIN-USERNAME"><img src="https://img.shields.io/badge/Message%20me%20on%20LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="Message me on LinkedIn"/></a>
  <a href="mailto:YOUR-EMAIL@example.com"><img src="https://img.shields.io/badge/Email%20me-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email me"/></a>
</p>
