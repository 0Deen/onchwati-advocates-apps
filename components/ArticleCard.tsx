import Link from "next/link";
import Photo from "./Photo";
import { formatDate, readingTime, type Article } from "@/lib/data";

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group">
      <Link href={`/insights/${article.slug}`} className="block">
        <Photo name={article.photo} className="aspect-[3/2]" />
        <p className="mt-5 text-sm font-semibold text-maroon">{article.category}</p>
        <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-ink group-hover:text-maroon">{article.title}</h3>
        <p className="mt-3 leading-relaxed text-muted">{article.desc}</p>
        <p className="mt-4 text-sm text-muted">
          <time dateTime={article.date}>{formatDate(article.date)}</time>, {readingTime(article)} min read
        </p>
        <span className="mt-3 inline-block text-[15px] font-semibold text-maroon underline-offset-4 group-hover:underline">Read article</span>
      </Link>
    </article>
  );
}
