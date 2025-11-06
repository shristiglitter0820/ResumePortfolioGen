import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  deleteDoc,
  collection,
  query,
  where,
  getDocs,
  orderBy,
  limit,
  Timestamp
} from "firebase/firestore";
import { db } from "./firebase";
import type { Profile, Template, RenderJob } from "@shared/schema";

// Profile operations
export async function getProfile(userId: string): Promise<Profile | null> {
  const docRef = doc(db, "profiles", userId);
  const docSnap = await getDoc(docRef);
  
  if (docSnap.exists()) {
    return docSnap.data() as Profile;
  }
  return null;
}

export async function saveProfile(userId: string, profile: Omit<Profile, "userId">): Promise<void> {
  const docRef = doc(db, "profiles", userId);
  await setDoc(docRef, {
    ...profile,
    userId,
    updatedAt: new Date().toISOString(),
  });
}

// Template operations
export async function getSystemTemplates(): Promise<Template[]> {
  const q = query(
    collection(db, "templates"),
    where("published", "==", true),
    orderBy("createdAt", "desc")
  );
  
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Template));
}

export async function getUserTemplates(userId: string): Promise<Template[]> {
  const q = query(
    collection(db, "userTemplates", userId, "items"),
    orderBy("updatedAt", "desc")
  );
  
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Template));
}

export async function getTemplate(templateId: string, userId?: string): Promise<Template | null> {
  // Try system templates first
  let docRef = doc(db, "templates", templateId);
  let docSnap = await getDoc(docRef);
  
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as Template;
  }
  
  // Try user templates if userId provided
  if (userId) {
    docRef = doc(db, "userTemplates", userId, "items", templateId);
    docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Template;
    }
  }
  
  return null;
}

export async function saveTemplate(userId: string, template: Partial<Template>): Promise<string> {
  const timestamp = new Date().toISOString();
  const templateData = {
    ...template,
    ownerId: userId,
    updatedAt: timestamp,
    createdAt: template.createdAt || timestamp,
  };
  
  if (template.id) {
    const docRef = doc(db, "userTemplates", userId, "items", template.id);
    await updateDoc(docRef, templateData);
    return template.id;
  } else {
    const collectionRef = collection(db, "userTemplates", userId, "items");
    const docRef = doc(collectionRef);
    await setDoc(docRef, templateData);
    return docRef.id;
  }
}

export async function deleteTemplate(userId: string, templateId: string): Promise<void> {
  const docRef = doc(db, "userTemplates", userId, "items", templateId);
  await deleteDoc(docRef);
}

// Render job operations
export async function createRenderJob(job: Omit<RenderJob, "id">): Promise<string> {
  const collectionRef = collection(db, "renderJobs");
  const docRef = doc(collectionRef);
  
  await setDoc(docRef, {
    ...job,
    createdAt: new Date().toISOString(),
  });
  
  return docRef.id;
}

export async function getRenderJob(jobId: string): Promise<RenderJob | null> {
  const docRef = doc(db, "renderJobs", jobId);
  const docSnap = await getDoc(docRef);
  
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as RenderJob;
  }
  return null;
}

export async function updateRenderJob(jobId: string, updates: Partial<RenderJob>): Promise<void> {
  const docRef = doc(db, "renderJobs", jobId);
  await updateDoc(docRef, updates);
}

export async function getUserRenderJobs(userId: string, maxResults = 10): Promise<RenderJob[]> {
  const q = query(
    collection(db, "renderJobs"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc"),
    limit(maxResults)
  );
  
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as RenderJob));
}
