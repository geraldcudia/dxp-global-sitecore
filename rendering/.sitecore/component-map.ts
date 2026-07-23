// Below are built-in components that are available in the app, it's recommended to keep them as is

import { BYOCServerWrapper, NextjsContentSdkComponent, FEaaSServerWrapper } from '@sitecore-content-sdk/nextjs';
import { Form } from '@sitecore-content-sdk/nextjs';

// end of built-in components
import * as CloudSDKInit from 'src/components/CloudSDKInit';
import * as button from 'src/components/ui/button';
import * as Title from 'src/components/title-sxa/Title';
import * as Title_2 from 'src/components/title/Title';
import * as SearchPanel from 'src/components/search-panel/SearchPanel';
import * as RowSplitter from 'src/components/row-splitter/RowSplitter';
import * as RichText from 'src/components/rich-text/RichText';
import * as PropertyShared from 'src/components/property-shared/PropertyShared';
import * as PropertyListing from 'src/components/property-listing/PropertyListing';
import * as PropertyFilter from 'src/components/property-filter/PropertyFilter';
import * as PropertyDetailtypes from 'src/components/property-detail/PropertyDetail.types';
import * as PropertyDetail from 'src/components/property-detail/PropertyDetail';
import * as Promo from 'src/components/promo/Promo';
import * as portaldev from 'src/components/portal/portal.dev';
import * as PartialDesignDynamicPlaceholder from 'src/components/partial-design-dynamic-placeholder/PartialDesignDynamicPlaceholder';
import * as PageContent from 'src/components/page-content/PageContent';
import * as ContentImage from 'src/components/page-content/ContentImage';
import * as Navigation from 'src/components/navigation/Navigation';
import * as LinkList from 'src/components/link-list/LinkList';
import * as imageoptimizationcontext from 'src/components/image-sxa/image-optimization.context';
import * as ImageWrapperdev from 'src/components/image-sxa/ImageWrapper.dev';
import * as Image from 'src/components/image-sxa/Image';
import * as Image_2 from 'src/components/image/Image';
import * as GuideArrow from 'src/components/icons/GuideArrow';
import * as IconLink from 'src/components/icon/IconLink';
import * as Icon from 'src/components/icon/Icon';
import * as signaldev from 'src/components/icon/svg/signal.dev';
import * as playdev from 'src/components/icon/svg/play.dev';
import * as lineplaydev from 'src/components/icon/svg/line-play.dev';
import * as diversitydev from 'src/components/icon/svg/diversity.dev';
import * as crossarrowsdev from 'src/components/icon/svg/cross-arrows.dev';
import * as communitiesdev from 'src/components/icon/svg/communities.dev';
import * as arrowuprightdev from 'src/components/icon/svg/arrow-up-right.dev';
import * as arrowrightdev from 'src/components/icon/svg/arrow-right.dev';
import * as arrowleftdev from 'src/components/icon/svg/arrow-left.dev';
import * as YoutubeIcondev from 'src/components/icon/svg/YoutubeIcon.dev';
import * as TwitterIcondev from 'src/components/icon/svg/TwitterIcon.dev';
import * as LinkedInIcondev from 'src/components/icon/svg/LinkedInIcon.dev';
import * as InternalIcondev from 'src/components/icon/svg/InternalIcon.dev';
import * as InstagramIcondev from 'src/components/icon/svg/InstagramIcon.dev';
import * as FileIcondev from 'src/components/icon/svg/FileIcon.dev';
import * as FacebookIcondev from 'src/components/icon/svg/FacebookIcon.dev';
import * as ExternalIcondev from 'src/components/icon/svg/ExternalIcon.dev';
import * as EmailIcondev from 'src/components/icon/svg/EmailIcon.dev';
import * as HeroSlider from 'src/components/hero-slider/HeroSlider';
import * as HeroBanner from 'src/components/hero-banner/HeroBanner';
import * as Headertypes from 'src/components/header/Header.types';
import * as Header from 'src/components/header/Header';
import * as Footertypes from 'src/components/footer/Footer.types';
import * as Footer from 'src/components/footer/Footer';
import * as ContentBlock from 'src/components/content-block/ContentBlock';
import * as ContainerFullBleed from 'src/components/container-full-bleed/ContainerFullBleed';
import * as MHContainer from 'src/components/container/MHContainer';
import * as ConfirmationDetailstypes from 'src/components/confirmation-details/ConfirmationDetails.types';
import * as ConfirmationDetails from 'src/components/confirmation-details/ConfirmationDetails';
import * as ColumnSplitter from 'src/components/column-splitter/ColumnSplitter';
import * as ColumnControl from 'src/components/column-control/ColumnControl';
import * as CarouselSpotlighttypes from 'src/components/carousel-spotlight/CarouselSpotlight.types';
import * as CarouselSpotlight from 'src/components/carousel-spotlight/CarouselSpotlight';
import * as Carouseltypes from 'src/components/carousel/Carousel.types';
import * as Carousel from 'src/components/carousel/Carousel';
import * as Button from 'src/components/button/Button';
import * as Bookingtypes from 'src/components/booking/Booking.types';
import * as Booking from 'src/components/booking/Booking';
import * as BenefitsHighlightstypes from 'src/components/benefits-highlights/BenefitsHighlights.types';
import * as BenefitsHighlights from 'src/components/benefits-highlights/BenefitsHighlights';
import * as ConfirmationCardtypes from 'src/components/ConfirmationCard/ConfirmationCard.types';
import * as ConfirmationCard from 'src/components/ConfirmationCard/ConfirmationCard';

