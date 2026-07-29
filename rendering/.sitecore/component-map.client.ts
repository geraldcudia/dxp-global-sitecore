// Client-safe component map for App Router

import { BYOCClientWrapper, NextjsContentSdkComponent, FEaaSClientWrapper } from '@sitecore-content-sdk/nextjs';
import { Form } from '@sitecore-content-sdk/nextjs';

import * as CloudSDKInit from 'src/components/CloudSDKInit';
import * as SearchPanel from 'src/components/search-panel/SearchPanel';
import * as RichText from 'src/components/rich-text/RichText';
import * as PropertyShared from 'src/components/property-shared/PropertyShared';
import * as PropertyListing from 'src/components/property-listing/PropertyListing';
import * as PropertyFilter from 'src/components/property-filter/PropertyFilter';
import * as PropertyDetail from 'src/components/property-detail/PropertyDetail';
import * as portaldev from 'src/components/portal/portal.dev';
import * as ContentImage from 'src/components/page-content/ContentImage';
import * as Navigation from 'src/components/navigation/Navigation';
import * as imageoptimizationcontext from 'src/components/image-sxa/image-optimization.context';
import * as ImageWrapperdev from 'src/components/image-sxa/ImageWrapper.dev';
import * as Image from 'src/components/image-sxa/Image';
import * as Image_2 from 'src/components/image/Image';
import * as IconLink from 'src/components/icon/IconLink';
import * as Icon from 'src/components/icon/Icon';
import * as HeroSlider from 'src/components/hero-slider/HeroSlider';
import * as HeroBanner from 'src/components/hero-banner/HeroBanner';
import * as Header from 'src/components/header/Header';
import * as Footer from 'src/components/footer/Footer';
import * as ContainerFullBleed from 'src/components/container-full-bleed/ContainerFullBleed';
import * as MHContainer from 'src/components/container/MHContainer';
import * as ConfirmationDetails from 'src/components/confirmation-details/ConfirmationDetails';
import * as ColumnControl from 'src/components/column-control/ColumnControl';
import * as CarouselSpotlight from 'src/components/carousel-spotlight/CarouselSpotlight';
import * as Carousel from 'src/components/carousel/Carousel';
import * as CardKeyPoints from 'src/components/card-key-points/CardKeyPoints';
import * as Button from 'src/components/button/Button';
import * as Booking from 'src/components/booking/Booking';
import * as ConfirmationCard from 'src/components/ConfirmationCard/ConfirmationCard';

export const componentMap = new Map<string, NextjsContentSdkComponent>([
  ['BYOCWrapper', BYOCClientWrapper],
  ['FEaaSWrapper', FEaaSClientWrapper],
  ['Form', Form],
  ['CloudSDKInit', { ...CloudSDKInit }],
  ['SearchPanel', { ...SearchPanel }],
  ['RichText', { ...RichText }],
  ['PropertyShared', { ...PropertyShared }],
  ['PropertyListing', { ...PropertyListing }],
  ['PropertyFilter', { ...PropertyFilter }],
  ['PropertyDetail', { ...PropertyDetail }],
  ['portal', { ...portaldev }],
  ['ContentImage', { ...ContentImage }],
  ['Navigation', { ...Navigation }],
  ['image-optimization', { ...imageoptimizationcontext }],
  ['ImageWrapper', { ...ImageWrapperdev }],
  ['Image', { ...Image }],
  ['Image', { ...Image_2 }],
  ['IconLink', { ...IconLink }],
  ['Icon', { ...Icon }],
  ['HeroSlider', { ...HeroSlider }],
  ['HeroBanner', { ...HeroBanner }],
  ['Header', { ...Header }],
  ['Footer', { ...Footer }],
  ['ContainerFullBleed', { ...ContainerFullBleed }],
  ['MHContainer', { ...MHContainer }],
  ['ConfirmationDetails', { ...ConfirmationDetails }],
  ['ColumnControl', { ...ColumnControl }],
  ['CarouselSpotlight', { ...CarouselSpotlight }],
  ['Carousel', { ...Carousel }],
  ['CardKeyPoints', { ...CardKeyPoints }],
  ['Button', { ...Button }],
  ['Booking', { ...Booking }],
  ['ConfirmationCard', { ...ConfirmationCard }],
]);

export default componentMap;
