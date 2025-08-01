import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  Animated,
} from 'react-native';

const CollectionsScreen = ({ collections, setCollections }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [nameModalVisible, setNameModalVisible] = useState(false);
  const [selectFitsModalVisible, setSelectFitsModalVisible] = useState(false);
  const [collectionName, setCollectionName] = useState('');
  const [selectedFits, setSelectedFits] = useState([]);
  const [currentCollection, setCurrentCollection] = useState(null);
  const buttonColorAnim = useRef(new Animated.Value(0)).current;

  // Sample fits data (this would normally come from FitsScreen)
  const availableFits = [
    {
      id: 1,
      name: 'Casual Street',
      items: [
        { type: 'top', emoji: '🟫', color: '#2d5016' },
        { type: 'bottom', emoji: '👖', color: '#4169e1' },
        { type: 'shoes', emoji: '👟', color: '#000000' },
      ]
    },
    {
      id: 2,
      name: 'Work Vibes',
      items: [
        { type: 'top', emoji: '🧥', color: '#8b0000' },
        { type: 'top2', emoji: '🔶', color: '#8b4513' },
        { type: 'bottom', emoji: '👖', color: '#8b4513' },
        { type: 'shoes', emoji: '👞', color: '#654321' },
      ]
    },
    {
      id: 3,
      name: 'Chill Mode',
      items: [
        { type: 'top', emoji: '👕', color: '#483d8b' },
        { type: 'top2', emoji: '👕', color: '#f5f5dc' },
        { type: 'bottom', emoji: '🩳', color: '#000000' },
        { type: 'shoes', emoji: '👟', color: '#000000' },
      ]
    },
    {
      id: 4,
      name: 'Classic Look',
      items: [
        { type: 'top', emoji: '🧥', color: '#d2b48c' },
        { type: 'top2', emoji: '👕', color: '#f5f5dc' },
      ]
    },
    {
      id: 5,
      name: 'Dark Aesthetic',
      items: [
        { type: 'top', emoji: '🟫', color: '#2d5016' },
        { type: 'top2', emoji: '🅰️', color: '#000000' },
      ]
    },
    {
      id: 6,
      name: 'Smart Casual',
      items: [
        { type: 'top', emoji: '👕', color: '#708090' },
        { type: 'top2', emoji: '👕', color: '#f5f5dc' },
      ]
    }
  ];

  const handleCreateCollection = () => {
    setNameModalVisible(true);
  };

  const handleNameSubmit = () => {
    if (collectionName.trim()) {
      setNameModalVisible(false);
      setSelectFitsModalVisible(true);
    }
  };

  const toggleFitSelection = (fit) => {
    setSelectedFits(prev => {
      const isSelected = prev.some(f => f.id === fit.id);
      if (isSelected) {
        return prev.filter(f => f.id !== fit.id);
      } else {
        return [...prev, fit];
      }
    });
  };

  const handleCreateCollectionFinal = () => {
    if (selectedFits.length > 0) {
      const newCollection = {
        id: Date.now(),
        name: collectionName,
        fits: selectedFits,
        lookCount: selectedFits.length
      };
      
      setCollections(prev => [...prev, newCollection]);
      
      // Reset state
      setSelectFitsModalVisible(false);
      setCollectionName('');
      setSelectedFits([]);
      
      // Show success animation
      Animated.sequence([
        Animated.timing(buttonColorAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: false,
        }),
        Animated.timing(buttonColorAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: false,
        }),
      ]).start();
    }
  };

  const openCollectionModal = (collection) => {
    setCurrentCollection(collection);
    setModalVisible(true);
  };

  const closeCollectionModal = () => {
    setModalVisible(false);
    setCurrentCollection(null);
  };

  const handleDeleteCollection = () => {
    Alert.alert(
      "Delete Collection",
      "Are you sure you want to delete this collection?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setCollections(collections.filter(c => c.id !== currentCollection.id));
            closeCollectionModal();
          }
        }
      ]
    );
  };

  const FitPreview = ({ fit, isSelected, onPress }) => (
    <TouchableOpacity 
      style={[styles.fitPreview, isSelected && styles.selectedFitPreview]} 
      onPress={onPress}
    >
      {isSelected && (
        <View style={styles.checkmark}>
          <Text style={styles.checkmarkText}>✓</Text>
        </View>
      )}
      <View style={styles.fitPreviewContainer}>
        {fit.items.slice(0, 3).map((item, index) => (
          <View 
            key={index} 
            style={[
              styles.fitPreviewItem, 
              { backgroundColor: item.color },
              index === 0 && styles.previewFirstItem,
              index === 1 && styles.previewSecondItem,
              index === 2 && styles.previewThirdItem,
            ]}
          >
            <Text style={styles.fitPreviewEmoji}>{item.emoji}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.fitPreviewName}>{fit.name}</Text>
    </TouchableOpacity>
  );

  const CollectionCard = ({ collection }) => (
    <TouchableOpacity style={styles.collectionCard} onPress={() => openCollectionModal(collection)}>
      <Text style={styles.collectionName}>{collection.name}</Text>
      <Text style={styles.collectionLookCount}>{collection.lookCount} Looks</Text>
      
      <View style={styles.collectionPreview}>
        {collection.fits.slice(0, 3).map((fit, fitIndex) => (
          <View key={fitIndex} style={[styles.collectionFitPreview, { left: fitIndex * 15 }]}>
            {fit.items.slice(0, 3).map((item, itemIndex) => (
              <View 
                key={itemIndex} 
                style={[
                  styles.collectionFitItem, 
                  { backgroundColor: item.color },
                  itemIndex === 0 && styles.collectionFirstItem,
                  itemIndex === 1 && styles.collectionSecondItem,
                  itemIndex === 2 && styles.collectionThirdItem,
                ]}
              >
                <Text style={styles.collectionFitEmoji}>{item.emoji}</Text>
              </View>
            ))}
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );

  // Empty state when no collections
  if (collections.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Your collections will appear here</Text>
          <Text style={styles.emptySubtitle}>Tap the button below to create your first collection</Text>
        </View>

        {/* Create Collection Button - Same style as FitsScreen */}
        <TouchableOpacity style={styles.createCollectionButton} activeOpacity={0.8} onPress={handleCreateCollection}>
          <View style={styles.buttonGradient}>
            <Text style={styles.createCollectionText}>Create Collection</Text>
          </View>
        </TouchableOpacity>

        {/* Name Collection Modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={nameModalVisible}
          onRequestClose={() => setNameModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.nameModal}>
              <View style={styles.nameModalHeader}>
                <Text style={styles.nameModalTitle}>Give Your Collection a Name</Text>
                <TouchableOpacity onPress={() => setNameModalVisible(false)} style={styles.closeButton}>
                  <Text style={styles.closeButtonText}>×</Text>
                </TouchableOpacity>
              </View>
              
              <TextInput
                style={styles.nameInput}
                value={collectionName}
                onChangeText={setCollectionName}
                placeholder="Collection name"
                placeholderTextColor="#999"
                autoFocus={true}
              />
              
              <TouchableOpacity style={styles.nameSubmitButton} onPress={handleNameSubmit}>
                <Text style={styles.nameSubmitButtonText}>Create Collection</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* Select Fits Modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={selectFitsModalVisible}
          onRequestClose={() => setSelectFitsModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.selectFitsModal}>
              <View style={styles.selectFitsHeader}>
                <Text style={styles.selectFitsTitle}>Select Fits for Collection {collectionName}</Text>
                <TouchableOpacity onPress={() => setSelectFitsModalVisible(false)} style={styles.closeButton}>
                  <Text style={styles.closeButtonText}>×</Text>
                </TouchableOpacity>
              </View>
              
              <ScrollView style={styles.fitsScrollView}>
                <View style={styles.fitsGrid}>
                  {availableFits.map((fit) => (
                    <FitPreview
                      key={fit.id}
                      fit={fit}
                      isSelected={selectedFits.some(f => f.id === fit.id)}
                      onPress={() => toggleFitSelection(fit)}
                    />
                  ))}
                </View>
              </ScrollView>
              
              <TouchableOpacity 
                style={[styles.addToCollectionButton, selectedFits.length === 0 && styles.disabledButton]} 
                onPress={handleCreateCollectionFinal}
                disabled={selectedFits.length === 0}
              >
                <Text style={styles.addToCollectionButtonText}>Add to Collection</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    );
  }

  // Collections view when collections exist
  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.collectionsGrid}>
          {collections.map((collection) => (
            <CollectionCard key={collection.id} collection={collection} />
          ))}
        </View>
      </ScrollView>

      {/* Create Collection Button */}
      <TouchableOpacity style={styles.createCollectionButton} activeOpacity={0.8} onPress={handleCreateCollection}>
        <Animated.View style={[
          styles.buttonGradient,
          {
            backgroundColor: buttonColorAnim.interpolate({
              inputRange: [0, 1],
              outputRange: ['#1e3a8a', '#059669'],
            }),
          }
        ]}>
          <Text style={styles.createCollectionText}>Create Collection</Text>
        </Animated.View>
      </TouchableOpacity>

      {/* Collection Detail Modal */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={modalVisible}
        onRequestClose={closeCollectionModal}
      >
        <View style={styles.fullscreenModal}>
          <View style={styles.fullscreenHeader}>
            <TouchableOpacity onPress={closeCollectionModal} style={styles.backButton}>
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleDeleteCollection} style={styles.deleteButton}>
              <Text style={styles.deleteIcon}>🗑️</Text>
            </TouchableOpacity>
          </View>

          {currentCollection && (
            <View style={styles.fullscreenContent}>
              <Text style={styles.fullscreenCollectionName}>{currentCollection.name}</Text>
              <Text style={styles.fullscreenLookCount}>{currentCollection.lookCount} Looks</Text>
              
              <ScrollView style={styles.fullscreenFitsScroll}>
                <View style={styles.fullscreenFitsGrid}>
                  {currentCollection.fits.map((fit) => (
                    <View key={fit.id} style={styles.fullscreenFitCard}>
                      <View style={styles.fullscreenFitContainer}>
                        {fit.items.map((item, index) => (
                          <View 
                            key={index} 
                            style={[
                              styles.fullscreenFitItem, 
                              { backgroundColor: item.color },
                              index === 0 && styles.fullscreenFirstItem,
                              index === 1 && styles.fullscreenSecondItem,
                              index === 2 && styles.fullscreenThirdItem,
                              index === 3 && styles.fullscreenFourthItem,
                            ]}
                          >
                            <Text style={styles.fullscreenFitEmoji}>{item.emoji}</Text>
                          </View>
                        ))}
                      </View>
                      <Text style={styles.fullscreenFitName}>{fit.name}</Text>
                    </View>
                  ))}
                </View>
              </ScrollView>
            </View>
          )}
        </View>
      </Modal>

      {/* Name Collection Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={nameModalVisible}
        onRequestClose={() => setNameModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.nameModal}>
            <View style={styles.nameModalHeader}>
              <Text style={styles.nameModalTitle}>Give Your Collection a Name</Text>
              <TouchableOpacity onPress={() => setNameModalVisible(false)} style={styles.closeButton}>
                <Text style={styles.closeButtonText}>×</Text>
              </TouchableOpacity>
            </View>
            
            <TextInput
              style={styles.nameInput}
              value={collectionName}
              onChangeText={setCollectionName}
              placeholder="Collection name"
              placeholderTextColor="#999"
              autoFocus={true}
            />
            
            <TouchableOpacity style={styles.nameSubmitButton} onPress={handleNameSubmit}>
              <Text style={styles.nameSubmitButtonText}>Create Collection</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Select Fits Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={selectFitsModalVisible}
        onRequestClose={() => setSelectFitsModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.selectFitsModal}>
            <View style={styles.selectFitsHeader}>
              <Text style={styles.selectFitsTitle}>Select Fits for Collection {collectionName}</Text>
              <TouchableOpacity onPress={() => setSelectFitsModalVisible(false)} style={styles.closeButton}>
                <Text style={styles.closeButtonText}>×</Text>
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.fitsScrollView}>
              <View style={styles.fitsGrid}>
                {availableFits.map((fit) => (
                  <FitPreview
                    key={fit.id}
                    fit={fit}
                    isSelected={selectedFits.some(f => f.id === fit.id)}
                    onPress={() => toggleFitSelection(fit)}
                  />
                ))}
              </View>
            </ScrollView>
            
            <TouchableOpacity 
              style={[styles.addToCollectionButton, selectedFits.length === 0 && styles.disabledButton]} 
              onPress={handleCreateCollectionFinal}
              disabled={selectedFits.length === 0}
            >
              <Text style={styles.addToCollectionButtonText}>Add to Collection</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 15,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  collectionsGrid: {
    paddingTop: 20,
    paddingBottom: 120,
  },
  collectionCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    marginBottom: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    minHeight: 120,
  },
  collectionName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  collectionLookCount: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  collectionPreview: {
    flexDirection: 'row',
    height: 60,
    position: 'relative',
  },
  collectionFitPreview: {
    position: 'absolute',
    width: 50,
    height: 60,
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  collectionFitItem: {
    position: 'absolute',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  collectionFirstItem: {
    width: '100%',
    height: '35%',
    top: 0,
  },
  collectionSecondItem: {
    width: '100%',
    height: '35%',
    top: '40%',
  },
  collectionThirdItem: {
    width: '100%',
    height: '25%',
    bottom: 0,
  },
  collectionFitEmoji: {
    fontSize: 12,
  },
  createCollectionButton: {
    position: 'absolute',
    bottom: 30,
    left: '50%',
    marginLeft: -90, // Increased from -75 to center the wider button
    width: 180, // Increased from 150 for more space
    height: 60,
    borderRadius: 30,
    shadowColor: '#1e3a8a',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonGradient: {
    flex: 1,
    backgroundColor: '#1e3a8a',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  createCollectionText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nameModal: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    width: '85%',
    maxWidth: 400,
  },
  nameModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  nameModalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  closeButton: {
    padding: 5,
  },
  closeButtonText: {
    fontSize: 24,
    color: '#666',
    fontWeight: 'bold',
  },
  nameInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    marginBottom: 20,
  },
  nameSubmitButton: {
    backgroundColor: '#1e3a8a',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
  },
  nameSubmitButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  selectFitsModal: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    width: '90%',
    maxWidth: 500,
    maxHeight: '80%',
  },
  selectFitsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  selectFitsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  fitsScrollView: {
    maxHeight: 400,
  },
  fitsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  fitPreview: {
    width: '48%',
    aspectRatio: 0.8,
    backgroundColor: 'white',
    borderRadius: 15,
    marginBottom: 15,
    padding: 10,
    borderWidth: 2,
    borderColor: '#e1e5e9',
    position: 'relative',
  },
  selectedFitPreview: {
    borderColor: '#1e3a8a',
    backgroundColor: '#f0f7ff',
  },
  checkmark: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#1e3a8a',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  checkmarkText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  fitPreviewContainer: {
    flex: 1,
    position: 'relative',
  },
  fitPreviewItem: {
    position: 'absolute',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewFirstItem: {
    width: '100%',
    height: '35%',
    top: 0,
  },
  previewSecondItem: {
    width: '100%',
    height: '35%',
    top: '40%',
  },
  previewThirdItem: {
    width: '100%',
    height: '20%',
    bottom: 15,
  },
  fitPreviewEmoji: {
    fontSize: 16,
  },
  fitPreviewName: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginTop: 5,
  },
  addToCollectionButton: {
    backgroundColor: '#1e3a8a',
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    marginTop: 15,
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  addToCollectionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  fullscreenModal: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  fullscreenHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  backButton: {
    padding: 10,
  },
  backArrow: {
    fontSize: 28,
    color: '#333',
    fontWeight: 'bold',
  },
  deleteButton: {
    padding: 10,
  },
  deleteIcon: {
    fontSize: 26,
  },
  fullscreenContent: {
    flex: 1,
    padding: 20,
  },
  fullscreenCollectionName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 5,
  },
  fullscreenLookCount: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  fullscreenFitsScroll: {
    flex: 1,
  },
  fullscreenFitsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  fullscreenFitCard: {
    width: '48%',
    aspectRatio: 0.8,
    backgroundColor: 'white',
    borderRadius: 15,
    marginBottom: 15,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  fullscreenFitContainer: {
    flex: 1,
    position: 'relative',
  },
  fullscreenFitItem: {
    position: 'absolute',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullscreenFirstItem: {
    width: '100%',
    height: '35%',
    top: 0,
  },
  fullscreenSecondItem: {
    width: '100%',
    height: '35%',
    top: '40%',
  },
  fullscreenThirdItem: {
    width: '100%',
    height: '20%',
    bottom: 20,
  },
  fullscreenFourthItem: {
    width: '45%',
    height: '20%',
    bottom: 20,
    right: 0,
  },
  fullscreenFitEmoji: {
    fontSize: 20,
  },
  fullscreenFitName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginTop: 10,
  },
});

export default CollectionsScreen; 