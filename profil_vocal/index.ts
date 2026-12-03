import type { AddonDefinition } from '#cornelius/addons';

type ProfileSettings = {
  speechVoice: string;
  wakeName: string;
  wakeModel: string;
  hideWakeName: boolean;
};

const addon: AddonDefinition<ProfileSettings, Record<string, never>> = {
  id: 'profil_vocal',
  apiVersion: 1,
  version: '1.1.0',
  minCoreVersion: '0.4.2',
  sourceLabel: 'Profil vocal',
  display: {
    name: 'Profil vocal',
    description: 'Choisissez la voix et le mot d’appel du foyer, puis redémarrez Cornelius.',
  },
  voiceProfile: true,
  configVersion: 1,
  configSchema: {
    type: 'object',
    additionalProperties: false,
    required: ['hideWakeName'],
    properties: {
      speechVoice: {
        type: 'string',
        title: 'Voix GPT-Live',
        enum: ['', 'cedar', 'marin', 'alloy', 'ash', 'ballad', 'beacon', 'bossa', 'cinder', 'coral',
          'delta', 'echo', 'gleam', 'meridian', 'quartz', 'ripple', 'sage', 'shimmer', 'stone',
          'tempo', 'verse', 'vesper', 'willow'],
      },
      wakeName: { type: 'string', title: 'Nom d’appel', maxLength: 64 },
      wakeModel: {
        type: 'string',
        title: 'Chemin du modèle ONNX sur le serveur',
        pattern: '^$|[.][oO][nN][nN][xX]
      },
      hideWakeName: { type: 'boolean', title: 'Masquer le nom sur le miroir' },
    },
  },
  configDefaults: { speechVoice: '', wakeName: '', wakeModel: '', hideWakeName: false },
  dataSchema: { type: 'object', additionalProperties: false },
  dataVersion: 1,
  freshMs: 60_000,
  tools: [],
  async collect() {
    return { data: {}, source: { provider: 'profil_vocal', sourceId: 'foyer' } };
  },
  present() {
    return {
      title: 'Profil vocal',
      primaryValue: 'Réglages du foyer',
      subtitle: null,
      description: 'Les réglages sont chargés au démarrage de Cornelius.',
      items: [],
      summary: 'Les réglages du profil vocal sont chargés au démarrage.',
    };
  },
};

export default addon;
,
        contentMediaType: 'application/vnd.cornelius.wake-model',
      },
      hideWakeName: { type: 'boolean', title: 'Masquer le nom sur le miroir' },
    },
  },
  configDefaults: { speechVoice: '', wakeName: '', wakeModel: '', hideWakeName: false },
  dataSchema: { type: 'object', additionalProperties: false },
  dataVersion: 1,
  freshMs: 60_000,
  tools: [],
  async collect() {
    return { data: {}, source: { provider: 'profil_vocal', sourceId: 'foyer' } };
  },
  present() {
    return {
      title: 'Profil vocal',
      primaryValue: 'Réglages du foyer',
      subtitle: null,
      description: 'Les réglages sont chargés au démarrage de Cornelius.',
      items: [],
      summary: 'Les réglages du profil vocal sont chargés au démarrage.',
    };
  },
};

export default addon;
