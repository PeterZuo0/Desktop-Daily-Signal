export interface FilePersistenceAdapter {
  saveJson(path: string, value: unknown): Promise<void>;
  saveMarkdown(path: string, value: string): Promise<void>;
}

export const tauriFileAdapter: FilePersistenceAdapter = {
  async saveJson() {
    return Promise.resolve();
  },
  async saveMarkdown() {
    return Promise.resolve();
  },
};
