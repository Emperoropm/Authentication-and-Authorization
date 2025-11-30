"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssignmentController = void 0;
const assignment_service_1 = require("../service/assignment.service");
const assignment_model_1 = require("../models/assignment.model");
const class_validator_1 = require("class-validator");
const app_error_1 = require("../error/app.error");
class AssignmentController {
    assignmentService;
    constructor() {
        this.assignmentService = new assignment_service_1.AssignmentService();
    }
    async insertAssignment(request, response, next) {
        try {
            let assignment = new assignment_model_1.Assignment(request.body.id, request.body.assesor, request.body.assignment, request.body.notes, request.body.notice, request.body.date);
            const errors = await (0, class_validator_1.validate)(assignment);
            if (errors.length > 0) {
                const validationError = {};
                for (const err of errors) {
                    if (err.constraints) {
                        const message = Object.values(err.constraints);
                        if (message.length > 0 && typeof message[0] === "string") {
                            validationError[err.property] = message[0];
                        }
                    }
                }
                throw new app_error_1.AppError("validation failed", 400, validationError);
            }
            const result = await this.assignmentService.insertQuery(request.body);
            response.status(201).json({
                message: "Successfully inserted",
                data: result
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getAllAssignment(request, response, next) {
        const result = await this.assignmentService.getAllQuery(request.body);
        response.status(200).json({
            message: "Successfully fetched",
            data: result
        });
    }
    async deleteAssignment(request, response, next) {
        const result = await this.assignmentService.deleteQuery(request.body);
        response.status(200).json({
            message: "deleted successfully",
            data: result
        });
    }
}
exports.AssignmentController = AssignmentController;
//# sourceMappingURL=assignment.controller.js.map