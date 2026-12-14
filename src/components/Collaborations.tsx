"use client";

import type { AchievementItem } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";

interface CollaborationsProps {
  engagementItem: AchievementItem;
}

export function Collaborations({ engagementItem }: CollaborationsProps) {
  if (!engagementItem.partners?.length) return null;

  return (
    <Reveal delay={0.1}>
      <div className="mt-14 border border-[#E8E8E8] bg-white p-8 sm:p-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E8E8E8] pb-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs tracking-[0.2em] text-[#777777]">
              {engagementItem.index}. {engagementItem.category.toUpperCase()}
            </span>
            <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#111111]">
              {engagementItem.title}
            </h3>
          </div>
          <p className="max-w-md text-sm leading-[1.65] text-[#555555]">
            {engagementItem.description}
          </p>
        </div>

        <div className="mt-8 grid gap-px bg-[#E8E8E8] md:grid-cols-3">
          {engagementItem.partners.map((partner) => (
            <div
              key={partner.name}
              className="flex flex-col justify-between bg-white p-6 transition-colors duration-200 hover:bg-[#F5F5F5]"
            >
              <div>
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#777777] uppercase">
                  Ecosystem Engagement
                </span>
                <h4 className="mt-3 text-lg font-semibold tracking-[-0.015em] text-[#111111]">
                  {partner.name}
                </h4>
              </div>
              <p className="mt-4 text-xs leading-[1.65] text-[#555555]">
                {partner.context}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
