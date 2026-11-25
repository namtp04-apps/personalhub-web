import {defineConfig} from 'orval'

export default defineConfig({
    api: {
        input: {
            target: 'http://localhost:8080/v1/api-docs',
        },
        output: {
            mode: 'tags-split',
            target: './src/api/generated',
            schemas: './src/api/models',
            client: 'react-query',
            httpClient: 'axios',
        },
    }
})