// --- lib/orchestratorManager.ts ---
import { InteractionOrchestrator } from './interactionOrchestrator';

class OrchestratorManager {
    private orchestrator: InteractionOrchestrator | null = null;

    // متدی برای تزریق (معرفی) ارکستریتور
    public init(orchestrator: InteractionOrchestrator): void {
        if (!this.orchestrator) {
            this.orchestrator = orchestrator;
        }
    }

    // متدی برای دسترسی به ارکستریتور
    public get(): InteractionOrchestrator {
        if (!this.orchestrator) {
            // این خطا یعنی ما فراموش کرده‌ایم که init را در AppProvider صدا بزنیم
            throw new Error('Orchestrator has not been initialized. Please call init() in AppProvider.');
        }
        return this.orchestrator;
    }
}

// یک نمونه از مدیر می‌سازیم و آن را اکسپورت می‌کنیم
export const orchestratorManager = new OrchestratorManager();