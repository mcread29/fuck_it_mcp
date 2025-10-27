import vm from "node:vm";
import { Plugins, PluginMetadata } from "./plugins";

/**
 * Executor class for executing code in a sandboxed vm with plugin access
 */
class Executor {
    /**
     * The sandboxed vm context
     */
    private sandbox: vm.Context;
    constructor() {
        this.sandbox = vm.createContext({
            plugins: Plugins,
            console: {
                log: (...args: any[]) => {},
                info: (...args: any[]) => {},
                warn: (...args: any[]) => {},
                error: (...args: any[]) => {},
                debug: (...args: any[]) => {},
                trace: (...args: any[]) => {},
                dir: (...args: any[]) => {},
                time: (...args: any[]) => {},
                timeEnd: (...args: any[]) => {},
                timeLog: (...args: any[]) => {},
                timeEndLog: (...args: any[]) => {},
                timeLogEnd: (...args: any[]) => {},
            },
        });
    }

    /**
     * Execute code in the sandboxed vm
     * @param code - the code to execute
     * @returns the result of the code execution
     */
    public async runit(code: string) {
        const formattedCode = `
(async () => {
    ${code}
})();`;
        try {
            const result = vm.runInContext(formattedCode, this.sandbox);
            // If result is a promise, await it, otherwise return it
            return result instanceof Promise ? await result : result;
        } catch (error: any) {
            throw new Error(`failed to execute code: ${error.message}`);
        }
    }

    /**
     * List the plugins
     * @param pluginName - the name of the plugin to list
     * @returns the metadata of the plugin
     */
    public listit(pluginName?: string) {
        if (pluginName) {
            return PluginMetadata[pluginName as keyof typeof PluginMetadata];
        }
        return PluginMetadata;
    }
}

export default new Executor();