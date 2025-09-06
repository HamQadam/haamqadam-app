import {Team, UserSummary} from "@/types";
import {useAppContext} from "@/context/AppContext";
import {motion} from "framer-motion";
import SectionCard from "@/components/organisms/SectionCard";
import UserAvatar from "@/components/atoms/UserAvatar";
import Button from "@/components/atoms/Button/Button";

const TeamCard = ({ team }: { team: (Team & { members: UserSummary[], projectCount: number, progress: number }) }) => {
    const { state: { language: currentLang } } = useAppContext();
    return (
        <motion.div layout variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } }} exit={{ opacity: 0, scale: 0.9 }} className="h-full">
            <SectionCard className="h-full flex flex-col group hover:border-primary transition-colors">
                <header className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-foreground">{team.name[currentLang]}</h3>
                    <div className="flex items-center -space-x-2 rtl:space-x-reverse">
                        {team.members.slice(0, 3).map(m => <UserAvatar key={m.user.id} user={m.user} size="sm" />)}
                    </div>
                </header>
                <div className="flex-grow space-y-4">
                    <p className="text-sm text-muted-foreground">{team.projectCount} پروژه فعال</p>
                    <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                        <motion.div className="bg-primary h-2 rounded-full" initial={{ width: 0 }} animate={{ width: `${team.progress}%` }} transition={{ duration: 1, ease: 'easeOut' }}/>
                    </div>
                </div>
                <footer className="mt-6 flex justify-end">
                    <Button variant="secondary" className="opacity-0 group-hover:opacity-100 transition-opacity">مدیریت تیم</Button>
                </footer>
            </SectionCard>
        </motion.div>
    );
};

export default TeamCard;