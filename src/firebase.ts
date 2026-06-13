import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, doc, setDoc, getDoc, getDocs, collection, query, where, limit, addDoc, deleteDoc, orderBy } from "firebase/firestore";
import firebaseConfig from "../firebase-applet-config.json";
import { UserProfile, AppReport, SystemNotification } from "./types";

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId); /* CRITICAL: The app will break without this line */
export const auth = getAuth();

export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous
    },
    operationType,
    path
  };
  console.error("Firestore Error: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Save or merge user profile
export async function saveUserProfile(userId: string, profile: UserProfile) {
  const path = `users/${userId}`;
  try {
    await setDoc(doc(db, "users", userId), profile, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// Fetch user profile by UID directly
export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  const path = `users/${userId}`;
  try {
    const docSnap = await getDoc(doc(db, "users", userId));
    if (docSnap.exists()) {
      return { uid: docSnap.id, ...(docSnap.data() as UserProfile) };
    }
    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    return null;
  }
}

// Lookup profile by unique case-insensitive or exact username
export async function getUserProfileByUsername(username: string): Promise<UserProfile | null> {
  const path = "users";
  try {
    // 1. Direct fetch if document ID is the username
    const directDoc = await getDoc(doc(db, "users", username));
    if (directDoc.exists()) {
      return { uid: directDoc.id, ...(directDoc.data() as UserProfile) };
    }

    // 2. Query lookups
    const q1 = query(collection(db, "users"), where("username", "==", username), limit(1));
    const snapshot1 = await getDocs(q1);
    if (!snapshot1.empty) {
      return { uid: snapshot1.docs[0].id, ...(snapshot1.docs[0].data() as UserProfile) };
    }

    // Case-insensitive / normalized variation lookup in case username has varied casing
    const q2 = query(collection(db, "users"), where("username", "==", username.toLowerCase()), limit(1));
    const snapshot2 = await getDocs(q2);
    if (!snapshot2.empty) {
      return { uid: snapshot2.docs[0].id, ...(snapshot2.docs[0].data() as UserProfile) };
    }

    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return null;
  }
}

// Fetch all register user profiles
export async function getAllUserProfiles(): Promise<UserProfile[]> {
  const path = "users";
  try {
    const snapshot = await getDocs(collection(db, "users"));
    return snapshot.docs
      .filter(doc => doc.id !== "connection_test")
      .map(doc => ({ uid: doc.id, ...(doc.data() as UserProfile) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return [];
  }
}

// Validate Firestore connection on boot as mandated by Firebase integration guidelines
export async function testConnection() {
  try {
    const testDocPath = "users/connection_test";
    await getDoc(doc(db, "users", "connection_test"));
  } catch (error) {
    console.warn("Firebase connection test warning (offline or empty DB):", error);
  }
}

// Submit a report/request from app
export async function submitReport(report: AppReport) {
  const path = "reports";
  try {
    await addDoc(collection(db, "reports"), report);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// Fetch all reports in order of createdAt descending
export async function getReports(): Promise<AppReport[]> {
  const path = "reports";
  try {
    const q = query(collection(db, "reports"), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }) as AppReport);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return [];
  }
}

// Delete a report
export async function deleteReport(reportId: string) {
  const path = `reports/${reportId}`;
  try {
    await deleteDoc(doc(db, "reports", reportId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// Send a notification
export async function sendNotification(notification: SystemNotification) {
  const path = "notifications";
  try {
    await addDoc(collection(db, "notifications"), notification);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// Fetch all system/targeted notifications
export async function getNotifications(): Promise<SystemNotification[]> {
  const path = "notifications";
  try {
    const q = query(collection(db, "notifications"), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }) as SystemNotification);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return [];
  }
}

// Connection test is exported directly on its declaration above

