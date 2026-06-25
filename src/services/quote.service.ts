import quoteRepository from "../repositories/quote.repository.js";

class QuoteService {
  async createQuote(data: {
    customer: string;
    project: string;
    estimatedValue: number;
  }) {
    return quoteRepository.create(data);
  }

  async getAllQuotes() {
    return quoteRepository.findAll();
  }

  async getQuoteById(id: number) {
    return quoteRepository.findById(id);
  }

  async updateQuoteStatus(id: number, status: string) {
    const quote = await quoteRepository.findById(id);

    if (!quote) {
      throw new Error("Quote not found");
    }

    return quoteRepository.updateStatus(id, status);
  }
  async analyzeQuote(id: number) {
  const quote = await quoteRepository.findById(id);

  if (!quote) {
    throw new Error("Quote not found");
  }

  // Mock FastAPI response (allowed by the assignment)
  const analysis = {
    risk: "Medium",
    confidence: 91,
    missingItems: [
      "Structural drawings",
      "Load requirements",
    ],
  };

  const savedAnalysis = await quoteRepository.createAnalysis({
  quoteId: id,
  risk: analysis.risk,
  confidence: analysis.confidence,
  missingItems: analysis.missingItems.join(", "),
});

const updatedQuote = await quoteRepository.findById(id);

return {
  quote: updatedQuote,
  analysis: {
    ...savedAnalysis,
    missingItems: analysis.missingItems,
  },
};
}
}

export default new QuoteService();