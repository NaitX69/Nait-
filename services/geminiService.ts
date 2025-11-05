import { GoogleGenAI, GenerateContentResponse, Type, Modality } from "@google/genai";

// This is a placeholder. In a real environment, the API key would be securely managed.
if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. Using a placeholder. AI features will not work.");
}

const getAIClient = () => new GoogleGenAI({ apiKey: process.env.API_KEY });


export const generateIdeas = async (topic: string, platform: string): Promise<GenerateContentResponse> => {
  const ai = getAIClient();
  const prompt = `Generate 10 viral content ideas for the topic "${topic}" specifically for the ${platform} platform. For each idea, provide a catchy title, 3-4 relevant tags, and a call-to-action suggestion.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                ideas: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            title: { type: Type.STRING },
                            tags: { type: Type.ARRAY, items: { type: Type.STRING } },
                            cta: { type: Type.STRING }
                        },
                        required: ["title", "tags", "cta"]
                    }
                }
            }
        }
    }
  });
  return response;
};

export const generateScriptContinuation = async (currentScript: string, continuationType: 'scene' | 'character' | 'dialogue' | 'continue'): Promise<string> => {
    const ai = getAIClient();
    
    let promptAction = '';
    switch (continuationType) {
        case 'scene':
            promptAction = 'Add a new scene heading and a brief description of the setting and action.';
            break;
        case 'character':
            promptAction = 'Introduce a new character or expand on an existing one with a brief description or action.';
            break;
        case 'dialogue':
            promptAction = 'Write the next few lines of dialogue between the characters.';
            break;
        case 'continue':
        default:
            promptAction = 'Continue the script from where it left off, maintaining its tone and format.';
            break;
    }

    const prompt = `You are an expert scriptwriter. Your task is to modify the script based on the following instruction: ${promptAction}\n\nHere is the script so far:\n\n${currentScript}`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
};


export const generateHashtags = async (topic: string): Promise<string> => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-flash-lite-latest',
    contents: `Generate 15 trending and relevant hashtags for a piece of content about "${topic}". Separate them with spaces.`,
  });
  return response.text;
};

export const generateImage = async (prompt: string, aspectRatio: '1:1' | '16:9' | '9:16' | '4:3' | '3:4'): Promise<string> => {
    const ai = getAIClient();
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
            numberOfImages: 1,
            outputMimeType: 'image/jpeg',
            aspectRatio: aspectRatio,
        },
    });
    const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
    return `data:image/jpeg;base64,${base64ImageBytes}`;
};

export const editImage = async (prompt: string, imageBase64: string, mimeType: string): Promise<string> => {
    const ai = getAIClient();
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [
                { inlineData: { data: imageBase64, mimeType: mimeType } },
                { text: prompt },
            ],
        },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });
    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
    }
    throw new Error("No image generated");
};


export const generateVideoFromText = async (prompt: string, aspectRatio: '16:9' | '9:16') => {
    const ai = getAIClient();
    let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        config: {
            numberOfVideos: 1,
            resolution: '720p',
            aspectRatio: aspectRatio,
        }
    });
    
    while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 5000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
    }
    
    if (operation.response?.generatedVideos?.[0]?.video?.uri) {
        const downloadLink = operation.response.generatedVideos[0].video.uri;
        const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
        const videoBlob = await videoResponse.blob();
        return URL.createObjectURL(videoBlob);
    }
    
    throw new Error("Video generation failed.");
};


export const generateTts = async (text: string): Promise<AudioBuffer> => {
    const ai = getAIClient();
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: text }] }],
        config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
                voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: 'Kore' },
                },
            },
        },
    });
    
    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) throw new Error("No audio data received");

    const decode = (base64: string) => {
        const binaryString = atob(base64);
        const len = binaryString.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
            bytes[i] = binaryString.charCodeAt(i);
        }
        return bytes;
    }

    const decodeAudioData = async (
        data: Uint8Array,
        ctx: AudioContext,
    ): Promise<AudioBuffer> => {
        const dataInt16 = new Int16Array(data.buffer);
        const frameCount = dataInt16.length;
        const buffer = ctx.createBuffer(1, frameCount, 24000);
        const channelData = buffer.getChannelData(0);
        for (let i = 0; i < frameCount; i++) {
            channelData[i] = dataInt16[i] / 32768.0;
        }
        return buffer;
    }
    
    // Fix: Cast window to any to access vendor-prefixed webkitAudioContext
    const outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    return await decodeAudioData(decode(base64Audio), outputAudioContext);
};