import ComponentCard from "../../components/common/ComponentCard";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import BasicTableOne from "../../components/tables/BasicTables/BasicTableOne";
import EntityTable from "./entityTables/EntityTable";

interface DynamicTableProps {
    title: string;
    children: React.ReactNode;
    className?: string; // Additional custom classes for styling
    desc?: string; // Description text
    entityType: any;
}

const DynamicTable: React.FC<DynamicTableProps> = ({
    title,
    children,
    entityType
}) => {
    return (
        <><PageMeta
            title="Tackling Tinnitus"
            description="This is the LMS e-learning website" />
            <PageBreadcrumb pageTitle={title} /><div className="space-y-6">
                <EntityTable entityType={entityType} />
            </div></>
    );
};

export default DynamicTable;