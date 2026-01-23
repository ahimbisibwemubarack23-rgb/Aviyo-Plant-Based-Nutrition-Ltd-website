import { GoogleGenAI } from "@google/genai";

const chatbotForm = document.getElementById('chatbot-form');
const chatbotInput = document.getElementById('chatbot-input');
const chatbotMessages = document.getElementById('chatbot-messages');

if (chatbotForm) {
    chatbotForm.onsubmit = async (e) => {
        e.preventDefault();
        const text = chatbotInput.value.trim();
        if (!text) return;

        appendMsg('user', text);
        chatbotInput.value = '';

        const loading = document.createElement('div');
        loading.className = 'flex justify-start animate-pulse';
        loading.innerHTML = '<div class="bg-white p-4 rounded-2xl text-xs font-bold text-slate-300">Aviyo Brain is thinking...</div>';
        chatbotMessages.appendChild(loading);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const response = await ai.models.generateContent({
                model: 'gemini-3-pro-preview',
                contents: text,
                config: {
                    systemInstruction: 'You are Aviyo Brain, an AI for Aviyo Plant-Based Nutrition Uganda. Provide concise, clinical advice on dietetics and sustainable food tech. Focus on high-impact nutrition for children and adults with hypertension.',
                }
            });
            
            loading.remove();
            appendMsg('bot', response.text);
        } catch (err) {
            loading.remove();
            appendMsg('bot', 'System connection error. Please try again.');
        }
    };
}

function appendMsg(role, text) {
    const div = document.createElement('div');
    div.className = `flex ${role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`;
    div.innerHTML = `
        <div class="max-w-[85%] p-4 rounded-2xl text-sm font-medium shadow-sm ${
            role === 'user' ? 'bg-[#2D5A27] text-white rounded-br-none' : 'bg-white text-slate-700 border border-slate-100 rounded-bl-none'
        }">
            ${text}
        </div>
    `;
    chatbotMessages.appendChild(div);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}
