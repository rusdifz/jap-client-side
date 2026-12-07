import ListClient from '@/components/organisms/HomeOurClient';
import Feedback from '@/components/organisms/HomeFeedback';
import AboutUs from '@/components/organisms/HomeAboutUs';
import Address from '@/components/organisms/HomeAddress';
import Category from '@/components/organisms/HomeCategory';
import BannerTopHome from '@/components/organisms/BannerTopHome';
import { IFeedback } from '@/libs/interfaces';

interface HomeProps {
  initialLocations?: any[];
  initialFeedbacks?: IFeedback[];
}

const Home = ({
  initialLocations = [],
  initialFeedbacks = [],
}: HomeProps) => {
  return (
    <main>
      <BannerTopHome />
      <Category initialLocations={initialLocations} />
      <AboutUs />
      <Feedback style={true} initialFeedbacks={initialFeedbacks} />
      <ListClient />
      <Address />
    </main>
  );
};

export default Home;
