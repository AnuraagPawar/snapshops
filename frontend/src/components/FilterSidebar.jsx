import React from 'react';

export default function FilterSidebar({ categories, onSelectCategory }) {
  return (
    <aside className="sidebar">
      <h4>Categories</h4>
      <ul>
        <li onClick={() => onSelectCategory('')}>All</li>
        {categories.map(c => <li key={c} onClick={()=>onSelectCategory(c)}>{c}</li>)}
      </ul>
    </aside>
  );
}
