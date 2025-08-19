
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateToDoList = async (projectDescription: string): Promise<any> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Generate a detailed to-do list for the following project: "${projectDescription}".`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        tasks: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    text: {
                                        type: Type.STRING,
                                        description: "The description of the task."
                                    },
                                    completed: {
                                        type: Type.BOOLEAN,
                                        description: "The completion status of the task, always false initially."
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });
        const jsonText = response.text.trim();
        return JSON.parse(jsonText);
    } catch (error) {
        console.error("Error generating to-do list:", error);
        throw new Error("Failed to generate to-do list from AI.");
    }
};

export const summarizeText = async (textToSummarize: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Summarize the following meeting notes into key takeaways and a short list of action items. Use markdown for formatting:\n\n---\n\n${textToSummarize}`
        });
        return response.text;
    } catch (error) {
        console.error("Error summarizing text:", error);
        throw new Error("Failed to summarize text with AI.");
    }
};

export const generateDocument = async (documentType: string, keyPoints: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Generate a professional ${documentType} based on these key points. The tone should be formal and clear. \n\nKey Points:\n${keyPoints}`
        });
        return response.text;
    } catch (error) {
        console.error("Error generating document:", error);
        throw new Error("Failed to generate document with AI.");
    }
};
