import type { SDKMessage } from '@anthropic-ai/claude-agent-sdk';

export function formatMessage(message: SDKMessage): void {
  switch (message.type) {
    case 'stream_event': {
      const event = message.event;
      if (event.type === 'content_block_delta') {
        if (event.delta.type === 'text_delta') {
          process.stdout.write(event.delta.text);
        }
      }
      break;
    }

    case 'assistant': {
      // Full assistant message received
      console.log('\n[Assistant Message]');
      for (const content of message.message.content) {
        if (content.type === 'tool_use') {
          console.log(`\n[Tool Use: ${content.name}]`);
          console.log('Input:', JSON.stringify(content.input, null, 2));
        } else if (content.type === 'text') {
          console.log(content.text);
        }
      }
      break;
    }

    case 'user': {
      // User message (usually our initial prompt or tool results)
      if (!message.isSynthetic) {
        console.log('\n[User Message]');
        for (const content of message.message.content) {
          if (content.type === 'text') {
            console.log(content.text);
          }
        }
      }
      break;
    }

    case 'system': {
      if (message.subtype === 'init') {
        console.log('\n[System Initialized]');
        console.log(`Model: ${message.model}`);
        console.log(`MCP Servers: ${message.mcp_servers.map(s => `${s.name} (${s.status})`).join(', ')}`);
        console.log();
      } else if (message.subtype === 'hook_response') {
        console.log(`\n[Hook: ${message.hook_event}]`);
        if (message.stdout) console.log(message.stdout);
        if (message.stderr) console.error(message.stderr);
      } else if (message.subtype === 'compact_boundary') {
        console.log(`\n[Context Compacted: ${message.compact_metadata.trigger}]`);
      }
      break;
    }

    case 'result': {
      console.log('\n\n=== Agent Complete ===\n');
      if (message.subtype === 'success') {
        console.log(`Turns: ${message.num_turns}`);
        console.log(`Duration: ${(message.duration_ms / 1000).toFixed(2)}s`);
        console.log(`Cost: $${message.total_cost_usd.toFixed(4)}`);
        if (message.permission_denials.length > 0) {
          console.log(`\nPermission Denials: ${message.permission_denials.length}`);
          message.permission_denials.forEach(denial => {
            console.log(`  - ${denial.tool_name}: ${denial.tool_use_id}`);
          });
        }
      } else {
        console.log(`Error: ${message.subtype}`);
        console.log(`Turns completed: ${message.num_turns}`);
        console.log(`Duration: ${(message.duration_ms / 1000).toFixed(2)}s`);
      }
      break;
    }
  }
}
