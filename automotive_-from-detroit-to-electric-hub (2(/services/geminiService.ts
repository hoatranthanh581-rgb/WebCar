
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export interface InsightResult {
  text: string;
  sources: { title: string; uri: string }[];
}

export const getAutomotiveInsights = async (topic: string): Promise<InsightResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Phân tích chuyên sâu về chủ đề sau trong ngành công nghiệp ô tô: ${topic}. 
      Yêu cầu: 
      1. Phân tích mang tính khoa học, khách quan.
      2. Cung cấp số liệu cụ thể và phân tích xu hướng dịch chuyển (Detroit -> Nam tiến -> Xe điện).
      3. Làm nổi bật vai trò của các hãng xe 'Big Three' và Tesla.
      Ngôn ngữ: Tiếng Việt.`,
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.7,
        topP: 0.95,
      }
    });

    const text = response.text || "Không có phản hồi từ AI.";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    const sources = groundingChunks
      .filter(chunk => chunk.web)
      .map(chunk => ({
        title: chunk.web?.title || "Nguồn tham khảo",
        uri: chunk.web?.uri || "#"
      }));

    return { text, sources };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      text: "Không thể tải phân tích từ AI vào lúc này. Vui lòng kiểm tra kết nối hoặc API Key.",
      sources: []
    };
  }
};
