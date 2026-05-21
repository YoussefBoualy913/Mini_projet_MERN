import express from "express";
import { getAll,update,create,destroy,grtUserBuId} from "../controllers/UserController.js";


const router = express.Router();




router.get("/",getAll);
router.get("/:id",grtUserBuId);
router.post("/",create);
router.put("/:id",update);
router.delete("/:id",destroy);




export default router;