import { Client, Account, Databases, Storage, Permission, Role, ID } from "appwrite";

export const APPWRITE_PROJECT_ID = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID!;
export const DATABASE_ID = process.env.NEXT_PUBLIC_DATABASE_ID!;
export const PATIENT_COLLECTION_ID = process.env.NEXT_PUBLIC_PATIENT_COLLECTION_ID!;
export const DOCTOR_COLLECTION_ID = process.env.NEXT_PUBLIC_DOCTOR_COLLECTION_ID!;
export const APPOINTMENT_COLLECTION_ID = process.env.NEXT_PUBLIC_APPOINTMENT_COLLECTION_ID!;
export const APP_BUCKET_ID = process.env.NEXT_PUBLIC_APP_BUCKET_ID!;
export const ENDPOINT_ID = process.env.NEXT_PUBLIC_APPWRITE_URL!;
export const DEPARTMENT_COLLECTION_ID = process.env.NEXT_PUBLIC_DEPARTMENT_COLLECTION_ID!;
export const USER_COLLECTION_ID = process.env.NEXT_PUBLIC_USERS_COLLECTION_ID!;


export const client = new Client()
  .setEndpoint(ENDPOINT_ID)
  .setProject(APPWRITE_PROJECT_ID);

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);


export { ID, Permission, Role };