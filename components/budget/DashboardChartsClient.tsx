// components/budget/DashboardChartsClient.tsx
"use client";

import dynamic from "next/dynamic";
import type { IDashboardChartsProps } from '@/interfaces/IDashboardChartsProps';

const DynamicDashboardCharts = dynamic(
  () => import("./DashboardCharts"),
  {
    ssr: false,
    loading: () => (
      <div className="h-64 w-full animate-pulse rounded-lg bg-gray-100" />
    ),
  }
);

export function DashboardChartsClient(props: IDashboardChartsProps) {
  return <DynamicDashboardCharts {...props} />;
}
