import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Email {
    address: string;
    timestamp: bigint;
}
export interface Inquiry {
    name: string;
    email: string;
    message: string;
    timestamp: bigint;
    phone: string;
}
export interface backendInterface {
    addEmail(address: string, timestamp: bigint): Promise<void>;
    addInquiry(name: string, email: string, phone: string, message: string, timestamp: bigint): Promise<void>;
    getEmails(): Promise<Array<Email>>;
    getInquiries(): Promise<Array<Inquiry>>;
}
