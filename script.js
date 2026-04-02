const images = [
  'https://images.unsplash.com/photo-1605515298946-d062f2e9da53?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1400&q=80'
];

const primaryImage = document.querySelector('.primary-image');
const thumbs = document.querySelectorAll('.thumb');

thumbs.forEach((thumb, index) => {
  thumb.style.backgroundImage = `url('${images[index]}')`;

  thumb.addEventListener('click', () => {
    primaryImage.style.backgroundImage =
      `linear-gradient(to bottom, rgba(30, 58, 138, 0.15), rgba(15, 23, 42, 0.35)), url('${images[index]}')`;

    thumbs.forEach((item) => item.classList.remove('active'));
    thumb.classList.add('active');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();
