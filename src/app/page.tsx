import type { Metadata } from 'next';
import Header from '@/components/header.component';
import ProfileCard from '@/components/profile-card.component';
import SearchForm from '@/components/search-form.component';
import { APP_NAME, DEFAULT_QUERY } from '@/lib/constants';
import fetchGitHubUserProfile from '@/lib/fetch-github-user-profile';
import getQueryParam from '@/lib/get-query-param';

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const Home = async ({ searchParams }: Props) => {
  const params = await searchParams;
  const query = getQueryParam(params) || DEFAULT_QUERY;
  const res = await fetchGitHubUserProfile(query);

  return (
    <>
      <div>
        <Header />
        <main>
          <SearchForm showErrorMessage={res.status === 'error'} errorMessage={res.status === 'error' ? res.message : ''} />
          <ProfileCard data={res.data} />
        </main>
      </div>
    </>
  );
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;
  const query = getQueryParam(params);

  return {
    title: query ? `${query} | ${APP_NAME}` : APP_NAME,
  };
}

export default Home;
