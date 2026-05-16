export const playClickSound = () => {
  const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3'); // A soft, pleasant click/blip
  audio.volume = 0.2;
  audio.play().catch(err => console.log('Audio play blocked:', err));
};

export const playTransitionSound = () => {
  const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3'); // A soft chime
  audio.volume = 0.15;
  audio.play().catch(err => console.log('Audio play blocked:', err));
};
