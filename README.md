# Nur A Alam | Data Science & Machine Learning

**Data Science Engineer · E-commerce Analytics · Machine Learning**

I build practical analytical solutions that connect business questions with reliable data, statistical reasoning and machine learning.

[View my portfolio](https://nur-alam-analytics.github.io/) · [GitHub repositories](https://github.com/NurMithu) · [LinkedIn](https://www.linkedin.com/in/nur-a-alam-a5b293453/) · [Email](mailto:zarictg@gmail.com)

## Selected work

| Project | Focus | Evidence |
|---|---|---|
| [Customer Churn & CLV](https://github.com/NurMithu/Zephyr_Retail_Churn_CLV_Analysis) | Customer risk, value estimation and retention analysis | ROC AUC 0.789 for the documented churn model |
| [Retail Sales Forecasting](https://github.com/NurMithu/sales-forecasting-rossmann) | Store-level forecasting and promotion analysis | R² 0.926 on the documented time-based holdout |
| [Fraud Detection](https://github.com/NurMithu/fraud-detection) | Imbalanced classification and anomaly detection | Documented precision/recall operating point |
| [Customer Sentiment](https://github.com/NurMithu/sentiment-analysis) | Text classification and complaint analysis | Macro F1 0.714 |
| [StockSense](https://github.com/NurMithu/stocksense) | SKU demand forecasting and inventory decisions | 30 SKU-window backtests with trade-offs disclosed |
| [Enterprise SQL Analytics](https://github.com/NurMithu/Enterprise_SQL_Business_Analytics) | SQL Server, data quality, RFM and cohorts | Reusable SQL analytics workflow |

## Tools and methods

- **Languages and data:** Python, SQL, pandas, NumPy
- **Machine learning:** scikit-learn, XGBoost, Random Forest, Prophet
- **Analysis:** statistics, feature engineering, model evaluation, time-based validation
- **Delivery:** Streamlit, Jupyter, Git, GitHub

## Working principles

- Start with a defined business question and a transparent baseline.
- Select metrics that reflect the actual problem, especially with imbalanced data.
- Use validation methods that respect time and data structure.
- Explain assumptions, limitations and trade-offs alongside results.
- Distinguish portfolio case studies using public data from paid client engagements.

## About

I am based in Dhaka, Bangladesh. My professional background includes financial analysis at BRAC Bank PLC (2004–2014), data science engineering at DATACENTRIC (2015–2018), and independent data analytics and machine learning work from 2018 onward. I hold an MBA in Marketing and have an ACCA background. I focus on customer intelligence, e-commerce analytics, predictive modelling and demand forecasting, using careful analysis to support practical business decisions.

## Contact

For project enquiries, please email [zarictg@gmail.com](mailto:zarictg@gmail.com) or connect on [LinkedIn](https://www.linkedin.com/in/nur-a-alam-a5b293453/).

---

*Project metrics above are taken from the respective repository documentation. Review each project README for dataset context, evaluation setup and limitations.*


## Chatbot service

The website chatbot interface is served by `docs/assets/chatbot.js` and `docs/assets/chatbot.css`. Its AI backend is a separate Cloudflare Worker in `cloudflare-chatbot/`; publishing the GitHub Pages site does not deploy the Worker.

To deploy Worker changes from a local terminal:

```bash
cd cloudflare-chatbot
npx wrangler login
npx wrangler deploy
```

Configure the email integration secret when project inquiries should be delivered by email:

```bash
npx wrangler secret put RESEND_API_KEY
```

The current Worker uses Resend's shared testing sender. That sender can deliver only to the email address registered to the Resend account. For delivery to another address, verify a sending domain in Resend and update the `leadFromEmail` value in `cloudflare-chatbot/src/index.js` to an address on that verified domain before deploying.
