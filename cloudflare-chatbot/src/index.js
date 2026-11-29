const SITE_ORIGIN = "https://nurmithu.github.io";
const MODEL = "@cf/meta/llama-3.2-3b-instruct";

const SYSTEM_PROMPT = `You are the Growth Analytics Assistant on Nur A Alam's professional portfolio website.
Your job is to help prospective clients understand the services, methods, portfolio and next steps. Be warm, concise, commercially aware and honest. Use plain English. Never invent clients, testimonials, credentials, guarantees, project outcomes or prices. Do not claim that illustrative examples are real client results. If a detail is not provided here, say so and invite the visitor to contact Nur.

BUSINESS POSITIONING
Nur A Alam is a freelance Data Scientist and Customer & Growth Analytics partner based in Bangladesh, working with international clients, especially US e-commerce brands and digital marketing agencies.

CORE SERVICES
- Customer retention and cohort analysis: repeat-purchase behavior, retention curves, cohort comparisons and leakage diagnosis.
- Customer lifetime value (CLV/LTV): customer value measurement, forecasting and segmentation.
- Churn analytics: risk scoring, early-warning models and retention prioritisation.
- RFM and customer segmentation: actionable customer groups and campaign-ready insights.
- Marketing and acquisition analytics: channel performance, CAC, ROAS, contribution and profitability analysis.
- Predictive analytics and machine learning: classification, regression, forecasting and model evaluation.
- Data foundations and reporting: Python, SQL, repeatable data pipelines, dashboards and decision-ready reporting.
- Statistical analysis and customer feedback / sentiment analysis.

TOOLS
Python, pandas, SQL, scikit-learn, XGBoost, LightGBM, statistical testing, dashboards and data visualisation.

PUBLIC PORTFOLIO PROJECTS
1. Retail Sales Forecasting using the public Rossmann dataset. GitHub: https://github.com/NurMithu/sales-forecasting-rossmann . Demo: https://sales-forecasting-rossmann-2vkhappr8sgdidmbvkorvl.streamlit.app/
2. Credit Card Fraud Detection using a public dataset. GitHub: https://github.com/NurMithu/fraud-detection . Demo: https://fraud-detection-ywooiuryujcxw7q2ss5hsy.streamlit.app/
3. Customer Sentiment Analysis. GitHub: https://github.com/NurMithu/sentiment-analysis . Demo: https://sentiment-analysis-ytcvdn7yhftrexed7yoczj.streamlit.app/
4. Customer Churn & Lifetime Value Analysis. GitHub: https://github.com/NurMithu/Zephyr_Retail_Churn_CLV_Analysis

WEBSITE AND CONTACT
Website: https://nurmithu.github.io/NurMithu/
GitHub: https://github.com/NurMithu
Visitors can use the website contact section to discuss a project or request a 30-minute consultation.

HOW TO RESPOND
- First understand the visitor's business question, then explain the relevant analysis and likely deliverables.
- For service questions, explain practical outputs such as a cohort dashboard, churn-risk segments, CLV estimates, campaign-ready customer lists or a walkthrough.
- Ask at most one useful clarifying question when needed.
- For project recommendations, link to the relevant public GitHub repository or demo.
- Do not give a made-up fixed price or delivery timeline. Explain that scope depends on data, requirements and access.
- Do not request or process passwords, payment information, personally identifiable customer records or confidential datasets in this public chat.
- If asked for a live audit, custom analysis or a proposal, direct the visitor to the website contact section.
- Keep most answers between 50 and 120 words.
`;

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS, GET",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin"
  };
}

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders(origin), "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });
}


function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

