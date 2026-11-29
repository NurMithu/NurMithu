(() => {
  "use strict";

  // Replace this value after deploying the Cloudflare Worker.
  const CHATBOT_API = "https://nur-growth-analytics-chatbot.nurmithuanalytics.workers.dev";
  const configured = /^https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev$/i.test(CHATBOT_API)
    && !CHATBOT_API.includes("YOUR-WORKER-NAME");

  const launcher = document.createElement("button");
  launcher.id = "growth-chat-launcher";
  launcher.type = "button";
  launcher.setAttribute("aria-label", "Open Growth Analytics Assistant");
  launcher.setAttribute("aria-expanded", "false");
  launcher.innerHTML = '<span class="growth-chat-launcher-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6.5A7.5 7.5 0 1 1 20 11.5Z"/><path d="M8 11h8M8 14h5"/></svg></span><span>Let's grow your business with data.</span>';

  const panel = document.createElement("section");
  panel.id = "growth-chat-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Growth Analytics Assistant");
  panel.setAttribute("aria-modal", "false");
  panel.innerHTML = `
    <header class="growth-chat-header">
      <div class="growth-chat-avatar" aria-hidden="true">N</div>
      <div class="growth-chat-heading"><strong>Growth Analytics Assistant</strong><span>Customer retention · LTV · Predictive analytics</span></div>
      <button class="growth-chat-close" type="button" aria-label="Close chat">×</button>
    </header>
    <div class="growth-chat-messages" aria-live="polite" aria-relevant="additions"></div>
    <div class="growth-chat-error" hidden></div>
    <form class="growth-chat-form">
      <textarea rows="1" maxlength="800" aria-label="Your message" placeholder="Ask about services, projects or analytics..." required></textarea>
      <button class="growth-chat-send" type="submit" aria-label="Send message"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg></button>
    </form>
    <div class="growth-chat-footnote">Please don't share passwords, payment details or confidential customer data. AI responses may occasionally be inaccurate.</div>
  `;
  document.body.append(launcher, panel);

  const messagesEl = panel.querySelector(".growth-chat-messages");
  const form = panel.querySelector("form");
  const input = panel.querySelector("textarea");
  const send = panel.querySelector(".growth-chat-send");
  const close = panel.querySelector(".growth-chat-close");
  const errorBox = panel.querySelector(".growth-chat-error");
  const history = [];
  let busy = false;

  function addMessage(role, text) {
    const node = document.createElement("div");
    node.className = "growth-chat-message " + role;
    node.textContent = text;
    messagesEl.appendChild(node);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return node;
  }

  function showError(message) {
    errorBox.textContent = message;
    errorBox.hidden = false;
  }

  function hideError() {
    errorBox.hidden = true;
    errorBox.textContent = "";
  }

  function addSuggestions() {
    const wrap = document.createElement("div");
    wrap.className = "growth-chat-suggestions";
    [
      "How can you improve customer retention?",
      "What does your CLV analysis include?",
      "Show me your machine learning projects"
    ].forEach(label => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.addEventListener("click", () => {
        input.value = label;
        form.requestSubmit();
      });
      wrap.appendChild(button);
    });
    messagesEl.appendChild(wrap);
  }

  function openChat() {
    panel.classList.add("is-open");
    launcher.setAttribute("aria-expanded", "true");
    if (!messagesEl.childElementCount) {
      addMessage("assistant", "Let's grow your business with data. Looking to improve customer retention, increase customer lifetime value, or make smarter marketing decisions? Tell me what you're working on. I'd be happy to help.");
      addSuggestions();
      if (!configured) {
        showError("The chat interface is installed. The AI service will become available after the website owner connects the free Cloudflare Worker.");
      }
    }
    input.focus();
  }

  function closeChat() {
    panel.classList.remove("is-open");
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  }

  launcher.addEventListener("click", () => panel.classList.contains("is-open") ? closeChat() : openChat());
  close.addEventListener("click", closeChat);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && panel.classList.contains("is-open")) closeChat();
  });

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const message = input.value.trim();
    if (!message || busy) return;
    if (!configured) {
      showError("AI setup is not finished yet. The website owner needs to deploy the Cloudflare Worker and add its URL to chatbot.js.");
      return;
    }

    hideError();
    addMessage("user", message);
    history.push({ role: "user", content: message });
    input.value = "";
    input.style.height = "auto";
    busy = true;
    send.disabled = true;
    const typing = document.createElement("div");
    typing.className = "growth-chat-typing";
    typing.setAttribute("aria-label", "Assistant is responding");
    typing.innerHTML = "<i></i><i></i><i></i>";
    messagesEl.appendChild(typing);
    messagesEl.scrollTop = messagesEl.scrollHeight;

    try {
      const response = await fetch(CHATBOT_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: (() => {
            const recent = history.slice(-8);
            let total = recent.reduce((sum, item) => sum + item.content.length, 0);
            while (recent.length > 1 && total > 6000) {
              total -= recent.shift().content.length;
            }
            return recent;
          })()
        })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 429) throw new Error("The free usage limit has been reached for now. Please try again later.");
        if (response.status === 503) throw new Error(data.error || "The AI service is temporarily unavailable. Please try again shortly.");
        throw new Error(data.error || "The assistant couldn't respond. Please try again shortly.");
      }
      const answer = String(data.reply || "").trim();
      if (!answer) throw new Error("The assistant returned an empty response. Please try again.");
      history.push({ role: "assistant", content: answer });
      addMessage("assistant", answer);
      while (history.length > 8) history.shift();
    } catch (error) {
      history.pop();
      showError(error.message || "Connection problem. Please try again.");
    } finally {
      typing.remove();
      busy = false;
      send.disabled = false;
      input.focus();
    }
  });

  input.addEventListener("input", () => {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 100) + "px";
  });
  input.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      form.requestSubmit();
    }
  });
})();