import express from 'express';
const router = express.Router();
import auth from '../middleware/auth.js';
import User from '../models/User.js';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 6 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedMimeTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
    const allowedExtensions = /jpeg|jpg|png|gif/;

    const isMimeTypeValid = allowedMimeTypes.includes(file.mimetype);
    const isExtensionValid = allowedExtensions.test(path.extname(file.originalname).toLowerCase());

    if (isMimeTypeValid && isExtensionValid) {
      cb(null, true);
    } else {
      cb('Error: Images Only!');
    }
  },
});

router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

router.put('/', auth, async (req, res) => {
  const { gender, age, bio, interests, photos, location, goal, fullName } = req.body;

  const profileFields = {};
  if (gender) profileFields.gender = gender;
  if (age) profileFields.age = age;
  if (bio) profileFields.bio = bio;
  if (interests) profileFields.interests = interests;
  if (photos) profileFields.photos = photos;
  if (location) profileFields.location = location;
  if (goal) profileFields.goal = goal;
  if (fullName) profileFields.fullName = fullName;

  try {
    let user = await User.findById(req.user.id);

    if (user) {
      user = await User.findOneAndUpdate(
        { _id: req.user.id },
        { $set: profileFields },
        { new: true }
      );
      return res.json(user);
    }

    res.status(404).json({ msg: 'User not found' });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

router.post('/upload-photo', auth, upload.single('profilePhoto'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ msg: 'No file uploaded' });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }

    const filePath = `/uploads/${req.file.filename}`;

    user.photos.unshift(filePath);
    console.log('Photos array before saving:', user.photos);
    user.markModified('photos');
    await user.save();

    res.json({ msg: 'Profile photo uploaded successfully', filePath });

  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

router.delete('/photo/:index', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }

    const photoIndex = parseInt(req.params.index, 10);

    if (isNaN(photoIndex) || photoIndex < 0) {
      return res.status(400).json({ msg: 'Invalid photo index format.' });
    }

    if (user.photos.length === 0 || photoIndex >= user.photos.length) {
      return res.status(400).json({ msg: 'Photo not found at specified index or no photos available.' });
    }

    const filePathToDelete = user.photos[photoIndex];

    user.photos.splice(photoIndex, 1);
    await user.save();

    const absolutePath = path.join(__dirname, '..' , filePathToDelete); 
    fs.unlink(absolutePath, (err) => {
      if (err) {
        console.error(`Failed to delete file ${absolutePath}:`, err);
      }
    });

    res.json({ msg: 'Photo deleted successfully' });

  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

router.get('/:user_id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.user_id).select('-password');
    if (!user) {
      return res.status(404).json({ msg: 'Profile not found' });
    }
    res.json(user);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Profile not found' });
    }
    res.status(500).send('Server Error');
  }
});

export default router;
