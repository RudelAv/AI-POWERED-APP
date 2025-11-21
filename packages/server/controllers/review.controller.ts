import type { Request, Response } from 'express';
import { reviewService } from '../services/review.service';
import { productRepository } from '../repositories/product.repository';
import { reviewRepositry } from '../repositories/review.repository';

export const reviewController = {
   async getRieviews(req: Request, res: Response) {
      const productId = Number(req.params.id);

      if (isNaN(productId)) {
         return res.status(400).json({ error: 'Invalid product ID' });
      }

      const product = await productRepository.getProduct(productId);

      if (!product) {
         res.status(404).json({ error: 'Product does not exist.' });
         return;
      }

      const reviews = await reviewRepositry.getReviews(productId);

      const summary = await reviewRepositry.getReviewsSummary(productId);

      res.json({
         summary,
         reviews,
      });
   },

   async summarizeReviews(req: Request, res: Response) {
      const productId = Number(req.params.id);

      if (isNaN(productId)) {
         return res.status(400).json({ error: 'Invalid product ID' });
      }

      const product = await productRepository.getProduct(productId);

      if (!product) {
         return res.status(404).json({ error: 'Product not found' });
      }

      const reviews = await reviewRepositry.getReviews(productId, 1);
      if (!reviews.length) {
         return res
            .status(404)
            .json({ error: 'No reviews found for this product' });
      }

      const summary = await reviewService.summarizeReviews(productId);
      res.json({ summary });
   },
};
