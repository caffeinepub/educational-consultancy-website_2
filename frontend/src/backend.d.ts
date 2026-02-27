import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactFormSubmission {
    name: string;
    email: string;
    message: string;
    phone: string;
}
export interface ContactDetails {
    email: string;
    address: string;
    phone: string;
}
export interface backendInterface {
    getAllContactFormSubmissions(): Promise<Array<ContactFormSubmission>>;
    getContactDetails(): Promise<ContactDetails>;
    getContactFormSubmission(name: string): Promise<ContactFormSubmission>;
    submitContactForm(name: string, email: string, phone: string, message: string): Promise<void>;
}
