// ============================================================================
// SECTION: Supporting Widgets
// ============================================================================
import SectionCard from "@/components/organisms/SectionCard";
import Icon from "@/components/atoms/Icon";
import {Post} from "@/types";

const mockKeyDocuments: Post[] = [ { id: 'doc1', title: { fa: 'سند معماری سیستم' } } as Post ];


const KeyDocumentsWidget = ({ router }: { router: any }) => (
    <SectionCard>
        <h3 className="widget-header"><Icon name="FileText" /> اسناد کلیدی</h3>
        {mockKeyDocuments.map(doc => (
            <div key={doc.id} onClick={() => router.push(`/panel/content/editor/${doc.id}`)} className="flex items-center p-3 bg-muted rounded-lg cursor-pointer hover:bg-primary/10">
                <Icon name="File" className="w-5 h-5 text-primary" />
                <p className="mx-3 font-semibold truncate">{doc.title.fa}</p>
            </div>
        ))}
    </SectionCard>
);

export default KeyDocumentsWidget;