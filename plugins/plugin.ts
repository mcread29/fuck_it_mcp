/**
 * Interface for a method parameter
 */
export interface MethodParameter {
    name: string;
    type: string;
    description: string;
}

/**
 * Interface for a plugin method, used by the plugin to define the method's parameters, return type, and implementation
 */
export interface PluginMethod {
    description: string;
    params: MethodParameter[];
    returnType: string;
    method: Function;
}

/**
 * Abstract class for a plugin
 */
export default abstract class Plugin {
    abstract name: string;
    abstract description: string;
    abstract methods: Record<string, PluginMethod>;

    /**
     * Get the metadata for the plugin, used by the agent to understand the plugin
     * @returns A record of the plugin's name, description, and methods
     */
    public getMetadata() {
        return {
            name: this.name,
            description: this.description,
            methods: Object.entries(this.methods).map(([key, method]) => ({
                name: key,
                description: method.description,
                params: method.params,
                returnType: method.returnType,
                howToUse: `plugins.${this.name}.${key}(${method.params.map((param) => param.name).join(", ")});`,
            })),
        };
    }

    /**
     * Get the methods for the plugin, used by the agent to call the plugin methods
     * wrapped in an async function to allow for async operations
     * @returns A record of method names to their async functions
     */
    public getMethods() {
        return Object.entries(this.methods).reduce((acc, [key, method]) => {
            acc[key] = async (...args: any[]) => {
                return await method.method.bind(this)(...args);
            };
            return acc;
        }, {} as Record<string, Function>);
    }
}