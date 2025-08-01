import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
  Animated,
  Image,
  RefreshControl,
  ActivityIndicator,
  Modal,
  TextInput,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const DiscoveryScreen = ({ onNavigateToHome, onNavigateToProfile }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [posts, setPosts] = useState(getDummyPosts());
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [followingUsers, setFollowingUsers] = useState(new Set(['fashionista', 'vintage_lover']));
  const [postInteractions, setPostInteractions] = useState({});
  
  // Create Post Modal State
  const [createPostVisible, setCreatePostVisible] = useState(false);
  const [postType, setPostType] = useState('text');
  const [postCaption, setPostCaption] = useState('');
  const [postPrice, setPostPrice] = useState('');
  
  // Social Features State
  const [searchVisible, setSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [profileVisible, setProfileVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [commentsVisible, setCommentsVisible] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [comments, setComments] = useState({});
  const [newComment, setNewComment] = useState('');
  const [offerVisible, setOfferVisible] = useState(false);
  const [offerAmount, setOfferAmount] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [myProfileVisible, setMyProfileVisible] = useState(false);
  
  const pillPosition = useRef(new Animated.Value(0)).current;
  
  const filters = ['All', 'Fits', 'Pieces', 'For Sale'];
  
  const getFilterIndex = (filter) => {
    return filters.indexOf(filter);
  };
  
  const handleFilterChange = (newFilter) => {
    if (newFilter !== activeFilter) {
      Animated.timing(pillPosition, {
        toValue: getFilterIndex(newFilter),
        duration: 250,
        useNativeDriver: true,
      }).start();
      setActiveFilter(newFilter);
    }
  };
  
  const toggleFollow = (username) => {
    setFollowingUsers(prev => {
      const newSet = new Set(prev);
      if (newSet.has(username)) {
        newSet.delete(username);
      } else {
        newSet.add(username);
      }
      return newSet;
    });
  };
  
  const toggleInteraction = (postId, type) => {
    setPostInteractions(prev => ({
      ...prev,
      [postId]: {
        ...prev[postId],
        [type]: !prev[postId]?.[type]
      }
    }));
  };
  
  const getInteractionCount = (post, type) => {
    const baseCount = post[`${type}Count`] || 0;
    const isInteracted = postInteractions[post.id]?.[type];
    return baseCount + (isInteracted ? 1 : 0);
  };
  
  const isInteracted = (postId, type) => {
    return postInteractions[postId]?.[type] || false;
  };
  
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setPosts(getDummyPosts());
      setRefreshing(false);
    }, 1000);
  }, []);
  
  const loadMorePosts = useCallback(() => {
    if (loadingMore) return;
    
    setLoadingMore(true);
    setTimeout(() => {
      const morePosts = getDummyPosts().map(post => ({
        ...post,
        id: post.id + '_' + Date.now() + Math.random(),
      }));
      setPosts(prev => [...prev, ...morePosts]);
      setLoadingMore(false);
    }, 1000);
  }, [loadingMore]);
  
  const handleCreatePost = () => {
    setCreatePostVisible(true);
  };

  const closeCreatePostModal = () => {
    setCreatePostVisible(false);
    setPostType('text');
    setPostCaption('');
    setPostPrice('');
  };

  const handleSubmitPost = () => {
    if (!postCaption.trim()) {
      Alert.alert('Error', 'Please enter a caption for your post');
      return;
    }

    if (postType === 'piece' && !postPrice.trim()) {
      Alert.alert('Error', 'Please enter a price for your piece');
      return;
    }

    // Create new post object
    const newPost = {
      id: `new_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      username: 'you', // Current user
      timeAgo: 'now',
      caption: postCaption,
      type: postType,
      likeCount: 0,
      commentCount: 0,
      repostCount: 0,
      saveCount: 0,
    };

    // Add specific media based on post type
    if (postType === 'outfit') {
      newPost.media = [
        { emoji: '🧥', color: '#2d5016' },
        { emoji: '👕', color: '#f5f5dc' },
        { emoji: '👖', color: '#4169e1' },
        { emoji: '👞', color: '#654321' },
      ];
    } else if (postType === 'piece') {
      newPost.media = {
        emoji: '👕',
        color: '#f5f5dc',
        price: parseInt(postPrice),
      };
    } else if (postType === 'selfie') {
      // Selfie doesn't need additional media data
    }

    // Add to posts at the beginning
    setPosts(prev => [newPost, ...prev]);
    
    Alert.alert('Success', 'Your post has been published!');
    closeCreatePostModal();
  };

  // Social Features Functions
  const handleSearch = () => {
    setSearchVisible(true);
  };

  const performSearch = () => {
    // In a real app, this would call your search API
    console.log('Searching for:', searchQuery);
    Alert.alert('Search', `Searching for "${searchQuery}"`);
    setSearchVisible(false);
    setSearchQuery('');
  };

  const openUserProfile = (username) => {
    setSelectedUser(username);
    setProfileVisible(true);
  };

  const closeUserProfile = () => {
    setProfileVisible(false);
    setSelectedUser(null);
  };

  const openComments = (post) => {
    setSelectedPost(post);
    setCommentsVisible(true);
  };

  const closeComments = () => {
    setCommentsVisible(false);
    setSelectedPost(null);
    setNewComment('');
  };

  const addComment = () => {
    if (!newComment.trim()) return;
    
    const comment = {
      id: Date.now(),
      username: 'you',
      text: newComment.trim(),
      timeAgo: 'now'
    };

    setComments(prev => ({
      ...prev,
      [selectedPost.id]: [...(prev[selectedPost.id] || []), comment]
    }));

    setNewComment('');
  };

  const handleBuyNow = (item, post) => {
    Alert.alert(
      'Buy Now',
      `Purchase ${item.name || 'this item'} for $${item.price}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Buy Now', 
          onPress: () => {
            Alert.alert('Success', 'Purchase initiated! You will be connected with the seller.');
            // In real app: initiate secure transaction
          }
        }
      ]
    );
  };

  const handleMakeOffer = (item, post) => {
    setSelectedItem({ item, post });
    setOfferVisible(true);
  };

  const submitOffer = () => {
    if (!offerAmount.trim()) {
      Alert.alert('Error', 'Please enter an offer amount');
      return;
    }

    Alert.alert(
      'Offer Submitted',
      `Your offer of $${offerAmount} has been sent to ${selectedItem.post.username}!`,
      [{ text: 'OK', onPress: () => {
        setOfferVisible(false);
        setOfferAmount('');
        setSelectedItem(null);
      }}]
    );
  };

  const openDirectMessage = (username) => {
    Alert.alert('Direct Message', `Opening chat with ${username}...`);
    // In real app: navigate to messaging screen
  };

  const openMyProfile = () => {
    setMyProfileVisible(true);
  };

  const closeMyProfile = () => {
    setMyProfileVisible(false);
  };
  
  const MediaContent = ({ post }) => {
    if (post.type === 'outfit') {
      return (
        <View style={styles.outfitGrid}>
          {post.media.map((item, index) => (
            <View key={index} style={styles.outfitGridItem}>
              <View style={[styles.outfitPiece, { backgroundColor: item.color }]}>
                <Text style={styles.outfitPieceEmoji}>{item.emoji}</Text>
              </View>
            </View>
          ))}
        </View>
      );
    } else if (post.type === 'piece') {
      return (
        <View style={styles.pieceContainer}>
          <View style={[styles.pieceImage, { backgroundColor: post.media.color }]}>
            <Text style={styles.pieceEmoji}>{post.media.emoji}</Text>
            {post.media.price && (
              <View style={styles.priceBadge}>
                <Text style={styles.priceText}>${post.media.price}</Text>
              </View>
            )}
          </View>
          {post.media.price && (
            <View style={styles.marketplaceActions}>
              <TouchableOpacity 
                style={styles.buyButton}
                onPress={() => handleBuyNow(post.media, post)}
              >
                <Text style={styles.buyButtonText}>Buy Now</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.offerButton}
                onPress={() => handleMakeOffer(post.media, post)}
              >
                <Text style={styles.offerButtonText}>Make Offer</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.messageButton}
                onPress={() => openDirectMessage(post.username)}
              >
                <Text style={styles.messageButtonText}>💬</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      );
    } else if (post.type === 'selfie') {
      return (
        <View style={styles.selfieContainer}>
          <View style={styles.selfieImage}>
            <Text style={styles.selfieEmoji}>🤳</Text>
            <Text style={styles.selfieLabel}>Fit Pic</Text>
          </View>
        </View>
      );
    }
    return null;
  };
  
  const PostCard = ({ post }) => (
    <View style={styles.postCard}>
      {/* Header */}
      <View style={styles.postHeader}>
        <TouchableOpacity 
          style={styles.userInfo}
          onPress={() => openUserProfile(post.username)}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{post.username.charAt(0).toUpperCase()}</Text>
          </View>
          <View style={styles.userDetails}>
            <Text style={styles.username}>{post.username}</Text>
            <Text style={styles.timeAgo}>{post.timeAgo}</Text>
          </View>
        </TouchableOpacity>
        {!followingUsers.has(post.username) && post.username !== 'you' && (
          <TouchableOpacity 
            style={styles.followButton}
            onPress={() => toggleFollow(post.username)}
          >
            <Text style={styles.followButtonText}>Follow</Text>
          </TouchableOpacity>
        )}
      </View>
      
      {/* Caption */}
      <Text style={styles.caption} numberOfLines={3} ellipsizeMode="tail">
        {post.caption}
      </Text>
      
      {/* Media */}
      <MediaContent post={post} />
      
      {/* Actions */}
      <View style={styles.postActions}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => toggleInteraction(post.id, 'like')}
        >
          <Text style={[styles.actionIcon, isInteracted(post.id, 'like') && styles.likedIcon]}>♥</Text>
          <Text style={styles.actionCount}>{getInteractionCount(post, 'like')}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => openComments(post)}
        >
          <Text style={styles.actionIcon}>💬</Text>
          <Text style={styles.actionCount}>{getInteractionCount(post, 'comment') + (comments[post.id]?.length || 0)}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => toggleInteraction(post.id, 'repost')}
        >
          <Text style={[styles.actionIcon, isInteracted(post.id, 'repost') && styles.repostedIcon]}>🔄</Text>
          <Text style={styles.actionCount}>{getInteractionCount(post, 'repost')}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => toggleInteraction(post.id, 'save')}
        >
          <Text style={[styles.actionIcon, isInteracted(post.id, 'save') && styles.savedIcon]}>🔖</Text>
          <Text style={styles.actionCount}>{getInteractionCount(post, 'save')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
  
  const renderFooter = () => {
    if (!loadingMore) return null;
    return (
      <View style={styles.loadingFooter}>
        <ActivityIndicator size="small" color="#1e3a8a" />
      </View>
    );
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Discover</Text>
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Text style={styles.searchIcon}>⌕</Text>
        </TouchableOpacity>
      </View>
      
      {/* Filter Tabs */}
      <View style={styles.filtersContainer}>
        <View style={styles.filtersWrapper}>
          <Animated.View 
            style={[
              styles.filterPill,
              {
                transform: [{
                  translateX: pillPosition.interpolate({
                    inputRange: [0, 1, 2, 3],
                    outputRange: [4, 79, 154, 229],
                  })
                }]
              }
            ]} 
          />
          {filters.map((filter, index) => (
            <TouchableOpacity
              key={filter}
              style={styles.filterTab}
              onPress={() => handleFilterChange(filter)}
            >
              <Text style={[
                styles.filterText,
                activeFilter === filter && styles.activeFilterText
              ]}>
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      
      {/* Feed */}
      <FlatList
        data={posts}
        renderItem={({ item }) => <PostCard post={item} />}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        onEndReached={loadMorePosts}
        onEndReachedThreshold={0.1}
        ListFooterComponent={renderFooter}
        contentContainerStyle={styles.feedContainer}
      />
      
      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity style={styles.bottomNavItem} onPress={() => {}}>
          <Text style={[styles.iconText, styles.activeIcon]}>⌕</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.bottomNavItem} onPress={onNavigateToHome}>
          <Text style={styles.iconText}>◈</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.bottomNavItem} onPress={openMyProfile}>
          <Text style={styles.iconText}>⚙</Text>
        </TouchableOpacity>
      </View>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab} onPress={handleCreatePost}>
        <Text style={styles.fabIcon}>＋</Text>
      </TouchableOpacity>

      {/* Create Post Modal */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={createPostVisible}
        onRequestClose={closeCreatePostModal}
      >
        <SafeAreaView style={styles.createPostModal}>
          <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
          {/* Header */}
          <View style={styles.createPostHeader}>
            <TouchableOpacity onPress={closeCreatePostModal}>
              <Text style={styles.cancelButton}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.createPostTitle}>New Post</Text>
            <TouchableOpacity onPress={handleSubmitPost} style={styles.publishButton}>
              <Text style={styles.publishButtonText}>Publish</Text>
            </TouchableOpacity>
          </View>

          <ScrollView 
            style={styles.createPostContent}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.createPostContentContainer}
          >
            {/* Post Type Selection */}
            <View style={styles.postTypeSection}>
              <Text style={styles.sectionTitle}>Post Type</Text>
              <View style={styles.postTypeButtons}>
                <TouchableOpacity
                  style={[styles.postTypeButton, postType === 'text' && styles.activePostType]}
                  onPress={() => setPostType('text')}
                >
                  <Text style={styles.postTypeIcon}>📝</Text>
                  <Text style={styles.postTypeText}>Text</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[styles.postTypeButton, postType === 'outfit' && styles.activePostType]}
                  onPress={() => setPostType('outfit')}
                >
                  <Text style={styles.postTypeIcon}>👔</Text>
                  <Text style={styles.postTypeText}>Outfit</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[styles.postTypeButton, postType === 'piece' && styles.activePostType]}
                  onPress={() => setPostType('piece')}
                >
                  <Text style={styles.postTypeIcon}>🏷️</Text>
                  <Text style={styles.postTypeText}>For Sale</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[styles.postTypeButton, postType === 'selfie' && styles.activePostType]}
                  onPress={() => setPostType('selfie')}
                >
                  <Text style={styles.postTypeIcon}>🤳</Text>
                  <Text style={styles.postTypeText}>Fit Pic</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Caption Input */}
            <View style={styles.captionSection}>
              <Text style={styles.sectionTitle}>Caption</Text>
              <TextInput
                style={styles.captionInput}
                placeholder="What's on your mind?"
                placeholderTextColor="#999"
                value={postCaption}
                onChangeText={setPostCaption}
                multiline
                textAlignVertical="top"
              />
            </View>

            {/* Price Input for Pieces */}
            {postType === 'piece' && (
              <View style={styles.priceSection}>
                <Text style={styles.sectionTitle}>Price</Text>
                <TextInput
                  style={styles.priceInput}
                  placeholder="Enter price (USD)"
                  placeholderTextColor="#999"
                  value={postPrice}
                  onChangeText={setPostPrice}
                  keyboardType="numeric"
                />
              </View>
            )}

            {/* Preview Section */}
            <View style={styles.previewSection}>
              <Text style={styles.sectionTitle}>Preview</Text>
              <View style={styles.previewCard}>
                <View style={styles.previewHeader}>
                  <View style={styles.previewAvatar}>
                    <Text style={styles.previewAvatarText}>Y</Text>
                  </View>
                  <View>
                    <Text style={styles.previewUsername}>you</Text>
                    <Text style={styles.previewTimeAgo}>now</Text>
                  </View>
                </View>
                {postCaption ? (
                  <Text style={styles.previewCaption}>{postCaption}</Text>
                ) : (
                  <Text style={styles.previewPlaceholder}>Your caption will appear here...</Text>
                )}
                
                {/* Preview Media */}
                {postType === 'outfit' && (
                  <View style={styles.previewOutfitGrid}>
                    <View style={[styles.previewOutfitPiece, { backgroundColor: '#2d5016' }]}>
                      <Text style={styles.previewOutfitEmoji}>🧥</Text>
                    </View>
                    <View style={[styles.previewOutfitPiece, { backgroundColor: '#f5f5dc' }]}>
                      <Text style={styles.previewOutfitEmoji}>👕</Text>
                    </View>
                    <View style={[styles.previewOutfitPiece, { backgroundColor: '#4169e1' }]}>
                      <Text style={styles.previewOutfitEmoji}>👖</Text>
                    </View>
                    <View style={[styles.previewOutfitPiece, { backgroundColor: '#654321' }]}>
                      <Text style={styles.previewOutfitEmoji}>👞</Text>
                    </View>
                  </View>
                )}
                
                {postType === 'piece' && (
                  <View style={styles.previewPieceContainer}>
                    <View style={[styles.previewPiece, { backgroundColor: '#f5f5dc' }]}>
                      <Text style={styles.previewPieceEmoji}>👕</Text>
                      {postPrice && (
                        <View style={styles.previewPriceBadge}>
                          <Text style={styles.previewPriceText}>${postPrice}</Text>
                        </View>
                      )}
                    </View>
                  </View>
                )}

                {postType === 'selfie' && (
                  <View style={styles.previewSelfieContainer}>
                    <View style={styles.previewSelfie}>
                      <Text style={styles.previewSelfieEmoji}>🤳</Text>
                      <Text style={styles.previewSelfieLabel}>Fit Pic</Text>
                    </View>
                  </View>
                )}
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>

      {/* Search Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={searchVisible}
        onRequestClose={() => setSearchVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.searchModal}>
            <View style={styles.searchHeader}>
              <Text style={styles.searchTitle}>Search</Text>
              <TouchableOpacity onPress={() => setSearchVisible(false)}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.searchInputContainer}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search users, clothes, styles..."
                placeholderTextColor="#999"
                value={searchQuery}
                onChangeText={setSearchQuery}
                autoFocus
              />
              <TouchableOpacity style={styles.searchSubmitButton} onPress={performSearch}>
                <Text style={styles.searchSubmitText}>Search</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.searchHint}>Try searching for: "vintage jacket", "@username", "streetwear"</Text>
          </View>
        </View>
      </Modal>

      {/* User Profile Modal */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={profileVisible}
        onRequestClose={closeUserProfile}
      >
        <SafeAreaView style={styles.profileModal}>
          <View style={styles.profileHeader}>
            <TouchableOpacity onPress={closeUserProfile}>
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>
            <Text style={styles.profileTitle}>@{selectedUser}</Text>
            <TouchableOpacity onPress={() => openDirectMessage(selectedUser)}>
              <Text style={styles.messageIcon}>💬</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.profileContent}>
            <View style={styles.profileInfo}>
              <View style={styles.profileAvatar}>
                <Text style={styles.profileAvatarText}>
                  {selectedUser?.charAt(0).toUpperCase()}
                </Text>
              </View>
              <Text style={styles.profileUsername}>@{selectedUser}</Text>
              <Text style={styles.profileBio}>Fashion enthusiast • Vintage collector</Text>
              
              <View style={styles.profileStats}>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>156</Text>
                  <Text style={styles.statLabel}>Posts</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>23</Text>
                  <Text style={styles.statLabel}>For Sale</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>1.2k</Text>
                  <Text style={styles.statLabel}>Followers</Text>
                </View>
              </View>
            </View>
            
            <View style={styles.profilePosts}>
              <Text style={styles.sectionTitle}>Recent Posts</Text>
              {/* Mock user posts */}
              <Text style={styles.placeholderText}>Loading user posts...</Text>
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>

      {/* Comments Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={commentsVisible}
        onRequestClose={closeComments}
      >
        <SafeAreaView style={styles.commentsModal}>
          <View style={styles.commentsHeader}>
            <TouchableOpacity onPress={closeComments}>
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>
            <Text style={styles.commentsTitle}>Comments</Text>
            <View style={styles.headerSpacer} />
          </View>
          
          <ScrollView style={styles.commentsList}>
            {comments[selectedPost?.id]?.map((comment) => (
              <View key={comment.id} style={styles.commentItem}>
                <View style={styles.commentAvatar}>
                  <Text style={styles.commentAvatarText}>
                    {comment.username.charAt(0).toUpperCase()}
                  </Text>
                </View>
                <View style={styles.commentContent}>
                  <Text style={styles.commentUsername}>{comment.username}</Text>
                  <Text style={styles.commentText}>{comment.text}</Text>
                  <Text style={styles.commentTime}>{comment.timeAgo}</Text>
                </View>
              </View>
            ))}
            {(!comments[selectedPost?.id] || comments[selectedPost?.id].length === 0) && (
              <Text style={styles.noCommentsText}>No comments yet. Be the first!</Text>
            )}
          </ScrollView>
          
          <View style={styles.commentInputContainer}>
            <TextInput
              style={styles.commentInput}
              placeholder="Add a comment..."
              placeholderTextColor="#999"
              value={newComment}
              onChangeText={setNewComment}
              multiline
            />
            <TouchableOpacity style={styles.sendButton} onPress={addComment}>
              <Text style={styles.sendButtonText}>Send</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>

      {/* Make Offer Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={offerVisible}
        onRequestClose={() => setOfferVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.offerModal}>
            <View style={styles.offerHeader}>
              <Text style={styles.offerTitle}>Make an Offer</Text>
              <TouchableOpacity onPress={() => setOfferVisible(false)}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>
            
            <Text style={styles.offerItemText}>
              Making offer for: {selectedItem?.item?.name || 'Item'}
            </Text>
            <Text style={styles.offerPriceText}>
              Listed Price: ${selectedItem?.item?.price}
            </Text>
            
            <View style={styles.offerInputContainer}>
              <Text style={styles.offerInputLabel}>Your Offer ($)</Text>
              <TextInput
                style={styles.offerInput}
                placeholder="Enter your offer amount"
                placeholderTextColor="#999"
                value={offerAmount}
                onChangeText={setOfferAmount}
                keyboardType="numeric"
              />
            </View>
            
            <TouchableOpacity style={styles.submitOfferButton} onPress={submitOffer}>
              <Text style={styles.submitOfferText}>Submit Offer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* My Profile Modal */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={myProfileVisible}
        onRequestClose={closeMyProfile}
      >
        <SafeAreaView style={styles.myProfileModal}>
          <View style={styles.myProfileHeader}>
            <TouchableOpacity style={styles.headerButton} onPress={closeMyProfile}>
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>
            <Text style={styles.myProfileTitle}>My Profile</Text>
            <TouchableOpacity style={styles.headerButton} onPress={onNavigateToProfile}>
              <Text style={styles.settingsIcon}>⚙️</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.myProfileContent}>
            <View style={styles.myProfileInfo}>
              <View style={styles.myProfileAvatar}>
                <Text style={styles.myProfileAvatarText}>Y</Text>
              </View>
              <Text style={styles.myProfileUsername}>@you</Text>
              <Text style={styles.myProfileBio}>Fashion lover • Style creator</Text>
              
              <View style={styles.myProfileStats}>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>12</Text>
                  <Text style={styles.statLabel}>Posts</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>5</Text>
                  <Text style={styles.statLabel}>For Sale</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>234</Text>
                  <Text style={styles.statLabel}>Followers</Text>
                </View>
              </View>
            </View>
            
            {/* Tabs for different sections */}
            <View style={styles.myProfileTabs}>
              <TouchableOpacity style={[styles.myProfileTab, styles.activeMyProfileTab]}>
                <Text style={[styles.myProfileTabText, styles.activeMyProfileTabText]}>My Posts</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.myProfileTab}>
                <Text style={styles.myProfileTabText}>For Sale</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.myProfileTab}>
                <Text style={styles.myProfileTabText}>Offers</Text>
              </TouchableOpacity>
            </View>
            
            {/* Content sections */}
            <View style={styles.myProfileSection}>
              <Text style={styles.sectionTitle}>Recent Posts</Text>
              <View style={styles.myPostsList}>
                <View style={styles.myPostItem}>
                  <View style={styles.myPostPreview}>
                    <Text style={styles.myPostEmoji}>👕</Text>
                  </View>
                  <View style={styles.myPostDetails}>
                    <Text style={styles.myPostCaption}>Just posted my outfit of the day!</Text>
                    <Text style={styles.myPostStats}>24 likes • 8 comments</Text>
                  </View>
                </View>
                
                <View style={styles.myPostItem}>
                  <View style={styles.myPostPreview}>
                    <Text style={styles.myPostEmoji}>👟</Text>
                  </View>
                  <View style={styles.myPostDetails}>
                    <Text style={styles.myPostCaption}>Selling these limited edition sneakers</Text>
                    <Text style={styles.myPostStats}>67 likes • 23 comments • $250</Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.myProfileSection}>
              <Text style={styles.sectionTitle}>Selling Activity</Text>
              <View style={styles.sellingStats}>
                <View style={styles.sellingStat}>
                  <Text style={styles.sellingNumber}>3</Text>
                  <Text style={styles.sellingLabel}>Active Listings</Text>
                </View>
                <View style={styles.sellingStat}>
                  <Text style={styles.sellingNumber}>12</Text>
                  <Text style={styles.sellingLabel}>Items Sold</Text>
                </View>
                <View style={styles.sellingStat}>
                  <Text style={styles.sellingNumber}>4.8⭐</Text>
                  <Text style={styles.sellingLabel}>Rating</Text>
                </View>
              </View>
            </View>

            <View style={styles.myProfileSection}>
              <Text style={styles.sectionTitle}>Recent Offers</Text>
              <View style={styles.offersList}>
                <View style={styles.offerItem}>
                  <Text style={styles.offerText}>You offered $200 for Vintage Jacket</Text>
                  <Text style={styles.offerStatus}>Pending</Text>
                </View>
                <View style={styles.offerItem}>
                  <Text style={styles.offerText}>@fashionista offered $80 for your hoodie</Text>
                  <Text style={styles.offerStatusAccepted}>Accepted</Text>
                </View>
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>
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
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
  },
  searchButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    fontSize: 20,
    color: '#666',
  },
  filtersContainer: {
    paddingHorizontal: 20,
    marginBottom: 15,
    alignItems: 'center',
  },
  filtersWrapper: {
    flexDirection: 'row',
    backgroundColor: '#e9ecef',
    borderRadius: 25,
    padding: 4,
    position: 'relative',
    alignSelf: 'center',
  },
  filterPill: {
    position: 'absolute',
    top: 4,
    width: 75,
    height: 36,
    backgroundColor: 'white',
    borderRadius: 18,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
    zIndex: 1,
  },
  filterTab: {
    paddingHorizontal: 8,
    paddingVertical: 10,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
    width: 75,
    minHeight: 36,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#666',
  },
  activeFilterText: {
    color: '#1e3a8a',
    fontWeight: '700',
  },
  feedContainer: {
    paddingBottom: 220, // More space for FAB and bottom nav
  },
  postCard: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 15,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1e3a8a',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  userDetails: {
    flex: 1,
  },
  username: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  timeAgo: {
    fontSize: 12,
    color: '#666',
  },
  followButton: {
    backgroundColor: '#1e3a8a',
    borderRadius: 15,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  followButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  caption: {
    fontSize: 15,
    color: '#333',
    lineHeight: 20,
    marginBottom: 12,
  },
  outfitGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
    borderRadius: 12,
    overflow: 'hidden',
  },
  outfitGridItem: {
    width: '50%',
    aspectRatio: 1,
  },
  outfitPiece: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 1,
  },
  outfitPieceEmoji: {
    fontSize: 32,
  },
  pieceContainer: {
    marginBottom: 12,
  },
  pieceImage: {
    width: '100%',
    aspectRatio: 1.2,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  pieceEmoji: {
    fontSize: 48,
  },
  priceBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  priceText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  selfieContainer: {
    marginBottom: 12,
  },
  selfieImage: {
    width: '100%',
    aspectRatio: 0.8,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e9ecef',
    borderStyle: 'dashed',
  },
  selfieEmoji: {
    fontSize: 48,
    marginBottom: 8,
  },
  selfieLabel: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  actionIcon: {
    fontSize: 20,
    marginRight: 4,
    color: '#666',
  },
  likedIcon: {
    color: '#e74c3c',
  },
  repostedIcon: {
    color: '#27ae60',
  },
  savedIcon: {
    color: '#f39c12',
  },
  actionCount: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  fab: {
    position: 'absolute',
    bottom: 140, // Much higher to clear navigation completely
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#1e3a8a',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1e3a8a',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabIcon: {
    fontSize: 24,
    color: 'white',
    fontWeight: '300',
  },
  loadingFooter: {
    paddingVertical: 20,
    alignItems: 'center',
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
  // Create Post Modal Styles
  createPostModal: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  createPostHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingTop: 80, // MASSIVE push down from notch area
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  cancelButton: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  createPostTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  publishButton: {
    backgroundColor: '#1e3a8a',
    borderRadius: 15,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  publishButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  createPostContent: {
    flex: 1,
  },
  createPostContentContainer: {
    paddingHorizontal: 20,
    paddingTop: 30, // Close to header but below the top bar
    paddingBottom: 30,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  postTypeSection: {
    marginBottom: 25,
  },
  postTypeButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  postTypeButton: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    marginHorizontal: 3,
    borderWidth: 2,
    borderColor: '#e9ecef',
    minHeight: 80,
  },
  activePostType: {
    borderColor: '#1e3a8a',
    backgroundColor: '#f0f4ff',
  },
  postTypeIcon: {
    fontSize: 20,
    marginBottom: 6,
  },
  postTypeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#333',
  },
  captionSection: {
    marginBottom: 25,
  },
  captionInput: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: '#333',
    minHeight: 80,
    maxHeight: 120,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  priceSection: {
    marginBottom: 25,
  },
  priceInput: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  previewSection: {
    marginBottom: 25,
  },
  previewCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  previewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  previewAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#1e3a8a',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  previewAvatarText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  previewUsername: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  previewTimeAgo: {
    fontSize: 11,
    color: '#666',
  },
  previewCaption: {
    fontSize: 14,
    color: '#333',
    lineHeight: 18,
    marginBottom: 8,
  },
  previewPlaceholder: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
    marginBottom: 8,
  },
  previewOutfitGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderRadius: 8,
    overflow: 'hidden',
    height: 120,
  },
  previewOutfitPiece: {
    width: '50%',
    height: '50%',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 1,
  },
  previewOutfitEmoji: {
    fontSize: 18,
  },
  previewPieceContainer: {
    marginBottom: 0,
  },
  previewPiece: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  previewPieceEmoji: {
    fontSize: 32,
  },
  previewPriceBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  previewPriceText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  previewSelfieContainer: {
    marginBottom: 0,
  },
  previewSelfie: {
    width: '100%',
    height: 120,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e9ecef',
    borderStyle: 'dashed',
  },
  previewSelfieEmoji: {
    fontSize: 32,
    marginBottom: 6,
  },
  previewSelfieLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  // Marketplace Features Styles
  marketplaceActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    paddingHorizontal: 8,
  },
  buyButton: {
    backgroundColor: '#1e3a8a',
    borderRadius: 15,
    paddingHorizontal: 16,
    paddingVertical: 8,
    flex: 1,
    marginRight: 6,
  },
  buyButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  offerButton: {
    backgroundColor: '#f39c12',
    borderRadius: 15,
    paddingHorizontal: 16,
    paddingVertical: 8,
    flex: 1,
    marginHorizontal: 6,
  },
  offerButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  messageButton: {
    backgroundColor: '#e9ecef',
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginLeft: 6,
  },
  messageButtonText: {
    fontSize: 16,
  },
  // Modal Overlay
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Search Modal Styles
  searchModal: {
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
  searchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  searchTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  searchInputContainer: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  searchInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e9ecef',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    marginRight: 10,
  },
  searchSubmitButton: {
    backgroundColor: '#1e3a8a',
    borderRadius: 10,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  searchSubmitText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  searchHint: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  // User Profile Modal Styles
  profileModal: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  profileHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  profileTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  messageIcon: {
    fontSize: 24,
  },
  profileContent: {
    flex: 1,
  },
  profileInfo: {
    backgroundColor: 'white',
    padding: 30,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  profileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#1e3a8a',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  profileAvatarText: {
    color: 'white',
    fontSize: 32,
    fontWeight: '700',
  },
  profileUsername: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginBottom: 5,
  },
  profileBio: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  profileStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  profilePosts: {
    backgroundColor: 'white',
    marginTop: 10,
    padding: 20,
  },
  placeholderText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    marginTop: 20,
  },
  // Comments Modal Styles
  commentsModal: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    marginHorizontal: 10, // Add side margins
    marginTop: 50, // Add top margin
    marginBottom: 30, // Add bottom margin
    borderRadius: 20, // Rounded corners
  },
  commentsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    borderTopLeftRadius: 20, // Match container radius
    borderTopRightRadius: 20,
  },
  commentsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  headerSpacer: {
    width: 28,
  },
  backArrow: {
    fontSize: 28,
    color: '#1e3a8a',
    fontWeight: '700',
    backgroundColor: '#f0f4ff',
    borderRadius: 20,
    padding: 8,
    paddingHorizontal: 12,
    overflow: 'hidden',
  },
  commentsList: {
    flex: 1,
    backgroundColor: 'white',
  },
  commentItem: {
    flexDirection: 'row',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  commentAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#1e3a8a',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  commentAvatarText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  commentContent: {
    flex: 1,
  },
  commentUsername: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  commentText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 18,
    marginBottom: 4,
  },
  commentTime: {
    fontSize: 12,
    color: '#666',
  },
  noCommentsText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginTop: 40,
    fontStyle: 'italic',
  },
  commentInputContainer: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    alignItems: 'flex-end',
    borderBottomLeftRadius: 20, // Match container radius
    borderBottomRightRadius: 20,
  },
  commentInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e9ecef',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    maxHeight: 100,
    marginRight: 10,
  },
  sendButton: {
    backgroundColor: '#1e3a8a',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  sendButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  // Offer Modal Styles
  offerModal: {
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
  offerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  offerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  offerItemText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
  },
  offerPriceText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  offerInputContainer: {
    marginBottom: 20,
  },
  offerInputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  offerInput: {
    borderWidth: 1,
    borderColor: '#e9ecef',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
  },
  submitOfferButton: {
    backgroundColor: '#f39c12',
    borderRadius: 15,
    paddingVertical: 15,
    alignItems: 'center',
  },
  submitOfferText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
  // My Profile Modal Styles
  myProfileModal: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 50, // Add top padding to avoid phone layout interference
  },
  myProfileHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerButton: {
    padding: 5,
    marginVertical: -5,
  },
  myProfileTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  settingsIcon: {
    fontSize: 26,
    color: '#1e3a8a',
    backgroundColor: '#f0f4ff',
    borderRadius: 20,
    padding: 8,
    paddingHorizontal: 12,
    overflow: 'hidden',
  },
  myProfileContent: {
    flex: 1,
  },
  myProfileInfo: {
    backgroundColor: 'white',
    padding: 25,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  myProfileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#1e3a8a',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  myProfileAvatarText: {
    color: 'white',
    fontSize: 32,
    fontWeight: '700',
  },
  myProfileUsername: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginBottom: 5,
  },
  myProfileBio: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  myProfileStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  myProfileTabs: {
    flexDirection: 'row',
    backgroundColor: 'white',
    marginTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  myProfileTab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeMyProfileTab: {
    borderBottomColor: '#1e3a8a',
  },
  myProfileTabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  activeMyProfileTabText: {
    color: '#1e3a8a',
    fontWeight: '600',
  },
  myProfileSection: {
    backgroundColor: 'white',
    marginTop: 10,
    padding: 20,
  },
  myPostsList: {
    marginTop: 10,
  },
  myPostItem: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    marginBottom: 10,
  },
  myPostPreview: {
    width: 50,
    height: 50,
    borderRadius: 10,
    backgroundColor: '#e9ecef',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  myPostEmoji: {
    fontSize: 24,
  },
  myPostDetails: {
    flex: 1,
    justifyContent: 'center',
  },
  myPostCaption: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 4,
  },
  myPostStats: {
    fontSize: 12,
    color: '#666',
  },
  sellingStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 15,
  },
  sellingStat: {
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    flex: 1,
    marginHorizontal: 5,
  },
  sellingNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e3a8a',
    marginBottom: 5,
  },
  sellingLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  offersList: {
    marginTop: 10,
  },
  offerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    marginBottom: 10,
  },
  offerText: {
    fontSize: 14,
    color: '#333',
    flex: 1,
    marginRight: 10,
  },
  offerStatus: {
    fontSize: 12,
    color: '#f39c12',
    fontWeight: '600',
    backgroundColor: '#fff3cd',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  offerStatusAccepted: {
    fontSize: 12,
    color: '#27ae60',
    fontWeight: '600',
    backgroundColor: '#d4edda',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
});

