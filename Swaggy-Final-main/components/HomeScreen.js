import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Animated,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import firestoreService from '../services/firestoreService';
import PieceDetailsModal from './PieceDetailsModal';
import FitsScreen from './FitsScreen';
import CollectionsScreen from './CollectionsScreen';


const HomeScreen = ({ onNavigateToProfile, onNavigateToDiscovery }) => {
  const { user } = useAuth();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedPiece, setSelectedPiece] = useState(null);
  const [activeTab, setActiveTab] = useState('Pieces');
  const [collections, setCollections] = useState([]);
  const [pieces, setPieces] = useState([]);
  const [fits, setFits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const pillPosition = useRef(new Animated.Value(0)).current;

  // Load data from Firebase when component mounts
  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user]);

  const loadData = async () => {
    if (!user) return;

    setLoading(true);
    try {
      // Load pieces, fits, and collections in parallel
      const [piecesResult, fitsResult, collectionsResult] = await Promise.all([
        firestoreService.getUserPieces(user.uid),
        firestoreService.getUserFits(user.uid),
        firestoreService.getUserCollections(user.uid),
      ]);

      if (piecesResult.success) {
        setPieces(piecesResult.data);
      }
      if (fitsResult.success) {
        setFits(fitsResult.data);
      }
      if (collectionsResult.success) {
        setCollections(collectionsResult.data);
      }

      // If no data exists, add some sample data
      if (piecesResult.success && piecesResult.data.length === 0) {
        await addSampleData();
      }
    } catch (error) {
      console.error('Error loading data:', error);
      Alert.alert('Error', 'Failed to load your wardrobe data');
    } finally {
      setLoading(false);
    }
  };

  const addSampleData = async () => {
    const samplePieces = [
      {
        name: 'Vintage Military Bomber',
        type: 'Bomber Jacket',
        category: 'Outerwear',
        brand: 'Alpha Industries',
        size: 'L',
        color: '#2d5016',
        colorName: 'Olive Green',
        material: 'Nylon',
        style: 'Military',
        condition: 'Excellent',
        fittedMarketValue: '85',
        originalPrice: '120',
        layerType: 'OUTER',
        label: '🧥',
      },
      {
        name: 'Leather Work Boots',
        type: 'Boots',
        category: 'Footwear',
        brand: 'Red Wing',
        size: '10',
        color: '#8b4513',
        colorName: 'Brown',
        material: 'Leather',
        style: 'Work',
        condition: 'Good',
        fittedMarketValue: '95',
        originalPrice: '180',
        layerType: 'OUTER',
        label: '👢',
      },
    ];

    try {
      for (const piece of samplePieces) {
        await firestoreService.addClothingPiece(user.uid, piece);
      }
      // Reload data after adding samples
      loadData();
    } catch (error) {
      console.error('Error adding sample data:', error);
    }
  };

  const getTabIndex = (tab) => {
    switch(tab) {
      case 'Pieces': return 0;
      case 'Fits': return 1;
      case 'Collections': return 2;
      default: return 0;
    }
  };

  const handleTabChange = (newTab) => {
    if (newTab !== activeTab) {
      // Animate pill position
      Animated.timing(pillPosition, {
        toValue: getTabIndex(newTab),
        duration: 250,
        useNativeDriver: true,
      }).start();

      // Animate content fade
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }).start(() => {
        setActiveTab(newTab);
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        }).start();
      });
    }
  };

  // Use Firebase data instead of hardcoded items
  const clothingItems = pieces;

  const handlePiecePress = (item) => {
    setSelectedPiece(item);
    setModalVisible(true);
  };

  const ClothingItem = ({ item }) => (
    <TouchableOpacity 
      style={[styles.clothingItem, { backgroundColor: item.color }]}
      onPress={() => handlePiecePress(item)}
    >
      <Text style={styles.clothingEmoji}>{item.label}</Text>
      <Text style={styles.clothingType}>{item.type}</Text>
    </TouchableOpacity>
  );

  const AddPieceCard = () => (
    <View style={styles.addPieceCard}>
      <Text style={styles.addIcon}>+</Text>
      <Text style={styles.addText}>Add Piece</Text>
      <Text style={styles.addSubtext}>10/10 Free pieces</Text>
      <TouchableOpacity style={styles.upgradeButton}>
        <Text style={styles.upgradeIcon}>⚡</Text>
        <Text style={styles.upgradeText}>Upgrade</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.balanceContainer}>
          <View style={styles.balanceCircle}>
            <Text style={styles.dollarSign}>$</Text>
          </View>
          <Text style={styles.balanceAmount}>$1225</Text>
        </View>
        <TouchableOpacity style={styles.profileButton} onPress={onNavigateToProfile}>
          <View style={styles.profileCircle}>
            <Text style={styles.profileInitial}>JD</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Navigation Tabs */}
      <View style={styles.navigationTabs}>
        <View style={styles.tabsContainer}>
          {/* Animated pill background */}
          <Animated.View 
            style={[
              styles.pillBackground,
              {
                transform: [{
                  translateX: pillPosition.interpolate({
                    inputRange: [0, 1, 2],
                    outputRange: [3, 133, 263], // Adjusted for 130px tabs
                  })
                }]
              }
            ]} 
          />
          
          <TouchableOpacity 
            style={styles.tab}
            onPress={() => handleTabChange('Pieces')}
          >
            <Text style={[styles.tabText, activeTab === 'Pieces' && styles.activeTabText]}>Pieces</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.tab}
            onPress={() => handleTabChange('Fits')}
          >
            <Text style={[styles.tabText, activeTab === 'Fits' && styles.activeTabText]}>Fits</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.tab}
            onPress={() => handleTabChange('Collections')}
          >
            <Text style={[styles.tabText, activeTab === 'Collections' && styles.activeTabText]}>Collections</Text>
          </TouchableOpacity>
        </View>
      </View>



      {/* Content based on active tab */}
      <Animated.View style={[styles.tabContent, { opacity: fadeAnim }]}>
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#007AFF" />
            <Text style={styles.loadingText}>Loading your wardrobe...</Text>
          </View>
        ) : activeTab === 'Pieces' ? (
          <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
            <View style={styles.gridContainer}>
              <AddPieceCard />
              {clothingItems.map((item) => (
                <ClothingItem key={item.id} item={item} />
              ))}
              {clothingItems.length === 0 && (
                <View style={styles.emptyStateContainer}>
                  <Text style={styles.emptyStateText}>No pieces yet</Text>
                  <Text style={styles.emptyStateSubtext}>Add your first clothing piece to get started!</Text>
                </View>
              )}
            </View>
          </ScrollView>
        ) : activeTab === 'Fits' ? (
          <FitsScreen fits={fits} loading={loading} user={user} />
        ) : (
          <CollectionsScreen 
            collections={collections}
            setCollections={setCollections}
            loading={loading}
            user={user}
          />
        )}
      </Animated.View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity style={styles.bottomNavItem} onPress={onNavigateToDiscovery}>
          <Text style={styles.iconText}>⌕</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.bottomNavItem}>
          <Text style={[styles.iconText, styles.activeIcon]}>◈</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.bottomNavItem} onPress={onNavigateToProfile}>
          <Text style={styles.iconText}>⚙</Text>
        </TouchableOpacity>
      </View>

      {/* Piece Details Modal */}
      <PieceDetailsModal 
        visible={modalVisible}
        piece={selectedPiece}
        onClose={() => setModalVisible(false)}
      />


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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  balanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e8f5e8',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  balanceCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#4caf50',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  dollarSign: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  balanceAmount: {
    color: '#4caf50',
    fontSize: 18,
    fontWeight: 'bold',
  },
  profileButton: {
    padding: 5,
  },
  profileCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#666',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInitial: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  navigationTabs: {
    paddingHorizontal: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#e8e8e8',
    borderRadius: 25,
    padding: 3,
    alignSelf: 'center',
    position: 'relative',
  },
  tab: {
    paddingHorizontal: 10, // Reduced to fit text in one line
    paddingVertical: 10,
    borderRadius: 22,
    width: 130, // Increased to accommodate Collections without wrapping
    alignItems: 'center',
    zIndex: 2,
  },
  pillBackground: {
    position: 'absolute',
    top: 3,
    left: 0,
    width: 130, // Matches tab width
    height: 38,
    backgroundColor: 'white',
    borderRadius: 19,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
    zIndex: 1,
  },
  tabText: {
    color: '#666',
    fontSize: 15,
    fontWeight: '500',
  },
  activeTabText: {
    color: '#333',
    fontWeight: '600',
  },

  scrollView: {
    flex: 1,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    paddingTop: 10,
    paddingBottom: 20,
  },
  addPieceCard: {
    width: '47%',
    aspectRatio: 1,
    backgroundColor: 'white',
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#64b5f6',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    padding: 20,
  },
  addIcon: {
    fontSize: 40,
    color: '#333',
    marginBottom: 10,
  },
  addText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  addSubtext: {
    fontSize: 12,
    color: '#666',
    marginBottom: 15,
  },
  upgradeButton: {
    flexDirection: 'row',
    backgroundColor: '#64b5f6',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
    alignItems: 'center',
  },
  upgradeIcon: {
    color: 'white',
    fontSize: 16,
    marginRight: 5,
  },
  upgradeText: {
    color: 'white',
    fontWeight: 'bold',
  },
  clothingItem: {
    width: '47%',
    aspectRatio: 1,
    backgroundColor: 'white',
    borderRadius: 15,
    marginBottom: 15,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  clothingEmoji: {
    fontSize: 40,
    marginBottom: 10,
  },
  clothingType: {
    fontSize: 12,
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  bottomNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  bottomNavItem: {
    alignItems: 'center',
    flex: 1,
    paddingVertical: 4,
  },
  iconText: {
    fontSize: 40,
    color: '#666',
    fontWeight: 'bold',
  },
  activeIcon: {
    color: '#1e3a8a',
  },
  bottomNavLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
    fontWeight: '500',
  },
  activeNavLabel: {
    color: '#1e3a8a',
    fontWeight: '600',
  },

  tabContent: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  emptyStateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
    gridColumn: '1 / -1', // Span full width in grid
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});

export default HomeScreen; 