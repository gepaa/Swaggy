import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  updateEmail,
  updatePassword,
  deleteUser
} from 'firebase/auth';
import { auth } from '../config/firebase';

class AuthService {
  // Sign up with email and password
  async signUp(email, password) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      return {
        success: true,
        user: userCredential.user,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  // Sign in with email and password
  async signIn(email, password) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return {
        success: true,
        user: userCredential.user,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  // Sign out
  async signOut() {
    try {
      await signOut(auth);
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

  // Reset password
  async resetPassword(email) {
    try {
      await sendPasswordResetEmail(auth, email);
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

  // Get current user
  getCurrentUser() {
    return auth.currentUser;
  }

  // Update user profile
  async updateProfile(updates) {
    try {
      const user = auth.currentUser;
      if (user) {
        await updateProfile(user, updates);
        return {
          success: true,
        };
      }
      return {
        success: false,
        error: 'No user logged in',
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  // Update email
  async updateEmail(newEmail) {
    try {
      const user = auth.currentUser;
      if (user) {
        await updateEmail(user, newEmail);
        return {
          success: true,
        };
      }
      return {
        success: false,
        error: 'No user logged in',
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  // Update password
  async updatePassword(newPassword) {
    try {
      const user = auth.currentUser;
      if (user) {
        await updatePassword(user, newPassword);
        return {
          success: true,
        };
      }
      return {
        success: false,
        error: 'No user logged in',
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  // Delete user account
  async deleteAccount() {
    try {
      const user = auth.currentUser;
      if (user) {
        await deleteUser(user);
        return {
          success: true,
        };
      }
      return {
        success: false,
        error: 'No user logged in',
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }
}

export default new AuthService();