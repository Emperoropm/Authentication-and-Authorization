import { Router } from "express";
import { AssignmentController } from "../controller/assignment.controller";
import { Request,Response,NextFunction } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { allowRoles } from "../middleware/role.middleware";

const router=Router();
let assignmentController= new AssignmentController();

router.post("/",authMiddleware,allowRoles("admin"),(request:Request,response:Response,next:NextFunction)=>{
    assignmentController.insertAssignment(request,response,next);

});

router.get("/",authMiddleware,allowRoles("admin","student","teacher"),(request:Request,response:Response,next:NextFunction)=>{

    assignmentController.getAllAssignment(request,response,next);
});

router.delete("/",authMiddleware,allowRoles("admin","teacher"),(request:Request,response:Response,next:NextFunction)=>{

    assignmentController.deleteAssignment(request,response,next);
});

export default router;