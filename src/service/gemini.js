// Browser-side chat service. It only talks to this site's own /api/chat route;
// the Gemini key stays on the server (see app/api/chat/route.js).

let conversationHistory = [];

export const startNewChat = () => {
  conversationHistory = [];
};

// Restore the model's context when a saved chat is reopened.
export const loadConversation = (messages) => {
  conversationHistory = messages
    .filter((m) => !m.isError)
    .map((m) => ({ role: m.sender === 'model' ? 'model' : 'user', parts: [{ text: m.text }] }));
};

// Remove the last user turn (and the model reply after it, if any) so it can be re-sent.
export const rewindLastExchange = () => {
  if (conversationHistory.length && conversationHistory[conversationHistory.length - 1].role === 'model') {
    conversationHistory.pop();
  }
  if (conversationHistory.length && conversationHistory[conversationHistory.length - 1].role === 'user') {
    conversationHistory.pop();
  }
};

/**
 * Sends the message with the conversation so far.
 * Returns the reply text, null if the request was cancelled, or a string
 * starting with "Error:" if it failed (the chat page shows Retry for that).
 */
export const sendMessage = async (newMessage, signal, options = {}) => {
  try {
    conversationHistory.push({
      role: 'user',
      parts: [{ text: newMessage }],
    });

    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: conversationHistory, language: options.language, model: options.model }),
      signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const { text } = await response.json();

    conversationHistory.push({
      role: 'model',
      parts: [{ text }],
    });

    return text;
  } catch (error) {
    if (error.name === 'AbortError') {
      return null;
    }
    console.error('Error sending message:', error);
    return 'Error: Unable to get a response from the model.';
  }
};
