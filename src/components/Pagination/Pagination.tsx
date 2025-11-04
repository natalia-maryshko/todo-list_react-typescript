import cn from 'classnames';
import React from 'react';
import './Pagination.scss';

function getNumbers(from: number, to: number): number[] {
  const numbers = [];

  for (let n = from; n <= to; n += 1) {
    numbers.push(n);
  }

  return numbers;
}

type Props = {
  total: number;
  perPage: number;
  currentPage: number;
  handlePageChange: (page: number) => void;
};

export const Pagination: React.FC<Props> = ({
  total,
  perPage,
  currentPage,
  handlePageChange,
}) => {
  const lastPage = Math.ceil(total / perPage);
  const pages = getNumbers(1, lastPage);
  const currentPageIsFirst = currentPage === 1;
  const currentPageIsLast = currentPage === lastPage;

  return (
    <div className="pagination">
      <div className="pagination__item">
        <button
          className={cn('pagination__button pagination__button--prev', {
            'pagination__button--disabled': currentPageIsFirst,
          })}
          disabled={currentPageIsFirst}
          onClick={() => handlePageChange(currentPage - 1)}
        />
      </div>

      <ul className="pagination__list">
        {pages.map(page => (
          <li key={page} className="pagination__item">
            <button
              className={cn('pagination__button', {
                'pagination__button--active': page === currentPage,
              })}
              onClick={() => handlePageChange(page)}
            >
              {page}
            </button>
          </li>
        ))}
      </ul>

      <div className="pagination__item">
        <button
          className={cn('pagination__button pagination__button--next', {
            'pagination__button--disabled': currentPageIsLast,
          })}
          disabled={currentPageIsLast}
          onClick={() => handlePageChange(currentPage + 1)}
        />
      </div>
    </div>
  );
};