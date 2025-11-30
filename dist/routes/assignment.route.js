"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const assignment_controller_1 = require("../controller/assignment.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const role_middleware_1 = require("../middleware/role.middleware");
const router = (0, express_1.Router)();
let assignmentController = new assignment_controller_1.AssignmentController();
router.post("/", auth_middleware_1.authMiddleware, (0, role_middleware_1.allowRoles)("admin"), (request, response, next) => {
    assignmentController.insertAssignment(request, response, next);
});
router.get("/", auth_middleware_1.authMiddleware, (0, role_middleware_1.allowRoles)("admin", "student", "teacher"), (request, response, next) => {
    assignmentController.getAllAssignment(request, response, next);
});
router.delete("/", auth_middleware_1.authMiddleware, (0, role_middleware_1.allowRoles)("admin", "teacher"), (request, response, next) => {
    assignmentController.deleteAssignment(request, response, next);
});
exports.default = router;
//# sourceMappingURL=assignment.route.js.map