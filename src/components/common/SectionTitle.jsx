import React from 'react';
import './SectionTitle.scss';

// label, title, desc 모두 선택. title은 문자열 또는 배열(배열이면 줄바꿈).
const SectionTitle = ({ label, title, desc }) => {
  const lines = Array.isArray(title) ? title : [title];

  return (
    <div className="section-title">
      {label && <p className="section-title__label">{label}</p>}
      <h2 className="section-title__title">
        {lines.map((line, i) => (
          <span key={i} className="section-title__line">
            {line}{' '}
          </span>
        ))}
      </h2>
      {desc && <p className="section-title__desc">{desc}</p>}
    </div>
  );
};

export default SectionTitle;
