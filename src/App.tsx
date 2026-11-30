import React, { useCallback, useEffect, useState } from 'react';
import { BookshelfPage } from './components/bookshelf/BookshelfPage';
import { BookSimulator } from './books/computer-engineering-for-babies/BookSimulator';
import { getBookBySlug } from './books/registry';

interface RouteState {
  view: 'shelf' | 'book';
  slug?: string;
}

function parseHashRoute(): RouteState {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  const match = hash.match(/^\/book\/([a-z0-9-]+)$/i);
  if (match) {
    const book = getBookBySlug(match[1]);
    if (book && book.status === 'available') {
      return { view: 'book', slug: book.slug };
    }
  }
  return { view: 'shelf' };
}

/**
 * Progressive enhancement wrapper for Directional View Transitions
 * following modern-web-guidance (directional-navigation-transitions).
 */
function runDirectionalTransition(
  updateDOM: () => void,
  direction: 'forward' | 'backward'
) {
  const docWithVT = document as Document & {
    startViewTransition?: (
      arg: (() => void) | { update: () => void; types?: string[] }
    ) => unknown;
  };

  if (typeof docWithVT.startViewTransition !== 'function') {
    updateDOM();
    return;
  }

  try {
    docWithVT.startViewTransition({
      update: updateDOM,
      types: [direction],
    });
  } catch {
    updateDOM();
  }
}

export const App: React.FC = () => {
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      const direction = next.view === 'book' ? 'forward' : 'backward';
      runDirectionalTransition(() => {
        setRoute(next);
      }, direction);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (route.view === 'book' && route.slug) {
      const book = getBookBySlug(route.slug);
      document.title = `${book?.title ?? 'Book'} | Kệ Sách Tương Tác STEM`;
    } else {
      document.title = 'Kệ Sách Tương Tác STEM | Computer Engineering for Babies';
    }
  }, [route]);

  const handleSelectBook = useCallback((slug: string) => {
    window.location.hash = `/book/${slug}`;
  }, []);

  const handleBackToShelf = useCallback(() => {
    window.location.hash = '/';
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden">
        Chuyển thẳng tới nội dung chính
      </a>
      {route.view === 'book' && route.slug === 'computer-engineering-for-babies' ? (
        <BookSimulator onBackToShelf={handleBackToShelf} />
      ) : (
        <BookshelfPage onSelectBook={handleSelectBook} />
      )}
    </>
  );
};
