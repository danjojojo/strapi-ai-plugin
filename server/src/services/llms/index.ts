import { LLMProviders } from '../../types/llms.types';
import { Openrouter } from './openrouter';

export class LLM {
  private provider: LLMProviders;

  constructor(provider: LLMProviders) {
    this.provider = provider;
  }

  async sendMessage(content: string) {
    switch (this.provider) {
      case 'openrouter':
        const openrouter = new Openrouter();
        return openrouter.sendMessage(content);
      default:
        return;
    }
  }
}
