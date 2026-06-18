import React, { useState } from 'react';
import axios from 'axios';
import Catalog from './Catalog';
import Calendar from './Calendar';
import './App.css';

function App() {
  const [isLoginView, setIsLoginView] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState('catalog');
  const [selectedFlower, setSelectedFlower] = useState(null);
  const [likedFlowers, setLikedFlowers] = useState([]);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/login', { email, password });
      setCurrentUser(response.data.user);
      setMessage('');
    } catch (error) {
      setMessage(error.response?.data?.error || 'Ошибка входа. Проверьте данные.');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/register', { name, email, password });
      setMessage(response.data.message || 'Регистрация успешна! Теперь войдите.');
      setIsLoginView(true);
      setName('');
      setPassword('');
    } catch (error) {
      setMessage(error.response?.data?.error || 'Ошибка регистрации');
    }
  };

  const fullFlowersList = [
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

  const favoriteFlowers = fullFlowersList.filter(flower => likedFlowers.includes(flower.id));
    if (currentUser) {
    return (
      <div className="main-app">
        <div className="top-nav">
          <div className="left-nav-icons">
            <button className={`nav-icon-btn ${activeTab === 'calendar' ? 'active' : ''}`} onClick={() => { setActiveTab('calendar'); setSelectedFlower(null); }}>📅</button>
            <button className={`nav-icon-btn ${activeTab === 'favorites' ? 'active' : ''}`} onClick={() => { setActiveTab('favorites'); setSelectedFlower(null); }}>📋</button>
          </div>
          <div className="right-nav-icons">
            <button className={`nav-icon-btn ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => { setActiveTab('profile'); setSelectedFlower(null); }}>👤</button>
            <button className={`nav-icon-btn ${activeTab === 'catalog' && !selectedFlower ? 'active' : ''}`} onClick={() => { setActiveTab('catalog'); setSelectedFlower(null); }}>🏠</button>
          </div>
        </div>

        {selectedFlower ? (
          <div className="care-page-container">
            <button className="back-arrow-btn" onClick={() => setSelectedFlower(null)}>↩</button>
            <div className="care-page-content">
              <div className="care-left-column">
                <div className="care-flower-item-container">
                  <img src="/pin.png" alt="pin" className="binder-pin-img-large" />
                  <div className="care-flower-card">
                    <div className="care-flower-image-window">
                      <img src={selectedFlower.img} alt="" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="care-right-column">
                <div className="care-flower-title-tag">{selectedFlower.name}</div>
                <div className="care-text-notepad">
                  <img src="/pin.png" alt="pin" className="notepad-pin-img" />
                  <p>{selectedFlower.care}</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="banner-container">
              <h1 className="banner-text">
                {activeTab === 'favorites' ? 'Favorites' : 'Flowers'}
              </h1>
            </div>
            
            <div className="content-container">
              {activeTab === 'catalog' && (
                <Catalog 
                  setSelectedFlower={setSelectedFlower} 
                  likedFlowers={likedFlowers} 
                  setLikedFlowers={setLikedFlowers} 
                />
              )}
              
              {activeTab === 'favorites' && (
                <div className="flowers-grid">
                  {favoriteFlowers.map(flower => (
                    <div key={flower.id} className="flower-item-container">
                      <img src="/pin.png" alt="pin" className="binder-pin-img" />
                      <div className="flower-card">
                        <button className="fav-btn" onClick={() => setLikedFlowers(likedFlowers.filter(id => id !== flower.id))}>❤️</button>
                        <div className="flower-image-window">
                          <img src={flower.img} alt="" />
                        </div>
                      </div>
                      <button className="flower-name-tag" onClick={() => setSelectedFlower(flower)}>
                        {flower.name}
                      </button>
                    </div>
                  ))}
                  {favoriteFlowers.length === 0 && (
                    <p style={{ gridColumn: '1/-1', textAlign: 'center', color: '#522b2b', marginTop: '30px' }}>Ты ещё не добавила ни одного цветка в избранное 🤍</p>
                  )}
                </div>
              )}
              
              {activeTab === 'calendar' && <Calendar />}

              {activeTab === 'profile' && (
                <div className="profile-container">
                  <div className="profile-card">
                    <img src="/pin.png" alt="pin" className="profile-main-pin" />
                    <h2>👤 Мой аккаунт</h2>
                    <div className="profile-info-fields">
                      <div className="profile-field-paper">
                        <img src="/pin.png" alt="pin" className="field-pin-img" />
                        <span><strong>Имя пользователя:</strong> {currentUser.name}</span>
                      </div>
                      <div className="profile-field-paper">
                        <img src="/pin.png" alt="pin" className="field-pin-img" />
                        <span><strong>Email:</strong> {currentUser.email}</span>
                      </div>
                    </div>
                    <button className="profile-logout-btn" onClick={() => { setCurrentUser(null); setActiveTab('catalog'); }}>выйти из аккаунта</button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>{isLoginView ? 'Добро пожаловать!' : 'Создать аккаунт'}</h2>
        <div className="flower-logo">🌸</div>
        
        {message && <p className="notification">{message}</p>}
        
        <form onSubmit={isLoginView ? handleLogin : handleRegister}>
          {!isLoginView && (
            <input 
              type="text" 
              placeholder="имя" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
            />
          )}
          
          <input type="email" placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button type="submit">{isLoginView ? 'войти' : 'зарегистрироваться'}</button>
        </form>
        
        <p className="toggle-link" onClick={() => { setIsLoginView(!isLoginView); setMessage(''); }}>
          {isLoginView ? 'Нет аккаунта? Зарегистрироваться' : 'Уже есть аккаунт? Войти'}
        </p>
      </div>
    </div>
  );
}

export default App;
