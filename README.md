# Nur A Alam | Independent Business Analytics & Customer Intelligence Consultant

**E-commerce Analytics · Customer Intelligence · Commercial Decision Support**

I work directly with e-commerce, retail and growth-focused businesses to make customer, sales and financial data more useful. My focus is customer retention, lifetime value, demand forecasting, marketing performance and business intelligence—supported by reproducible analysis, transparent evaluation and practical recommendations.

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

## Consulting services

- **Customer intelligence and retention:** RFM, cohorts, repeat-purchase behaviour, churn-risk analysis and customer lifetime value estimation.
- **Demand and inventory planning:** SKU/store-level forecasting, time-based backtesting, forecast-error analysis and planning insights.
- **Marketing and commercial performance:** KPI analysis, customer and campaign performance, commercial trends and decision support.
- **Business intelligence:** SQL analysis, data-quality checks, reusable reporting layers and management-ready summaries.

## Ways to work together

Engagements can begin with a focused analytics diagnostic, a defined customer-intelligence project, a forecasting/performance project or ongoing analytics support. Scope, deliverables, timing and fees are agreed after understanding the business question and reviewing the available data. No fixed outcome is promised before the evidence and scope are assessed.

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

I am based in Dhaka, Bangladesh and work remotely with data-driven organisations. My professional background includes financial analysis at BRAC Bank PLC (2004–2014), data science engineering at DATACENTRIC (2015–2018), and independent data analytics and machine learning work from 2018 onward. I hold an MBA in Marketing, have an ACCA background and am undertaking postgraduate study in data science. This combination informs a business-first analytical approach: define the decision, assess the evidence, explain uncertainty and communicate practical next steps.

## Evidence and transparency

The projects in this portfolio are independent case studies based on the datasets and evaluation setups described in their repositories. Their metrics demonstrate project-level technical results; they are not presented as paid client outcomes or guarantees of business impact.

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
