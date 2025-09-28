import { inngestClient } from './index';

export const accountCreated = inngestClient.createFunction(
  { id: 'accountCreated' },
  { event: 'app/account.created' },
  async ({ event, step }) => {
    await step.sleep('wait-a-moment', '1s');
    return { message: `Hello ${event.data.userId}!` };
  },
);

export const subscriptionStarted = inngestClient.createFunction(
  { id: 'subscriptionStarted' },
  { event: 'app/subscription.started' },
  async ({ event, step }) => {
    await step.sleep('wait-a-moment', '1s');
    return { message: `Hello ${event.data.planId}!` };
  },
);
