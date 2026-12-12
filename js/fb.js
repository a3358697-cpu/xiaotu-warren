import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import * as fs from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { CONFIG as C } from "../config.js";
export const app = initializeApp(C.firebase);
export const db = fs.getFirestore(app);
export { fs };
