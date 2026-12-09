export type PartId = 'foundations' | 'cottages' | 'lights' | 'express';

export type WorkOrder = {
  id: PartId;
  agent: string;
  title: string;
  brief: string;
  output: string;
};

export const workOrders: WorkOrder[] = [
  {
    id: 'foundations',
    agent: 'Layout Droid',
    title: 'Survey the snowfield',
    brief: 'Grade the sugar snow hill, mark the plaza, and lay the express track.',
    output: 'Snow hill, plaza path, and rail bed',
  },
  {
    id: 'cottages',
    agent: 'Cottage Droid',
    title: 'Raise the gingerbread row',
    brief: 'Assemble three icing-trimmed cottages with candy roofs and warm doors.',
    output: 'Three gingerbread cottages',
  },
  {
    id: 'lights',
    agent: 'Lights Droid',
    title: 'Decorate the village',
    brief: 'Add glowing windows, frosted trees, ornaments, and peppermint wayfinding.',
    output: 'Trees, lights, ornaments, and candy signs',
  },
  {
    id: 'express',
    agent: 'Conductor Droid',
    title: 'Dispatch the Droid Express',
    brief: 'Couple the gift cars, check the headlamp, and send the train through the village.',
    output: 'Animated Droid Express finale',
  },
];

export const completionCopy = 'Village review complete: all four workstream outputs are merged into the scene.';
