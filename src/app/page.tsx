import type { Metadata } from 'next';
import { Suspense } from 'react';
import Header from '@/components/header.component';
import ProfileCardSkeleton from '@/components/profile-card-skeleton.component';
import ProfileCard from '@/components/profile-card.component';
import SearchFormSkeleton from '@/components/search-form-skeleton.component';
import SearchForm from '@/components/search-form.component';
import { APP_NAME, DEFAULT_QUERY } from '@/lib/constants';
import fetchGitHubUserProfile from '@/lib/fetch-github-user-profile';
import getQueryParam from '@/lib/get-query-param';

const Home = ({ searchParams }: PageProps<'/'>) => (
  <div>
    <Header />
    <main>
      <Suspense fallback={<SearchFormSkeleton />}>
        <Search searchParams={searchParams} />
      </Suspense>
      <Suspense fallback={<ProfileCardSkeleton />}>
        <Profile searchParams={searchParams} />
      </Suspense>
    </main>
  </div>
);

const Search = async ({ searchParams }: { searchParams: PageProps<'/'>['searchParams'] }) => {
  const params = await searchParams;
  const query = getQueryParam(params) || DEFAULT_QUERY;
  const res = await fetchGitHubUserProfile(query);
  return <SearchForm showErrorMessage={res.status === 'error'} errorMessage={res.status === 'error' ? res.message : ''} />;
};

const Profile = async ({ searchParams }: { searchParams: PageProps<'/'>['searchParams'] }) => {
  const params = await searchParams;
  const query = getQueryParam(params) || DEFAULT_QUERY;
  const res = await fetchGitHubUserProfile(query);
  return <ProfileCard data={res.data} />;
};

export async function generateMetadata({
  searchParams,
}: {
  searchParams: PageProps<'/'>['searchParams'];
}): Promise<Metadata> {
  const params = await searchParams;
  const query = getQueryParam(params);

  return {
    title: query ? `${query} | ${APP_NAME}` : APP_NAME,
  };
}

export default Home;
