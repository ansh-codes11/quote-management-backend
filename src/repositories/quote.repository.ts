import prisma from "../config/prisma.js";

export class QuoteRepository {
  async create(data: {
    customer: string;
    project: string;
    estimatedValue: number;
  }) {
    return prisma.quoteRequest.create({
      data: {
        customer: data.customer,
        project: data.project,
        estimatedValue: data.estimatedValue,
        status: "New",
      },
    });
  }

  async findAll() {
    return prisma.quoteRequest.findMany({
      orderBy: {
        createdDate: "desc",
      },
    });
  }

  async findById(id: number) {
    return prisma.quoteRequest.findUnique({
      where: {
        id,
      },
      include: {
        analyses: true,
      },
    });
  }

  async updateStatus(id: number, status: string) {
    return prisma.quoteRequest.update({
      where: {
        id,
      },
      data: {
        status,
      },
    });
  }

  async createAnalysis(data: {
  quoteId: number;
  risk: string;
  confidence: number;
  missingItems: string;
}) {
  return prisma.analysisResult.create({
    data,
  });
}

async getLatestAnalysis(quoteId: number) {
  return prisma.analysisResult.findFirst({
    where: {
      quoteId,
    },
    orderBy: {
      analyzedAt: "desc",
    },
  });
}

}

export default new QuoteRepository();