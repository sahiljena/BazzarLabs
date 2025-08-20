export const parseGeminiResponse = (response: string) => {
    const jsonMatch = response.match(/```json\s*([\s\S]*?)\s*```/);
  
    if (!jsonMatch || jsonMatch.length < 2) {
      console.warn('No JSON block found');
      return null;
    }
  
    try {
      const parsed = JSON.parse(jsonMatch[1]);
      return parsed;
    } catch (e) {
      console.error('Error parsing JSON:', e);
      return null;
    }
  }
  