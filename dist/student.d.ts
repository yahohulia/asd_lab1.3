export type Gender = "M" | "F";
export type Residence = "dorm" | "rent" | "home";
export interface Student {
    lastName: string;
    firstName: string;
    course: number;
    ticket: number;
    gender: Gender;
    residence: Residence;
}
export declare function formatGender(g: Gender): string;
export declare function formatResidence(r: Residence): string;
export declare function residenceIsDorm(r: Residence): boolean;
//# sourceMappingURL=student.d.ts.map