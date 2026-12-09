
export interface KnowledgeDocument {
  docId: string;
  title: string;
  content: string;
  sourcePath: string;
  version: string;
  audience: string;
  updatedAt: string;
}

export interface KnowledgeRequest {
  docId: string;
  title: string;
  content: string;
  sourcePath: string;
  version: string;
  audience: string;
}
