import express from 'express';
import auth from '../middleware/auth.js';
import User from '../models/User.js';
import Message from '../models/Message.js';
import { Types } from 'mongoose';

const router = express.Router();


router.get('/conversations', auth, async (req, res) => {
  try {
    const userId = req.user.id;

 
    const user = await User.findById(userId).populate('matches.user', 'fullName photos');
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }

    const conversations = [];

    for (let match of user.matches) {
      if (!match.user) continue; 

      const matchedUserId = match.user._id;

      // Get the latest message for this conversation
      const latestMessage = await Message.findOne({
        $or: [
          { sender: userId, receiver: matchedUserId },
          { sender: matchedUserId, receiver: userId },
        ],
      }).sort({ date: -1 });


      const unreadCount = await Message.countDocuments({
        sender: matchedUserId,
        receiver: userId,
        read: false, 
      });

      conversations.push({
        _id: matchedUserId,
        user: match.user,
        lastMessage: latestMessage ? latestMessage.message : 'No messages yet',
        time: latestMessage ? latestMessage.date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : '',
        unreadCount,
      });
    }

    res.json(conversations);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

router.get('/messages/:matchId', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    const matchedUserId = req.params.matchId;

    const messages = await Message.find({
      $or: [
        { sender: userId, receiver: matchedUserId },
        { sender: matchedUserId, receiver: userId },
      ],
    }).sort({ date: 1 });

    res.json(messages);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

export default router;
