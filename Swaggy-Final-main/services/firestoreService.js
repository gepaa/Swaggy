import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  orderBy, 
  onSnapshot,
  serverTimestamp 
} from 'firebase/firestore';
import { firestore } from '../config/firebase';

class FirestoreService {
  // User Profile Operations
  async createUserProfile(userId, profileData) {
    try {
      const userRef = doc(firestore, 'users', userId);
      await setDoc(userRef, {
        ...profileData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async getUserProfile(userId) {
    try {
      const userRef = doc(firestore, 'users', userId);
      const docSnap = await getDoc(userRef);
      
      if (docSnap.exists()) {
        return { success: true, data: { id: docSnap.id, ...docSnap.data() } };
      } else {
        return { success: false, error: 'User profile not found' };
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async updateUserProfile(userId, updates) {
    try {
      const userRef = doc(firestore, 'users', userId);
      await updateDoc(userRef, {
        ...updates,
        updatedAt: serverTimestamp(),
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Clothing Pieces Operations
  async addClothingPiece(userId, pieceData) {
    try {
      const piecesRef = collection(firestore, 'users', userId, 'pieces');
      const docRef = await addDoc(piecesRef, {
        ...pieceData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return { success: true, id: docRef.id };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async getUserPieces(userId) {
    try {
      const piecesRef = collection(firestore, 'users', userId, 'pieces');
      const q = query(piecesRef, orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      
      const pieces = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      
      return { success: true, data: pieces };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async updateClothingPiece(userId, pieceId, updates) {
    try {
      const pieceRef = doc(firestore, 'users', userId, 'pieces', pieceId);
      await updateDoc(pieceRef, {
        ...updates,
        updatedAt: serverTimestamp(),
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async deleteClothingPiece(userId, pieceId) {
    try {
      const pieceRef = doc(firestore, 'users', userId, 'pieces', pieceId);
      await deleteDoc(pieceRef);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Fits Operations
  async addFit(userId, fitData) {
    try {
      const fitsRef = collection(firestore, 'users', userId, 'fits');
      const docRef = await addDoc(fitsRef, {
        ...fitData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return { success: true, id: docRef.id };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async getUserFits(userId) {
    try {
      const fitsRef = collection(firestore, 'users', userId, 'fits');
      const q = query(fitsRef, orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      
      const fits = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      
      return { success: true, data: fits };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async updateFit(userId, fitId, updates) {
    try {
      const fitRef = doc(firestore, 'users', userId, 'fits', fitId);
      await updateDoc(fitRef, {
        ...updates,
        updatedAt: serverTimestamp(),
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async deleteFit(userId, fitId) {
    try {
      const fitRef = doc(firestore, 'users', userId, 'fits', fitId);
      await deleteDoc(fitRef);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Collections Operations
  async addCollection(userId, collectionData) {
    try {
      const collectionsRef = collection(firestore, 'users', userId, 'collections');
      const docRef = await addDoc(collectionsRef, {
        ...collectionData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return { success: true, id: docRef.id };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async getUserCollections(userId) {
    try {
      const collectionsRef = collection(firestore, 'users', userId, 'collections');
      const q = query(collectionsRef, orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      
      const collections = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      
      return { success: true, data: collections };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async updateCollection(userId, collectionId, updates) {
    try {
      const collectionRef = doc(firestore, 'users', userId, 'collections', collectionId);
      await updateDoc(collectionRef, {
        ...updates,
        updatedAt: serverTimestamp(),
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async deleteCollection(userId, collectionId) {
    try {
      const collectionRef = doc(firestore, 'users', userId, 'collections', collectionId);
      await deleteDoc(collectionRef);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Real-time listeners
  subscribeToUserPieces(userId, callback) {
    const piecesRef = collection(firestore, 'users', userId, 'pieces');
    const q = query(piecesRef, orderBy('createdAt', 'desc'));
    
    return onSnapshot(
      q,
      (snapshot) => {
        const pieces = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        callback({ success: true, data: pieces });
      },
      (error) => {
        callback({ success: false, error: error.message });
      }
    );
  }

  subscribeToUserFits(userId, callback) {
    const fitsRef = collection(firestore, 'users', userId, 'fits');
    const q = query(fitsRef, orderBy('createdAt', 'desc'));
    
    return onSnapshot(
      q,
      (snapshot) => {
        const fits = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        callback({ success: true, data: fits });
      },
      (error) => {
        callback({ success: false, error: error.message });
      }
    );
  }

  subscribeToUserCollections(userId, callback) {
    const collectionsRef = collection(firestore, 'users', userId, 'collections');
    const q = query(collectionsRef, orderBy('createdAt', 'desc'));
    
    return onSnapshot(
      q,
      (snapshot) => {
        const collections = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        callback({ success: true, data: collections });
      },
      (error) => {
        callback({ success: false, error: error.message });
      }
    );
  }
}

export default new FirestoreService();