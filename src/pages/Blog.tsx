import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import DisclaimerBanner from '@/components/DisclaimerBanner';
import SEOHead from '@/components/SEOHead';
import { Helmet } from 'react-helmet-async';
import { posts } from '@/content/posts';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

const Blog = () => {
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': 'https://drerickkaufman.com/blog#blog',
    name: 'Dr. Erick Kaufman, MD — Authority Blog',
    description:
      'Evidence-based articles on functional medicine, integrative care, medical cannabis policy, and healthcare systems from Dr. Erick Kaufman, MD.',
    url: 'https://drerickkaufman.com/blog',
    publisher: { '@id': 'https://drerickkaufman.com/#organization' },
    blogPost: posts.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      description: p.description,
      datePublished: p.date,
      author: { '@type': 'Person', name: p.author, '@id': 'https://drerickkaufman.com/#person' },
      url: `https://drerickkaufman.com/blog/${p.slug}`,
    })),
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Functional Medicine & Cannabis Authority Blog | Dr. Kaufman, MD"
        description="Evidence-based articles from Dr. Erick Kaufman, MD — functional medicine, integrative care, medical cannabis policy, and healthcare systems."
        keywords="functional medicine blog, integrative medicine articles, medical cannabis policy, Dr Erick Kaufman MD"
        canonical="https://drerickkaufman.com/blog"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(blogSchema)}</script>
      </Helmet>

      <Navigation />

      <main role="main" id="main-content">
        <section className="bg-gradient-to-br from-medical-primary/5 to-trust-blue/5 py-16 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm uppercase tracking-widest text-medical-primary font-semibold mb-3">
              Authority Hub · Articles
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-professional-navy mb-5 leading-tight">
              The kind of writing your doctor would actually trust
            </h1>
            <p className="text-lg text-medical-gray-700 max-w-2xl mx-auto leading-relaxed">
              Long-form, evidence-based articles from Dr. Erick Kaufman, MD — written for patients,
              families, and providers who want more than a marketing blog.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <ul className="space-y-10">
              {posts.map((post) => (
                <li
                  key={post.slug}
                  className="group border-b border-medical-gray-200 pb-10 last:border-b-0"
                >
                  <Link to={`/blog/${post.slug}`} className="block">
                    <div className="flex items-center gap-3 mb-3 text-xs">
                      {post.pillar && (
                        <Badge className="bg-medical-primary text-white hover:bg-medical-primary">
                          Pillar
                        </Badge>
                      )}
                      <span className="text-medical-gray-600 font-medium">{post.category}</span>
                      <span className="text-medical-gray-300">·</span>
                      <span className="flex items-center gap-1 text-medical-gray-600">
                        <Calendar className="h-3 w-3" aria-hidden="true" />
                        {new Date(post.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </span>
                      <span className="text-medical-gray-300">·</span>
                      <span className="flex items-center gap-1 text-medical-gray-600">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {post.readMinutes} min read
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-professional-navy group-hover:text-medical-primary transition-colors leading-tight mb-3">
                      {post.title}
                    </h2>
                    <p className="text-medical-gray-700 leading-relaxed mb-4">{post.excerpt}</p>
                    <span className="inline-flex items-center gap-1 text-medical-primary font-medium">
                      Read article
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            {posts.length === 1 && (
              <p className="text-center text-medical-gray-600 text-sm mt-12">
                More pillar articles publishing weekly. Want them in your inbox?{' '}
                <Link to="/content-library" className="text-medical-primary underline">
                  Join the waitlist
                </Link>
                .
              </p>
            )}
          </div>
        </section>
      </main>

      <DisclaimerBanner />
      <Footer />
    </div>
  );
};

export default Blog;
