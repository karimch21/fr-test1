import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import NewsDetail from '../components/NewsDetail';


const NewsDetailPage = () => {
  const { id } = useParams();
  const [newsItem, setNewsItem] = useState(null);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}news.json`)
      .then(res => res.json())
      .then(data => {
        const item = data.find(n => n.id === parseInt(id));
        setNewsItem(item);
      });
  }, [id]);

  if (!newsItem) return <div className='loading-box container'><p>Загрузка новостей...</p></div>;

  return (
    <div>
      <NewsDetail news={newsItem} />

    </div>);
};

export default NewsDetailPage;
