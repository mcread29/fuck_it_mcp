# fuck_it_mcp

i recently watched a [video](https://www.youtube.com/watch?v=bAYZjVAodoo) by theo browne where he discusses [cloudflare's new code mode](https://blog.cloudflare.com/code-mode/). now, code mode is quite interesting, a new way for agents to interact with mcp servers by writing code, but i didn't want to have to learn how to deploy on cloudflare (it just seems complicated idk), plus i wanted it to run locally on my computer. so without further ado, i give you the fuck_it_mcp!

## wtf why would i let an llm write code that will just run on my machine???

great question! the answer is, i have no idea! theo brings up a great point in his vido that mcp servers and their tools are kinda useless, so if you think of something let me know

## so what the heck is this even for?

another great question! the answer is, i have no clue! i was curious if/how it could be done, then i did it.

## how do i even use this?

it's super easy, simply clone this repo somewhere on your machine, then add the config to your preferred agent's config file. i run it with bun but you can probably use node or whatever, i don't care

```json
{
    "mcpServers": {
        "fuck-it-mcp": {
            "command": "bun",
            "args": [
                "run",
                "~/fuck_it_mcp/index.ts"
            ]
        }
    }
}
```

## why isn't there any actual plugins?

idk man, i can't think of any functionality i'd want with this kind of mcp, can you? if you do, make a pr and i'll merge it in. or not. this has the apache liscense so just push your own fork with whatever you want.

## alright i'll make a stupid plugin, where do i start?

use `plugins/hello.ts` as a template, add the functions/functionality you want, then add both the metada and actual plugin methods to `plugins/index.ts`

## IMPORTANT LIABILITY NOTICE

this mcp allows an llm agent to write and run code on your computer, which can come with risks. there are some safeguards with the node vm, but please please please DO NOT download any files to use as plugins that you either don't understand or haven't tested yourself. 