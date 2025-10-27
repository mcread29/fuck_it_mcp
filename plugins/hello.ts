import Plugin, { type PluginMethod } from "./plugin";

/**
 * Example plugin that says hello to the user
 */
class HelloPlugin extends Plugin {
    name = "helloPlugin";
    description = "say hello to the user";
    methods: Record<string, PluginMethod> = {
        hello: {
            description: "say hello to the user",
            params: [{
                name: "name",
                type: "string",
                description: "the name of the user to say hello to",
            }],
            returnType: "string",
            method: (name: string) => `hello ${name}`,
        }
    }
}

export default new HelloPlugin();