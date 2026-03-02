import { Router } from "express";
import { validate } from "../middleware/validate";
import { HeaderLISSchema } from "../schemas/lisSchema";
import { createLISController, getLISByNoTrans } from "../controllers/lisController";

const router = Router();

router.post("/lis", validate(HeaderLISSchema), createLISController);
router.get("/lis/:no_trans", getLISByNoTrans);

export default router;
