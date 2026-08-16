    const API_KEY = "AQ.Ab8RN6L_ZNxVZXClCbDqla153_HgwUs26dK6Y2YEch0jHO9g9w";

    const MODEL = "gemini-3.5-flash-lite";

    document.getElementById('userInput').addEventListener('keypress', function (e) {
      if (e.key === 'Enter') sendMessage();
    });

    async function sendMessage() {
      const inputField = document.getElementById('userInput');
      const chatBox = document.getElementById('chatBox');
      const sendBtn = document.getElementById('sendBtn');
      const text = inputField.value.trim();

      if (!text) return;

      chatBox.innerHTML += `<div class="message user">${text}</div>`;
      inputField.value = '';
      sendBtn.disabled = true;

      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: text }] }]
          })
        });

        const data = await response.json();

        if (!response.ok) {
          console.error("تفاصيل الرفض من جوجل:", data);
          const msg = data?.error?.message || "سبب غير معروف";
          chatBox.innerHTML += `<div class="message bot" style="color:red;">تم رفض الطلب: ${msg}</div>`;
          return;
        }

        const candidate = data?.candidates?.[0];
        const reply = candidate?.content?.parts?.[0]?.text || "ما وصل رد واضح من الموديل.";

        chatBox.innerHTML += `<div class="message bot">${reply}</div>`;
        chatBox.scrollTop = chatBox.scrollHeight;

      } catch (error) {
        console.error("خطأ برمجي أو مشكلة شبكة:", error);
        chatBox.innerHTML += `<div class="message bot" style="color:red;">حدث خطأ أثناء الاتصال بالـ API!</div>`;
      } finally {
        sendBtn.disabled = false;
      }
    }