// import { DataSet } from 'vis-data/standalone';
//
// export interface AtlasNode {
//     id: number;
//     label: string;
//     group: number;
//     opinion: number;
// }
//
// export interface AtlasEdge {
//     from: number;
//     to: number;
// }
//
// export interface AtlasSimulationParams {
//     nodeCount: number;
//     groups: number;
//     connectionProbability: number;
//     polarization: number;
//     // This will hold the actual data for vis-network
//     simulationData?: {
//         nodes: DataSet<AtlasNode>;
//         edges: DataSet<AtlasEdge>;
//     }
// }
//
// export interface AtlasEntity {
//     id: string;
//     appId: string;
//     entityType: string;
//     createdAt: string;
//     data: {
//         nodes: AtlasNode[];
//         edges: AtlasEdge[];
//         params: AtlasSimulationParams;
//     };
// }



export type NodeType = 'SPACE' | 'FOLDER' | 'PAGE';

export interface NodeDto {
    id: string;
    title: string;
    type: NodeType;
    hasChildren: boolean;
}