# node-red-contrib-taiponrock

A simple example node for [Node-RED](https://nodered.org) that replaces the payload of every incoming message with a fixed string.

## Overview

This node shows the complete lifecycle of a custom Node-RED node: development, local testing, packaging and publication.

For every message received, the node sets `msg.payload` to the constant string `"Sirin"` and sends the message to the next node (a learning example).

## Prerequisites

- Node.js (LTS) and npm
- Node-RED 1.x or later

## Installation

From the Node-RED editor: **Menu → Manage palette → Install**, then search for `node-red-contrib-taiponrock-lab`.

Or from the command line, in your Node-RED user directory (usually `~/.node-red`):

```bash
npm install node-red-contrib-taiponrock-lab
```

Restart Node-RED after installing.

## How to use

1. Drag the **taiponrock** node from the **function** category of the palette into your flow.
2. Wire it between an **inject** node and a **debug** node.
3. Deploy the flow and click the inject button.
4. The debug tab shows `"Sirin"`, whatever the incoming payload was.

## Example flow

```
[inject] ---> [taiponrock-lab] ---> [debug]
```

## License

Apache-2.0