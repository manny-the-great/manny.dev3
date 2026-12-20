"use client";

import React from "react";
import dynamic from "next/dynamic";

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((module) => module.GitHubCalendar),
  {
    ssr: false,
    loading: () => <div className="h-36 w-full animate-pulse rounded-lg bg-zinc-900/40" />,
  }
);

const monoTheme = {
  light: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
  dark: [
    "#15191a",
    "#123a2c",
    "#176342",
    "#24945b",
    "#4ade80",
  ],
};

export const ContributionGraph = () => {
  return (
    <section id="activity" className="section-shell section-block">
      <div className="section-heading">
        <div>
          <p className="eyebrow">IN THE OPEN</p>
          <h2 className="section-title">Recent activity</h2>
        </div>
        <a
          href="https://github.com/manny-the-great"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden text-xs text-zinc-500 transition-colors hover:text-emerald-300 sm:inline-flex sm:items-center sm:gap-1"
        >
          View GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="activity-panel">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <p className="text-sm font-medium text-zinc-200">A year of building</p>
          <span className="font-mono text-[10px] text-zinc-600">@manny-the-great</span>
        </div>
        <div className="w-full overflow-x-auto pb-2 pt-2 scrollbar-none">
          <div className="min-w-[660px] py-1">
            <GitHubCalendar
              username="manny-the-great"
              colorScheme="dark"
              theme={monoTheme}
              blockSize={11.5}
              blockMargin={3.5}
              blockRadius={2.5}
              fontSize={11}
              showWeekdayLabels={false}
              labels={{
                totalCount: "{{count}} contributions in the last year",
                legend: {
                  less: "Less",
                  more: "More",
                },
              }}
              renderBlock={(block, activity) => {
                // Inactive days: distinct, easy-to-spot dark tile with subtle border outline
                if (activity.count === 0) {
                  return React.cloneElement(block, {
                    style: {
                      fill: "#15191a",
                      stroke: "rgba(255, 255, 255, 0.07)",
                      strokeWidth: 0.7,
                      rx: 2.5,
                    },
                  });
                }

                // Active days: clean rounded corners
                return React.cloneElement(block, {
                  style: {
                    rx: 2.5,
                    cursor: "pointer",
                  },
                });
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
