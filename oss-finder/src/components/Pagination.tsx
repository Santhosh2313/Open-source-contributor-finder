import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  onNext: () => void;
  onPrevious: () => void;
  loading: boolean;
}

const Pagination: React.FC<PaginationProps> = ({ 
  hasNextPage, 
  hasPreviousPage, 
  onNext, 
  onPrevious,
  loading 
}) => {
  if (!hasNextPage && !hasPreviousPage) return null;

  return (
    <div className="pagination">
      <button 
        onClick={onPrevious} 
        disabled={!hasPreviousPage || loading}
        className="pagination-btn"
      >
        <ChevronLeft size={20} />
        Previous
      </button>
      <button 
        onClick={onNext} 
        disabled={!hasNextPage || loading}
        className="pagination-btn"
      >
        Next
        <ChevronRight size={20} />
      </button>
    </div>
  );
};

export default Pagination;
