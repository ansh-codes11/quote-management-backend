import { Router } from "express";
import quoteController from "../controllers/quote.controller.js";

const router = Router();

router.post("/", quoteController.create);

router.get("/", quoteController.getAll);

router.get("/:id", quoteController.getById);

router.patch("/:id/status", quoteController.updateStatus);

router.post("/:id/analyze", quoteController.analyze);

export default router;