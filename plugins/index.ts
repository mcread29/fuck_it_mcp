import helloPlugin from "./hello";

/**
 * A record of plugin names to their methods
 */
export const Plugins = {
    hello: helloPlugin.getMethods(),
};

/**
 * A record of plugin names to their metadata
 */
export const PluginMetadata = {
    hello: helloPlugin.getMetadata(),
};