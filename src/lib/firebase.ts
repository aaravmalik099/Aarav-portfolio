import { initializeApp } from 'firebase/app';
import { 
  initializeFirestore, 
  doc, 
  collection, 
  onSnapshot, 
  setDoc, 
  getDoc,
  getDocs,
  deleteDoc, 
  addDoc, 
  query, 
  orderBy,
  serverTimestamp
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase
const app = initializeApp({
  apiKey: firebaseConfig.apiKey,
  authDomain: firebaseConfig.authDomain,
  projectId: firebaseConfig.projectId,
  storageBucket: firebaseConfig.storageBucket,
  messagingSenderId: firebaseConfig.messagingSenderId,
  appId: firebaseConfig.appId
});

// Initialize Firestore with specific database ID and enable long-polling for iframe/proxy compatibility
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true
}, firebaseConfig.firestoreDatabaseId || '(default)');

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
    // Do not call callback(defaultValue) here to prevent overwriting existing local state/localStorage with defaults on transient network errors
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
    // Do not call callback(defaultValues) here to prevent overwriting existing local state/localStorage with defaults on transient network errors
  });
}

/**
 * Saves or updates a document.
 */
export async function saveDocument(collectionName: string, docId: string, data: any): Promise<void> {
  const docRef = doc(db, collectionName, docId);
  await setDoc(docRef, data, { merge: true });
}

/**
 * Saves or updates an item in a collection.
 */
export async function saveCollectionItem(collectionName: string, item: { id: string; [key: string]: any }): Promise<void> {
  const { id, ...data } = item;
  const docRef = doc(db, collectionName, id);
  await setDoc(docRef, data, { merge: true });
}

/**
 * Deletes an item from a collection.
 */
export async function deleteCollectionItem(collectionName: string, id: string): Promise<void> {
  const docRef = doc(db, collectionName, id);
  await deleteDoc(docRef);
}

/**
 * Adds a new contact message.
 */
export async function addMessage(message: { name: string; email: string; message: string }): Promise<void> {
  const collectionRef = collection(db, 'messages');
  await addDoc(collectionRef, {
    ...message,
    timestamp: new Date().toISOString(),
    createdAt: serverTimestamp()
  });
}
