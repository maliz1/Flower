import React, { useState } from 'react';

function Calendar() {
  // 1. Хранилище дат. По умолчанию берём сегодняшний день
  const [currentDate, setCurrentDate] = useState(new Date());
  const [markedDays, setMarkedDays] = useState({});
  const [selectedDay, setSelectedDay] = useState(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Названия месяцев для шапки
  const monthNames = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ];

  // Дни недели для шапки таблицы
  const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

  // Высчитываем, сколько дней в текущем месяце
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Высчитываем, с какого дня недели начинается месяц (0 - Пн, 1 - Вт... 6 - Вс)
  let firstDayIndex = new Date(year, month, 1).getDay() - 1;
  if (firstDayIndex === -1) firstDayIndex = 6; // Корректируем воскресенье

  // Переключение месяцев назад и вперёд
  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  // Логика закрашивания
  const handleDayClick = (dayNum) => {
    // Создаем уникальный ключ для дня, например "2026-06-15"
    const dateKey = `${year}-${month + 1}-${dayNum}`;
    setSelectedDay({ num: dayNum, key: dateKey });
  };

  const markDay = (actionType) => {
    if (!selectedDay) return;
    const { key } = selectedDay;

    if (markedDays[key] === actionType) {
      const updatedDays = { ...markedDays };
      delete updatedDays[key];
      setMarkedDays(updatedDays);
    } else {
      setMarkedDays({ ...markedDays, [key]: actionType });
    }
    setSelectedDay(null);
  };

  // Собираем сетку календаря
  const gridCells = [];
  
  // Добавляем пустые ячейки в начале, если месяц начался не с понедельника
  for (let i = 0; i < firstDayIndex; i++) {
    gridCells.push(<div key={`empty-${i}`} className="calendar-day-box empty"></div>);
  }

  // Добавляем реальные дни месяца
  for (let day = 1; day <= daysInMonth; day++) {
    const dateKey = `${year}-${month + 1}-${day}`;
    const dayStatus = markedDays[dateKey]; // Проверяем, покрашен ли день

    gridCells.push(
      <div 
        key={`day-${day}`} 
        className={`calendar-day-box ${dayStatus ? dayStatus : ''} ${selectedDay?.num === day ? 'active-click' : ''}`}
        onClick={() => handleDayClick(day)}
      >
        <span className="day-number">{day}</span>
      </div>
    );
  }

  return (
    <div className="calendar-screen">
      
      {/* Шапка календаря со стрелочками и названием месяца */}
      <div className="calendar-header-nav">
        <button className="nav-month-btn" onClick={prevMonth}>←</button>
        <h2>{monthNames[month]} {year}</h2>
        <button className="nav-month-btn" onClick={nextMonth}>→</button>
      </div>
      
      {/* Подсказка цветов ухода */}
      <div className="calendar-legend">
        <div className="legend-item"><span className="dot water"></span> Синий — Полив</div>
        <div className="legend-item"><span className="dot spray"></span> Розовый — Опрыскивание</div>
        <div className="legend-item"><span className="dot fertilizer"></span> Желтый — Удобрение</div>
      </div>

      {/* Оболочка самого календаря */}
      <div className="calendar-container-box">
        {/* Ряд с днями недели */}
        <div className="weekdays-grid">
          {weekDays.map(d => <div key={d} className="weekday-name">{d}</div>)}
        </div>

        {/* Основная сетка дней */}
        <div className="calendar-grid">
          {gridCells}
        </div>
      </div>

      {/* Меню выбора действия */}
      {selectedDay && (
        <div className="action-popup-overlay" onClick={() => setSelectedDay(null)}>
          <div className="action-popup-content" onClick={(e) => e.stopPropagation()}>
            <h3>{selectedDay.num} {monthNames[month]}: что сделано?</h3>
            <div className="popup-buttons">
              <button className="action-select-btn water-btn" onClick={() => markDay('water')}>💧 Полив</button>
              <button className="action-select-btn spray-btn" onClick={() => markDay('spray')}>💨 Опрыскивание</button>
              <button className="action-select-btn fertilizer-btn" onClick={() => markDay('fertilizer')}>🧪 Удобрение</button>
            </div>
            <button className="popup-close-btn" onClick={() => setSelectedDay(null)}>отмена</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Calendar;
