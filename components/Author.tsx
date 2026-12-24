
import Link from "next/link";

type AuthorProps = {
  slug: string;
  name: string;
  title?: string;
  bio: string;
  instagram?: string;
  website?: string;
  email?: string;
};

export default function Author({
  slug,
  name,
  title,
  bio,
  instagram,
  website,
  email,
}: AuthorProps) {
  return (
    <section className="mt-10 border-t border-neutral-300 pt-6">
      <p className="text-[10px] tracking-[0.2em] text-neutral-400">
        AUTHOR
      </p>

      <div className="mt-5">
        <Link
          href={`/authors/${slug}`}
          className="inline-block text-[15px] font-serif transition-opacity hover:opacity-50"
        >
          {name}
        </Link>

        {title && (
          <p className="mt-1 text-[11px] text-neutral-400">
            {title}
          </p>
        )}

        <p className="mt-3 whitespace-pre-line text-[12px] leading-[2.1] text-neutral-500">
          {bio}
        </p>

        {(instagram || website || email) && (
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {instagram && (
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] tracking-[0.05em] text-neutral-500 underline underline-offset-4 transition-opacity hover:opacity-50"
              >
                Instagram ↗
              </a>
            )}

            {website && (
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] tracking-[0.05em] text-neutral-500 underline underline-offset-4 transition-opacity hover:opacity-50"
              >
                Website ↗
              </a>
            )}

            {email && (
              <a
                href={`mailto:${email}`}
                className="text-[11px] tracking-[0.05em] text-neutral-500 underline underline-offset-4 transition-opacity hover:opacity-50"
              >
                Contact ↗
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
