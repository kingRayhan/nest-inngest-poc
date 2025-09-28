import { Inngest, EventSchemas } from 'inngest';
import z from 'zod';

export const inngestClient = new Inngest({
  id: 'inngest-poc',
  schemas: new EventSchemas().fromSchema({
    // https://www.inngest.com/docs/reference/client/create#defining-event-payload-types
    'app/account.created': z.object({
      userId: z.string(),
    }),
    'app/subscription.started': z.object({
      userId: z.string(),
      planId: z.string(),
    }),
  }),
});

// Import handlers after inngestClient is defined to avoid circular dependency
import { accountCreated, subscriptionStarted } from './handlers';

export const functions = [subscriptionStarted, accountCreated];
