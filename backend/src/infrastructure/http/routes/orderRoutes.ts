import express from "express";

export const orderRoutes = (controller: any) => {
  const router = express.Router();

  router.post("/", controller.create);
  router.get("/", controller.getAll);
  router.patch("/:id/status", controller.updateStatusHandler);
  router.get("/dashboard", controller.dashboardHandler);

  return router;
};