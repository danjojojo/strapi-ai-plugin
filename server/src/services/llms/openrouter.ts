import {
  OPENROUTER_API_ENDPOINT,
  OPENROUTER_API_KEY,
  OPENROUTER_LLM_ID,
} from '../../constants';
import { buildAuthHeader } from '../../helpers/request';
import { renderAsSafeOutput } from '../../helpers/string';
import type { ChatCompletion } from '../../types/llms.types';
import { HTML_GUARDRAIL } from './guardrails';
interface OpenrouterConstructor {
  apiEndpoint?: string;
  apiToken?: string;
  llmModel?: string;
}

export class Openrouter {
  private apiEndpoint: string;
  private apiToken: string;
  private llmModel: string;

  constructor(params: OpenrouterConstructor = {}) {
    this.apiEndpoint = params.apiEndpoint || OPENROUTER_API_ENDPOINT;
    this.apiToken = params.apiToken || OPENROUTER_API_KEY;
    this.llmModel = params.llmModel || OPENROUTER_LLM_ID;
  }

  async sendMessage(content: string) {
    try {
      const response = await fetch(this.apiEndpoint, {
        method: 'POST',
        headers: buildAuthHeader(this.apiToken),
        body: this.buildBody(content),
      });

      const result = (await response.json()) as ChatCompletion;
      console.log('result: ', result);
      const llmResponse = result.choices[0].message;

      return renderAsSafeOutput(llmResponse.content);
    } catch (error) {
      console.error(error);
      throw new Error(error.message);
    }
  }

  private buildBody(content: string) {
    const body = {
      model: this.llmModel,
      messages: [
        {
          role: 'system',
          content: HTML_GUARDRAIL,
        },
        {
          role: 'user',
          content,
        },
      ],
    };

    return JSON.stringify(body);
  }
}
