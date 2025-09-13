// AI drink suggestion flow with real OpenAI integration

'use server';

/**
 * @fileOverview An AI agent that suggests healthier drink alternatives using OpenAI.
 *
 * - suggestHealthierDrink - A function that suggests healthier drink alternatives based on user input.
 * - SuggestHealthierDrinkInput - The input type for the suggestHealthierDrink function.
 * - SuggestHealthierDrinkOutput - The return type for the suggestHealthierDrink function.
 */

import openai from '@/lib/openai';

export interface SuggestHealthierDrinkInput {
  favoriteDrink: string;
  flavors: string;
  sugarContent: string;
}

export interface SuggestHealthierDrinkOutput {
  suggestedDrink: string;
  recipeSuggestion?: string | null;
}

// Mock recipe book data
const recipeBook = {
  "fruity-low": "Sparkling Berry Splash: 1/2 cup mixed berries, 1 can of sparkling water, 1 tsp maple syrup (optional). Instructions: Muddle berries, top with sparkling water, and stir.",
  "sweet-low": "Vanilla Sparkle: 1 cup sparkling water, 1 tsp vanilla extract, 1 tsp stevia. Instructions: Mix vanilla and stevia with sparkling water, serve over ice.",
  "sour-low": "Citrus Zing: 1 cup sparkling water, juice of 1 lime, 1 tsp honey. Instructions: Mix lime juice and honey, top with sparkling water, garnish with lime slice."
};

export async function suggestHealthierDrink(
  input: SuggestHealthierDrinkInput
): Promise<SuggestHealthierDrinkOutput> {
  // Check if API key is configured
  if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
    throw new Error('OpenAI API key not configured. Please add your API key to .env.local file.');
  }

  const prompt = `You are a wellness-focused barista AI. Your goal is to suggest a healthier and delicious alternative to the user's favorite drink.

User's preferences:
- Favorite Drink: ${input.favoriteDrink}
- Preferred Flavors: ${input.flavors}
- Preferred Sugar Content: ${input.sugarContent}

Please provide your response in this exact format:

**Drink Name:** [Give your suggested drink a catchy name]

**Why It's Healthier:** [Brief explanation of health benefits]

**Simple Recipe:**
**Ingredients:**
• [List ingredients with measurements]

**Instructions:**
1. [Step 1]
2. [Step 2]
3. [Step 3]

**Encouraging Message:** [End with a supportive, friendly message]

Be specific, practical, and encouraging. Keep the recipe simple and ingredients easy to find.`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: "You are a helpful wellness-focused barista AI that suggests healthier drink alternatives. Always format your responses with clear sections and bullet points. Be encouraging and practical."
      },
      {
        role: "user",
        content: prompt
      }
    ],
    max_tokens: 500,
    temperature: 0.7,
  });

  const aiResponse = completion.choices[0]?.message?.content || "**Drink Name:** Sparkling Lemon Mint\n\n**Why It's Healthier:** This refreshing alternative cuts out artificial sweeteners and provides natural flavor with minimal calories.\n\n**Simple Recipe:**\n**Ingredients:**\n• 1 cup sparkling water\n• 2 lemon slices\n• 3 fresh mint leaves\n\n**Instructions:**\n1. Add lemon slices to glass\n2. Gently muddle mint leaves\n3. Top with sparkling water and enjoy!\n\n**Encouraging Message:** You've got this! Small changes lead to big results! 😊";

  // Try to find a relevant recipe from our mock recipe book
  const recipeKey = `${input.flavors.toLowerCase().includes('fruity') ? 'fruity' : input.flavors.toLowerCase().includes('sweet') ? 'sweet' : 'sour'}-${input.sugarContent.toLowerCase()}`;
  const recipeSuggestion = recipeBook[recipeKey as keyof typeof recipeBook] || null;

  return {
    suggestedDrink: aiResponse,
    recipeSuggestion
  };
}