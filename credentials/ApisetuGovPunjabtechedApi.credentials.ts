import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovPunjabtechedApi implements ICredentialType {
        name = 'N8nDevApisetuGovPunjabtechedApi';

        displayName = 'Apisetu Gov Punjabteched API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovPunjabteched/apisetu-gov-punjabteched.svg', dark: 'file:../nodes/ApisetuGovPunjabteched/apisetu-gov-punjabteched.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/punjabteched/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/punjabteched/v3',
                        description: 'The base URL of your Apisetu Gov Punjabteched API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
