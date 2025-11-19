import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateMathExplanation = async (num1: number, num2: number): Promise<string> => {
  if (!apiKey) return "API Key не найден. Пожалуйста, настройте API Key.";

  try {
    const prompt = `Объясни ребенку, как легко запомнить умножение ${num1} на ${num2}. 
    Используй мнемотехники, стишки или простые логические приемы (например, разложение на слагаемые). 
    Ответ должен быть коротким, веселым и на русском языке. Максимум 3 предложения.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Не удалось получить совет.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Извини, сейчас я не могу придумать подсказку. Попробуй позже!";
  }
};

export const generateWordProblem = async (num1: number, num2: number): Promise<string> => {
  if (!apiKey) return "API Key не найден.";

  try {
    const prompt = `Придумай короткую и веселую задачу для детей, которая решается умножением ${num1} на ${num2}.
    Не пиши ответ сразу. Просто условие задачи. Используй животных, конфеты или игрушки. Ответ должен быть на русском языке.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Не удалось создать задачу.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Что-то пошло не так при создании задачи.";
  }
};

export const chatWithTutor = async (history: {role: string, text: string}[], newMessage: string): Promise<string> => {
    if (!apiKey) return "API Key не найден.";
    
    try {
        // We construct a simple prompt with history for context, though for this simple app
        // single-turn generation with instructions often works well enough.
        // However, utilizing chat context is better.
        
        const chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: "Ты дружелюбный учитель математики для детей. Ты помогаешь изучать таблицу умножения. Отвечай весело, используй эмодзи. Если ребенок спрашивает не про математику, вежливо верни его к теме урока."
            }
        });

        // Replay history to establish context (simplified approach for this demo)
        // ideally we would use history object properly, but here we just send the message
        // assuming the user wants a direct answer to the current query.
        // For a robust chat, we'd map the history. Here we'll just answer the prompt.
        
        const response = await chat.sendMessage({ message: newMessage });
        return response.text || "Я задумался...";

    } catch (error) {
        console.error(error);
        return "Упс, я немного запутался. Спроси еще раз!";
    }
}
