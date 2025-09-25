// src/components/organisms/RightSidebarWidgets/index.tsx (Refactored)

/**
 * @file RightSidebarWidgets
 * @description A pure component that renders widgets for upcoming events and the leaderboard.
 * All data is passed via props.
 * @version 2.0.0
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import SectionCard from "@/components/organisms/SectionCard";
import Icon from "@/components/atoms/Icon";
import UserAvatar from "@/components/atoms/UserAvatar";
import { Event, UserSummary } from "@/types";
import {useTranslator} from "@/lib/useTranslator";

interface RightSidebarWidgetsProps {
    upcomingEvents: Event[];
    leaderboard: (UserSummary & { points: number })[];
}

const RightSidebarWidgets = ({ upcomingEvents, leaderboard }: RightSidebarWidgetsProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)

    return (
        <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-8">
                {/* Upcoming Events Widget */}
                <SectionCard>
                    <h3 className="text-xl font-bold mb-4">{t('collaboration.events.title')}</h3>
                    <div className="space-y-4">
                        {upcomingEvents?.map(event => (
                            <div key={event.id} className="flex items-center gap-4">
                                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-muted rounded-lg">
                                    <Icon name="Calendar" className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <p className="font-semibold text-foreground">{event.title.fa}</p>
                                    <p className="text-sm text-muted-foreground">{new Date(event.startTime).toLocaleDateString('fa-IR', { hour: '2-digit', minute: '2-digit' })}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </SectionCard>

                {/* Leaderboard Widget */}
                <SectionCard>
                    <h3 className="text-xl font-bold mb-4">{t('sidebar.leaderboard')}</h3>
                    <div className="space-y-3">
                        {leaderboard?.map((user, index) => (
                            <div key={user.id} className="flex items-center gap-3">
                                <span className="font-bold text-lg text-muted-foreground w-6 text-center">{index + 1}</span>
                                <UserAvatar user={user} size="sm" />
                                <p className="font-semibold text-foreground flex-grow truncate">{user.fullName.fa}</p>
                                <span className="font-mono text-sm text-primary">{user.points.toLocaleString('fa-IR')}</span>
                            </div>
                        ))}
                    </div>
                </SectionCard>
            </div>
        </aside>
    );
};

export default RightSidebarWidgets;