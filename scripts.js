(() => {
  const frames = document.querySelectorAll('.photo');
  frames.forEach((frame) => {
    const hasCustomVar = frame.style.getPropertyValue('--photo-image');
    const source = frame.dataset.photo || frame.getAttribute('src');

    if (!hasCustomVar && source) {
      frame.style.setProperty('--photo-image', `url('${source}')`);
      frame.removeAttribute('src');
    }
  });
})();