import { reviewRepositry } from '../repositories/review.repository';
import { llmClient } from '../llm/client';

export const reviewService = {
   async summarizeReviews(productId: number): Promise<any> {
      const existingSummary =
         await reviewRepositry.getReviewsSummary(productId);
      if (existingSummary) {
         return existingSummary;
      }

      const reviews = reviewRepositry.getReviews(productId, 10);
      const joinedReviews = (await reviews).map((r) => r.content).join('\n\n');

      const prompt = `
            Summarize the following customer reviews into a short paragraph
            highlighting key themes, both positive and negative: 

            ${joinedReviews}
        `;

      const { text: summary } = await llmClient.generateText({
         model: 'gpt-4.1',
         prompt,
         temperature: 0.2,
         maxTokens: 500,
      });

      await reviewRepositry.storeReviewSummary(productId, summary);

      return summary;
   },
};
