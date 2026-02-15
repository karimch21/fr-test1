import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import './styles/App.scss';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import NewsDetailPage from './pages/NewsDetailPage';
import ContactForm from './components/ContactForm';
import Popup from './components/Popup';
import PhoneInput from './components/PhoneInput';

const App = () => {
  const [isOpenPopup, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    'name': '',
    'phone': '',
    'email': '',
    'accept': false
  });

  const [error, setErr] = useState({});
  const handleChange = (e) => {
    const val = e.target?.type == 'checkbox' ? e.target.checked : e.target?.value;
    setFormData({ ...formData, [e.target.name]: val });
  };
  const validate = () => {
    const valideData = {};

    if (!formData.name) valideData.name = 'Введите имя';
    if ((/[^a-zA-Zа-яА-Я]/.test(formData.name))) valideData.name = 'Имя должно содержать только буквы';
    if (!formData.email || !(/\S+@\S+\.\S+/).test(formData.email)) valideData.email = 'Введите корректную почту';
    if (formData.phone.length !== 18) valideData.phone = 'Номер заполнен не полностью';
    if (!formData.phone) valideData.phone = 'Введите номер телефона';
    if (!formData.accept) valideData.accept = 'Потдвердите обработку персональных данных';

    return valideData;
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const valideData = validate();
    setErr(valideData);

    if (Object.keys(valideData).length === 0) {
      console.log(formData);
      setFormData({ 'name': '', 'phone': '', 'email': '', 'accept': false });
    }
  };
  const location = useLocation();

  return (

    <div className="wrapper">
      <div className="content">
        <Header openPopup={() => setIsOpen(true)} />
        <div className='content__inner'>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/news/:id" element={<>
              <NewsDetailPage />
            </>} />
          </Routes>

        </div>
      </div>

      {location.pathname.startsWith("/news/") && <Footer />}

      <Popup isOpenPopup={isOpenPopup} onClose={() => setIsOpen(false)} popupTitle={'Связаться с нами'}>
        <form onSubmit={handleSubmit} className='popup__form' noValidate>
          <div className="wrap-inp">
            <input type="text" onChange={handleChange} value={formData.name} placeholder="Имя" name="name" />
            {error.name && <span className='inp-error'>{error.name}</span>}
          </div>
          <div className="wrap-inp">
            <PhoneInput value={formData.phone} onChange={(e) => setFormData({ ...formData, 'phone': e })}></PhoneInput>
            {error.phone && <span className='inp-error'>{error.phone}</span>}
          </div>
          <div className="wrap-inp">
            <input type="email" onChange={handleChange} value={formData.email} placeholder="E-mail" name="email" />

            {error.email && <span className='inp-error'>{error.email}</span>}
          </div>
          <label className="accept-inp">
            <div className="accept-inp__inner">
              <input type="checkbox" onChange={handleChange} checked={formData.accept} name="accept" />
              <div className='accept-inp__btn'></div>
              <span>Я согласен (-а) на обработку персональных данных</span>
            </div>
            {error.accept && <span className='inp-error'>{error.accept}</span>}
          </label>
          <button className="btn btn-send" type="submit"><span>Отправить</span> </button>
        </form>
      </Popup>
    </div>

  );
};

export default App;
