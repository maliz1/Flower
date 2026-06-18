import React, { useState } from 'react';

// Принимаем лайки сверху от родителя App.js
function Catalog({ setSelectedFlower, likedFlowers, setLikedFlowers }) {
  const [searchQuery, setSearchQuery] = useState('');

  const flowersList = [
    { id: 1, name: 'Роза кустовая', img: '/rose.png', care: 'Полив: раз в неделю, в жару – дважды. Лейте строго под корень, избегая попадания воды на листья. Подкормка: Весной нужны азотные удобрения, во время цветения и осенью – фосфорно-калийные. Рыхление: После полива слегка рыхлите почву или используйте мульчу.' },
    { id: 2, name: 'Антуриум', img: '/anthurium.png', care: 'Полив: умеренный, после просыхания почвы. Опрыскивание: любит влажный воздух.' },
    { id: 3, name: 'Лилия', img: '/lily.png', care: 'Полив: обильный во время цветения. Опрыскивание: не требуется, беречь цветы от воды.' },
    { id: 4, name: 'Альстромерия', img: '/alstromeria.png', care: 'Полив: регулярный, без застоя воды. Подкормка: калийными удобрениями.' },
    { id: 5, name: 'Гербера', img: '/gerbera.png', care: 'Полив: теплый, строго в край горшка. Опрыскивание: только воздух вокруг.' },
    { id: 6, name: 'Гладиолус', img: '/gladiolus.png', care: 'Полив: обильный раз в неделю. Рыхление почвы обязательно после полива.' },
    { id: 7, name: 'Гортензия', img: '/flower7.png', care: 'Полив: очень частый и обильный. Подкормка: специальная для кислых почв.' },
    { id: 8, name: 'Гвоздика', img: '/carnation.png', care: 'Полив: умеренный, не терпит переувлажнения. Светолюбивое растение.' },
    { id: 9, name: 'Тюльпан', img: '/tulip.png', care: 'Полив: регулярный во время роста. После увядания полив прекращают.' },
    { id: 10, name: 'Лотос', img: '/lotus.png', care: 'Уход: растет только в воде. Требует постоянного тепла и яркого солнца.' }
  ];

  const toggleLike = (flowerId, e) => {
    e.stopPropagation();
    if (likedFlowers.includes(flowerId)) {
      setLikedFlowers(likedFlowers.filter(id => id !== flowerId));
    } else {
      setLikedFlowers([...likedFlowers, flowerId]);
    }
  };

  const filteredFlowers = flowersList.filter(flower => 
    flower.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div className="search-box">
        <input 
          type="text" 
          placeholder="🔍 Search" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="flowers-grid">
        {filteredFlowers.map(flower => {
          const isLiked = likedFlowers.includes(flower.id);

          return (
            <div key={flower.id} className="flower-item-container">
              <img src="/pin.png" alt="pin" className="binder-pin-img" />
              <div className="flower-card">
                <button className="fav-btn" onClick={(e) => toggleLike(flower.id, e)}>
                  {isLiked ? '❤️' : '🤍'}
                </button>
                <div className="flower-image-window">
                  <img src={flower.img} alt="" />
                </div>
              </div>
              <button className="flower-name-tag" onClick={() => setSelectedFlower(flower)}>
                {flower.name}
              </button>
            </div>
          );
        })}
      </div>

      <div className="pagination-container">
        <div className="page-circle">1</div>
        <button className="page-arrow-btn">→</button>
      </div>
    </>
  );
}

export default Catalog;
