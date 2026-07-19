"use client";

import { motion } from "framer-motion";
import PhotoPlaceholder from "./PhotoPlaceholder";

type Post = { title: string; category: string; read: string; hue: string; photo?: string | null };

export default function Blog({ posts }: { posts: Post[] }) {
  return (
    <section className="py-32 bg-bone">
      <div className="max-w-wrap mx-auto px-6 md:px-12">
        <div className="flex flex-wrap justify-between items-end gap-6 mb-14">
          <div>
            <div className="eyebrow mb-4">From the Journal</div>
            <h2 className="font-serif text-[clamp(30px,3.8vw,50px)] max-w-lg">
              Guidance for buyers, sellers, and investors.
            </h2>
          </div>
          <a href="#" className="font-mono text-[12px] uppercase tracking-[0.08em] text-slate hover:text-ember border-b border-transparent hover:border-ember transition-colors">
            Visit the journal →
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.a
              href="#"
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group block"
            >
              <div className="relative h-52 mb-5 overflow-hidden border border-line-dark">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                  <PhotoPlaceholder src={post.photo ?? undefined} hue={post.hue} alt={post.title} />
                </div>
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-ember mb-2">
                {post.category} · {post.read}
              </div>
              <h3 className="font-serif text-xl leading-snug group-hover:text-ember transition-colors">
                {post.title}
              </h3>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
