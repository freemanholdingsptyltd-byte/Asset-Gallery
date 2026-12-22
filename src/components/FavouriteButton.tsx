import { Heart } from 'lucide-react';

interface FavouriteButtonProps {
  name: string;
  liked: boolean;
  onToggle: () => void;
  variant?: 'icon' | 'labeled';
  className?: string;
}

export default function FavouriteButton({
  name,
  liked,
  onToggle,
  variant = 'icon',
  className = '',
}: FavouriteButtonProps) {
  const label = liked ? `Remove ${name} from favourites` : `Add ${name} to favourites`;

  if (variant === 'labeled') {
    return (
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={liked}
        aria-label={label}
        className={`inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
          liked
            ? 'border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300 dark:hover:bg-rose-500/20'
            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-[#0b1120] dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-800 dark:hover:text-white'
        } ${className}`}
      >
        <Heart
          className={`h-3.5 w-3.5 ${
            liked
              ? 'fill-rose-500 text-rose-500 dark:fill-rose-400 dark:text-rose-400'
              : 'text-slate-400 dark:text-slate-500'
          }`}
          aria-hidden="true"
        />
        <span>{liked ? 'Saved' : 'Save'}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={liked}
      aria-label={label}
      className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
        liked
          ? 'text-rose-500 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10'
          : 'text-slate-400 hover:bg-slate-100 hover:text-rose-500 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-rose-400'
      } ${className}`}
    >
      <Heart
        className={`h-4 w-4 ${liked ? 'fill-current' : ''}`}
        aria-hidden="true"
      />
    </button>
  );
}