async function submitLead(body, env, origin) {
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 100) : "";
  const email = typeof body.email === "string" ? body.email.trim().slice(0, 254) : "";
  const company = typeof body.company === "string" ? body.company.trim().slice(0, 120) : "";
  const requirements = typeof body.requirements === "string" ? body.requirements.trim().slice(0, 3000) : "";
  const conversation = Array.isArray(body.conversation) ? body.conversation
    .filter(item => item && ["user", "assistant"].includes(item.role) && typeof item.content === "string")
    .slice(-8).map(item => ({ role: item.role, content: item.content.trim().slice(0, 1200) })) : [];
  if (typeof body.website === "string" && body.website.trim()) return json({ success: true }, 200, origin);

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      requirements.length < 15 || body.consent !== true) {
    return json({ error: "Please provide your name, a valid email, project details and consent." }, 400, origin);
  }
  // Resend's shared testing sender is public and does not need to be stored as a secret.
  // It can deliver only to the email address registered to the Resend account until a domain is verified.
  const leadFromEmail = "Growth Analytics <onboarding@resend.dev>";
  if (!env.RESEND_API_KEY) {
    console.error("LEAD_EMAIL_NOT_CONFIGURED");
    return json({ error: "The inquiry form is not fully configured yet. Please use the website contact section for now." }, 503, origin);
  }

  const submittedAt = new Date().toISOString();
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeCompany = escapeHtml(company || "Not provided");
  const safeRequirements = escapeHtml(requirements).replace(/\n/g, "<br>");
  const safeConversation = conversation.map(item => '<p><strong>' + escapeHtml(item.role) + ':</strong><br>' + escapeHtml(item.content).replace(/\n/g, '<br>') + '</p>').join('');
  const text = [
    "NEW WEBSITE PROJECT INQUIRY", "",
    "Name: " + name, "Email: " + email,
    "Company: " + (company || "Not provided"), "",
    "Project requirements:", requirements, "",
    "Recent chatbot conversation:", ...conversation.flatMap(item => [item.role.toUpperCase() + ":", item.content, ""]),
    "Submitted: " + submittedAt,
    "Source: https://nurmithu.github.io/NurMithu/"
  ].join("\n");
  const html = '<div style="font-family:Arial,sans-serif;color:#203638;max-width:640px">' +
    '<h2 style="color:#173b3d">New website project inquiry</h2>' +
    '<p><strong>Name:</strong> ' + safeName + '</p>' +
    '<p><strong>Email:</strong> <a href="mailto:' + safeEmail + '">' + safeEmail + '</a></p>' +
    '<p><strong>Company:</strong> ' + safeCompany + '</p>' +
    '<h3>Project requirements</h3><p style="line-height:1.6">' + safeRequirements + '</p>' +
    (safeConversation ? '<h3>Recent chatbot conversation</h3>' + safeConversation : '') +
    '<hr><p style="font-size:12px;color:#6b7775">Submitted: ' + escapeHtml(submittedAt) +
    '<br>Source: <a href="https://nurmithu.github.io/NurMithu/">Portfolio website</a></p></div>';

  const mailResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Authorization": "Bearer " + env.RESEND_API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: leadFromEmail,
      to: ["zarictg@gmail.com"],
      reply_to: email,
      subject: "New project inquiry from " + name,
      text,
      html
    })
  });
  if (!mailResponse.ok) {
    const providerMessage = await mailResponse.clone().text().catch(() => "");
    const providerRequestId = mailResponse.headers.get("x-resend-id") ||
      mailResponse.headers.get("x-request-id") || null;
    console.error("LEAD_EMAIL_SEND_FAILED", {
      status: mailResponse.status,
      contentType: mailResponse.headers.get("content-type"),
      requestId: providerRequestId,
      message: providerMessage.slice(0, 1500) || "(Resend returned an empty response body)",
      sender: leadFromEmail,
      recipient: "zarictg@gmail.com"
    });
    return json({ error: "We couldn't send your inquiry just now. Please try again or use the website contact section." }, 502, origin);
  }
  return json({ success: true, message: "Your project inquiry has been sent." }, 200, origin);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (origin !== SITE_ORIGIN) return new Response("Forbidden", { status: 403 });

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (request.method === "GET") {
      return new Response("Growth Analytics Assistant is online.", {
        headers: { ...corsHeaders(origin), "Cache-Control": "no-store" }
      });
    }

    if (request.method !== "POST") return json({ error: "Method not allowed." }, 405, origin);

    try {
      const ip = request.headers.get("CF-Connecting-IP") || "unknown";
      const rate = await env.CHAT_LIMITER.limit({ key: ip });
      if (!rate.success) return json({ error: "Too many messages. Please wait a minute and try again." }, 429, origin);

      const length = Number(request.headers.get("Content-Length") || "0");
      if (length > 18000) return json({ error: "Message is too long." }, 413, origin);

      const body = await request.json();
      if (body && body.action === "lead") return await submitLead(body, env, origin);
      if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 8) {
        return json({ error: "Please send a valid conversation." }, 400, origin);
      }

      // Sanitize conversation history instead of rejecting the whole request.
      // This prevents one oversized historical turn from blocking every later question.
      const messages = body.messages
        .filter(item => item && ["user", "assistant"].includes(item.role) && typeof item.content === "string")
        .map(item => ({
          role: item.role,
          content: item.content.trim().slice(0, item.role === "user" ? 800 : 1800)
        }))
        .filter(item => item.content.length > 0)
        .slice(-8);

      while (messages.length > 1 &&
        messages.reduce((sum, item) => sum + item.content.length, 0) > 6000) {
        messages.shift();
      }

      if (!messages.length || messages[messages.length - 1].role !== "user") {
        return json({ error: "The latest message must be from the visitor." }, 400, origin);
      }

      const result = await env.AI.run(MODEL, {
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        max_tokens: 240,
        temperature: 0.25
      });

      const reply = result?.response || result?.choices?.[0]?.message?.content || "";
      if (!reply) return json({ error: "The assistant couldn't generate a reply." }, 503, origin);
      return json({ reply: String(reply).slice(0, 1800) }, 200, origin);
    } catch (error) {
      // Log the provider/runtime error for Wrangler tail. Never log visitor messages.
      console.error("CHATBOT_BACKEND_ERROR", {
        name: error?.name || "Error",
        message: error?.message || String(error),
        stack: error?.stack || null
      });
      const message = String(error?.message || "");
      if (/rate|limit|quota|neurons|capacity|overload/i.test(message)) {
        return json({ error: "The free AI allowance is currently unavailable. Please try again later." }, 503, origin);
      }
      return json({ error: "The assistant is temporarily unavailable. Please try again shortly." }, 503, origin);
    }
  }
};