import type {AWS} from "@serverless/typescript";
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const config: AWS = {
    service: 'catalog-service',
    frameworkVersion: '4',
    configValidationMode: 'error',
    plugins: ['serverless-offline'],
    provider: {
        name: 'aws',
        runtime: 'nodejs22.x',
        region: 'us-west-1',
        architecture: 'arm64',
        memorySize: 512,
        timeout: 10,
        environment: {
            NODE_ENV: process.env.NODE_ENV ?? 'production',
            LOG_LEVEL: process.env.LOG_LEVEL ?? 'info',
            DATABASE_URL: process.env.DATABASE_URL ?? '',
        },
        httpApi: {cors: true}
    },
    build: {
        esbuild: {
            target: 'node22',
            minify: true,
            platform: 'node',
            external: ['pg-native', 'pino-pretty'],
            tsconfig: 'tsconfig.json'
        }
    },
    functions:{
        health: {
            handler: 'src/interfaces/http/handler.health',
            events: [{httpApi: {path: '/health', method: 'GET'}}]
        },
        getBrands: {
            handler: 'src/interfaces/http/handler.getBrands',
            events: [{httpApi: {path: '/brands', method: 'GET'}}]
        }
    },
    package: {individually: true}
};

module.exports = config;