import type { Metadata } from 'next';
import Wrapper from '@/layouts/Wrapper';
import Home from '@/layouts/homepage';
import { fetchApiMasterLocation } from '@/api/master-location.api';
import { fetchApiFeedbackList } from '@/api/feedback.api';
import { IFeedback } from '@/libs/interfaces';

export const revalidate = 300;

export const metadata: Metadata = {
  title:
    'Jakarta Asia Property | PT Jardine Asia Pacific — Property Consultant & Office Space Jakarta',
  description:
    'Jakarta Asia Property, a subsidiary of PT Jardine Asia Pacific (Jardine Asia Pasific). Konsultan properti profesional di Jakarta, spesialis sewa kantor, serviced office, dan properti komersial dengan pengalaman lebih dari 7 tahun.',
  alternates: {
    canonical: '/',
  },
};

const index = async () => {
  const [locationsRes, feedbacksRes] = await Promise.allSettled([
    fetchApiMasterLocation(),
    fetchApiFeedbackList({ page: 1, limit: 5 }),
  ]);

  const initialLocations: any[] =
    locationsRes.status === 'fulfilled' && Array.isArray(locationsRes.value?.data)
      ? locationsRes.value.data
      : [];

  const initialFeedbacks: IFeedback[] =
    feedbacksRes.status === 'fulfilled' && Array.isArray(feedbacksRes.value?.data)
      ? feedbacksRes.value.data
      : [];

  return (
    <Wrapper>
      <Home
        initialLocations={initialLocations}
        initialFeedbacks={initialFeedbacks}
      />
    </Wrapper>
  );
};

export default index;
