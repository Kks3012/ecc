import Link from 'next/link';
import { client } from '@/sanity/lib/client';
import AnimatedBlock from '@/components/AnimatedBlock';

interface InfoBlock {
  _key: string;
  heading: string;
  text: string;
}

interface OppReference {
  _id: string;
  title: string;
  slug: { current: string };
  description?: string;
}

interface HomePageData {
  title?: string;
  blocks?: InfoBlock[];
  opps?: OppReference[];
}

async function getHomePageData(): Promise<HomePageData | null> {
  const query = `*[_type == "homePage"][0]{
    title,
    blocks,
    opps[]->{
      _id,
      title,
      slug,
      description
    }
  }`;
  return await client.fetch(query, {}, { next: { revalidate: 10 } });
}

export default async function HomePage() {
  const data = await getHomePageData();

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-16 px-6 max-w-5xl mx-auto space-y-16">
      <header className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-indigo-400">
          {data?.title || 'Elective Courses Catalogue (ECC)'}
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Каталог вибіркових дисциплін для здобувачів освіти
        </p>
      </header>

      {/* Інформаційні блоки */}
      <section className="space-y-8">
        {data?.blocks?.map((block) => (
          <AnimatedBlock
            key={block._key}
            className="p-6 md:p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl"
          >
            <h2 className="text-2xl font-bold mb-3 text-indigo-300">{block.heading}</h2>
            <p className="text-slate-300 leading-relaxed">{block.text}</p>
          </AnimatedBlock>
        ))}
      </section>

      {/* Блоки посилань на 2 ОПП */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-center mb-8">Освітньо-професійні програми</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {data?.opps?.map((opp) => (
            <AnimatedBlock key={opp._id}>
              <Link
                href={`/opp/${opp.slug?.current}`}
                className="block p-8 rounded-2xl bg-gradient-to-br from-indigo-900/40 to-slate-900 border border-indigo-500/30 hover:border-indigo-500 transition-all duration-300 shadow-lg hover:shadow-indigo-500/10 group h-full"
              >
                <h3 className="text-2xl font-bold text-slate-100 group-hover:text-indigo-400 transition-colors mb-3">
                  {opp.title}
                </h3>
                {opp.description && (
                  <p className="text-slate-400 text-sm leading-relaxed">{opp.description}</p>
                )}
                <div className="mt-6 flex items-center text-indigo-400 font-semibold group-hover:translate-x-2 transition-transform">
                  Переглянути програми &rarr;
                </div>
              </Link>
            </AnimatedBlock>
          ))}
        </div>
      </section>
    </main>
  );
}