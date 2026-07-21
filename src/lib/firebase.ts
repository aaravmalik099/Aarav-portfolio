import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  initializeFirestore, 
  getFirestore,
  doc, 
  collection, 
  onSnapshot, 
  setDoc, 
  getDoc,
  getDocs,
  getDocFromServer,
  deleteDoc, 
  addDoc, 
  query, 
  orderBy,
  serverTimestamp
} from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase safely
const app = getApps().length === 0 ? initializeApp({
  apiKey: firebaseConfig.apiKey,
  authDomain: firebaseConfig.authDomain,
  projectId: firebaseConfig.projectId,
  storageBucket: firebaseConfig.storageBucket,
  messagingSenderId: firebaseConfig.messagingSenderId,
  appId: firebaseConfig.appId
}) : getApp();

// Initialize Firestore with specific database ID and enable long-polling for iframe/proxy compatibility
let dbInstance;
try {
  dbInstance = initializeFirestore(app, {
    experimentalForceLongPolling: true
  }, firebaseConfig.firestoreDatabaseId || '(default)');
} catch (e) {
  dbInstance = getFirestore(app, firebaseConfig.firestoreDatabaseId || '(default)');
}

export const db = dbInstance;
export const auth = getAuth(app);
export const storage = getStorage(app);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid || null,
      email: auth.currentUser?.email || null,
    },
    operationType,
    path
  };
  console.error('Firestore Error Details: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Test Connection on Boot
export async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'portfolio', 'personal_info'));
    console.log('Firestore connection verified successfully.');
  } catch (error) {
    console.error('Firestore connection verification failed:', error);
  }
}
testConnection();

/**
 * Real-time listener for a Firestore document.
 * Automatically seeds the document with defaultValue if it doesn't exist.
 */
export function syncDocument<T>(
  collectionName: string,
  docId: string,
  defaultValue: T,
  callback: (data: T) => void
): () => void {
  const docRef = doc(db, collectionName, docId);

  return onSnapshot(docRef, async (snapshot) => {
    if (snapshot.exists()) {
      callback(snapshot.data() as T);
    } else {
      // Document doesn't exist, seed it with default value
      try {
        await setDoc(docRef, defaultValue as any);
        callback(defaultValue);
      } catch (err) {
        console.error(`Error seeding document ${collectionName}/${docId}:`, err);
        callback(defaultValue);
      }
    }
  }, (error) => {
    console.error(`Error syncing document ${collectionName}/${docId}:`, error);
    handleFirestoreError(error, OperationType.GET, `${collectionName}/${docId}`);
  });
}

/**
 * Real-time listener for a Firestore collection.
 * Automatically seeds the collection with defaultValues if it is empty.
 */
export function syncCollection<T>(
  collectionName: string,
  defaultValues: T[],
  callback: (data: T[]) => void
): () => void {
  const collectionRef = collection(db, collectionName);

  return onSnapshot(collectionRef, async (snapshot) => {
    if (!snapshot.empty) {
      const items: T[] = [];
      snapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() } as any as T);
      });
      callback(items);
    } else {
      // Collection is empty, seed it with default values
      try {
        // Query to double check if it's really empty before seeding
        const checkSnap = await getDocs(collectionRef);
        if (checkSnap.empty && defaultValues.length > 0) {
          console.log(`Seeding empty collection: ${collectionName}`);
          for (const item of defaultValues) {
            const { id, ...itemData } = item as any;
            const docId = id || itemData.name || `item-${Date.now()}`;
            await setDoc(doc(db, collectionName, docId), itemData);
          }
          callback(defaultValues);
        } else {
          callback(defaultValues);
        }
      } catch (err) {
        console.error(`Error seeding collection ${collectionName}:`, err);
        callback(defaultValues);
      }
    }
  }, (error) => {
    console.error(`Error syncing collection ${collectionName}:`, error);
    handleFirestoreError(error, OperationType.LIST, collectionName);
  });
}

/**
 * Saves or updates a document.
 */
export async function saveDocument(collectionName: string, docId: string, data: any): Promise<void> {
  try {
    const docRef = doc(db, collectionName, docId);
    await setDoc(docRef, data, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${collectionName}/${docId}`);
  }
}

/**
 * Saves or updates an item in a collection.
 */
export async function saveCollectionItem(collectionName: string, item: { id: string; [key: string]: any }): Promise<void> {
  const { id, ...data } = item;
  try {
    const docRef = doc(db, collectionName, id);
    await setDoc(docRef, data, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${collectionName}/${id}`);
  }
}

/**
 * Deletes an item from a collection.
 */
export async function deleteCollectionItem(collectionName: string, id: string): Promise<void> {
  try {
    const docRef = doc(db, collectionName, id);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${collectionName}/${id}`);
  }
}

/**
 * Adds a new contact message.
 */
export async function addMessage(message: { name: string; email: string; message: string }): Promise<void> {
  const collectionRef = collection(db, 'messages');
  try {
    await addDoc(collectionRef, {
      ...message,
      timestamp: new Date().toISOString(),
      createdAt: serverTimestamp()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'messages');
  }
}

/**
 * Uploads a file to Firebase Storage.
 * If Storage is not enabled or fails, falls back to base64 encoding gracefully.
 */
export async function uploadFileToStorage(file: File, folder: string): Promise<string> {
  try {
    const fileRef = ref(storage, `${folder}/${Date.now()}_${file.name}`);
    const snapshot = await uploadBytes(fileRef, file);
    const downloadUrl = await getDownloadURL(snapshot.ref);
    return downloadUrl;
  } catch (error) {
    console.warn('Firebase Storage upload failed or not provisioned, falling back to FileReader base64:', error);
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = () => reject(new Error('Failed to read file as Base64.'));
      reader.readAsDataURL(file);
    });
  }
}
