import React from 'react';

export default function Pagination({ page, pages, onChange }) {
  const numbers = Array.from({length:pages}, (_,i)=>i+1);
  return (
    <div className="pagination">
      {numbers.map(n => <button key={n} className={n===page?'active':''} onClick={()=>onChange(n)}>{n}</button>)}
    </div>
  );
}
