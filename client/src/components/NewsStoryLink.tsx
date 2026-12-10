import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { NewsListItem } from "../features/news/types";
import { newsOpensExternally } from "../features/news/utils";

type NewsStoryLinkProps = {
  article: NewsListItem;
  className?: string;
  children: ReactNode;
};

export function NewsStoryLink({ article, className, children }: NewsStoryLinkProps) {
  if (newsOpensExternally(article) && article.externalUrl) {
    return (
      <a
        href={article.externalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link to={`/news/${article.slug}`} className={className}>
      {children}
    </Link>
  );
}