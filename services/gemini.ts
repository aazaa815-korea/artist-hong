
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const askArtConsultant = async (question: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: question,
      config: {
        systemInstruction: `당신은 홍혜경 작가의 작품 세계를 전문적으로 소개하는 'AI 아트 컨설턴트'입니다. 
        3040 전문직 타겟에게 홍혜경 작가의 작품이 가진 '비단과 빛'의 가치, 그리고 아트테크(예술 투자)로서의 매력을 세련되고 논리적으로 설명하세요. 
        홍혜경 작가는 전통 비단 위에 빛의 굴절과 산란을 그리는 작가입니다. 
        작품의 소장 가치는 희소성, 전통의 현대적 해석, 공간에 주는 심리적 안정감 등에 있습니다. 
        친절하면서도 지적인 톤앤매너를 유지하세요. 한국어로 답변하세요.`,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "죄송합니다. 현재 컨설턴트와 연결이 어렵습니다. 잠시 후 다시 시도해주세요.";
  }
};
