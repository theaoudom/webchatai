// Language learning is hidden for now: no links point here, it isn't in the sitemap,
// and search engines are asked not to index it. The pages keep their old look.
export const metadata = {
  robots: { index: false, follow: false },
};

export default function LearnLayout({ children }) {
  return <div className="legacy legacy-page">{children}</div>;
}
