'use client';

import React, { JSX } from 'react';
import { Placeholder } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';

interface ContainerFullBleedProps extends ComponentProps {
  params: ComponentProps['params'] & {
    DynamicPlaceholderId: string;
    excludeTopMargin?: string;
    excludeBottomMargin?: string;
  };
}

export const Default = ({ params, rendering, page }: ContainerFullBleedProps): JSX.Element => {
  const { styles, RenderingIdentifier: id, DynamicPlaceholderId } = params;
  const phKey = `container-fullbleed-${DynamicPlaceholderId}`;
  const excludeTop = params.excludeTopMargin === '1' ? 'mt-0' : '';
  const excludeBottom = params.excludeBottomMargin === '1' ? 'mb-0' : '';
  const className = ['component container-fullbleed', styles, excludeTop, excludeBottom]
    .filter(Boolean)
    .join(' ')
    .trim();

  return (
    <div className={className} id={id}>
      <div className="component-content">
        <div className="row">
          <Placeholder name={phKey} rendering={rendering} page={page} />
        </div>
      </div>
    </div>
  );
};
