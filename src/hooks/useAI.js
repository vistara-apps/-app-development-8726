import { useState, useCallback } from 'react';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const useAI = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const generateBusinessModelSuggestions = useCallback(async (businessContext) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const prompt = `
        Based on the following business context, provide suggestions to improve this business model:
        
        Business Idea: ${businessContext.description || 'Not specified'}
        Target Audience: ${businessContext.targetAudience || 'Not specified'}
        Value Proposition: ${businessContext.valueProposition || 'Not specified'}
        Current Revenue Streams: ${businessContext.revenueStreams?.join(', ') || 'None specified'}
        
        Please provide:
        1. 3 specific improvements for the value proposition
        2. 2 additional revenue stream ideas
        3. 3 customer retention strategy suggestions
        4. Pricing optimization recommendations
        
        Format the response as JSON with the following structure:
        {
          "valuePropositionImprovements": ["suggestion1", "suggestion2", "suggestion3"],
          "revenueStreamIdeas": ["idea1", "idea2"],
          "retentionStrategies": ["strategy1", "strategy2", "strategy3"],
          "pricingRecommendations": "detailed pricing advice"
        }
      `;

      const completion = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are a business strategy expert. Provide practical, actionable advice for business model optimization."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 1000,
      });

      const content = completion.choices[0]?.message?.content;
      
      try {
        const suggestions = JSON.parse(content);
        return suggestions;
      } catch (parseError) {
        // If JSON parsing fails, return a structured fallback
        return {
          valuePropositionImprovements: [
            "Focus on specific customer pain points",
            "Quantify the value you provide",
            "Differentiate from competitors clearly"
          ],
          revenueStreamIdeas: [
            "Freemium model with premium features",
            "Subscription-based recurring revenue"
          ],
          retentionStrategies: [
            "Implement customer onboarding program",
            "Create loyalty rewards system",
            "Provide excellent customer support"
          ],
          pricingRecommendations: "Consider value-based pricing that reflects the ROI you provide to customers. Test different price points to find the optimal balance between accessibility and profitability."
        };
      }
    } catch (aiError) {
      console.error('AI generation error:', aiError);
      setError('Unable to generate AI suggestions. Using default recommendations.');
      
      // Return fallback suggestions
      return {
        valuePropositionImprovements: [
          "Clearly define your unique selling proposition",
          "Focus on measurable customer benefits",
          "Align with customer needs and preferences"
        ],
        revenueStreamIdeas: [
          "Consider subscription-based revenue",
          "Explore partnership opportunities"
        ],
        retentionStrategies: [
          "Develop customer success programs",
          "Implement feedback collection systems",
          "Create community engagement initiatives"
        ],
        pricingRecommendations: "Research competitor pricing and test different price points to optimize for both customer acquisition and revenue maximization."
      };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const optimizePricing = useCallback(async (currentPricing, marketContext) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const prompt = `
        Analyze the following pricing structure and provide optimization recommendations:
        
        Current Pricing: ${JSON.stringify(currentPricing)}
        Market Context: ${marketContext}
        
        Provide pricing optimization suggestions including:
        1. Recommended price adjustments
        2. Suggested pricing tiers
        3. Value-based pricing strategies
        4. A/B testing recommendations
      `;

      // For demo purposes, return mock recommendations
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay
      
      return {
        recommendations: [
          "Consider implementing a freemium tier to attract more users",
          "Your professional tier could be priced 15% higher based on value provided",
          "Add an enterprise tier for larger customers with custom pricing"
        ],
        suggestedTiers: [
          { name: 'Free', price: 0, features: ['Basic features', 'Limited usage'] },
          { name: 'Professional', price: 49, features: ['All features', 'Priority support'] },
          { name: 'Enterprise', price: 149, features: ['Custom features', 'Dedicated support'] }
        ],
        testingStrategy: "Run A/B tests on pricing pages with 20% of traffic to measure conversion rate impact"
      };
    } catch (error) {
      console.error('Pricing optimization error:', error);
      setError('Unable to generate pricing recommendations');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    isLoading,
    error,
    generateBusinessModelSuggestions,
    optimizePricing,
  };
};