import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const PieceDetailsModal = ({ visible, piece, onClose }) => {
  if (!piece) return null;

  const LayerButton = ({ type, isSelected, onPress }) => (
    <TouchableOpacity
      style={[
        styles.layerButton,
        isSelected && styles.layerButtonSelected
      ]}
      onPress={onPress}
    >
      <Text style={[
        styles.layerButtonText,
        isSelected && styles.layerButtonTextSelected
      ]}>
        {type}
      </Text>
    </TouchableOpacity>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.modalContainer}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.closeButton}
            onPress={onClose}
          >
            <Text style={styles.closeIcon}>✕</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{piece.name}</Text>
          <TouchableOpacity style={styles.moreButton}>
            <Text style={styles.moreIcon}>⋯</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          {/* Piece Image */}
          <View style={styles.imageContainer}>
            <View style={[styles.pieceImagePlaceholder, { backgroundColor: piece.color }]}>
              <Text style={styles.pieceEmoji}>{piece.label}</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtonsContainer}>
            <TouchableOpacity style={styles.resellButton}>
              <Text style={styles.resellButtonText}>Resell to Poshmark</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.createFitButton}>
              <Text style={styles.createFitButtonText}>Create a Fit</Text>
            </TouchableOpacity>
          </View>

          {/* Details Section */}
          <View style={styles.detailsContainer}>
            {/* Fitted Market Value */}
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Fitted Market Value</Text>
              <Text style={styles.detailValue}>{piece.fittedMarketValue}</Text>
            </View>

            {/* Original Price */}
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Original Price</Text>
              <Text style={styles.detailValue}>{piece.originalPrice}</Text>
            </View>

            {/* Type */}
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Type</Text>
              <Text style={styles.detailValue}>{piece.type}</Text>
            </View>

            {/* Category */}
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Category</Text>
              <Text style={styles.detailValue}>{piece.category}</Text>
            </View>

            {/* Layer Type */}
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Layer Type</Text>
              <View style={styles.layerButtonsContainer}>
                <LayerButton 
                  type="OUTER" 
                  isSelected={piece.layerType === 'OUTER'}
                />
                <LayerButton 
                  type="INNER" 
                  isSelected={piece.layerType === 'INNER'}
                />
              </View>
            </View>

            {/* Brand */}
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Brand</Text>
              <Text style={styles.detailValue}>{piece.brand}</Text>
            </View>

            {/* Size */}
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Size</Text>
              <Text style={styles.detailValue}>{piece.size}</Text>
            </View>

            {/* Style */}
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Style</Text>
              <Text style={styles.detailValue}>{piece.style}</Text>
            </View>

            {/* Material */}
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Material</Text>
              <Text style={styles.detailValue}>{piece.material}</Text>
            </View>

            {/* Color */}
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Color</Text>
              <Text style={styles.detailValue}>{piece.colorName}</Text>
            </View>

            {/* Condition */}
            <View style={[styles.detailRow, styles.lastDetailRow]}>
              <Text style={styles.detailLabel}>Condition</Text>
              <Text style={styles.detailValue}>{piece.condition}</Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#f5f5f5',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  closeButton: {
    padding: 5,
  },
  closeIcon: {
    fontSize: 20,
    color: '#333',
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    textAlign: 'center',
  },
  moreButton: {
    padding: 5,
  },
  moreIcon: {
    fontSize: 20,
    color: '#333',
    fontWeight: 'bold',
  },
  scrollContainer: {
    flex: 1,
  },
  imageContainer: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: 'white',
    marginBottom: 1,
  },
  pieceImagePlaceholder: {
    width: screenWidth * 0.7,
    height: screenWidth * 0.7,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  pieceEmoji: {
    fontSize: 80,
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 15,
    backgroundColor: 'white',
    marginBottom: 1,
  },
  resellButton: {
    flex: 1,
    backgroundColor: '#9c27b0',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#9c27b0',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  resellButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  createFitButton: {
    flex: 1,
    backgroundColor: '#2196f3',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#2196f3',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  createFitButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  detailsContainer: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  lastDetailRow: {
    borderBottomWidth: 0,
    paddingBottom: 30,
  },
  detailLabel: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600',
    textAlign: 'right',
  },
  layerButtonsContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  layerButton: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  layerButtonSelected: {
    backgroundColor: '#333',
  },
  layerButtonText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  layerButtonTextSelected: {
    color: 'white',
  },
});

export default PieceDetailsModal; 