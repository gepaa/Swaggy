import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Modal,
  TextInput,
  Alert,
  Animated,
  FlatList,
  Dimensions,
} from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

// Simple persistent storage to maintain state across component remounts
let persistentFitsData = [
  {
    id: 1,
    name: 'Casual Street',
    items: [
      { type: 'top', emoji: '🟫', color: '#2d5016' }, // Green hoodie
      { type: 'bottom', emoji: '👖', color: '#4169e1' }, // Blue jeans
      { type: 'shoes', emoji: '👟', color: '#000000' }, // Black sneakers
    ]
  },
  {
    id: 2,
    name: 'Work Vibes',
    items: [
      { type: 'top', emoji: '🧥', color: '#8b0000' }, // Red jacket
      { type: 'top2', emoji: '🔶', color: '#8b4513' }, // Brown top
      { type: 'bottom', emoji: '👖', color: '#8b4513' }, // Brown pants
      { type: 'shoes', emoji: '👞', color: '#654321' }, // Brown shoes
    ]
  },
  {
    id: 3,
    name: 'Chill Mode',
    items: [
      { type: 'top', emoji: '👕', color: '#483d8b' }, // Purple hoodie
      { type: 'top2', emoji: '👕', color: '#f5f5dc' }, // Beige shirt
      { type: 'bottom', emoji: '🩳', color: '#000000' }, // Black shorts
      { type: 'shoes', emoji: '👟', color: '#000000' }, // Black sneakers
    ]
  },
  {
    id: 4,
    name: 'Classic Look',
    items: [
      { type: 'top', emoji: '🧥', color: '#d2b48c' }, // Tan jacket
      { type: 'top2', emoji: '👕', color: '#f5f5dc' }, // Beige shirt
    ]
  },
  {
    id: 5,
    name: 'Dark Aesthetic',
    items: [
      { type: 'top', emoji: '🟫', color: '#2d5016' }, // Green hoodie
      { type: 'top2', emoji: '🅰️', color: '#000000' }, // Black top
    ]
  },
  {
    id: 6,
    name: 'Smart Casual',
    items: [
      { type: 'top', emoji: '👕', color: '#708090' }, // Gray hoodie
      { type: 'top2', emoji: '👕', color: '#f5f5dc' }, // Light shirt
    ]
  }
];

