import express from 'express';
const router = express.Router();
import auth from '../middleware/auth.js';
import User from '../models/User.js';
import { check, validationResult } from 'express-validator';

router.get('/potential', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    const likedUserIds = user.likes.map(like => like.user.toString());
    const dislikedUserIds = user.dislikes.map(dislike => dislike.user.toString());

    const alreadyInteractedWith = [...likedUserIds, ...dislikedUserIds, req.user.id.toString()];

    const { city, minAge, maxAge, gender, interests, goal } = req.query;
    const query = {
      _id: { $nin: alreadyInteractedWith },
    };

    if (city) {
      query.city = { $regex: new RegExp(city, 'i') }; 
    }

    if (minAge) {
      query.age = { ...query.age, $gte: parseInt(minAge) };
    }

    if (maxAge) {
      query.age = { ...query.age, $lte: parseInt(maxAge) };
    }

    if (gender) {
      query.gender = gender;
    }

    if (interests) {
      query.interests = { $in: interests.split(',').map(interest => interest.trim()) };
    }

    if (goal) {
      query.goal = goal;
    }

    const potentialMatches = await User.find(query)
      .select('-password -email -date -resetPasswordToken -resetPasswordExpire');

    res.json(potentialMatches);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

router.post(
  '/like',
  [auth, [check('targetUserId', 'Target User ID is required').not().isEmpty()]],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { targetUserId } = req.body;

    try {
      const currentUser = await User.findById(req.user.id);
      const targetUser = await User.findById(targetUserId);

      if (!targetUser) {
        return res.status(404).json({ msg: 'Target user not found' });
      }

      if (!currentUser.likes.some(like => like.user.toString() === targetUserId) &&
          !currentUser.dislikes.some(dislike => dislike.user.toString() === targetUserId)) {
        currentUser.likes.unshift({ user: targetUserId });
        await currentUser.save();
      }

      if (targetUser.likes.some(like => like.user.toString() === req.user.id)) {
        if (!currentUser.matches.some(match => match.user.toString() === targetUserId)) {
          currentUser.matches.unshift({ user: targetUserId });
          await currentUser.save();
        }
        if (!targetUser.matches.some(match => match.user.toString() === req.user.id)) {
          targetUser.matches.unshift({ user: req.user.id });
          await targetUser.save();
        }
        return res.json({ msg: 'It\'s a match!', match: targetUser });
      }

      res.json({ msg: 'User liked successfully' });
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
  }
);

router.post(
  '/dislike',
  [auth, [check('targetUserId', 'Target User ID is required').not().isEmpty()]],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { targetUserId } = req.body;

    try {
      const currentUser = await User.findById(req.user.id);
      const targetUser = await User.findById(targetUserId);

      if (!targetUser) {
        return res.status(404).json({ msg: 'Target user not found' });
      }

      if (!currentUser.likes.some(like => like.user.toString() === targetUserId) &&
          !currentUser.dislikes.some(dislike => dislike.user.toString() === targetUserId)) {
        currentUser.dislikes.unshift({ user: targetUserId });
        await currentUser.save();
      }

      res.json({ msg: 'User disliked successfully' });
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
  }
);

router.get('/mutual', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('matches.user', '-password -email -date -resetPasswordToken -resetPasswordExpire');
    
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }

    const mutualMatches = user.matches.map(match => match.user);

    res.json(mutualMatches);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

export default router;
