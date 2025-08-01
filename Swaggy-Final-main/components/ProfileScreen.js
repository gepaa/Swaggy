import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import authService from '../services/authService';
import firestoreService from '../services/firestoreService';
import storageService from '../services/storageService';

const ProfileScreen = ({ onBack }) => {
  const { user } = useAuth();
  const [userProfile, setUserProfile] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    profilePhoto: null,
    lastUsernameChange: new Date('2024-01-01'),
  });

  const [editingField, setEditingField] = useState(null);
  const [tempValue, setTempValue] = useState('');
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  // Load user profile data from Firestore
  useEffect(() => {
    loadUserProfile();
  }, [user]);

  const loadUserProfile = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const result = await firestoreService.getUserProfile(user.uid);
      
      if (result.success) {
        setUserProfile({
          name: result.data.name || user.displayName || '',
          username: result.data.username || '',
          email: user.email || '',
          phone: result.data.phone || '',
          profilePhoto: result.data.profilePhoto || null,
          lastUsernameChange: result.data.lastUsernameChange?.toDate() || new Date('2024-01-01'),
        });
      } else {
        // If profile doesn't exist, create one with basic info
        const initialProfile = {
          name: user.displayName || '',
          username: '',
          email: user.email || '',
          phone: '',
          profilePhoto: null,
        };
        
        await firestoreService.createUserProfile(user.uid, initialProfile);
        setUserProfile({
          ...initialProfile,
          lastUsernameChange: new Date('2024-01-01'),
        });
      }
    } catch (error) {
      console.error('Error loading user profile:', error);
      Alert.alert('Error', 'Failed to load profile data');
    } finally {
      setLoading(false);
    }
  };

  const handleEditProfile = () => {
    // TODO: Navigate to edit profile screen
    console.log('Edit Profile pressed');
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'Are you sure you want to delete your account? This action cannot be undone.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            setUpdating(true);
            try {
              const result = await authService.deleteAccount();
              if (!result.success) {
                Alert.alert('Error', result.error);
              }
              // If successful, the auth state will change and user will be logged out
            } catch (error) {
              Alert.alert('Error', 'Failed to delete account');
              console.error('Delete account error:', error);
            } finally {
              setUpdating(false);
            }
          },
        },
      ]
    );
  };

  const handleLogOut = async () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Log Out',
          onPress: async () => {
            setUpdating(true);
            try {
              const result = await authService.signOut();
              if (!result.success) {
                Alert.alert('Error', result.error);
              }
              // If successful, the auth state will change and user will be logged out
            } catch (error) {
              Alert.alert('Error', 'Failed to log out');
              console.error('Logout error:', error);
            } finally {
              setUpdating(false);
            }
          },
        },
      ]
    );
  };

  const handleChangePhoto = () => {
    // TODO: Open image picker and upload to Firebase Storage
    Alert.alert('Change Photo', 'Photo picker integration coming soon!');
    console.log('Change Photo pressed');
  };

  const handleEditField = (field) => {
    if (field === 'email' || field === 'phone') {
      Alert.alert('Cannot Edit', `${field === 'email' ? 'Email' : 'Phone'} cannot be changed`);
      return;
    }

    if (field === 'username') {
      const twoWeeksAgo = new Date();
      twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14);
      
      if (userProfile.lastUsernameChange > twoWeeksAgo) {
        Alert.alert('Cannot Change Username', 'Username can only be changed once every 2 weeks');
        return;
      }
    }

    setEditingField(field);
    setTempValue(userProfile[field]);
  };

  const handleSaveField = async () => {
    if (tempValue.trim() === '') {
      Alert.alert('Invalid Input', 'Field cannot be empty');
      return;
    }

    setUpdating(true);
    try {
      const updates = { [editingField]: tempValue.trim() };
      
      if (editingField === 'username') {
        updates.lastUsernameChange = new Date();
      }

      // Update in Firestore
      const result = await firestoreService.updateUserProfile(user.uid, updates);
      
      if (result.success) {
        // Update local state
        setUserProfile(prev => ({ ...prev, ...updates }));
        setEditingField(null);
        setTempValue('');
        
        // If updating name, also update Firebase Auth profile
        if (editingField === 'name') {
          await authService.updateProfile({ displayName: tempValue.trim() });
        }
      } else {
        Alert.alert('Error', 'Failed to update profile');
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      Alert.alert('Error', 'Failed to update profile');
    } finally {
      setUpdating(false);
    }
  };

  const handleCancelEdit = () => {
    setEditingField(null);
    setTempValue('');
  };

  const handleViewTerms = () => {
    // TODO: Navigate to terms and conditions
    console.log('View Terms pressed');
  };

  const handleViewPrivacy = () => {
    // TODO: Navigate to privacy policy
    console.log('View Privacy pressed');
  };



  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
        
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Profile</Text>
          <View style={styles.headerSpacer} />
        </View>

        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Loading profile...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Profile</Text>
        <View style={styles.headerSpacer} />
        {updating && <ActivityIndicator size="small" color="#007AFF" />}
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Photo Section */}
        <View style={styles.profileSection}>
          <TouchableOpacity style={styles.photoButton} onPress={handleChangePhoto}>
            <View style={styles.photoPlaceholder}>
              <Text style={styles.cameraIcon}>📷</Text>
            </View>
            <Text style={styles.photoButtonText}>Change Photo</Text>
          </TouchableOpacity>
        </View>

        {/* Personal Information Section */}
        <View style={styles.infoSection}>
          {/* Name Field */}
          <TouchableOpacity 
            style={styles.infoRow} 
            onPress={() => handleEditField('name')}
            disabled={editingField === 'name'}
          >
            <Text style={styles.infoLabel}>Name</Text>
            {editingField === 'name' ? (
              <View style={styles.editContainer}>
                <TextInput
                  style={styles.editInput}
                  value={tempValue}
                  onChangeText={setTempValue}
                  autoFocus
                  onSubmitEditing={handleSaveField}
                />
                <TouchableOpacity onPress={handleSaveField} style={styles.saveButton}>
                  <Text style={styles.saveIcon}>✓</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleCancelEdit} style={styles.cancelButton}>
                  <Text style={styles.cancelIcon}>✕</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.valueContainer}>
                <Text style={styles.infoValue}>{userProfile.name}</Text>
                <Text style={styles.editIcon}>✏️</Text>
              </View>
            )}
          </TouchableOpacity>
          
          <View style={styles.separator} />
          
          {/* Username Field */}
          <TouchableOpacity 
            style={styles.infoRow} 
            onPress={() => handleEditField('username')}
            disabled={editingField === 'username'}
          >
            <Text style={styles.infoLabel}>Username</Text>
            {editingField === 'username' ? (
              <View style={styles.editContainer}>
                <TextInput
                  style={styles.editInput}
                  value={tempValue}
                  onChangeText={setTempValue}
                  autoFocus
                  onSubmitEditing={handleSaveField}
                />
                <TouchableOpacity onPress={handleSaveField} style={styles.saveButton}>
                  <Text style={styles.saveIcon}>✓</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleCancelEdit} style={styles.cancelButton}>
                  <Text style={styles.cancelIcon}>✕</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.valueContainer}>
                <Text style={[styles.infoValue, !userProfile.username && styles.placeholderText]}>
                  {userProfile.username || 'Add username'}
                </Text>
                <Text style={styles.editIcon}>✏️</Text>
              </View>
            )}
          </TouchableOpacity>
          
          <View style={styles.separator} />
          
          {/* Email Field (non-editable) */}
          <TouchableOpacity 
            style={styles.infoRow} 
            onPress={() => handleEditField('email')}
          >
            <Text style={styles.infoLabel}>Email</Text>
            <View style={styles.valueContainer}>
              <Text style={styles.infoValue}>{userProfile.email}</Text>
              <Text style={styles.lockIcon}>🔒</Text>
            </View>
          </TouchableOpacity>
          
          <View style={styles.separator} />
          
          {/* Phone Field (non-editable) */}
          <TouchableOpacity 
            style={styles.infoRow} 
            onPress={() => handleEditField('phone')}
          >
            <Text style={styles.infoLabel}>Phone</Text>
            <View style={styles.valueContainer}>
              <Text style={styles.infoValue}>{userProfile.phone}</Text>
              <Text style={styles.lockIcon}>🔒</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Settings Section */}
        <View style={styles.settingsSection}>
          <TouchableOpacity style={styles.settingRow} onPress={handleViewTerms}>
            <Text style={styles.settingLabel}>Terms & Conditions</Text>
            <Text style={styles.settingAction}>View</Text>
          </TouchableOpacity>
          
          <View style={styles.separator} />
          
          <TouchableOpacity style={styles.settingRow} onPress={handleViewPrivacy}>
            <Text style={styles.settingLabel}>Privacy Policy</Text>
            <Text style={styles.settingAction}>View</Text>
          </TouchableOpacity>
          
          <View style={styles.separator} />
        </View>

        {/* Action Buttons Section */}
        <View style={styles.actionsSection}>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogOut}>
            <Text style={styles.logoutButtonText}>Log Out</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.deleteButton} onPress={handleDeleteAccount}>
            <Text style={styles.deleteButtonText}>Delete My Account</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#f5f5f5',
  },
  backButton: {
    width: 36,
    height: 36,
    backgroundColor: 'white',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  backIcon: {
    fontSize: 20,
    color: '#333',
    fontWeight: 'bold',
  },
  cameraIcon: {
    fontSize: 32,
  },
  editIcon: {
    fontSize: 16,
  },
  lockIcon: {
    fontSize: 14,
  },
  saveIcon: {
    fontSize: 18,
    color: '#4caf50',
    fontWeight: 'bold',
  },
  cancelIcon: {
    fontSize: 16,
    color: '#f44336',
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  headerSpacer: {
    width: 36,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  photoButton: {
    alignItems: 'center',
  },
  photoPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  photoButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  infoSection: {
    backgroundColor: 'white',
    borderRadius: 15,
    marginBottom: 20,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    minHeight: 50,
  },
  infoLabel: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
    flex: 1,
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 2,
    justifyContent: 'flex-end',
  },
  infoValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '400',
    marginRight: 8,
    textAlign: 'right',
  },
  placeholderText: {
    color: '#999',
    fontStyle: 'italic',
  },
  editContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 2,
    justifyContent: 'flex-end',
  },
  editInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#64b5f6',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
    backgroundColor: '#f8f9ff',
    marginRight: 8,
    textAlign: 'right',
  },
  saveButton: {
    padding: 8,
    marginRight: 4,
  },
  cancelButton: {
    padding: 8,
  },
  separator: {
    height: 1,
    backgroundColor: '#f0f0f0',
  },
  settingsSection: {
    backgroundColor: 'white',
    borderRadius: 15,
    marginBottom: 20,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
  },
  settingLabel: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  settingAction: {
    fontSize: 16,
    color: '#64b5f6',
    fontWeight: '500',
  },
  actionsSection: {
    paddingBottom: 40,
  },
  logoutButton: {
    paddingVertical: 15,
    alignItems: 'center',
    marginBottom: 20,
  },
  logoutButtonText: {
    fontSize: 16,
    color: '#ff6b6b',
    fontWeight: '500',
  },
  editButton: {
    backgroundColor: '#1e3a8a',
    borderRadius: 25,
    paddingVertical: 15,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#1e3a8a',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  editButtonText: {
    fontSize: 16,
    color: 'white',
    fontWeight: '600',
  },
  deleteButton: {
    paddingVertical: 15,
    alignItems: 'center',
  },
  deleteButtonText: {
    fontSize: 16,
    color: '#ff6b6b',
    fontWeight: '500',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
});

export default ProfileScreen;