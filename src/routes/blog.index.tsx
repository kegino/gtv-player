import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { POSTS } from "@/content/posts";

const TITLE = "Blog GTV Player — Guias, Código 98653 e Tutoriais 4K";
const DESCRIPTION =
  "Blog GTV Player: artigos práticos sobre instalação com código 98653, Google TV, Android TV, Smart TV Samsung/LG, Fire Stick e ajustes 4K H265.";

export const Route = createFileRoute("/blog/")({
  head: () => pageMeta({ title: TITLE, description: DESCRIPTION, path: "/blog" }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <div className="pt-24">
      <div className="container-page py-14">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Blog" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Blog GTV Player"
          title={<>Guias práticos para dominar o <span className="gradient-text">GTV Player</span></>}
          description="Tutoriais escritos pela nossa equipe técnica para instalar com o código 98653, ajustar H265 e assistir em 4K sem buffering."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((post) => (
            <Link
              key={post.slug}
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="group glass-card rounded-2xl overflow-hidden flex flex-col transition-all hover:-translate-y-1 hover:border-primary/30"
            >
              <div className="aspect-[16/10] overflow-hidden bg-secondary">
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  loading="lazy"
                  decoding="async"
                  width={1600}
                  height={1000}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">{post.category}</span>
                <h2 className="mt-2 font-display text-lg font-bold leading-snug group-hover:text-primary transition-colors">{post.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2 flex-1">{post.description}</p>
                <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
                  <span aria-hidden="true">•</span>
                  <span className="flex items-center gap-1"><Clock className="size-3" aria-hidden="true" /> {post.readTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
