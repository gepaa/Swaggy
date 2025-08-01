import { 
  ref, 
  uploadBytes, 
  uploadBytesResumable, 
  getDownloadURL, 
  deleteObject,
  listAll,
  getMetadata 
} from 'firebase/storage';
import { storage } from '../config/firebase';

class StorageService {
  // Upload image to Firebase Storage
  async uploadImage(file, path, onProgress = null) {
    try {
      const storageRef = ref(storage, path);
      
      if (onProgress) {
        // Use resumable upload for progress tracking
        const uploadTask = uploadBytesResumable(storageRef, file);
        
        return new Promise((resolve, reject) => {
          uploadTask.on('state_changed',
            (snapshot) => {
              const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
              onProgress(progress);
            },
            (error) => {
              reject({ success: false, error: error.message });
            },
            async () => {
              try {
                const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
                resolve({
                  success: true,
                  downloadURL,
                  path,
                });
              } catch (error) {
                reject({ success: false, error: error.message });
              }
            }
          );
        });
      } else {
        // Simple upload without progress
        await uploadBytes(storageRef, file);
        const downloadURL = await getDownloadURL(storageRef);
        
        return {
          success: true,
          downloadURL,
          path,
        };
      }
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  // Upload profile picture
  async uploadProfilePicture(userId, imageUri, onProgress = null) {
    const path = `users/${userId}/profile.jpg`;
    return this.uploadImage(imageUri, path, onProgress);
  }

  // Upload clothing piece image
  async uploadClothingPieceImage(userId, pieceId, imageUri, onProgress = null) {
    const timestamp = Date.now();
    const path = `users/${userId}/pieces/${pieceId}_${timestamp}.jpg`;
    return this.uploadImage(imageUri, path, onProgress);
  }

  // Upload fit image
  async uploadFitImage(userId, fitId, imageUri, onProgress = null) {
    const timestamp = Date.now();
    const path = `users/${userId}/fits/${fitId}_${timestamp}.jpg`;
    return this.uploadImage(imageUri, path, onProgress);
  }

  // Upload multiple images for a clothing piece
  async uploadMultipleClothingPieceImages(userId, pieceId, imageUris, onProgress = null) {
    try {
      const uploadPromises = imageUris.map((uri, index) => {
        const timestamp = Date.now();
        const path = `users/${userId}/pieces/${pieceId}_${timestamp}_${index}.jpg`;
        return this.uploadImage(uri, path, onProgress);
      });

      const results = await Promise.all(uploadPromises);
      const successfulUploads = results.filter(result => result.success);
      const failedUploads = results.filter(result => !result.success);

      return {
        success: failedUploads.length === 0,
        successfulUploads,
        failedUploads,
        downloadURLs: successfulUploads.map(upload => upload.downloadURL),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  // Delete image from Firebase Storage
  async deleteImage(path) {
    try {
      const storageRef = ref(storage, path);
      await deleteObject(storageRef);
      return {
        success: true,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  // Delete profile picture
  async deleteProfilePicture(userId) {
    const path = `users/${userId}/profile.jpg`;
    return this.deleteImage(path);
  }

  // Delete clothing piece images
  async deleteClothingPieceImages(userId, pieceId) {
    try {
      const folderRef = ref(storage, `users/${userId}/pieces/`);
      const listResult = await listAll(folderRef);
      
      // Filter files that belong to this piece
      const pieceFiles = listResult.items.filter(item => 
        item.name.startsWith(`${pieceId}_`)
      );

      // Delete all files for this piece
      const deletePromises = pieceFiles.map(file => deleteObject(file));
      await Promise.all(deletePromises);

      return {
        success: true,
        deletedCount: pieceFiles.length,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  // Delete fit images
  async deleteFitImages(userId, fitId) {
    try {
      const folderRef = ref(storage, `users/${userId}/fits/`);
      const listResult = await listAll(folderRef);
      
      // Filter files that belong to this fit
      const fitFiles = listResult.items.filter(item => 
        item.name.startsWith(`${fitId}_`)
      );

      // Delete all files for this fit
      const deletePromises = fitFiles.map(file => deleteObject(file));
      await Promise.all(deletePromises);

      return {
        success: true,
        deletedCount: fitFiles.length,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  // Get download URL for an existing image
  async getDownloadURL(path) {
    try {
      const storageRef = ref(storage, path);
      const downloadURL = await getDownloadURL(storageRef);
      return {
        success: true,
        downloadURL,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  // Get metadata for an image
  async getImageMetadata(path) {
    try {
      const storageRef = ref(storage, path);
      const metadata = await getMetadata(storageRef);
      return {
        success: true,
        metadata,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  // Generate thumbnail path (if you implement cloud functions for thumbnail generation)
  getThumbnailPath(originalPath) {
    const pathParts = originalPath.split('/');
    const fileName = pathParts.pop();
    const nameWithoutExt = fileName.split('.')[0];
    pathParts.push(`thumbs/${nameWithoutExt}_200x200.jpg`);
    return pathParts.join('/');
  }
}

export default new StorageService();