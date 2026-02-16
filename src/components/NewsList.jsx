import React, { useEffect, useState } from 'react';
import NewsItem from './NewsItem';
import '../styles/NewsList.scss';

const NewsList = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      fetch(`${import.meta.env.BASE_URL}news.json`)
        .then(res => res.json())
        .then(data => {
          setNews(data);
          setLoading(false);
        });
    }, 1000);
  }, []);

  if (loading) return <div className='loading-box container'><p>Загрузка новостей...</p></div>;

  return (
    <div className="news-list">
      <div className="container">
        <div className='page-title'>НОВОСТИ</div>
        <div className="news">
          {news.map(item => (
            <NewsItem key={item.id} news={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsList;
