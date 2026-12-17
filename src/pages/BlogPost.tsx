import shareImage from '@/assets/dr-erick-kaufman-share.jpg.asset.json';
import { formatPostDate } from '@/lib/dates';
import { useParams, Link, Navigate } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import DisclaimerBanner from '@/components/DisclaimerBanner';
import SEOHead from '@/components/SEOHead';
import { Helmet } from 'react-helmet-async';
import { getPost } from '@/content/posts';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';

const SHARE_IMAGE = `https://drerickkaufman.com${shareImage.url}`;

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPost(slug) : undefined;

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const url = `https://drerickkaufman.com/blog/${post.slug}`;
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': ['MedicalWebPage', 'Article'],
    headline: post.title,
    name: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: 'en-US',
    image: SHARE_IMAGE,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    author: {
      '@type': 'Person',
      '@id': 'https://drerickkaufman.com/#person',
      name: post.author,
      url: 'https://drerickkaufman.com/about',
    },
    reviewedBy: { '@id': 'https://drerickkaufman.com/#person' },
    publisher: { '@id': 'https://drerickkaufman.com/#organization' },
    keywords: post.tags.join(', '),
    articleSection: post.category,
    audience: { '@type': 'MedicalAudience', audienceType: post.clinician ? 'Clinician' : 'Patient' },
    isFamilyFriendly: true,
    citation: 'Based on peer-reviewed clinical literature current as of publication date.',
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://drerickkaufman.com/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://drerickkaufman.com/blog' },
      { '@type': 'ListItem', position: 3, name: post.title, item: url },
    ],
  };

  const Content = post.Component;

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title={post.title}
        description={post.description}
        keywords={post.tags.join(', ')}
        canonical={url}
      />
      <Helmet>
        <meta property="og:type" content="article" />
        <meta property="article:published_time" content={post.date} />
        <meta property="article:author" content={post.author} />
        <meta property="article:section" content={post.category} />
        {post.tags.map((t) => (
          <meta key={t} property="article:tag" content={t} />
        ))}
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <Navigation />

      <main role="main" id="main-content">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 text-sm text-medical-gray-600"
          >
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link to="/" className="hover:text-medical-primary hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-medical-gray-400">/</li>
              <li>
                <Link to="/blog" className="hover:text-medical-primary hover:underline">
                  Blog
                </Link>
              </li>
              <li aria-hidden="true" className="text-medical-gray-400">/</li>
              <li className="text-professional-navy font-medium truncate max-w-[60ch]" aria-current="page">
                {post.title}
              </li>
            </ol>
          </nav>

          <Link
            to="/blog"
            className="inline-flex items-center gap-1 text-medical-primary text-sm font-medium mb-8 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All articles
          </Link>

          <header className="mb-10 pb-8 border-b border-medical-gray-200">
            <p className="text-sm uppercase tracking-widest text-medical-primary font-semibold mb-3">
              {post.category}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-professional-navy mb-5 leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-medical-gray-600">
              <span className="font-medium text-professional-navy">{post.author}</span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {formatPostDate(post.date)}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {post.readMinutes} min read
              </span>
            </div>
          </header>

          <div className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-headings:text-professional-navy prose-h2:mt-12 prose-h2:mb-4 prose-h2:text-2xl sm:prose-h2:text-3xl prose-a:text-medical-primary prose-a:no-underline hover:prose-a:underline prose-strong:text-professional-navy prose-blockquote:border-medical-primary prose-blockquote:text-medical-gray-700 prose-li:my-1">
            <Content />
          </div>

          {!post.clinician && (
          <aside className="mt-16 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-medical-primary/5 to-trust-blue/5 border border-medical-primary/10">
            <p className="text-xs uppercase tracking-widest text-medical-primary font-semibold mb-2">
              Next step
            </p>
            <h2 className="text-xl font-bold text-professional-navy mb-2">
              Want the vetting done for you?
            </h2>
            <p className="text-medical-gray-700 mb-4">
              Every provider in the Holistically Rx network has already been evaluated against the
              seven questions above. Independent, licensed, transparent.
            </p>
            <Link
              to="/holistically-rx"
              className="inline-flex items-center gap-1 text-medical-primary font-medium hover:underline"
            >
              Explore Holistically Rx →
            </Link>
          </aside>
          )}
        </article>
      </main>

      <DisclaimerBanner />
      <Footer />
    </div>
  );
};

export default BlogPost;
