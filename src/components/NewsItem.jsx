import React from 'react';
import { Link } from 'react-router-dom';

const NewsItem = ({ news }) => {
  return (

    <div className="news__item">
      <Link to={`/news/${news.id}`}>
        <div className="news__item-img">
          <img src={import.meta.env.BASE_URL + news.img} alt="" />
        </div>
        <div className="news__content">
          <div className="news__item-title">{news.title}</div>
          <p className='news__item-text'>{news.summary}</p>
          <div className='news__item-date'>{news.date}</div>
        </div>

      </Link>
    </div>

  );
};

export default NewsItem;
