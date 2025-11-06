import { 
  ref, 
  uploadBytes, 
  uploadString,
  getDownloadURL,
  deleteObject 
} from "firebase/storage";
import { storage } from "./firebase";

// Template storage operations
export async function uploadTemplateFile(
  userId: string,
  templateId: string,
  fileName: string,
  content: string | Blob
): Promise<string> {
  const storageRef = ref(storage, `templates/user/${userId}/${templateId}/${fileName}`);
  
  if (typeof content === "string") {
    await uploadString(storageRef, content);
  } else {
    await uploadBytes(storageRef, content);
  }
  
  return await getDownloadURL(storageRef);
}

export async function uploadSystemTemplate(
  templateId: string,
  fileName: string,
  content: string | Blob
): Promise<string> {
  const storageRef = ref(storage, `templates/system/${templateId}/${fileName}`);
  
  if (typeof content === "string") {
    await uploadString(storageRef, content);
  } else {
    await uploadBytes(storageRef, content);
  }
  
  return await getDownloadURL(storageRef);
}

// Render output storage
export async function uploadRenderOutput(
  userId: string,
  jobId: string,
  format: "pdf" | "docx" | "html",
  content: Blob
): Promise<string> {
  const fileName = `${jobId}.${format}`;
  const storageRef = ref(storage, `renders/${userId}/${fileName}`);
  
  await uploadBytes(storageRef, content);
  return await getDownloadURL(storageRef);
}

export async function deleteRenderOutput(userId: string, fileName: string): Promise<void> {
  const storageRef = ref(storage, `renders/${userId}/${fileName}`);
  await deleteObject(storageRef);
}

// Asset storage
export async function uploadAsset(
  userId: string,
  filePath: string,
  file: Blob
): Promise<string> {
  const storageRef = ref(storage, `users/${userId}/assets/${filePath}`);
  await uploadBytes(storageRef, file);
  return await getDownloadURL(storageRef);
}

export async function deleteAsset(userId: string, filePath: string): Promise<void> {
  const storageRef = ref(storage, `users/${userId}/assets/${filePath}`);
  await deleteObject(storageRef);
}