export const componentMap = new Map<string, NextjsContentSdkComponent>([
  ['BYOCWrapper', BYOCServerWrapper],
  ['FEaaSWrapper', FEaaSServerWrapper],
  ['Form', { ...Form, componentType: 'client' }],
  ['CloudSDKInit', { ...CloudSDKInit, componentType: 'client' }],
  ['button', { ...button }],
  ['Title', { ...Title }],
  ['Title', { ...Title_2 }],
  ['SearchPanel', { ...SearchPanel, componentType: 'client' }],
  ['RowSplitter', { ...RowSplitter }],
  ['RichText', { ...RichText, componentType: 'client' }],
  ['PropertyShared', { ...PropertyShared, componentType: 'client' }],
  ['PropertyListing', { ...PropertyListing, componentType: 'client' }],
  ['PropertyFilter', { ...PropertyFilter, componentType: 'client' }],
  ['PropertyDetail', { ...PropertyDetailtypes, ...PropertyDetail, componentType: 'client' }],
  ['Promo', { ...Promo }],
  ['portal', { ...portaldev }],
  ['PartialDesignDynamicPlaceholder', { ...PartialDesignDynamicPlaceholder }],
  ['PageContent', { ...PageContent }],
  ['ContentImage', { ...ContentImage, componentType: 'client' }],
  ['Navigation', { ...Navigation, componentType: 'client' }],
  ['LinkList', { ...LinkList }],
  ['image-optimization', { ...imageoptimizationcontext }],
  ['ImageWrapper', { ...ImageWrapperdev }],
  ['Image', { ...Image, componentType: 'client' }],
  ['Image', { ...Image_2, componentType: 'client' }],
  ['GuideArrow', { ...GuideArrow }],
  ['IconLink', { ...IconLink, componentType: 'client' }],
  ['Icon', { ...Icon, componentType: 'client' }],
  ['signal', { ...signaldev }],
  ['play', { ...playdev }],
  ['line-play', { ...lineplaydev }],
  ['diversity', { ...diversitydev }],
  ['cross-arrows', { ...crossarrowsdev }],
  ['communities', { ...communitiesdev }],
  ['arrow-up-right', { ...arrowuprightdev }],
  ['arrow-right', { ...arrowrightdev }],
  ['arrow-left', { ...arrowleftdev }],
  ['YoutubeIcon', { ...YoutubeIcondev }],
  ['TwitterIcon', { ...TwitterIcondev }],
  ['LinkedInIcon', { ...LinkedInIcondev }],
  ['InternalIcon', { ...InternalIcondev }],
  ['InstagramIcon', { ...InstagramIcondev }],
  ['FileIcon', { ...FileIcondev }],
  ['FacebookIcon', { ...FacebookIcondev }],
  ['ExternalIcon', { ...ExternalIcondev }],
  ['EmailIcon', { ...EmailIcondev }],
  ['HeroSlider', { ...HeroSlider, componentType: 'client' }],
  ['HeroBanner', { ...HeroBanner, componentType: 'client' }],
  ['Header', { ...Headertypes, ...Header, componentType: 'client' }],
  ['Footer', { ...Footertypes, ...Footer }],
  ['ContentBlock', { ...ContentBlock }],
  ['ContainerFullBleed', { ...ContainerFullBleed, componentType: 'client' }],
  ['MHContainer', { ...MHContainer, componentType: 'client' }],
  ['ConfirmationDetails', { ...ConfirmationDetailstypes, ...ConfirmationDetails, componentType: 'client' }],
  ['ColumnSplitter', { ...ColumnSplitter }],
  ['ColumnControl', { ...ColumnControl, componentType: 'client' }],
  ['CarouselSpotlight', { ...CarouselSpotlighttypes, ...CarouselSpotlight, componentType: 'client' }],
  ['Carousel', { ...Carouseltypes, ...Carousel, componentType: 'client' }],
  ['Button', { ...Button, componentType: 'client' }],
  ['Booking', { ...Bookingtypes, ...Booking, componentType: 'client' }],
  ['BenefitsHighlights', { ...BenefitsHighlightstypes, ...BenefitsHighlights, componentType: 'client' }],
  ['ConfirmationCard', { ...ConfirmationCardtypes, ...ConfirmationCard, componentType: 'client' }],
]);

export default componentMap;
