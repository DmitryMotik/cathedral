//карта
document.addEventListener('DOMContentLoaded', () => {
  const mapContainer = document.getElementById('yandex-map');

  if (mapContainer) {
    const mapScript = document.createElement('script');
    mapScript.type = 'text/javascript';
    mapScript.charset = 'utf-8';
    mapScript.async = true;
    mapScript.src = 'https://api-maps.yandex.ru/services/constructor/1.0/js/?um=constructor%3A62f7b1f00f5273c3cc541f52e3519ee14ece06f15c161e71b4a42a7c68e7a4ef&amp;width=475&amp;height=500&amp;lang=ru_RU&amp;scroll=true';

    mapContainer.appendChild(mapScript);
  }
});