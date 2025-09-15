import React, { useState, useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const Chat = () => {
  const { user } = useAuth();
  const { matchId } = useParams();
  const [conversations, setConversations] = useState([]);
  const [currentChat, setCurrentChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);


  useEffect(() => {

    const mockConversations = [
      {
        _id: 'conv1',
        user: { _id: 'user1', fullName: 'Олександр', photos: ['/uploads/profilePhoto-1700000000000-example1.jpg'] },
        lastMessage: 'Привет, как дела ?',
        time: '2m',
        unreadCount: 1,
      },
      {
        _id: 'conv2',
        user: { _id: 'user2', fullName: 'Олександр', photos: ['/uploads/profilePhoto-1700000000000-example1.jpg'] },
        lastMessage: 'Привет, как дела ?',
        time: '2m',
        unreadCount: 0,
      },

    ];
    setConversations(mockConversations);


    if (matchId) {
      const chatToLoad = mockConversations.find(conv => conv.user._id === matchId);
      if (chatToLoad) {
        setCurrentChat(chatToLoad.user);

        setMessages([
          { sender: chatToLoad.user._id, message: 'Привет, как дела ?', timestamp: '10:20AM' },
          { sender: user._id, message: 'Все хорошо ) а у тебя ?', timestamp: '10:20AM' },
        ]);
      }
    } else if (mockConversations.length > 0) {

      setCurrentChat(mockConversations[0].user);
      setMessages([
        { sender: mockConversations[0].user._id, message: 'Привет, как дела ?', timestamp: '10:20AM' },
        { sender: user._id, message: 'Все хорошо ) а у тебя ?', timestamp: '10:20AM' },
      ]);
    }
  }, [matchId, user]);


  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = () => {
    if (newMessage.trim() && currentChat) {

      setMessages(prevMessages => [
        ...prevMessages,
        { sender: user._id, message: newMessage, timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) },
      ]);
      setNewMessage('');
    }
  };

  const handleChatSelect = (chatUser) => {
    setCurrentChat(chatUser);

    setMessages([
      { sender: chatUser._id, message: 'Привет, как дела ?', timestamp: '10:20AM' },
      { sender: user._id, message: 'Все хорошо ) а у тебя ?', timestamp: '10:20AM' },
    ]);
    setNewMessage('');
  };

  const navProfilePhoto = user?.photos && user.photos.length > 0 ? `http://localhost:5001${user.photos[0]}` : null;

  return (
    <div style={styles.container}>

      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <span style={styles.heartIcon}>❤️</span>
          <span style={styles.appName}>Twingle</span>
        </div>
        <div style={styles.headerMiddle}>
          <button style={styles.messagesButton}>Messages</button>
        </div>
        <div style={styles.headerRight}>

        </div>
      </div>


      <div style={styles.mainContent}>

        <div style={styles.sidebar}>
          <div style={styles.searchBar}>
            <input type="text" placeholder="Search conversations" style={styles.searchInput} />
          </div>
          <div style={styles.conversationList}>
            {conversations.map(conv => (
              <div key={conv._id} style={currentChat?._id === conv.user._id ? { ...styles.conversationItem, ...styles.conversationItemSelected } : styles.conversationItem} onClick={() => handleChatSelect(conv.user)}>
                <img src={conv.user.photos[0]} alt={conv.user.fullName} style={styles.conversationAvatar} />
                <div style={styles.conversationInfo}>
                  <div style={styles.conversationNameTime}>
                    <span style={styles.conversationName}>{conv.user.fullName}</span>
                    <span style={styles.conversationTime}>{conv.time}</span>
                  </div>
                  <div style={styles.conversationMessageUnread}>
                    <p style={styles.conversationLastMessage}>{conv.lastMessage}</p>
                    {conv.unreadCount > 0 && <span style={styles.unreadBadge}>{conv.unreadCount}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>


        <div style={styles.chatWindow}>
          {currentChat ? (
            <>
              <div style={styles.chatHeader}>
                <img src={currentChat.photos[0]} alt={currentChat.fullName} style={styles.chatHeaderAvatar} />
                <span style={styles.chatHeaderName}>{currentChat.fullName}</span>
                <span style={styles.chatHeaderOnlineIndicator}>•</span>
                <div style={styles.chatHeaderRight}>
                  <span style={{ fontSize: '1.5em' }}>&#8505;</span>
                </div>
              </div>
              <div style={styles.messagesContainer}>
                {messages.map((msg, index) => (
                  <div key={index} style={msg.sender === user._id ? styles.messageBubbleRight : styles.messageBubbleLeft}>
                    <p>{msg.message}</p>
                    <span style={styles.messageTimestamp}>{msg.timestamp}</span>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
              <div style={styles.messageInputContainer}>
                <img src={navProfilePhoto} alt="My Avatar" style={styles.messageInputAvatar} />
                <input
                  type="text"
                  placeholder="Start the first step..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  style={styles.messageInput}
                />
                <button onClick={handleSendMessage} style={styles.sendButton}><span style={styles.sendIcon}>&#x27A4;</span></button>
                <button style={styles.heartButton}><span style={styles.heartIconSmall}>❤️</span></button>
                <button style={styles.giftButton}><span style={styles.giftIcon}>🎁</span></button>
              </div>
            </>
          ) : (
            <div style={styles.noChatSelected}>Select a conversation to start chatting.</div>
          )}
        </div>
      </div>


      <div style={styles.bottomNavBar}>
        <Link to="/profile" style={styles.navProfilePhotoContainer}>
          {navProfilePhoto ? (
            <img src={navProfilePhoto} alt="Nav Profile" style={styles.navProfileImage} />
          ) : (
            <div style={styles.placeholderNavImage}></div>
          )}
        </Link>
        <div style={styles.navButtons}>
          <button style={styles.navButton}>💬 Chat</button>
          <Link to="/matches" style={{ textDecoration: 'none' }}>
            <button style={styles.navButton}>❤️ Likes</button>
          </Link>
          <Link to="/swipe-match" style={{ textDecoration: 'none' }}>
            <button style={styles.navButton}>🔄 Swipe</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    backgroundColor: '#F0F2F5',
    fontFamily: 'Arial, sans-serif',
    position: 'relative',
    paddingTop: '60px',
    paddingBottom: '85px',
    width: '100vw',
    overflowX: 'hidden',
  },
  header: {
    position: 'fixed',
    top: 0,
    width: '100%',
    zIndex: 1000,
    backgroundColor: '#87CEEB',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  heartIcon: {
    fontSize: '2em',
    color: 'white',
  },
  appName: {
    fontSize: '1.5em',
    fontWeight: 'bold',
    color: 'white',
  },
  headerMiddle: {
    flexGrow: 1,
    display: 'flex',
    justifyContent: 'center',
  },
  messagesButton: {
    backgroundColor: 'white',
    color: '#87CEEB',
    border: 'none',
    padding: '8px 20px',
    borderRadius: '20px',
    fontWeight: 'bold',
    fontSize: '1.2em',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  headerRight: {
    // Placeholder
  },
  mainContent: {
    flex: 1,
    display: 'flex',
    maxWidth: '1200px',
    margin: '0 auto',
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: '15px',
    boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
    overflow: 'hidden',
  },
  sidebar: {
    width: '300px',
    borderRight: '1px solid #EEEEEE',
    display: 'flex',
    flexDirection: 'column',
  },
  searchBar: {
    padding: '15px',
    borderBottom: '1px solid #EEEEEE',
  },
  searchInput: {
    width: '100%',
    padding: '10px',
    borderRadius: '20px',
    border: '1px solid #DDDDDD',
    outline: 'none',
  },
  conversationList: {
    flex: 1,
    overflowY: 'auto',
  },
  conversationItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '15px',
    borderBottom: '1px solid #EEEEEE',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease',
  },
  conversationItemSelected: {
    backgroundColor: '#E0F2F7',
  },
  conversationAvatar: {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    objectFit: 'cover',
    marginRight: '10px',
  },
  conversationInfo: {
    flex: 1,
  },
  conversationNameTime: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '5px',
  },
  conversationName: {
    fontWeight: 'bold',
    color: '#333',
  },
  conversationTime: {
    fontSize: '0.8em',
    color: '#999',
  },
  conversationMessageUnread: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  conversationLastMessage: {
    fontSize: '0.9em',
    color: '#666',
    margin: 0,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    flex: 1,
  },
  unreadBadge: {
    backgroundColor: '#FF69B4',
    color: 'white',
    borderRadius: '50%',
    width: '20px',
    height: '20px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '0.8em',
    marginLeft: '10px',
  },
  chatWindow: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  chatHeader: {
    display: 'flex',
    alignItems: 'center',
    padding: '15px 20px',
    borderBottom: '1px solid #EEEEEE',
    backgroundColor: '#F9F9F9',
  },
  chatHeaderAvatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    objectFit: 'cover',
    marginRight: '10px',
  },
  chatHeaderName: {
    fontWeight: 'bold',
    fontSize: '1.1em',
    color: '#333',
  },
  chatHeaderOnlineIndicator: {
    color: '#28A745',
    fontSize: '2em',
    marginLeft: '5px',
    lineHeight: 0.5,
  },
  chatHeaderRight: {
    marginLeft: 'auto',
    color: '#007BFF',
    cursor: 'pointer',
  },
  messagesContainer: {
    flex: 1,
    padding: '20px',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
  },
  messageBubbleLeft: {
    backgroundColor: '#E0F2F7',
    padding: '10px 15px',
    borderRadius: '15px',
    maxWidth: '70%',
    alignSelf: 'flex-start',
    marginBottom: '10px',
  },
  messageBubbleRight: {
    backgroundColor: '#87CEEB',
    color: 'white',
    padding: '10px 15px',
    borderRadius: '15px',
    maxWidth: '70%',
    alignSelf: 'flex-end',
    marginBottom: '10px',
  },
  messageTimestamp: {
    fontSize: '0.7em',
    color: '#999',
    marginTop: '5px',
    display: 'block',
    textAlign: 'right',
  },
  messageInputContainer: {
    display: 'flex',
    alignItems: 'center',
    padding: '15px 20px',
    borderTop: '1px solid #EEEEEE',
    backgroundColor: '#F9F9F9',
  },
  messageInputAvatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    objectFit: 'cover',
    marginRight: '10px',
  },
  messageInput: {
    flex: 1,
    padding: '10px 15px',
    borderRadius: '20px',
    border: '1px solid #DDDDDD',
    outline: 'none',
    marginRight: '10px',
  },
  sendButton: {
    backgroundColor: '#007BFF',
    color: 'white',
    border: 'none',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
    marginRight: '5px',
  },
  sendIcon: {
    fontSize: '1.2em',
    lineHeight: 1,
  },
  heartButton: {
    backgroundColor: '#FF69B4',
    color: 'white',
    border: 'none',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
    marginRight: '5px',
  },
  heartIconSmall: {
    fontSize: '1.2em',
    lineHeight: 1,
  },
  giftButton: {
    backgroundColor: '#FFD700',
    color: 'white',
    border: 'none',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
  },
  giftIcon: {
    fontSize: '1.2em',
    lineHeight: 1,
  },
  noChatSelected: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '1.5em',
    color: '#999',
  },
  bottomNavBar: {
    position: 'fixed',
    bottom: 0,
    width: '100%',
    zIndex: 1000,
    backgroundColor: '#87CEEB',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 20px',
    boxShadow: '0 -2px 4px rgba(0,0,0,0.1)',
  },
  navProfilePhotoContainer: {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    overflow: 'hidden',
    border: '2px solid white',
    flexShrink: 0,
    cursor: 'pointer',
  },
  navProfileImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  placeholderNavImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#FF69B4',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    color: 'white',
    fontSize: '1.5em',
  },
  navButtons: {
    display: 'flex',
    gap: '15px',
  },
  navButton: {
    backgroundColor: 'white',
    color: '#87CEEB',
    border: 'none',
    padding: '10px 15px',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '0.9em',
    fontWeight: 'bold',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    whiteSpace: 'nowrap',
  },
};

export default Chat;

