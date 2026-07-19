'use client';
import { JSX } from 'react';
import { ClientEditingChromesUpdate, EditingScripts } from '@sitecore-content-sdk/nextjs';
import CdpPageView from 'components/content-sdk/CdpPageView';

const Scripts = (): JSX.Element => {
  return (
    <>
      <CdpPageView />
      <EditingScripts />
      <ClientEditingChromesUpdate />
    </>
  );
};

export default Scripts;
