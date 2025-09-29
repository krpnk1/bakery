document.addEventListener('DOMContentLoaded', function () {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', function () {
      // Знімаємо active з усіх кнопок
      filterButtons.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const category = this.textContent.trim();
      productCards.forEach(card => {
        // Визначаємо категорію товару по alt
        const alt = card.querySelector('img').alt;
        if (category === 'Усі') {
          card.classList.remove('hidden');
        } else if (
          (category === 'Круасани' && alt.includes('Круасан')) ||
          (category === 'Печиво' && alt.includes('Печиво')) ||
          (category === 'Хліб' && alt.includes('Хліб'))
        ) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
});
