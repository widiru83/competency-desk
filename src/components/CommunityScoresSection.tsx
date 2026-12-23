import React from 'react';
import { CommunityHubSection } from './CommunityHubSection';

interface CommunityScoresSectionProps {
  endpointOverride?: string;
}

export const CommunityScoresSection: React.FC<CommunityScoresSectionProps> = ({ endpointOverride }) => (
  <CommunityHubSection endpointOverride={endpointOverride} initialTab="scores" />
);
