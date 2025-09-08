import express, { Request, Response, NextFunction } from "express";
import Article from "../../models/Article";
import createHttpError from "http-errors";

const router = express.Router();

router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const articles = await Article.find();
    res.json(articles);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) {
      throw createHttpError(404, "Article not found");
    }
    res.json(article);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const payload = req.body;
    const newArticle = new Article({
      title: payload.title,
      keyword: payload.keyword,
      description: payload.description,
      content: payload.content,
      date: payload.date,
    });
    await newArticle.save();
    res.status(201).json(newArticle);
  } catch (err) {
    next(err);
  }
});

export default router;
