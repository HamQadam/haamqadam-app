import {I18nString, Project} from "@/types";
import {useAppContext} from "@/context/AppContext";
import {useRouter} from "next/navigation";
import {motion} from "framer-motion";
import SectionCard from "@/components/organisms/SectionCard";
import Button from "@/components/atoms/Button/Button";
import {useTranslator} from "@/lib/useTranslator";

const ProjectCard = ({ project }: { project: Project }) => {
    const { setActiveContext, state: {language} } = useAppContext();
    const t = useTranslator(language)

    const router = useRouter();

    const handleSelectProject = () => {
        setActiveContext({
            type: 'PROJECT',
            id: project.id,
            name: project.name as I18nString,
            icon: 'FolderKanban'
        });
        router.push('/panel/home');
    };

    return (
        <motion.div
            layout
            variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="h-full"
        >
            <SectionCard className="h-full flex flex-col group hover:border-primary transition-colors">
                <h3 className="text-2xl font-bold mb-2 flex-grow">{project.name.fa}</h3>
                <Button onClick={handleSelectProject} variant="primary" className="w-full mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    {t('projects.selectProject')}
                </Button>
            </SectionCard>
        </motion.div>
    );
};

export default ProjectCard;