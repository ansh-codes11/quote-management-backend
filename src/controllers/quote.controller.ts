import type { Request, Response, NextFunction } from "express";
import quoteService from "../services/quote.service.js";
import {
  createQuoteSchema,
  updateStatusSchema,
} from "../validators/quote.validator.js";

class QuoteController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const data = createQuoteSchema.parse(req.body);

      const quote = await quoteService.createQuote(data);

      res.status(201).json({
        success: true,
        message: "Quote created successfully",
        data: quote,
      });
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const quotes = await quoteService.getAllQuotes();

      res.json({
        success: true,
        data: quotes,
      });
    } catch (error) {
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);

      const quote = await quoteService.getQuoteById(id);

      if (!quote) {
        return res.status(404).json({
          success: false,
          message: "Quote not found",
        });
      }

      res.json({
        success: true,
        data: quote,
      });
    } catch (error) {
      next(error);
    }
  }
  async updateStatus(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);

    const { status } = updateStatusSchema.parse(req.body);

    const quote = await quoteService.updateQuoteStatus(id, status);

    res.json({
      success: true,
      message: "Status updated successfully",
      data: quote,
    });
  } catch (error) {
    next(error);
  }
}
  async analyze(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);

    const result = await quoteService.analyzeQuote(id);

    res.json({
      success: true,
      message: "Quote analyzed successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

}

export default new QuoteController();