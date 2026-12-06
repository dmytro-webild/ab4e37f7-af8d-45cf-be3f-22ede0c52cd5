import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Post = { title: string; description?: string; category?: string; date?: string; imageSrc: string; imageAlt?: string; href?: string };

type BlogUpdateCardsProps = {
  tag?: string;
  title?: string;
  titleMuted?: string;
  description?: string;
  items?: Post[];
  secondaryButton?: { text: string; href: string };
  className?: string;
};

const DEFAULT_ITEMS: Post[] = [
  { title: "How we cut invoice chasing to zero", description: "One workflow, three apps and no more Friday reminders.", category: "Case study", date: "Oct 21, 2026", imageSrc: "https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg?auto=compress&w=800" },
  { title: "What to automate first", description: "The simple test we run before we build anything.", category: "Guide", date: "Oct 8, 2026", imageSrc: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&w=800" },
  { title: "Approvals that do not wait in an inbox", description: "Why branching beats one long chain of steps.", category: "Notes", date: "Sep 30, 2026", imageSrc: "https://images.pexels.com/photos/18999381/pexels-photo-18999381.jpeg?auto=compress&w=800" },
];

const BlogUpdateCards = ({
  tag = "Journal",
  title = "Notes from the studio,",
  titleMuted = "written by the builders.",
  description,
  items = DEFAULT_ITEMS,
  secondaryButton = { text: "All articles", href: "#" },
  className,
}: BlogUpdateCardsProps) => (
  <section aria-label={tag || "Blog"} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
    <div className="mx-auto w-[var(--container)]">
      <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col items-start">
          {tag && (
            <div className="flex items-center gap-2">
              <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
              <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent">{tag}</p>
            </div>
          )}
          <TwoToneSweepTitle title={title} muted={titleMuted} className="mt-3 text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium" />
          {description && <p className="mt-4 max-w-[34rem] text-balance text-[length:var(--text-body-lg)] text-muted-foreground">{description}</p>}
        </div>
        {secondaryButton && (
          <a href={secondaryButton.href} className="btn-secondary inline-flex h-11 shrink-0 items-center justify-center px-4 rounded-[var(--radius-button)] text-[length:var(--text-small)]">
            {secondaryButton.text}
          </a>
        )}
      </div>
      <div className="mt-[clamp(2.5rem,4vw,4rem)] grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {items.map((post, i) => (
          <AppearOnScroll key={post.title + i} variant="fade" delay={i * 0.08} className="h-full">
            <a href={post.href ?? "#"} className="group kit-card flex h-full flex-col gap-4 p-4 lg:p-5">
              <div className="kit-card aspect-[16/10] overflow-hidden rounded-[var(--radius-image)]">
                <Media src={post.imageSrc} alt={post.imageAlt ?? ""} loading="lazy" decoding="async" className="h-full w-full rounded-[var(--radius-image)] object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-3 px-2 pb-2">
                <div className="flex flex-wrap items-center gap-3">
                  {post.category && (
                    <div className="kit-chip inline-flex items-center gap-1.5 rounded-full px-2.5 py-1">
                      <div aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                      <p className="whitespace-nowrap text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase">{post.category}</p>
                    </div>
                  )}
                  {post.date && <p className="whitespace-nowrap text-[length:var(--text-small)] text-muted-foreground">{post.date}</p>}
                </div>
                <h3 className="text-balance text-[length:var(--text-h3)] font-medium leading-snug transition-colors duration-[var(--dur-fast)] group-hover:text-muted-foreground">{post.title}</h3>
                {post.description && <p className="text-[length:var(--text-body)] leading-relaxed text-muted-foreground">{post.description}</p>}
              </div>
            </a>
          </AppearOnScroll>
        ))}
      </div>
    </div>
  </section>
);

export default BlogUpdateCards;
