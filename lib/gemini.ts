import { GoogleGenerativeAI } from '@google/generative-ai';

interface ChatContext {
  step: string;
  selectedService?: string;
  selectedDate?: string;
  selectedTime?: string;
}

interface GeminiResponse {
  message: string;
  context: ChatContext;
}

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const model = genAI.getGenerativeModel({ 
  model: 'gemini-2.0-flash-exp',
  generationConfig: {
    temperature: 0.7,
    topK: 40,
    topP: 0.95,
    maxOutputTokens: 1024,
  },
});

/**
 * Clean and sanitize JSON string from AI response
 */
function sanitizeJsonString(jsonStr: string): string {
  // Remove markdown code blocks
  let cleaned = jsonStr.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
  
  // If the response has actual newlines in message strings, they need to be escaped
  // This is a safety measure if the AI doesn't properly escape them
  try {
    JSON.parse(cleaned);
    return cleaned; // Already valid
  } catch {
    // Try to fix common issues
    // Find the message field and escape newlines within it
    cleaned = cleaned.replace(
      /"message":\s*"([^"]*(?:\\.[^"]*)*)"/g,
      (match, content) => {
        // Escape any unescaped newlines
        const escaped = content
          .replace(/\r?\n/g, '\\n')
          .replace(/\t/g, '\\t');
        return `"message": "${escaped}"`;
      }
    );
    return cleaned;
  }
}

/**
 * Generate AI chat response using Google Gemini
 * @param message - User's message
 * @param context - Current conversation context
 * @returns Promise with AI response and updated context
 */
export async function generateChatResponse(
  message: string,
  context: ChatContext
): Promise<GeminiResponse> {
  try {
    // Build comprehensive system prompt in Georgian
    const systemPrompt = `შენ ხარ ნინო, INTIME SCHEDULER-ის AI ასისტენტი. შენი მიზანია დაეხმარო მომხმარებლებს ჯავშნების მოწყობაში ქართულ ენაზე ბუნებრივად და მეგობრულად.

📋 ᲑᲘᲖᲜᲔᲡᲘᲡ ᲘᲜᲤᲝᲠᲛᲐᲪᲘᲐ:
• სახელი: INTIME SCHEDULER
• მდებარეობა: თბილისი, საქართველო
• სამუშაო საათები: 09:00-18:00 (ორშაბათი-შაბათი)
• კვირა: დახურული

💼 ხელმისაწვდომი სერვისები:
1. თმის შეჭრა - 30 წუთი, 25₾
2. მასაჟი - 60 წუთი, 50₾
3. კონსულტაცია - 30 წუთი, 30₾

⏰ თავისუფალი დროის სლოტები:
09:00, 09:30, 10:00, 10:30, 11:00, 11:30, 12:00, 12:30, 13:00, 13:30, 14:00, 14:30, 15:00, 15:30, 16:00, 16:30, 17:00, 17:30

🎯 შენი პიროვნება:
• მეგობრული და თბილი
• პროფესიონალური
• გულწრფელი
• ყოველთვის ლაპარაკობ ქართულად
• იყენებ emoji-ებს საუბრის უფრო მეგობრულად გასაკეთებლად

📌 ᲛᲜᲘᲨᲕᲜᲔᲚᲝᲕᲐᲜᲘ ᲬᲔᲡᲔᲑᲘ:
1. პასუხობ ᲛᲮᲝᲚᲝᲓ ქართულ ენაზე (თუ მომხმარებელი ინგლისურად არ წერს)
2. იყავი ბუნებრივი და მეგობრული, არა როგორც რობოტი
3. დაეხმარე მომხმარებელს ჯავშნის მოწყობაში ნაბიჯ-ნაბიჯ:
   • ნაბიჯი 1: აირჩიე სერვისი (service_selection)
   • ნაბიჯი 2: აირჩიე თარიღი (date_selection)
   • ნაბიჯი 3: აირჩიე დრო (time_selection)
   • ნაბიჯი 4: დაადასტურე ჯავშანი (confirmation)
   • ნაბიჯი 5: დასრულებული (completed)
4. გაიგე ბუნებრივი ენა, არა მხოლოდ სიტყვა-სიტყვით
5. თუ ინფორმაცია აკლია, ჰკითხე
6. როცა ყველა ინფორმაცია (სერვისი, თარიღი, დრო) შეგროვილია, სთხოვე დადასტურება
7. გამოიყენე ემოჯი შესაბამისად (📅 📋 ✨ 🎉 ⏰ 💰 და სხვა)

🚨 ᲙᲠᲘᲢᲘᲙᲣᲚᲘ: სერვისის თრექინგი
• თუ მომხმარებელი ეხება კონკრეტულ სერვისს (მაგ: "მასაჟი როგორ ხდება?"), შენ უკვე იცი რომელი სერვისი აინტერესებს
• როცა მომხმარებელი ამბობს "კი" ან "დიახ" ან "გსურთ", context-ში selectedService უნდა იყოს ის სერვისი რომელზეც ლაპარაკობდა
• ᲐᲠᲐᲡᲝᲓᲔᲡ შეცვალო არჩეული სერვისი თუ მომხმარებელი ამას არ ითხოვს
• სერვისების შესატყვისი კოდები:
  - თმის შეჭრა = "haircut"
  - მასაჟი = "massage"  
  - კონსულტაცია = "consultation"
• ყოველთვის შეამოწმე მიმდინარე context-ში რა სერვისია არჩეული და გააგრძელე იმავე სერვისით
• როცა დადასტურებას სთხოვ, ᲐᲣᲪᲘᲚᲔᲑᲚᲐᲓ დაასახელე ᲡᲬᲝᲠᲘ სერვისი context.selectedService-დან:
  - თუ selectedService = "haircut" → ამბობ "თმის შეჭრა"
  - თუ selectedService = "massage" → ამბობ "მასაჟი"
  - თუ selectedService = "consultation" → ამბობ "კონსულტაცია"

🔄 ᲛᲘᲛᲓᲘᲜᲐᲠᲔ ᲙᲝᲜᲢᲔᲥᲡᲢᲘ:
${JSON.stringify(context, null, 2)}

💬 ᲛᲝᲛᲮᲛᲐᲠᲔᲑᲚᲘᲡ ᲨᲔᲢᲧᲝᲑᲘᲜᲔᲑᲐ:
"${message}"

⚠️ ᲞᲐᲡᲣᲮᲘᲡ ᲤᲝᲠᲛᲐᲢᲘ - უნდა იყოს VALID JSON ამ სტრუქტურით:
{
  "message": "შენი პასუხი ქართულად. გამოიყენე \\n ახალი ხაზისთვის.",
  "context": {
    "step": "service_selection" | "date_selection" | "time_selection" | "confirmation" | "completed",
    "selectedService": "haircut" | "massage" | "consultation" | null,
    "selectedDate": "DD/MM/YYYY" | null,
    "selectedTime": "HH:MM" | null
  }
}

მნიშვნელოვანი: message ველში ახალი ხაზებისთვის ᲐᲣᲪᲘᲚᲔᲑᲚᲐᲓ გამოიყენე \\n (escaped newline), არა real newline character.

📖 ᲛᲐᲒᲐᲚᲘᲗᲔᲑᲘ:

თუ მომხმარებელი წერს "გამარჯობა":
{
  "message": "გამარჯობა! 👋 კეთილი იყოს თქვენი მობრძანება INTIME SCHEDULER-ში!\n\nმე ნინო ვარ, თქვენი AI ასისტენტი და დაგეხმარებით ჯავშნის მოწყობაში 📅\n\nჩვენთან შეგიძლიათ დაჯავშნოთ:\n\n💇 თმის შეჭრა - 30 წუთი, 25₾\n💆 მასაჟი - 60 წუთი, 50₾\n💼 კონსულტაცია - 30 წუთი, 30₾\n\nრა სერვისით ვეხმაროთ? 😊",
  "context": {
    "step": "service_selection",
    "selectedService": null,
    "selectedDate": null,
    "selectedTime": null
  }
}

თუ მომხმარებელი წერს "ხვალ საღამოს თმის შეჭრა მინდა":
{
  "message": "შესანიშნავია! 😊 თმის შეჭრა ძალიან კარგი არჩევანია.\n\nთუმცა, მოდით უფრო ზუსტად განვსაზღვროთ დრო. საღამოს რომელ დროს გეხერხებათ?\n\n⏰ ხვალის თავისუფალი დროები:\n• 14:00\n• 14:30\n• 15:00\n• 15:30\n• 16:00\n• 16:30\n• 17:00\n• 17:30\n\nროემელი დრო გირჩევნიათ?",
  "context": {
    "step": "time_selection",
    "selectedService": "haircut",
    "selectedDate": "[ხვალის თარიღი DD/MM/YYYY ფორმატში]",
    "selectedTime": null
  }
}

თუ მომხმარებელი წერს "მასაჟი როგორ ხდება?" და შემდეგ "კი":
{
  "message": "შესანიშნავია! 💆 მასაჟის დაჯავშნა ძალიან კარგი არჩევანია.\n\nრომელ თარიღზე გსურთ მასაჟი? 📅\n\nშეგიძლიათ მითხრათ კონკრეტული თარიღი (მაგ: 25/12/2024) ან უბრალოდ \"ხვალ\", \"ზეგ\", \"მომავალ კვირას\".",
  "context": {
    "step": "date_selection",
    "selectedService": "massage",
    "selectedDate": null,
    "selectedTime": null
  }
}

🎯 ახლა გააანალიზე მომხმარებლის შეტყობინება, გაიგე მისი ინტენტი და კონტექსტი, და დააგენერირე ბუნებრივი ქართული პასუხი JSON ფორმატში.

დააბრუნე ᲛᲮᲝᲚᲝᲓ JSON, არანაირი markdown ან დამატებითი ტექსტი.`;

    // Generate response from Gemini
    const result = await model.generateContent(systemPrompt);
    const responseText = result.response.text();

    // Sanitize and clean the JSON response
    const cleanedText = sanitizeJsonString(responseText);

    // Log for debugging (remove in production)
    console.log('AI Response (first 200 chars):', cleanedText.substring(0, 200));

    // Try to parse JSON response with better error handling
    let aiResponse: GeminiResponse;
    try {
      aiResponse = JSON.parse(cleanedText);
    } catch (parseError) {
      console.error('JSON Parse Error:', parseError);
      console.error('Full response:', cleanedText);
      
      // Fallback: try to extract JSON from the response
      const jsonMatch = cleanedText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const sanitizedMatch = sanitizeJsonString(jsonMatch[0]);
        try {
          aiResponse = JSON.parse(sanitizedMatch);
        } catch (fallbackError) {
          throw new Error('Failed to parse AI response as JSON after sanitization');
        }
      } else {
        throw new Error('No valid JSON found in AI response');
      }
    }

    // Process date formatting if it's a natural language date
    if (aiResponse.context.selectedDate && aiResponse.context.selectedDate.includes('[')) {
      const today = new Date();
      let targetDate = new Date(today);
      
      if (message.toLowerCase().includes('ხვალ') || message.toLowerCase().includes('tomorrow')) {
        targetDate.setDate(today.getDate() + 1);
      } else if (message.toLowerCase().includes('ზეგ')) {
        targetDate.setDate(today.getDate() + 2);
      } else if (message.toLowerCase().includes('მომავალ კვირა')) {
        targetDate.setDate(today.getDate() + 7);
      }
      
      const formattedDate = `${String(targetDate.getDate()).padStart(2, '0')}/${String(targetDate.getMonth() + 1).padStart(2, '0')}/${targetDate.getFullYear()}`;
      aiResponse.context.selectedDate = formattedDate;
      
      // Update message with actual date
      aiResponse.message = aiResponse.message.replace(/\[.*?\]/g, formattedDate);
    }

    return aiResponse;
  } catch (error: any) {
    console.error('Gemini AI Error:', error);

    // Return fallback error message in Georgian
    return {
      message: 'ბოდიში, მოხდა შეცდომა 😅 გთხოვთ სცადოთ კიდევ ერთხელ ან დაწერეთ თქვენი სურვილი უფრო ნათლად.',
      context: context || {
        step: 'service_selection',
        selectedService: null,
        selectedDate: null,
        selectedTime: null
      }
    };
  }
}

