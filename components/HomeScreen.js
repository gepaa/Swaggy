import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import PieceDetailsModal from './PieceDetailsModal';
import FitsScreen from './FitsScreen';
import CollectionsScreen from './CollectionsScreen';


const HomeScreen = ({ onNavigateToProfile, onNavigateToDiscovery }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedPiece, setSelectedPiece] = useState(null);
  const [activeTab, setActiveTab] = useState('Pieces');
  const [collections, setCollections] = useState([]); // Collections state moved here
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const pillPosition = useRef(new Animated.Value(0)).current; // 0 = Pieces, 1 = Fits, 2 = Collections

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

  // Enhanced clothing items data with detailed information
  const clothingItems = [
    { 
      id: 1, 
      color: '#2d5016', 
      type: 'Bomber Jacket', 
      label: '🧥',
      name: 'Vintage Military Bomber',
      fittedMarketValue: '85',
      originalPrice: '120',
      category: 'Outerwear',
      layerType: 'OUTER',
      brand: 'Alpha Industries',
      size: 'L',
      style: 'Military',
      material: 'Nylon',
      colorName: 'Olive Green',
      condition: 'Excellent'
    },
    { 
      id: 2, 
      color: '#8b4513', 
      type: 'Boots', 
      label: '👢',
      name: 'Leather Work Boots',
      fittedMarketValue: '95',
      originalPrice: '180',
      category: 'Footwear',
      layerType: 'OUTER',
      brand: 'Red Wing',
      size: '10',
      style: 'Work',
      material: 'Leather',
      colorName: 'Brown',
      condition: 'Good'
    },
    { 
      id: 3, 
      color: '#d2b48c', 
      type: 'Sneakers', 
      label: '👟',
      name: 'Classic Canvas Sneakers',
      fittedMarketValue: '45',
      originalPrice: '75',
      category: 'Footwear',
      layerType: 'OUTER',
      brand: 'Converse',
      size: '9.5',
      style: 'Casual',
      material: 'Canvas',
      colorName: 'Tan',
      condition: 'Fair'
    },
    { 
      id: 4, 
      color: '#f5f5dc', 
      type: 'T-Shirt', 
      label: '👕',
      name: 'Basic Cotton Tee',
      fittedMarketValue: '15',
      originalPrice: '25',
      category: 'Top',
      layerType: 'INNER',
      brand: 'Uniqlo',
      size: 'M',
      style: 'Basic',
      material: 'Cotton',
      colorName: 'Beige',
      condition: 'Good'
    },
    { 
      id: 5, 
      color: '#2d5016', 
      type: 'Hoodie', 
      label: '🅰️',
      name: 'Oversized Pullover Hoodie',
      fittedMarketValue: '65',
      originalPrice: '90',
      category: 'Top',
      layerType: 'OUTER',
      brand: 'Champion',
      size: 'XL',
      style: 'Streetwear',
      material: 'Cotton Blend',
      colorName: 'Forest Green',
      condition: 'Very Good'
    },
    { 
      id: 6, 
      color: '#4169e1', 
      type: 'Jeans', 
      label: '👖',
      name: 'Slim Fit Denim',
      fittedMarketValue: '55',
      originalPrice: '80',
      category: 'Bottom',
      layerType: 'OUTER',
      brand: 'Levi\'s',
      size: '32x30',
      style: 'Slim',
      material: 'Denim',
      colorName: 'Blue',
      condition: 'Excellent'
    },
    { 
      id: 7, 
      color: '#f5f5dc', 
      type: 'Sweatshirt', 
      label: '👔',
      name: 'Iconic Diesel Sweatshirt',
      fittedMarketValue: '50',
      originalPrice: '150',
      category: 'Top',
      layerType: 'INNER',
      brand: 'Diesel',
      size: 'M',
      style: 'Casual',
      material: 'Cotton Blend',
      colorName: 'White',
      condition: 'Good'
    },
    { 
      id: 8, 
      color: '#1e3a8a', 
      type: 'Sweatshirt', 
      label: '👕',
      name: 'Navy Crew Neck',
      fittedMarketValue: '40',
      originalPrice: '60',
      category: 'Top',
      layerType: 'INNER',
      brand: 'Nike',
      size: 'L',
      style: 'Athletic',
      material: 'Fleece',
      colorName: 'Navy Blue',
      condition: 'Very Good'
    },
    { 
      id: 9, 
      color: '#000000', 
      type: 'Sneakers', 
      label: '👟',
      name: 'Black High-Tops',
      fittedMarketValue: '120',
      originalPrice: '160',
      category: 'Footwear',
      layerType: 'OUTER',
      brand: 'Jordan',
      size: '10',
      style: 'Basketball',
      material: 'Leather',
      colorName: 'Black',
      condition: 'Excellent'
    },
    { 
      id: 10, 
      color: '#6495ed', 
      type: 'Distressed Jeans', 
      label: '👖',
      name: 'Ripped Skinny Jeans',
      fittedMarketValue: '75',
      originalPrice: '110',
      category: 'Bottom',
      layerType: 'OUTER',
      brand: 'Zara',
      size: '31x32',
      style: 'Distressed',
      material: 'Denim',
      colorName: 'Light Blue',
      condition: 'Good'
    },
  ];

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
        {activeTab === 'Pieces' ? (
          <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
            <View style={styles.gridContainer}>
              <AddPieceCard />
              {clothingItems.map((item) => (
                <ClothingItem key={item.id} item={item} />
              ))}
            </View>
          </ScrollView>
        ) : activeTab === 'Fits' ? (
          <FitsScreen />
        ) : (
          <CollectionsScreen 
            collections={collections}
            setCollections={setCollections}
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
});

export default HomeScreen; 