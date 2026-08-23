'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import BottomNav from '@/components/layout/BottomNav';
import { categories } from '@/data/categories';

export default function CategoriesPage() {
  const router = useRouter();

  return (
    <div className="page">
      <div className="page-header">
        <button className="page-header-back" onClick={() => router.back()}>
          ←
        </button>
        <h1 className="page-header-title">All Categories</h1>
        <div style={{ width: '40px' }}></div>
      </div>

      <div className="page-content">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }} className="stagger-children">
          {categories.map((cat, index) => (
            <Link
              key={cat.id}
              href={`/services/${cat.id}`}
              className="category-card animate-fade-in-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div
                className="category-card-icon"
                style={{ background: `${cat.color}15` }}
              >
                {cat.emoji}
              </div>
              <div className="category-card-info">
                <div className="category-card-name">{cat.name}</div>
                <div className="category-card-desc">{cat.description}</div>
              </div>
              <span className="category-card-arrow">›</span>
            </Link>
          ))}
        </div>

        </div>
      </div>

      <BottomNav />
    </div>
  );
}