const FitsScreen = () => {
  const [selectedFit, setSelectedFit] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [fitName, setFitName] = useState('');
  const buttonColorAnim = useRef(new Animated.Value(0)).current;
  
  // New state for Create Fit functionality
  const [createFitModalVisible, setCreateFitModalVisible] = useState(false);
  const [aiGenerationModalVisible, setAiGenerationModalVisible] = useState(false);
  const [outfitPreviewModalVisible, setOutfitPreviewModalVisible] = useState(false);
  const [selectedFitType, setSelectedFitType] = useState('');
  const [customFitType, setCustomFitType] = useState('');
  const [selectedFitStyle, setSelectedFitStyle] = useState(null);
  const [customFitStyle, setCustomFitStyle] = useState('');
  const [suggestedPieces, setSuggestedPieces] = useState([]);
  const [avoidPieces, setAvoidPieces] = useState([]);
  const [generatedOutfits, setGeneratedOutfits] = useState([]);
  const [currentOutfitIndex, setCurrentOutfitIndex] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  
  // New state for randomization and layer management
  const [randomizationHistory, setRandomizationHistory] = useState([]);
  const [currentRandomIndex, setCurrentRandomIndex] = useState(-1);
  const [showRandomizeNavigation, setShowRandomizeNavigation] = useState(false);

  // Use persistent data and sync it with state
  const [fitsData, setFitsData] = useState(persistentFitsData);

  // Sync persistent data when fitsData changes
  useEffect(() => {
    persistentFitsData = fitsData;
  }, [fitsData]);

  // Initialize with persistent data on mount
  useEffect(() => {
    setFitsData([...persistentFitsData]);
  }, []);

  // Mock wardrobe data - in real app this would come from user's uploaded pieces
  const wardrobePieces = [
    { id: 1, name: 'White T-Shirt', type: 'top', emoji: '👕', color: '#f8f9fa' },
    { id: 2, name: 'Blue Jeans', type: 'bottom', emoji: '👖', color: '#4169e1' },
    { id: 3, name: 'Black Hoodie', type: 'top', emoji: '🟫', color: '#2d3436' },
    { id: 4, name: 'White Sneakers', type: 'shoes', emoji: '👟', color: '#ffffff' },
    { id: 5, name: 'Denim Jacket', type: 'jacket', emoji: '🧥', color: '#74b9ff' },
    { id: 6, name: 'Black Pants', type: 'bottom', emoji: '👖', color: '#2d3436' },
    { id: 7, name: 'Brown Boots', type: 'shoes', emoji: '👞', color: '#8b4513' },
    { id: 8, name: 'Red Dress Shirt', type: 'top', emoji: '👔', color: '#e74c3c' },
    { id: 9, name: 'Gray Shorts', type: 'bottom', emoji: '🩳', color: '#95a5a6' },
    { id: 10, name: 'Green Jacket', type: 'jacket', emoji: '🧥', color: '#00b894' },
  ];

  const fitTypes = [
    { id: 'casual', name: 'Casual Fit', hint: 'Everyday comfort, relaxed vibes' },
    { id: 'formal', name: 'Formal Fit', hint: 'Business meetings, interviews, formal events' },
    { id: 'party', name: 'Party Fit', hint: 'Night out, clubbing, social events' },
    { id: 'date', name: 'Date Night', hint: 'Romantic, attractive, confident look' },
    { id: 'workout', name: 'Workout Fit', hint: 'Athletic, comfortable, performance-focused' },
    { id: 'custom', name: 'Custom', hint: 'Create your own style description' },
  ];

  // Fit style options for more control over outfit generation
  const fitStyles = [
    { id: 'oversized', name: 'Oversized', emoji: '📦', description: 'Loose, relaxed fit' },
    { id: 'slim', name: 'Slim', emoji: '📏', description: 'Fitted, tailored look' },
    { id: 'baggy', name: 'Baggy', emoji: '👕', description: 'Loose, comfortable fit' },
    { id: 'regular', name: 'Regular', emoji: '👔', description: 'Standard, normal fit' },
    { id: 'custom', name: 'Custom', emoji: '✏️', description: 'Your own fit style' },
  ];

  // Existing functions
  const openFitModal = (fit) => {
    setSelectedFit(fit);
    setFitName(fit.name);
    setModalVisible(true);
  };

  const closeFitModal = () => {
    setModalVisible(false);
    setSelectedFit(null);
    setFitName('');
  };

  const handleDeleteFit = () => {
    Alert.alert(
      "Delete Outfit",
      "Are you sure you want to delete this outfit?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setFitsData(fitsData.filter(fit => fit.id !== selectedFit.id));
            closeFitModal();
          }
        }
      ]
    );
  };

  const handleSaveName = () => {
    setFitsData(fitsData.map(fit => 
      fit.id === selectedFit.id 
        ? { ...fit, name: fitName }
        : fit
    ));
    setSelectedFit({ ...selectedFit, name: fitName });
    
    // Animate button color change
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
  };

  // New Create Fit functions
  const openCreateFitModal = () => {
    setCreateFitModalVisible(true);
    setSelectedFitType('');
    setCustomFitType('');
    setSelectedFitStyle(null);
    setCustomFitStyle('');
    setSuggestedPieces([]);
    setAvoidPieces([]);
  };

  const closeCreateFitModal = () => {
    setCreateFitModalVisible(false);
    setSelectedFitType('');
    setCustomFitType('');
  };

  const handleFitTypeSelection = (type) => {
    setSelectedFitType(type);
  };

  const proceedToAiGeneration = () => {
    if (!selectedFitType && !customFitType.trim()) {
      Alert.alert('Please select a fit type or enter a custom description');
      return;
    }
    setCreateFitModalVisible(false);
    setAiGenerationModalVisible(true);
  };

  const generateOutfits = async () => {
    setIsGenerating(true);
    
    // Simulate AI generation with mock data
    // In a real app, this would call your AI service
    const mockOutfits = [
      {
        id: Date.now() + 1,
        name: `${selectedFitType === 'custom' ? customFitType : fitTypes.find(t => t.id === selectedFitType)?.name} #1`,
        items: [
          { type: 'top', emoji: '👔', color: '#2c3e50' },
          { type: 'bottom', emoji: '👖', color: '#34495e' },
          { type: 'shoes', emoji: '👞', color: '#8b4513' },
        ]
      },
      {
        id: Date.now() + 2,
        name: `${selectedFitType === 'custom' ? customFitType : fitTypes.find(t => t.id === selectedFitType)?.name} #2`,
        items: [
          { type: 'top', emoji: '🧥', color: '#e74c3c' },
          { type: 'top2', emoji: '👕', color: '#ecf0f1' },
          { type: 'bottom', emoji: '👖', color: '#2c3e50' },
          { type: 'shoes', emoji: '👟', color: '#000000' },
        ]
      },
      {
        id: Date.now() + 3,
        name: `${selectedFitType === 'custom' ? customFitType : fitTypes.find(t => t.id === selectedFitType)?.name} #3`,
        items: [
          { type: 'top', emoji: '🟫', color: '#8e44ad' },
          { type: 'bottom', emoji: '🩳', color: '#95a5a6' },
          { type: 'shoes', emoji: '👟', color: '#e67e22' },
        ]
      }
    ];

    // Simulate API delay
    setTimeout(() => {
      setGeneratedOutfits(mockOutfits);
      setCurrentOutfitIndex(0);
      setIsGenerating(false);
      setAiGenerationModalVisible(false);
      setOutfitPreviewModalVisible(true);
    }, 3000);
  };

  const closeAiGenerationModal = () => {
    setAiGenerationModalVisible(false);
    setSelectedFitStyle(null);
    setCustomFitStyle('');
    setSuggestedPieces([]);
    setAvoidPieces([]);
  };

  const closeOutfitPreviewModal = () => {
    setOutfitPreviewModalVisible(false);
    setGeneratedOutfits([]);
    setCurrentOutfitIndex(0);
    resetRandomizationHistory(); // Reset randomization when closing modal
  };

  const saveCurrentOutfit = () => {
    if (generatedOutfits.length > 0) {
      const outfitToSave = {
        ...generatedOutfits[currentOutfitIndex],
        id: `saved_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`, // More unique ID
        savedAt: new Date().toISOString(),
      };
      
      setFitsData(prev => {
        // Check if this exact outfit is already saved to avoid duplicates
        const existingIndex = prev.findIndex(fit => 
          fit.name === outfitToSave.name && 
          JSON.stringify(fit.items) === JSON.stringify(outfitToSave.items)
        );
        
        if (existingIndex >= 0) {
          // Update existing outfit instead of creating duplicate
          const newArray = [...prev];
          newArray[existingIndex] = outfitToSave;
          return newArray;
        } else {
          // Add new outfit
          return [...prev, outfitToSave];
        }
      });
      
      Alert.alert('Success', 'Outfit saved to your collection!');
      
      // Reset randomization history after saving
      resetRandomizationHistory();
    }
  };

  const randomizeCurrentOutfit = () => {
    if (generatedOutfits.length === 0) return;
    
    const currentOutfit = generatedOutfits[currentOutfitIndex];
    
    // Save current state to history before randomizing
    const newHistory = [...randomizationHistory];
    if (currentRandomIndex < newHistory.length - 1) {
      // If we're not at the end, remove everything after current position
      newHistory.splice(currentRandomIndex + 1);
    }
    
    // Add current outfit to history
    newHistory.push({
      ...currentOutfit,
      items: [...currentOutfit.items]
    });
    
    // Generate randomized version
    const colors = ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6', '#34495e', '#e67e22', '#1abc9c'];
    const emojis = ['👔', '🧥', '👕', '🟫', '👖', '🩳', '👞', '👟', '🥾', '🧦'];
    
    const randomizedItems = currentOutfit.items.map(item => ({
      ...item,
      color: colors[Math.floor(Math.random() * colors.length)],
      emoji: emojis[Math.floor(Math.random() * emojis.length)]
    }));

    const randomizedOutfit = {
      ...currentOutfit,
      items: randomizedItems
    };

    // Add randomized version to history
    newHistory.push(randomizedOutfit);
    
    setRandomizationHistory(newHistory);
    setCurrentRandomIndex(newHistory.length - 1);
    setShowRandomizeNavigation(true);

    // Update the current outfit in the generated outfits array
    setGeneratedOutfits(prev => 
      prev.map((outfit, index) => 
        index === currentOutfitIndex ? randomizedOutfit : outfit
      )
    );
  };

  const goBackInRandomization = () => {
    if (currentRandomIndex > 0) {
      const newIndex = currentRandomIndex - 1;
      setCurrentRandomIndex(newIndex);
      const previousOutfit = randomizationHistory[newIndex];
      
      setGeneratedOutfits(prev => 
        prev.map((outfit, index) => 
          index === currentOutfitIndex ? previousOutfit : outfit
        )
      );
    }
  };

  const goForwardInRandomization = () => {
    if (currentRandomIndex < randomizationHistory.length - 1) {
      const newIndex = currentRandomIndex + 1;
      setCurrentRandomIndex(newIndex);
      const nextOutfit = randomizationHistory[newIndex];
      
      setGeneratedOutfits(prev => 
        prev.map((outfit, index) => 
          index === currentOutfitIndex ? nextOutfit : outfit
        )
      );
    }
  };

  const toggleLayerOnOutfit = () => {
    if (generatedOutfits.length === 0) return;
    
    const currentOutfit = generatedOutfits[currentOutfitIndex];
    const hasLayer = currentOutfit.items.some(item => item.type === 'layer');
    
    let newItems;
    if (hasLayer) {
      // Remove layer
      newItems = currentOutfit.items.filter(item => item.type !== 'layer');
    } else {
      // Add layer
      const newLayer = {
        type: 'layer',
        emoji: '🧥',
        color: '#95a5a6'
      };
      newItems = [...currentOutfit.items, newLayer];
    }

    setGeneratedOutfits(prev => 
      prev.map((outfit, index) => 
        index === currentOutfitIndex 
          ? { ...outfit, items: newItems }
          : outfit
      )
    );
  };

  const resetRandomizationHistory = () => {
    setRandomizationHistory([]);
    setCurrentRandomIndex(-1);
    setShowRandomizeNavigation(false);
  };

  const FitCard = ({ fit }) => (
    <TouchableOpacity style={styles.fitCard} onPress={() => openFitModal(fit)}>
      <View style={styles.fitItemsContainer}>
        {fit.items.map((item, index) => (
          <View 
            key={index} 
            style={[
              styles.fitItem, 
              { backgroundColor: item.color },
              index === 0 && styles.firstItem,
              index === 1 && styles.secondItem,
              index === 2 && styles.thirdItem,
              index === 3 && styles.fourthItem,
            ]}
          >
            <Text style={styles.fitItemEmoji}>{item.emoji}</Text>
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.fitsGrid}>
          {fitsData.map((fit) => (
            <FitCard key={fit.id} fit={fit} />
          ))}
        </View>
      </ScrollView>

      {/* Floating Create Fit Button */}
      <TouchableOpacity style={styles.createFitButton} activeOpacity={0.8} onPress={openCreateFitModal}>
        <View style={styles.buttonGradient}>
          <Text style={styles.createFitText}>Create Fit</Text>
        </View>
      </TouchableOpacity>

      {/* Create Fit Type Selection Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={createFitModalVisible}
        onRequestClose={closeCreateFitModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.createFitModal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>What type of fit do you want?</Text>
              <TouchableOpacity onPress={closeCreateFitModal}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.fitTypesContainer} showsVerticalScrollIndicator={false}>
              {fitTypes.map((type) => (
                <TouchableOpacity
                  key={type.id}
                  style={[
                    styles.fitTypeCard,
                    selectedFitType === type.id && styles.selectedFitType
                  ]}
                  onPress={() => handleFitTypeSelection(type.id)}
                >
                  <Text style={[
                    styles.fitTypeName,
                    selectedFitType === type.id && styles.selectedFitTypeName
                  ]}>
                    {type.name}
                  </Text>
                  <Text style={styles.fitTypeHint}>{type.hint}</Text>
                </TouchableOpacity>
              ))}

              {selectedFitType === 'custom' && (
                <TextInput
                  style={styles.customFitInput}
                  placeholder="Describe your custom fit style..."
                  placeholderTextColor="#999"
                  value={customFitType}
                  onChangeText={setCustomFitType}
                  multiline
                />
              )}
            </ScrollView>

            <TouchableOpacity
              style={[
                styles.proceedButton,
                (!selectedFitType && !customFitType.trim()) && styles.disabledButton
              ]}
              onPress={proceedToAiGeneration}
              disabled={!selectedFitType && !customFitType.trim()}
            >
              <Text style={styles.proceedButtonText}>Continue</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* AI Generation Options Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={aiGenerationModalVisible}
        onRequestClose={closeAiGenerationModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.aiGenerationModal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>AI Fit Generation</Text>
              <TouchableOpacity onPress={closeAiGenerationModal}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>

                         <ScrollView style={styles.generationOptionsContainer} showsVerticalScrollIndicator={false}>
               <Text style={styles.sectionTitle}>Fit Style (Optional)</Text>
               <Text style={styles.sectionSubtitle}>How do you want the clothes to fit on your body?</Text>
               <View style={styles.fitStylesContainer}>
                 <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.fitStylesScrollView}>
                   {fitStyles.map((style) => (
                     <TouchableOpacity
                       key={style.id}
                       style={[
                         styles.fitStyleItem,
                         selectedFitStyle?.id === style.id && styles.selectedFitStyleItem
                       ]}
                       onPress={() => {
                         if (selectedFitStyle?.id === style.id) {
                           setSelectedFitStyle(null);
                           setCustomFitStyle('');
                         } else {
                           setSelectedFitStyle(style);
                           if (style.id !== 'custom') {
                             setCustomFitStyle('');
                           }
                         }
                       }}
                     >
                       <View style={styles.fitStyleIcon}>
                         <Text style={styles.fitStyleEmoji}>{style.emoji}</Text>
                       </View>
                       <Text style={styles.fitStyleName}>{style.name}</Text>
                       <Text style={styles.fitStyleDescription}>{style.description}</Text>
                     </TouchableOpacity>
                   ))}
                 </ScrollView>
               </View>

               {selectedFitStyle?.id === 'custom' && (
                 <View style={styles.customFitStyleContainer}>
                   <TextInput
                     style={styles.customFitStyleInput}
                     placeholder="Describe how you want the clothes to fit... (e.g., 'tight on top, loose on bottom', 'cropped and fitted')"
                     placeholderTextColor="#999"
                     value={customFitStyle}
                     onChangeText={setCustomFitStyle}
                     multiline
                   />
                 </View>
               )}

              <Text style={styles.sectionTitle}>Suggest Pieces (Optional)</Text>
              <View style={styles.pieceSelectionContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pieceScrollView}>
                  {wardrobePieces.map((item) => (
                    <TouchableOpacity
                      key={item.id}
                      style={[
                        styles.pieceItem,
                        suggestedPieces.find(p => p.id === item.id) && styles.selectedPieceItem
                      ]}
                      onPress={() => {
                        if (suggestedPieces.find(p => p.id === item.id)) {
                          setSuggestedPieces(suggestedPieces.filter(p => p.id !== item.id));
                        } else {
                          setSuggestedPieces([...suggestedPieces, item]);
                        }
                      }}
                    >
                      <View style={[styles.pieceItemIcon, { backgroundColor: item.color }]}>
                        <Text style={styles.pieceItemEmoji}>{item.emoji}</Text>
                      </View>
                      <Text style={styles.pieceItemName}>{item.name}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              <Text style={styles.sectionTitle}>Avoid Pieces (Optional)</Text>
              <View style={styles.pieceSelectionContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pieceScrollView}>
                  {wardrobePieces.map((item) => (
                    <TouchableOpacity
                      key={item.id}
                      style={[
                        styles.pieceItem,
                        avoidPieces.find(p => p.id === item.id) && styles.avoidedPieceItem
                      ]}
                      onPress={() => {
                        if (avoidPieces.find(p => p.id === item.id)) {
                          setAvoidPieces(avoidPieces.filter(p => p.id !== item.id));
                        } else {
                          setAvoidPieces([...avoidPieces, item]);
                        }
                      }}
                    >
                      <View style={[styles.pieceItemIcon, { backgroundColor: item.color }]}>
                        <Text style={styles.pieceItemEmoji}>{item.emoji}</Text>
                      </View>
                      <Text style={styles.pieceItemName}>{item.name}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </ScrollView>

            <TouchableOpacity
              style={[styles.generateButton, isGenerating && styles.disabledButton]}
              onPress={generateOutfits}
              disabled={isGenerating}
            >
              <Text style={styles.generateButtonText}>
                {isGenerating ? 'Generating...' : 'Generate 3 Outfits'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Outfit Preview Modal */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={outfitPreviewModalVisible}
        onRequestClose={closeOutfitPreviewModal}
      >
        <View style={styles.outfitPreviewModal}>
          <View style={styles.previewHeader}>
            <TouchableOpacity onPress={closeOutfitPreviewModal} style={styles.backButton}>
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>
            <Text style={styles.previewTitle}>AI Generated Fits</Text>
            <View style={styles.outfitCounter}>
              <Text style={styles.counterText}>
                {currentOutfitIndex + 1} / {generatedOutfits.length}
              </Text>
            </View>
          </View>

          <View style={styles.outfitContent}>
            {generatedOutfits.length > 0 && (
              <FlatList
                data={generatedOutfits}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                snapToInterval={screenWidth}
                decelerationRate="fast"
                onMomentumScrollEnd={(event) => {
                  const newIndex = Math.round(event.nativeEvent.contentOffset.x / screenWidth);
                  if (newIndex !== currentOutfitIndex) {
                    setCurrentOutfitIndex(newIndex);
                    resetRandomizationHistory(); // Reset randomization when switching outfits
                  }
                }}
                renderItem={({ item }) => (
                  <View style={styles.outfitSlide}>
                    <View style={styles.outfitDisplayNew}>
                      {item.items.map((piece, index) => (
                        <View 
                          key={index} 
                          style={[
                            styles.newFitItem, 
                            { backgroundColor: piece.color },
                            index === 0 && styles.newFirstItem,
                            index === 1 && styles.newSecondItem,
                            index === 2 && styles.newThirdItem,
                            index === 3 && styles.newFourthItem,
                          ]}
                        >
                          <Text style={styles.newFitItemEmoji}>{piece.emoji}</Text>
                        </View>
                      ))}
                    </View>
                    <Text style={styles.newOutfitName}>{item.name}</Text>
                  </View>
                )}
                keyExtractor={(item) => item.id.toString()}
              />
            )}
          </View>

          {showRandomizeNavigation && (
            <View style={styles.randomizeNavigationBar}>
              <TouchableOpacity 
                style={[
                  styles.navButton, 
                  currentRandomIndex <= 0 && styles.disabledNavButton
                ]} 
                onPress={goBackInRandomization}
                disabled={currentRandomIndex <= 0}
              >
                <Text style={styles.navButtonText}>← Previous</Text>
              </TouchableOpacity>
              
              <Text style={styles.randomizeCounter}>
                {currentRandomIndex + 1} / {randomizationHistory.length}
              </Text>
              
              <TouchableOpacity 
                style={[
                  styles.navButton,
                  currentRandomIndex >= randomizationHistory.length - 1 && styles.disabledNavButton
                ]} 
                onPress={goForwardInRandomization}
                disabled={currentRandomIndex >= randomizationHistory.length - 1}
              >
                <Text style={styles.navButtonText}>Next →</Text>
              </TouchableOpacity>
            </View>
          )}

          <View style={styles.bottomActions}>
            <View style={styles.leftActions}>
              <TouchableOpacity style={styles.shuffleButton} onPress={randomizeCurrentOutfit}>
                <Text style={styles.shuffleIcon}>🔀</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.centerActions}>
              <TouchableOpacity style={styles.layerButton} onPress={toggleLayerOnOutfit}>
                <Text style={styles.layerText}>Layer</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.rightActions}>
              <TouchableOpacity style={styles.newSaveButton} onPress={saveCurrentOutfit}>
                <Text style={styles.newSaveText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Existing Fit Detail Modal */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={modalVisible}
        onRequestClose={closeFitModal}
      >
        <View style={styles.fullscreenModal}>
          {/* Header with back arrow and delete button */}
          <View style={styles.fullscreenHeader}>
            <TouchableOpacity onPress={closeFitModal} style={styles.backButton}>
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleDeleteFit} style={styles.deleteButton}>
              <Text style={styles.deleteIcon}>🗑️</Text>
            </TouchableOpacity>
          </View>

          {/* Outfit Display - Much Larger */}
          {selectedFit && (
            <View style={styles.fullscreenOutfitDisplay}>
              <View style={styles.fullscreenOutfitContainer}>
                {selectedFit.items.map((item, index) => (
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
                    <Text style={styles.fullscreenFitItemEmoji}>{item.emoji}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Name Input */}
          <View style={styles.fullscreenNameContainer}>
            <TextInput
              style={styles.fullscreenNameInput}
              value={fitName}
              onChangeText={setFitName}
              onBlur={handleSaveName}
              placeholder="Outfit Name"
              placeholderTextColor="#999"
              textAlign="center"
            />
          </View>

          {/* Save Button */}
          <View style={styles.fullscreenButtonContainer}>
            <TouchableOpacity onPress={handleSaveName}>
              <Animated.View style={[
                styles.fullscreenSaveButton,
                {
                  backgroundColor: buttonColorAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['#1e3a8a', '#059669'], // Blue to Green
                  }),
                }
              ]}>
                <Text style={styles.fullscreenSaveButtonText}>Save</Text>
              </Animated.View>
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
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  fitsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingTop: 20,
    paddingBottom: 120, // Extra padding for floating button
  },
  fitCard: {
    width: '48%',
    aspectRatio: 0.75, // Made taller for real clothing pieces
    backgroundColor: 'white',
    borderRadius: 20,
    marginBottom: 20, // Increased spacing
    padding: 20, // Increased padding
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  fitItemsContainer: {
    flex: 1,
    position: 'relative',
  },
  fitItem: {
    position: 'absolute',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  firstItem: {
    width: '100%',
    height: '35%',
    top: 0,
    left: 0,
  },
  secondItem: {
    width: '100%',
    height: '35%',
    top: '40%',
    left: 0,
  },
  thirdItem: {
    width: '100%',
    height: '20%',
    bottom: 0,
    left: 0,
  },
  fourthItem: {
    width: '45%',
    height: '20%',
    bottom: 0,
    right: 0,
  },
  fitItemEmoji: {
    fontSize: 24,
  },
  createFitButton: {
    position: 'absolute',
    bottom: 30,
    left: '50%',
    marginLeft: -75, // Half of width to center
    width: 150, // Increased width
    height: 60, // Increased height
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
    position: 'relative',
    overflow: 'hidden',
  },
  createFitText: {
    color: 'white',
    fontSize: 18, // Increased font size
    fontWeight: '700',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  // Fullscreen Modal Styles
  fullscreenModal: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  fullscreenHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60, // Account for status bar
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
  fullscreenOutfitDisplay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 40,
  },
  fullscreenOutfitContainer: {
    width: '100%',
    maxWidth: 350,
    height: '70%',
    position: 'relative',
    backgroundColor: 'white',
    borderRadius: 25,
    padding: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  fullscreenFitItem: {
    position: 'absolute',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  fullscreenFirstItem: {
    width: '100%',
    height: '35%',
    top: 30,
    left: 30,
    right: 30,
  },
  fullscreenSecondItem: {
    width: '100%',
    height: '35%',
    top: '42%',
    left: 30,
    right: 30,
  },
  fullscreenThirdItem: {
    width: '100%',
    height: '22%',
    bottom: 30,
    left: 30,
    right: 30,
  },
  fullscreenFourthItem: {
    width: '45%',
    height: '22%',
    bottom: 30,
    right: 30,
  },
  fullscreenFitItemEmoji: {
    fontSize: 60,
  },
  fullscreenNameContainer: {
    paddingHorizontal: 30,
    paddingVertical: 20,
  },
  fullscreenNameInput: {
    borderWidth: 2,
    borderColor: '#e1e5e9',
    borderRadius: 15,
    padding: 20,
    fontSize: 22,
    fontWeight: '600',
    backgroundColor: 'white',
    textAlign: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  fullscreenButtonContainer: {
    paddingHorizontal: 30,
    paddingBottom: 40,
  },
  fullscreenSaveButton: {
    backgroundColor: '#1e3a8a',
    borderRadius: 25,
    paddingVertical: 18,
    alignItems: 'center',
    shadowColor: '#1e3a8a',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  fullscreenSaveButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: '700',
  },
  // New Create Fit Modal Styles
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  createFitModal: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    fontSize: 24,
    color: '#666',
  },
  fitTypesContainer: {
    marginBottom: 20,
  },
  fitTypeCard: {
    backgroundColor: '#f0f0f0',
    borderRadius: 15,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#eee',
  },
  selectedFitType: {
    backgroundColor: '#e0e0e0',
    borderColor: '#ccc',
  },
  fitTypeName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  selectedFitTypeName: {
    color: '#1e3a8a',
  },
  fitTypeHint: {
    fontSize: 14,
    color: '#666',
  },
  customFitInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 10,
    fontSize: 16,
    color: '#333',
    minHeight: 80,
    textAlignVertical: 'top',
    marginBottom: 15,
  },
  proceedButton: {
    backgroundColor: '#1e3a8a',
    borderRadius: 15,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  proceedButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
  disabledButton: {
    backgroundColor: '#ccc',
    opacity: 0.7,
  },
  // AI Generation Options Modal Styles
  aiGenerationModal: {
    width: '90%',
    maxHeight: '90%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 10,
  },
  generationOptionsContainer: {
    marginBottom: 20,
    maxHeight: 500,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    marginTop: 15,
  },
  additionalPromptInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 10,
    fontSize: 16,
    color: '#333',
    minHeight: 80,
    textAlignVertical: 'top',
    marginBottom: 15,
  },
  suggestPiecesInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 10,
    fontSize: 16,
    color: '#333',
    minHeight: 80,
    textAlignVertical: 'top',
    marginBottom: 15,
  },
  avoidPiecesInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 10,
    fontSize: 16,
    color: '#333',
    minHeight: 80,
    textAlignVertical: 'top',
    marginBottom: 15,
  },
  generateButton: {
    backgroundColor: '#1e3a8a',
    borderRadius: 15,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  generateButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
  // Outfit Preview Modal Styles
  outfitPreviewModal: {
    flex: 1,
    backgroundColor: 'white',
  },
  previewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  previewTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    textAlign: 'center',
  },
  outfitCounter: {
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  counterText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
  },
  outfitContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  outfitSlide: {
    width: screenWidth,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  outfitDisplayNew: {
    width: '100%',
    maxWidth: 300,
    aspectRatio: 0.75,
    position: 'relative',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  newFitItem: {
    position: 'absolute',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  newFirstItem: {
    width: '100%',
    height: '35%',
    top: 20,
    left: 20,
    right: 20,
  },
  newSecondItem: {
    width: '100%',
    height: '35%',
    top: '42%',
    left: 20,
    right: 20,
  },
  newThirdItem: {
    width: '100%',
    height: '20%',
    bottom: 20,
    left: 20,
    right: 20,
  },
  newFourthItem: {
    width: '45%',
    height: '20%',
    bottom: 20,
    right: 20,
  },
  newFitItemEmoji: {
    fontSize: 40,
  },
  newOutfitName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginTop: 20,
    textAlign: 'center',
  },
  bottomActions: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 40,
    paddingBottom: 50,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    minHeight: 130,
  },
  shuffleButton: {
    width: 55,
    height: 55,
    borderRadius: 27,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  shuffleIcon: {
    fontSize: 24,
  },
  layerButton: {
    backgroundColor: '#f8f9fa',
    borderRadius: 25,
    paddingVertical: 18,
    paddingHorizontal: 35,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  layerText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  newSaveButton: {
    backgroundColor: '#1e3a8a',
    borderRadius: 25,
    paddingVertical: 18,
    paddingHorizontal: 35,
    shadowColor: '#1e3a8a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  newSaveText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
           // Fit styles section
    sectionSubtitle: {
      fontSize: 14,
      color: '#666',
      marginBottom: 15,
      fontStyle: 'italic',
    },
    fitStylesContainer: {
      height: 120,
      marginBottom: 15,
    },
    fitStylesScrollView: {
      flex: 1,
    },
    fitStyleItem: {
      width: 100,
      alignItems: 'center',
      marginRight: 15,
      padding: 12,
      borderRadius: 15,
      backgroundColor: '#f8f9fa',
      borderWidth: 2,
      borderColor: 'transparent',
    },
    selectedFitStyleItem: {
      backgroundColor: '#e3f2fd',
      borderColor: '#1e3a8a',
    },
    fitStyleIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 8,
      backgroundColor: 'white',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    fitStyleEmoji: {
      fontSize: 20,
    },
    fitStyleName: {
      fontSize: 12,
      fontWeight: '600',
      color: '#333',
      textAlign: 'center',
      marginBottom: 4,
    },
    fitStyleDescription: {
      fontSize: 10,
      color: '#666',
      textAlign: 'center',
      lineHeight: 12,
    },
    customFitStyleContainer: {
      marginTop: 10,
      marginBottom: 15,
    },
    customFitStyleInput: {
      borderWidth: 2,
      borderColor: '#e9ecef',
      borderRadius: 15,
      padding: 12,
      fontSize: 14,
      color: '#333',
      minHeight: 60,
      textAlignVertical: 'top',
      backgroundColor: '#f8f9fa',
    },
    // Piece selection styles
    pieceSelectionContainer: {
      height: 120,
      marginBottom: 15,
    },
   pieceScrollView: {
     flex: 1,
   },
   pieceItem: {
     width: 80,
     alignItems: 'center',
     marginRight: 15,
     padding: 8,
     borderRadius: 12,
     backgroundColor: '#f8f9fa',
   },
   selectedPieceItem: {
     backgroundColor: '#e3f2fd',
     borderWidth: 2,
     borderColor: '#1e3a8a',
   },
   avoidedPieceItem: {
     backgroundColor: '#ffebee',
     borderWidth: 2,
     borderColor: '#e74c3c',
   },
   pieceItemIcon: {
     width: 40,
     height: 40,
     borderRadius: 20,
     justifyContent: 'center',
     alignItems: 'center',
     marginBottom: 5,
     borderWidth: 1,
     borderColor: '#e9ecef',
   },
   pieceItemEmoji: {
     fontSize: 20,
   },
   pieceItemName: {
     fontSize: 12,
     fontWeight: '500',
     color: '#333',
     textAlign: 'center',
   },
       
   navButton: {
     backgroundColor: '#f8f9fa',
     borderRadius: 20,
     paddingVertical: 8,
     paddingHorizontal: 16,
     justifyContent: 'center',
     alignItems: 'center',
     shadowColor: '#000',
     shadowOffset: { width: 0, height: 2 },
     shadowOpacity: 0.1,
     shadowRadius: 4,
     elevation: 3,
   },
   navButtonText: {
     fontSize: 14,
     color: '#333',
     fontWeight: '600',
   },
   disabledNavButton: {
     backgroundColor: '#ccc',
     opacity: 0.7,
   },
   shuffleButton: {
     width: 55,
     height: 55,
     borderRadius: 27,
     backgroundColor: '#f8f9fa',
     justifyContent: 'center',
     alignItems: 'center',
     shadowColor: '#000',
     shadowOffset: { width: 0, height: 2 },
     shadowOpacity: 0.1,
     shadowRadius: 4,
     elevation: 3,
   },
   shuffleIcon: {
     fontSize: 24,
   },
   layerButton: {
     backgroundColor: '#f8f9fa',
     borderRadius: 25,
     paddingVertical: 18,
     paddingHorizontal: 35,
     shadowColor: '#000',
     shadowOffset: { width: 0, height: 2 },
     shadowOpacity: 0.1,
     shadowRadius: 4,
     elevation: 3,
   },
   layerText: {
     fontSize: 16,
     fontWeight: '600',
     color: '#333',
   },
   newSaveButton: {
     backgroundColor: '#1e3a8a',
     borderRadius: 25,
     paddingVertical: 18,
     paddingHorizontal: 35,
     shadowColor: '#1e3a8a',
     shadowOffset: { width: 0, height: 4 },
     shadowOpacity: 0.3,
     shadowRadius: 6,
     elevation: 5,
   },
   newSaveText: {
     color: 'white',
     fontSize: 16,
     fontWeight: '700',
   },
   leftActions: {
     flexDirection: 'row',
     alignItems: 'center',
   },
   centerActions: {
     flexDirection: 'row',
     alignItems: 'center',
   },
   rightActions: {
     flexDirection: 'row',
     alignItems: 'center',
   },
   randomizeNavigationBar: {
     flexDirection: 'row',
     justifyContent: 'space-around',
     alignItems: 'center',
     width: '100%',
     paddingHorizontal: 20,
     paddingVertical: 10,
     backgroundColor: 'white',
     borderTopWidth: 1,
     borderTopColor: '#f0f0f0',
     position: 'absolute',
     bottom: 130, // Adjust based on bottomActions height
     left: 0,
     right: 0,
     zIndex: 1,
   },
   randomizeCounter: {
     fontSize: 14,
     fontWeight: '600',
     color: '#666',
   },
});

export default FitsScreen; 