import { NextRequest, NextResponse } from 'next/server';
import { generateChatResponse } from '@/lib/gemini';

interface ChatContext {
  step: string;
  selectedService?: string;
  selectedDate?: string;
  selectedTime?: string;
}

interface ChatRequest {
  message: string;
  context: ChatContext;
}

export async function POST(request: NextRequest) {
  try {
    const body: ChatRequest = await request.json();
    const { message, context } = body;
    
    // Validate required fields
    if (!message || typeof message !== 'string' || message.trim() === '') {
      return NextResponse.json(
        { 
          message: 'ბოდიში, თქვენი შეტყობინება ცარიელია 😅 გთხოვთ დაწეროთ რამე.',
          context: context || { step: 'service_selection' }
        },
        { status: 400 }
      );
    }
    
    // Default context if not provided
    const currentContext: ChatContext = context || {
      step: 'service_selection',
      selectedService: null,
      selectedDate: null,
      selectedTime: null
    };
    
    // Generate AI response using Google Gemini
    const aiResponse = await generateChatResponse(message.trim(), currentContext);
    
    return NextResponse.json(aiResponse);
  } catch (error: any) {
    console.error('Chat API error:', error);
    
    // Return Georgian error message
    return NextResponse.json(
      {
        message: 'ბოდიში, დროებითი ტექნიკური პრობლემაა 😔 გთხოვთ სცადოთ ცოტა ხანში.',
        context: {
          step: 'service_selection',
          selectedService: null,
          selectedDate: null,
          selectedTime: null
        }
      },
      { status: 500 }
    );
  }
}
