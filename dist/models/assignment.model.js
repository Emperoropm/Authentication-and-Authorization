"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Assignment = void 0;
const class_validator_1 = require("class-validator");
class Assignment {
    id;
    // @IsString()
    // @MinLength(4, {message:"Assesor name must be more then 4 character"})
    assessor;
    assignment;
    notes;
    notice;
    date;
    constructor(id, assessor, assignment, notes, notice, date) {
        this.id = id;
        this.assignment = assignment;
        this.assessor = assessor;
        this.notes = notes;
        this.notice = notice;
        this.date = date;
    }
}
exports.Assignment = Assignment;
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], Assignment.prototype, "id", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: "Title must be in string" }),
    __metadata("design:type", String)
], Assignment.prototype, "assignment", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], Assignment.prototype, "notes", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], Assignment.prototype, "notice", void 0);
//# sourceMappingURL=assignment.model.js.map