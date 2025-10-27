import { Server } from "@modelcontextprotocol/sdk/server";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
    ListToolsRequestSchema,
    CallToolRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import executor from "./executor";

/**
 * The MCP server instance
 */
const server = new Server(
    {
        name: "fuck-it-mcp",
        version: "0.0.1",
    },
    {
        capabilities: {
            tools: {},
            resources: {},
            prompts: {},
            logging: {},
        },
    }
);

/**
 * Handles list tools requests
 * @returns the list of available tools
 */
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            {
                name: "run-it",
                description: "execute javascript code in an isolated vm with plugin access. your code is wrapped in `async function run() { ... }` and the result is returned. use 'return' to return values from your code.",
                inputSchema: {
                    type: "object",
                    properties: {
                        code: {
                            type: "string",
                            description: "javascript code to execute. this will be wrapped in `await (async () => { ${code} })();` and executed in a sandboxed vm with access to the `plugins` object. must use 'return' statement to return values.",
                            examples: [
                                {
                                    description: "say hello to the user",
                                    value: "return plugins.hello.hello('world')",
                                },
                            ],
                        },
                    },
                    required: ["code"],
                },
            },
            {
                name: "list-it",
                description: "list some shit",
                inputSchema: {
                    type: "object",
                    properties: {
                        pluginName: {
                            type: "string",
                            description: "optional plugin name to filter results",
                        },
                    },
                },
            },
        ],
    };
});

/**
 * Handles tool execution requests
 * @param request - the tool call request
 * @returns the result of the tool execution
 */
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    if (request.params.name === "run-it") {
        const code = request.params.arguments?.code as string;
        const result = await executor.runit(code);
        return {
            content: [
                {
                    type: "text",
                    text: result,
                },
            ],
        };
    }
    if (request.params.name === "list-it") {
        const pluginName = request.params.arguments?.pluginName as string;
        const result = executor.listit(pluginName);
        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(result, null, 2),
                },
            ],
        };
    }
    throw new Error(`unknown tool: ${request.params.name}`);
});

/**
 * Cleans up the server
 */
async function cleanup() {
    await server.close();
    process.exit(0);
}

process.on("SIGINT", cleanup);
process.on("SIGTERM", cleanup);

/**
 * Starts the server
 */
async function main() {
    try {
        const transport = new StdioServerTransport();
        await server.connect(transport);
        console.error("Server started and listening on stdio");
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
}

main();