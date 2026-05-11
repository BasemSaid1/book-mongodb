import { Router } from "express";
import * as logService from "./log.service.js";

const router = Router();

router.post("/capped", logService.createCappedLog);
router.post("/insert", logService.insertLog);

export default router;