// Helper function to generate dummy posts data
const getDummyPosts = () => [
  {
    id: '1',
    username: 'fashionista',
    timeAgo: '2h',
    caption: 'Perfect fall outfit for those chilly mornings! The layers make such a difference 🍂✨ What do you think?',
    type: 'outfit',
    media: [
      { emoji: '🧥', color: '#8b4513' },
      { emoji: '👕', color: '#f5f5dc' },
      { emoji: '👖', color: '#4169e1' },
      { emoji: '👞', color: '#654321' },
    ],
    likeCount: 24,
    commentCount: 7,
    repostCount: 3,
    saveCount: 12,
  },
  {
    id: '2',
    username: 'vintage_lover',
    timeAgo: '4h',
    caption: 'Found this amazing vintage jacket at a thrift store! Only worn a few times. Perfect condition and such a unique piece.',
    type: 'piece',
    media: {
      emoji: '🧥',
      color: '#2d5016',
      price: 120,
    },
    likeCount: 18,
    commentCount: 5,
    repostCount: 2,
    saveCount: 8,
  },
  {
    id: '3',
    username: 'stylist_pro',
    timeAgo: '6h',
    caption: 'Sometimes the best outfits are the simplest ones. Less is more when you have quality pieces that speak for themselves.',
    type: 'text',
    likeCount: 31,
    commentCount: 12,
    repostCount: 6,
    saveCount: 15,
  },
  {
    id: '4',
    username: 'fashion_blogger',
    timeAgo: '8h',
    caption: 'Today\'s fit check! Feeling confident in this monochrome look. The proportions are everything 📸',
    type: 'selfie',
    likeCount: 45,
    commentCount: 18,
    repostCount: 9,
    saveCount: 22,
  },
  {
    id: '5',
    username: 'minimalist_style',
    timeAgo: '12h',
    caption: 'Clean lines and neutral tones. This combination never fails to impress.',
    type: 'outfit',
    media: [
      { emoji: '👔', color: '#f8f9fa' },
      { emoji: '👖', color: '#2d3436' },
      { emoji: '👞', color: '#000000' },
      { emoji: '🧥', color: '#95a5a6' },
    ],
    likeCount: 33,
    commentCount: 9,
    repostCount: 4,
    saveCount: 19,
  },
  {
    id: '6',
    username: 'sneaker_head',
    timeAgo: '1d',
    caption: 'Limited edition drop! These are going fast. Barely worn, need to make space in my collection.',
    type: 'piece',
    media: {
      emoji: '👟',
      color: '#000000',
      price: 250,
      name: 'Limited Edition Sneakers',
    },
    likeCount: 67,
    commentCount: 23,
    repostCount: 11,
    saveCount: 35,
  },
  {
    id: '7',
    username: 'thrift_queen',
    timeAgo: '2d',
    caption: 'Found this amazing vintage band tee at a local thrift! Perfect condition, but I already have too many. Looking for a good home 🎸',
    type: 'piece',
    media: {
      emoji: '👕',
      color: '#2d3436',
      price: 35,
      name: 'Vintage Band T-Shirt',
    },
    likeCount: 42,
    commentCount: 8,
    repostCount: 5,
    saveCount: 19,
  },
  {
    id: '8',
    username: 'streetwear_king',
    timeAgo: '3d',
    caption: 'Today\'s fit is giving main character energy ✨ What do you think about this color combo?',
    type: 'selfie',
    likeCount: 89,
    commentCount: 34,
    repostCount: 12,
    saveCount: 67,
  },
  {
    id: '9',
    username: 'luxury_reseller',
    timeAgo: '3d',
    caption: 'Authenticated designer handbag. Excellent condition, comes with original dust bag and authenticity card. DM for more details!',
    type: 'piece',
    media: {
      emoji: '👜',
      color: '#8b4513',
      price: 800,
      name: 'Designer Handbag',
    },
    likeCount: 156,
    commentCount: 67,
    repostCount: 23,
    saveCount: 234,
  },
];

export { getDummyPosts };
export default DiscoveryScreen;