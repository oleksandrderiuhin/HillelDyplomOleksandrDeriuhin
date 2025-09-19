import { useCallback } from 'react';
import axios from 'axios';

const useProfileUpdate = (loadUser, navigate, aboutMe, interests, goal, city, currentPhotos, setMsg, setError) => {
  const handleSave = useCallback(async (e) => {
    e.preventDefault();
    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': localStorage.getItem('token'),
        },
      };
      const res = await axios.put('/api/profile', {
        bio: aboutMe,
        interests: interests,
        goal,
        location: city,
        photos: currentPhotos,
      }, config);
      setMsg(res.data.msg || 'Profile updated successfully!');
      setError('');
      await loadUser(); 
      navigate('/profile'); 
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to update profile.');
      setMsg('');
    }
  }, [loadUser, navigate, aboutMe, interests, goal, city, currentPhotos, setMsg, setError]);

  return handleSave;
};

export default useProfileUpdate;
