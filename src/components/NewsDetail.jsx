import React from 'react';
import '../styles/NewsDetail.scss'

const NewsDetail = ({ news }) => {
  return (
    <div className="news-detail container">
      <div className="news-detail__inner">
        <div className="news-detail__img">
          <img src={import.meta.env.BASE_URL + news.img} alt="" />
        </div>
        <div className="news-detail__content">
          <div className='news-detail__title'>{news.title}</div>
          <div className='news-detail__date'>{news.date}</div>
          <div className='news-detail__text'>{news.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}</div>
        </div>
      </div>
    </div>
  );
};

export default NewsDetail;
