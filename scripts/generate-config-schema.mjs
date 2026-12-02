import fs from 'node:fs';
import { z } from 'zod';
import { configSchema } from '../dist/config.js';

const { $schema, ...definition } = z.toJSONSchema(configSchema, { target: 'draft-7', io: 'input' });
const schema = {
  $schema,
  $ref: '#/definitions/ProductionCheckConfig',
  definitions: { ProductionCheckConfig: definition }
};
fs.writeFileSync('docs/config-schema.json', `${JSON.stringify(schema, null, 2)}\n`);
