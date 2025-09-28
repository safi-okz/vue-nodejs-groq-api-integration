<template>
  <div class="chat-container">
    <h1>Vue.js Chat Assistant 💬</h1>

    <div class="chat-box">
      <div
        v-for="(msg, index) in messages"
        :key="index"
        class="message"
        :class="msg.role"
      >
        <strong>{{ msg.role === "user" ? "You" : "Bot" }}:</strong>
        <!-- v-html lets us render line breaks/lists -->
        <span v-html="formatMessage(msg.content)"></span>
      </div>

      <!-- Loading indicator -->
      <div v-if="loading" class="message bot">
        <strong>Bot:</strong>
        <span class="loading">⏳ Thinking...</span>
      </div>
    </div>

    <form @submit.prevent="sendMessage" class="chat-input">
      <input
        v-model="userInput"
        type="text"
        placeholder="Ask something about Vue.js..."
        :disabled="loading"
      />
      <button type="submit" :disabled="loading">
        {{ loading ? "Sending..." : "Send" }}
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import axios from "axios";

interface ChatMessage {
  role: "user" | "bot";
  content: string;
}

const userInput = ref("");
const messages = ref<ChatMessage[]>([]);
const loading = ref(false);

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api/chat";

function formatMessage(text: string) {
  // simple formatting: line breaks + bullet points
  return text
    .replace(/\n/g, "<br/>")
    .replace(/- (.*?)(<br\/>|$)/g, "• $1<br/>");
}

async function sendMessage() {
  if (!userInput.value.trim()) return;

  // Add user message
  messages.value.push({ role: "user", content: userInput.value });

  loading.value = true;

  try {
    const { data } = await axios.post(API_URL, { message: userInput.value });

    messages.value.push({ role: "bot", content: data.reply });
  } catch (error: any) {
    messages.value.push({
      role: "bot",
      content: "❌ Error connecting to server.",
    });
    console.error(error);
  } finally {
    loading.value = false;
  }

  userInput.value = "";
}
</script>

<style scoped>
.chat-container {
  max-width: 600px;
  margin: 2rem auto;
  padding: 1rem;
  border: 2px solid #42b883;
  border-radius: 10px;
  background: #f9f9f9;
}

.chat-box {
  height: 300px;
  overflow-y: auto;
  padding: 0.5rem;
  margin-bottom: 1rem;
  border: 1px solid #ddd;
  background: #fff;
}

.message {
  margin: 0.5rem 0;
}

.message.user {
  text-align: right;
  color: #333;
}

.message.bot {
  text-align: left;
  color: #2c3e50;
}

.loading {
  font-style: italic;
  color: #888;
}

.chat-input {
  display: flex;
  gap: 0.5rem;
}

.chat-input input {
  flex: 1;
  padding: 0.5rem;
}
.chat-input button {
  background: #42b883;
  border: none;
  padding: 0.5rem 1rem;
  color: white;
  cursor: pointer;
}
.chat-input button:disabled {
  background: #aaa;
  cursor: not-allowed;
}
</style>
